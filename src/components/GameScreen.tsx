import { useState, useEffect, useRef } from 'react';
import { Timer, Trophy, Users, X } from 'lucide-react';
import { Card, GameSettings, Team, GameState } from '../types/game';
import { getCategory } from '../data/cards';
import { getRound } from '../data/rounds';
import RoundIntro from './RoundIntro';
import TurnRecap from './TurnRecap';
import { endTurn, LAST_ROUND } from '../game/deck';
import { useWakeLock } from '../game/useWakeLock';
import { emitFx } from '../three/fx';
import { soundEngine } from '../game/sound';
import { CURRENT_KEY, save } from '../game/storage';

interface GameScreenProps {
  settings: GameSettings;
  initialState: GameState; // new or resumed game
  onGameEnd: (finalTeams: Team[], roundScores: number[][]) => void;
  onQuit: () => void;
}

// ─── Swipeable Card ──────────────────────────────────────────────────────────

/** Shrinks the text so the longest word always fits on one line of a phone-sized card. */
function wordSize(word: string): string {
  const longest = Math.max(...word.split(/[\s-]/).map((w) => w.length));
  if (longest > 12) return 'text-2xl sm:text-3xl';
  if (longest > 9 || word.length > 26) return 'text-3xl sm:text-4xl';
  return 'text-4xl sm:text-5xl';
}

interface SwipeCardProps {
  card: Card;
  round: number;
  roundName: string;
  onSuccess: () => void;
  onSkip: () => void;
  disabled: boolean;
}

