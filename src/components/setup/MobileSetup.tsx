import { useLayoutEffect, useRef, useState } from 'react';
import { Users, Play, Settings, BookOpen, Clock, Layers, Shapes, Pencil } from 'lucide-react';
import { SetupProps } from '../SetupScreen';
import TeamsEditor from './TeamsEditor';
import SoundSettings from './SoundSettings';
import { CardCountPicker, CategoryPicker, DifficultyPicker, TimePicker } from './Pickers';
import { EraseDataButton, LegalLinks } from '../Legal';
import RulesModal from '../RulesModal';
import { canStart, playerLabels } from '../../game/teams';
import { CATEGORIES, cardsFor } from '../../data/cards';

const TABS = [
  { label: 'Équipes', icon: Users },
  { label: 'Jouer', icon: Play },
  { label: 'Paramètres', icon: Settings },
];

function PanelTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl font-black text-white drop-shadow mb-4">{children}</h2>;
}

export default function MobileSetup(props: SetupProps) {
  const {
    teams,
    setTeams,
    difficulty,
    setDifficulty,
    timePerPlayer,
    setTimePerPlayer,
    cardCount,
    setCardCount,
    categories,
    setCategories,
    appSettings,
    setAppSettings,
    onPlay,
    recentNames,
    onOpenPage,
    onEraseData,
  } = props;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(1);
  const [showRules, setShowRules] = useState(false);
  const ready = canStart(teams);
  const themes =
    categories.length === CATEGORIES.length
      ? 'Tous les thèmes'
      : CATEGORIES.filter((c) => categories.includes(c.id)).map((c) => c.emoji).join(' ');
  const cards = Math.min(cardCount, cardsFor(difficulty, categories).length);
  const labels = playerLabels(teams);
  const unnamed = teams.every((t) => t.players.every((p) => !p.name.trim()));

  // open on the main menu (middle panel)
  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (el) el.scrollLeft = el.clientWidth;
  }, []);

  const goTo = (i: number) => {
    const el = scrollerRef.current;
    el?.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };

  const onScroll = () => {
    const el = scrollerRef.current;
    if (el) setTab(Math.round(el.scrollLeft / el.clientWidth));
  };

  const panel = 'w-full shrink-0 snap-center overflow-y-auto overscroll-contain px-4 pt-6 pb-6 short:pt-4 short:pb-4';

  return (
    <div className="h-full flex flex-col">
      {showRules && <RulesModal onClose={() => setShowRules(false)} />}

      <div
        ref={scrollerRef}
        onScroll={onScroll}
        className="flex-1 min-h-0 flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
      >
        {/* ── Partie ─────────────────────────────────────────── */}
        <section className={panel} aria-label="Réglages de la partie">
          <PanelTitle>Équipes</PanelTitle>
          <TeamsEditor teams={teams} setTeams={setTeams} recentNames={recentNames} />
          <h3 className="flex items-center gap-2 text-lg font-bold text-white drop-shadow mt-6 mb-3">
            <Clock size={20} /> Temps par tour
          </h3>
          <TimePicker value={timePerPlayer} onChange={setTimePerPlayer} />
          <h3 className="flex items-center gap-2 text-lg font-bold text-white drop-shadow mt-6 mb-3">
            <Layers size={20} /> Nombre de cartes
          </h3>
          <CardCountPicker value={cardCount} onChange={setCardCount} />
          <h3 className="flex items-center gap-2 text-lg font-bold text-white drop-shadow mt-6 mb-3">
            <Shapes size={20} /> Thèmes
          </h3>
          <CategoryPicker value={categories} onChange={setCategories} difficulty={difficulty} cardCount={cardCount} />
        </section>

        {/* ── Menu principal ─────────────────────────────────── */}
        <section className={`${panel} flex flex-col items-center gap-5 short:gap-2.5 text-center`} aria-label="Menu principal">
          <h1 aria-label="Blablamime" className="title-pop shrink-0 text-6xl short:text-4xl font-black leading-none">
            <span className="block short:inline text-yellow-300 title-stroke">Blabla</span>
            <span className="block short:inline text-white title-stroke">mime</span>
          </h1>

          <button
            onClick={() => goTo(0)}
            className="shrink-0 w-full max-w-sm bg-white/90 rounded-2xl px-4 py-3 short:py-2 text-left shadow-lg active:scale-[0.98] transition-transform"
          >
            <span className="flex items-center justify-between gap-2 mb-1 font-bold text-gray-800">
              {unnamed ? 'Qui joue ?' : `${labels.size} joueurs`}
              <span className="flex items-center gap-1 text-sm text-blue-700">
                <Pencil size={14} /> {unnamed ? 'Ajouter les prénoms' : 'Modifier'}
              </span>
            </span>
            <span className={`grid gap-x-3 ${teams.length > 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
              {teams.map((t) => (
                <span key={t.id} className="block truncate text-sm text-gray-700">
                  <strong>{t.name} :</strong> {t.players.map((p) => labels.get(p.id)).join(', ') || 'personne'}
                </span>
              ))}
            </span>
            <span className="block truncate text-xs text-gray-600 mt-1">
              {timePerPlayer} s par tour · {cards} cartes · {themes}
            </span>
          </button>

          <div className="shrink-0 w-full max-w-sm">
            <p className="text-white font-bold mb-2 drop-shadow short:sr-only">Difficulté</p>
            <DifficultyPicker value={difficulty} onChange={setDifficulty} />
          </div>

          {/* takes whatever height is left, so the menu fits any phone */}
          <div className="flex-1 min-h-[5.5rem] w-full flex items-center justify-center">
            <button
              onClick={onPlay}
              disabled={!ready}
              className="play-pulse h-full max-h-44 aspect-square rounded-full bg-gradient-to-br from-yellow-300 via-yellow-400 to-orange-400 text-blue-800 font-black text-3xl short:text-xl shadow-[0_12px_40px_rgba(37,99,235,0.5)] border-8 border-white/80 active:scale-95 transition-transform disabled:opacity-50 disabled:animate-none flex flex-col items-center justify-center"
            >
              <Play className="w-12 h-12 short:w-8 short:h-8" fill="currentColor" />
              Jouer
            </button>
          </div>
          {!ready && (
            <button onClick={() => goTo(0)} className="shrink-0 text-white underline font-semibold drop-shadow">
              Ajoute des joueurs dans l'onglet Équipes
            </button>
          )}

          <button
            onClick={() => setShowRules(true)}
            className="shrink-0 flex items-center gap-2 bg-white/90 text-blue-700 px-5 py-3 short:py-2 rounded-full font-bold shadow-lg active:scale-95 transition-transform"
          >
            <BookOpen size={20} /> Règles du jeu
          </button>
          <LegalLinks onOpen={onOpenPage} className="shrink-0 w-fit mx-auto px-3 rounded-full bg-white/90 text-blue-700" />
        </section>

        {/* ── Paramètres ─────────────────────────────────────── */}
        <section className={panel} aria-label="Paramètres">
          <PanelTitle>Paramètres</PanelTitle>
          <SoundSettings settings={appSettings} onChange={setAppSettings} />
          <div className="mt-2.5">
            <EraseDataButton onErase={onEraseData} />
          </div>
          <LegalLinks onOpen={onOpenPage} className="mt-4 w-fit mx-auto px-3 rounded-full bg-white/90 text-blue-700" />
        </section>
      </div>

      <nav
        className="relative shrink-0 z-20 bg-white/95 backdrop-blur border-t border-gray-200 flex"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {TABS.map(({ label, icon: Icon }, i) => (
          <button
            key={label}
            onClick={() => goTo(i)}
            aria-current={tab === i ? 'page' : undefined}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 text-xs font-bold transition-colors ${
              tab === i ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <span
              className={`p-1.5 rounded-full transition-all ${
                tab === i ? 'bg-gradient-to-br from-yellow-300 to-sky-300 scale-110' : ''
              }`}
            >
              <Icon size={22} />
            </span>
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