function SwipeCard({ card, round, roundName, onSuccess, onSkip, disabled }: SwipeCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef<number | null>(null);
  const startYRef = useRef<number | null>(null);
  const currentXRef = useRef(0);
  const animatingRef = useRef(false);
  const flyTimer = useRef<ReturnType<typeof setTimeout>>();
  const category = getCategory(card.category);

  // a card still flying when the turn ends must not touch the next turn
  useEffect(() => () => clearTimeout(flyTimer.current), []);

  const applyTransform = (x: number, rotate: number, opacity: number, transition = '') => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transition = transition;
    el.style.transform = `translateX(${x}px) rotate(${rotate}deg)`;
    el.style.opacity = String(opacity);
  };

  const flyOut = (direction: 'left' | 'right', callback: () => void) => {
    if (animatingRef.current) return;
    animatingRef.current = true;
    const x = direction === 'right' ? 600 : -600;
    const rotate = direction === 'right' ? 20 : -20;
    applyTransform(x, rotate, 0, 'transform 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.35s ease');
    flyTimer.current = setTimeout(() => {
      animatingRef.current = false;
      callback();
    }, 350);
  };

  // ── Block browser scroll when swiping horizontally ────────────────────────
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const onTouchMove = (e: TouchEvent) => {
      // If a horizontal swipe is in progress, prevent page scroll
      if (startXRef.current !== null) {
        const t = e.touches[0];
        const dx = Math.abs(t.clientX - startXRef.current);
        const dy = Math.abs(t.clientY - (startYRef.current ?? t.clientY));
        if (dx > dy) e.preventDefault();
      }
    };

    el.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => el.removeEventListener('touchmove', onTouchMove);
  }, []);

  // ── Pointer events ─────────────────────────────────────────────────────────
  const onPointerDown = (e: React.PointerEvent) => {
    if (disabled || animatingRef.current) return;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    currentXRef.current = 0;
    cardRef.current?.setPointerCapture(e.pointerId);
    applyTransform(0, 0, 1, '');
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (startXRef.current === null || disabled || animatingRef.current) return;
    const dx = e.clientX - startXRef.current;
    currentXRef.current = dx;
    const rotate = dx / 18;
    const opacity = Math.max(0.6, 1 - Math.abs(dx) / 400);
    applyTransform(dx, rotate, opacity, '');

    const el = cardRef.current;
    if (el) {
      const successHint = el.querySelector<HTMLElement>('.hint-success');
      const skipHint = el.querySelector<HTMLElement>('.hint-skip');
      if (successHint) successHint.style.opacity = dx > 40 ? Math.min(1, (dx - 40) / 80).toString() : '0';
      if (skipHint) skipHint.style.opacity = dx < -40 ? Math.min(1, (-dx - 40) / 80).toString() : '0';
    }
  };

  const onPointerUp = () => {
    if (startXRef.current === null || disabled || animatingRef.current) return;
    startXRef.current = null;
    const dx = currentXRef.current;

    if (dx > 100) {
      flyOut('right', onSuccess);
    } else if (dx < -100) {
      flyOut('left', onSkip);
    } else {
      applyTransform(0, 0, 1, 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s ease');
      const el = cardRef.current;
      if (el) {
        el.querySelector<HTMLElement>('.hint-success')!.style.opacity = '0';
        el.querySelector<HTMLElement>('.hint-skip')!.style.opacity = '0';
      }
    }
  };

  // keyboard shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (disabled || animatingRef.current) return;
      if (e.key === 'ArrowRight') flyOut('right', onSuccess);
      if (e.key === 'ArrowLeft') flyOut('left', onSkip);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [disabled, onSuccess, onSkip]);

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Card */}
      <div
        ref={cardRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative cursor-grab active:cursor-grabbing"
        style={{
          willChange: 'transform, opacity',
          // Désactive toute sélection de texte (tous navigateurs)
          userSelect: 'none',
          WebkitUserSelect: 'none',
          MozUserSelect: 'none',
          msUserSelect: 'none',
          // Coupe les actions touch natives (scroll, zoom, highlight)
          touchAction: 'none',
          WebkitTapHighlightColor: 'transparent',
          // Désactive le callout iOS (long press menu)
          WebkitTouchCallout: 'none',
        } as React.CSSProperties}
      >
        {/* Success hint */}
        <div
          className="hint-success pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-3xl"
          style={{
            opacity: 0,
            background: 'linear-gradient(135deg, rgba(34,197,94,0.18) 0%, rgba(34,197,94,0.04) 100%)',
            border: '3px solid rgba(34,197,94,0.7)',
            transition: 'opacity 0.1s',
          }}
        >
          <span className="text-green-500 font-black text-5xl tracking-tight drop-shadow">✓</span>
        </div>

        {/* Skip hint */}
        <div
          className="hint-skip pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-3xl"
          style={{
            opacity: 0,
            background: 'linear-gradient(135deg, rgba(239,68,68,0.18) 0%, rgba(239,68,68,0.04) 100%)',
            border: '3px solid rgba(239,68,68,0.7)',
            transition: 'opacity 0.1s',
          }}
        >
          <span className="text-red-500 font-black text-5xl tracking-tight drop-shadow">✗</span>
        </div>

        {/* Card body */}
        <div
          className="bg-white rounded-3xl shadow-2xl flex flex-col items-center justify-center p-6 sm:p-10"
          style={{
            minHeight: 'min(56vh, 420px)',
            maxHeight: 'min(60vh, 460px)',
            width: '100%',
          }}
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-blue-600 bg-sky-50 px-4 py-1.5 rounded-full mb-6 sm:mb-8">
            Manche {round} · {roundName}
          </span>
          <h2
            className={`${wordSize(card.word)} font-black text-gray-900 text-center leading-tight px-2`}
            style={{ fontFamily: "'Georgia', serif", letterSpacing: '-0.02em' }}
          >
            {card.word}
          </h2>
          <p className="mt-4 text-sm font-semibold text-gray-600">
            {category.emoji} {category.label}
          </p>
          <p className="mt-6 sm:mt-8 text-gray-500 text-xs sm:text-sm font-medium tracking-wide">
            ← Passer &nbsp;&nbsp;|&nbsp;&nbsp; Trouvé →
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 justify-center">
        <button
          onClick={() => !disabled && flyOut('left', onSkip)}
          disabled={disabled}
          className="flex-1 max-w-[160px] bg-gradient-to-br from-red-500 to-red-600 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:shadow-xl active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ✗ Passer
        </button>
        <button
          onClick={() => !disabled && flyOut('right', onSuccess)}
          disabled={disabled}
          className="flex-1 max-w-[160px] bg-gradient-to-br from-green-500 to-green-600 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:shadow-xl active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ✓ Trouvé
        </button>
      </div>
    </div>
  );
}

// ─── GameScreen ───────────────────────────────────────────────────────────────

export default function GameScreen({ settings, initialState, onGameEnd, onQuit }: GameScreenProps) {
  // only changes between turns; the turn in progress lives in queue/found
  const [gameState, setGameState] = useState<GameState>(initialState);
  const [queue, setQueue] = useState<Card[]>(initialState.deck);
  const [found, setFound] = useState<Card[]>([]);
  const [showRecap, setShowRecap] = useState(false);
  // bumped on every swipe so the card remounts, even when the same one comes back
  const [swipes, setSwipes] = useState(0);
  useWakeLock();

  const [showPlayerModal, setShowPlayerModal] = useState(true);
  const [isNewRound, setIsNewRound] = useState(true);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(settings.timePerPlayer);
  const [isPlaying, setIsPlaying] = useState(false);
  // while the quit popup is open the countdown and timer are frozen
  const [confirmQuit, setConfirmQuit] = useState(false);

  const currentTeam = gameState.teams[gameState.currentTeamIndex];
  const currentPlayer = currentTeam.players[gameState.playerIdx[gameState.currentTeamIndex]];
  const currentCard = queue[0] as Card | undefined;

  // save at each turn start: a reload mid-turn replays that turn, so no half-counted points
  useEffect(() => {
    if (showPlayerModal) save(CURRENT_KEY, { settings, state: gameState });
  }, [showPlayerModal, gameState, settings]);

  // browser/phone back button: stay on /partie and ask before quitting
  useEffect(() => {
    const onBack = () => {
      history.pushState(null, '', '/partie');
      setConfirmQuit(true);
    };
    window.addEventListener('popstate', onBack);
    return () => window.removeEventListener('popstate', onBack);
  }, []);

  // ── Block body scroll while game is active ────────────────────────────────
  useEffect(() => {
    if (!isPlaying) {
      document.body.style.overflow = '';
      document.body.style.overscrollBehavior = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';
    return () => {
      document.body.style.overflow = '';
      document.body.style.overscrollBehavior = '';
    };
  }, [isPlaying]);

  // countdown
  useEffect(() => {
    if (countdown === null || confirmQuit) return;
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(t);
    } else {
      setCountdown(null);
      setIsPlaying(true);
    }
  }, [countdown, confirmQuit]);

  // timer + tick sound in last 10 seconds
  useEffect(() => {
    if (!isPlaying || confirmQuit) return;
    if (timeLeft > 0) {
      if (timeLeft <= 10) soundEngine.playTick();
      const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
      return () => clearTimeout(t);
    } else {
      soundEngine.playTimeUp();
      emitFx('timeup');
      finishTurn();
    }
  }, [isPlaying, timeLeft, confirmQuit]);

  const finishTurn = () => {
    setIsPlaying(false);
    setShowRecap(true);
  };

  const handleReady = () => {
    setShowPlayerModal(false);
    setCountdown(3);
  };

  const handleRecapConfirm = (confirmed: Card[]) => {
    const rejected = found.filter((c) => !confirmed.includes(c));
    const left = queue.filter((c) => !confirmed.includes(c));
    // the card seen last goes to the bottom so the next player doesn't start with it
    const rest = [...left.slice(1), ...left.slice(0, 1), ...rejected];
    const turn = endTurn(gameState, confirmed, rest);
    if (turn.gameOver) {
      onGameEnd(turn.state.teams, turn.state.roundScores);
      return;
    }
    setGameState(turn.state);
    setQueue(turn.state.deck);
    setFound([]);
    setTimeLeft(settings.timePerPlayer);
    setIsNewRound(turn.roundOver);
    setShowRecap(false);
    setShowPlayerModal(true);
  };

  const handleCardSuccess = () => {
    if (!isPlaying || confirmQuit || !currentCard) return;
    soundEngine.playSuccess(); // 🎵 arpège montant
    emitFx('confetti');
    setFound([...found, currentCard]);
    setQueue(queue.slice(1));
    setSwipes((n) => n + 1);
    if (queue.length === 1) finishTurn();
  };

  const handleCardSkip = () => {
    if (!isPlaying || confirmQuit) return;
    soundEngine.playSkip(); // 🎵 woosh descendant
    setQueue([...queue.slice(1), ...queue.slice(0, 1)]);
    setSwipes((n) => n + 1);
  };

  const getRoundName = (round: number) => getRound(round).short;

  const timerColor = timeLeft <= 10 ? '#ef4444' : timeLeft <= 20 ? '#f97316' : '#2563eb';
  const timerPct = timeLeft / settings.timePerPlayer;

  const renderBody = () => {
  // ── Round intro (rule reminder + who plays) ──
  if (showPlayerModal) {
    return (
      <RoundIntro
        roundInfo={getRound(gameState.currentRound)}
        totalRounds={LAST_ROUND}
        playerName={currentPlayer.name}
        teamName={currentTeam.name}
        teammates={currentTeam.players.filter((p) => p.id !== currentPlayer.id).map((p) => p.name)}
        cardsRemaining={gameState.deck.length}
        isNewRound={isNewRound}
        onReady={handleReady}
      />
    );
  }

  // ── End of turn ──
  if (showRecap) {
    return (
      <TurnRecap
        playerName={currentPlayer.name}
        found={found}
        lastCard={currentCard}
        teams={gameState.teams}
        currentTeamIndex={gameState.currentTeamIndex}
        onConfirm={handleRecapConfirm}
      />
    );
  }

  // ── Countdown ──
  if (countdown !== null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-9xl font-bold animate-pulse">{countdown}</div>
      </div>
    );
  }

  // ── Game ──
  return (
    <div
      className="min-h-screen p-3 sm:p-4 pt-14 sm:pt-14 flex flex-col"
      style={{ overscrollBehavior: 'none', touchAction: 'none' }}
    >
      <div className="max-w-2xl mx-auto w-full flex flex-col flex-1 gap-3 sm:gap-4">

        {/* Header */}
        <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg px-4 sm:px-5 py-3">
          <div className="flex justify-between items-center mb-3">
            {/* Player */}
            <div className="flex items-center gap-2 min-w-0">
              <Users className="text-blue-500 shrink-0" size={18} />
              <div className="min-w-0">
                <p className="text-xs text-gray-500 leading-none truncate">{currentTeam.name}</p>
                <p className="font-bold text-gray-800 leading-tight truncate">{currentPlayer.name}</p>
              </div>
            </div>

            {/* Timer + score */}
            <div className="flex items-center gap-4 sm:gap-5 shrink-0">
              <div className="flex items-center gap-1.5">
                <Timer size={18} style={{ color: timerColor }} />
                <span
                  className="text-xl sm:text-2xl font-black tabular-nums"
                  style={{ color: timerColor, transition: 'color 0.3s' }}
                >
                  {timeLeft}s
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Trophy className="text-yellow-400" size={18} />
                <span className="text-xl sm:text-2xl font-black text-gray-800 tabular-nums">{found.length}</span>
              </div>
            </div>
          </div>

          {/* Timer bar */}
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-3">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-linear"
              style={{ width: `${timerPct * 100}%`, background: timerColor }}
            />
          </div>

          {/* Team scores */}
          <div className="flex gap-2">
            {gameState.teams.map((team, index) => (
              <div
                key={team.id}
                className="flex-1 text-center py-1 rounded-xl text-xs font-semibold transition-all truncate px-1"
                style={
                  index === gameState.currentTeamIndex
                    ? { background: 'linear-gradient(135deg,#facc15,#38bdf8,#2563eb)', color: '#fff' }
                    : { background: '#f3f4f6', color: '#6b7280' }
                }
              >
                {team.name}: {team.score + (index === gameState.currentTeamIndex ? found.length : 0)}
              </div>
            ))}
          </div>
        </div>

        {/* Card area */}
        <div className="flex-1 flex flex-col items-center justify-center">
          {currentCard ? (
            <div className="w-full max-w-sm mx-auto">
              <SwipeCard
                key={swipes}
                card={currentCard}
                round={gameState.currentRound}
                roundName={getRoundName(gameState.currentRound)}
                onSuccess={handleCardSuccess}
                onSkip={handleCardSkip}
                disabled={!isPlaying || confirmQuit}
              />
            </div>
          ) : (
            <div className="text-white text-center text-2xl font-bold">Plus de cartes !</div>
          )}
        </div>

        {/* Footer info */}
        <div className="text-center text-white font-medium text-xs sm:text-sm pb-2">
          {queue.length} carte{queue.length > 1 ? 's' : ''} restante{queue.length > 1 ? 's' : ''}
          <span className="hidden md:inline">
            &nbsp;·&nbsp;
            <kbd className="bg-white/20 px-1.5 py-0.5 rounded text-xs">←→</kbd> clavier aussi
          </span>
        </div>
      </div>
    </div>
  );
  };

  return (
    <>
      <button
        onClick={() => setConfirmQuit(true)}
        aria-label="Quitter la partie"
        className="fixed top-3 left-3 z-40 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center text-gray-600 hover:text-red-500 active:scale-95 transition-all"
      >
        <X size={22} />
      </button>

      {confirmQuit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ backgroundColor: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
          onClick={() => setConfirmQuit(false)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="quit-title"
            className="sheet-up bg-white rounded-3xl shadow-2xl p-6 w-full max-w-sm text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-5xl mb-3">⏸️</div>
            <h2 id="quit-title" className="text-xl font-black text-gray-800 mb-2">
              Êtes-vous sûr de vouloir quitter la partie ?
            </h2>
            <p className="text-sm text-gray-500 mb-6">Les scores de cette partie seront perdus.</p>
            <div className="flex gap-3">
              <button
                autoFocus
                onClick={() => setConfirmQuit(false)}
                className="flex-1 py-3 rounded-2xl font-bold bg-gray-100 text-gray-700 active:scale-95 transition-transform"
              >
                Annuler
              </button>
              <button
                onClick={onQuit}
                className="flex-1 py-3 rounded-2xl font-bold bg-gradient-to-r from-red-500 to-red-600 text-white active:scale-95 transition-transform"
              >
                Quitter
              </button>
            </div>
          </div>
        </div>
      )}

      {renderBody()}
    </>
  );
}
