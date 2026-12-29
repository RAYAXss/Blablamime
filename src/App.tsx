import { lazy, Suspense, useEffect, useState } from 'react';
import SetupScreen from './components/SetupScreen';
import GameScreen from './components/GameScreen';
import ResultsScreen from './components/ResultsScreen';
import { LEGAL_PATHS, LegalPage, LegalScreen } from './components/Legal';
import { AppSettings, GameSettings, GameState, Team } from './types/game';
import {
  APP_KEY,
  CURRENT_KEY,
  SEEN_KEY,
  DEFAULT_APP_SETTINGS,
  GAME_KEY,
  GameSetup,
  isAppSettings,
  isGameSetup,
  isSavedGame,
  isWordList,
  load,
  PLAYERS_KEY,
  clearAll,
  rememberNames,
  remove,
  save,
  SavedGame,
  StoredSetup,
} from './game/storage';
import { defaultTeams, playerLabels } from './game/teams';
import { FUN_NAMES } from './data/funNames';
import { markSeen, newGame } from './game/deck';
import { ALL_CATEGORY_IDS } from './data/cards';
import { soundEngine } from './game/sound';

// three.js is ~150 kB gzipped: load it after the UI is up
const Background = lazy(() => import('./three/Background'));

type Screen = 'setup' | 'game' | 'results' | LegalPage;

const PATHS: Record<Screen, string> = { setup: '/', game: '/partie', results: '/resultats', ...LEGAL_PATHS };

// legal pages have real addresses; the other screens need in-memory state
const screenFromPath = (): Screen =>
  (Object.keys(LEGAL_PATHS) as LegalPage[]).find((p) => LEGAL_PATHS[p] === location.pathname) ?? 'setup';

const DEFAULT_SETUP: GameSetup = {
  teams: defaultTeams(),
  difficulty: 'moyen',
  timePerPlayer: 30,
  cardCount: 40,
  categories: ALL_CATEGORY_IDS,
};

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(screenFromPath);
  const [setup, setSetup] = useState<GameSetup>(() => {
    const stored = load(GAME_KEY, null, (v): v is StoredSetup | null => isGameSetup(v));
    return stored ? { ...DEFAULT_SETUP, ...stored } : DEFAULT_SETUP;
  });
  const [recentNames, setRecentNames] = useState<string[]>(() => load(PLAYERS_KEY, [], isWordList));
  const [appSettings, setAppSettings] = useState<AppSettings>(() =>
    load(APP_KEY, DEFAULT_APP_SETTINGS, isAppSettings)
  );
  const [gameSettings, setGameSettings] = useState<GameSettings | null>(null);
  const [initialState, setInitialState] = useState<GameState | null>(null);
  const [finalTeams, setFinalTeams] = useState<Team[]>([]);
  const [roundScores, setRoundScores] = useState<number[][]>([]);
  // unfinished game found at startup: offer to resume it from the menu
  const [resume, setResume] = useState<SavedGame | null>(() => load<SavedGame | null>(CURRENT_KEY, null, isSavedGame));

  // push only when entering a game, so Back from results/menu never lands on a dead /partie
  const go = (screen: Screen, push = false) => {
    history[push ? 'pushState' : 'replaceState'](null, '', PATHS[screen]);
    setCurrentScreen(screen);
  };

  // a fresh load starts on the menu, unless a legal page was asked for
  useEffect(() => {
    if (currentScreen === 'setup' && location.pathname !== '/') history.replaceState(null, '', '/');
  }, [currentScreen]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentScreen]);

  // Back outside a game returns to the menu (GameScreen handles Back itself)
  useEffect(() => {
    if (currentScreen === 'game') return;
    const onBack = () => go(screenFromPath());
    window.addEventListener('popstate', onBack);
    return () => window.removeEventListener('popstate', onBack);
  }, [currentScreen]);

  // untouched defaults are not stored, so the device stays empty after "Effacer mes données"
  useEffect(() => {
    if (setup !== DEFAULT_SETUP) save(GAME_KEY, setup);
  }, [setup]);
  useEffect(() => {
    if (appSettings !== DEFAULT_APP_SETTINGS) save(APP_KEY, appSettings);
    soundEngine.setSettings(appSettings);
  }, [appSettings]);

  const handleStartGame = () => {
    const labels = playerLabels(setup.teams);
    const startTeams = setup.teams.map((t) => ({
      ...t,
      score: 0,
      players: t.players.map((p) => ({ ...p, name: labels.get(p.id) ?? '' })),
    }));
    const settings = { difficulty: setup.difficulty, timePerPlayer: setup.timePerPlayer };
    const seen = load(SEEN_KEY, [], isWordList);
    const state = newGame(startTeams, settings, setup.cardCount, setup.categories, seen);
    save(SEEN_KEY, markSeen(seen, state.deck));
    const typed = setup.teams.flatMap((t) => t.players.map((p) => p.name.trim())).filter((n) => n && !FUN_NAMES.includes(n));
    const names = rememberNames(recentNames, typed);
    if (names.length) save(PLAYERS_KEY, names);
    setRecentNames(names);
    setGameSettings(settings);
    setInitialState(state);
    setResume(null);
    go('game', true);
  };

  const handleGameEnd = (endTeams: Team[], scores: number[][]) => {
    setFinalTeams(endTeams);
    setRoundScores(scores);
    remove(CURRENT_KEY);
    go('results');
  };

  const handleBackToMenu = () => {
    remove(CURRENT_KEY);
    go('setup');
    setGameSettings(null);
    setInitialState(null);
    setFinalTeams([]);
    setRoundScores([]);
  };

  const handleResume = () => {
    if (!resume) return;
    setGameSettings(resume.settings);
    setInitialState(resume.state);
    setResume(null);
    go('game', true);
  };

  const handleDiscard = () => {
    remove(CURRENT_KEY);
    setResume(null);
  };

  const handleErase = () => {
    clearAll();
    setSetup(DEFAULT_SETUP);
    setAppSettings(DEFAULT_APP_SETTINGS);
    setRecentNames([]);
    setResume(null);
  };

  return (
    <>
      <Suspense fallback={null}>
        <Background mode={currentScreen === 'game' ? 'game' : 'menu'} enabled={appSettings.animations} />
      </Suspense>
      <div className="relative z-10">
        {currentScreen === 'setup' && (
          <SetupScreen
            teams={setup.teams}
            setTeams={(t) => setSetup((s) => ({ ...s, teams: t }))}
            difficulty={setup.difficulty}
            setDifficulty={(difficulty) => setSetup((s) => ({ ...s, difficulty }))}
            timePerPlayer={setup.timePerPlayer}
            setTimePerPlayer={(timePerPlayer) => setSetup((s) => ({ ...s, timePerPlayer }))}
            appSettings={appSettings}
            setAppSettings={setAppSettings}
            cardCount={setup.cardCount}
            setCardCount={(cardCount) => setSetup((s) => ({ ...s, cardCount }))}
            categories={setup.categories}
            setCategories={(categories) => setSetup((s) => ({ ...s, categories }))}
            onPlay={handleStartGame}
            recentNames={recentNames}
            onOpenPage={(page) => go(page, true)}
            onEraseData={handleErase}
          />
        )}
        {(currentScreen === 'legal' || currentScreen === 'privacy') && (
          <LegalScreen
            page={currentScreen}
            onOpen={(page) => go(page, true)}
            onBack={() => go('setup')}
            onErase={handleErase}
          />
        )}
        {currentScreen === 'game' && gameSettings && initialState && (
          <GameScreen
            settings={gameSettings}
            initialState={initialState}
            onGameEnd={handleGameEnd}
            onQuit={handleBackToMenu}
          />
        )}
        {currentScreen === 'setup' && resume && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ backgroundColor: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
          >
            <div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="resume-title"
              className="sheet-up bg-white rounded-3xl shadow-2xl p-6 w-full max-w-sm text-center"
            >
              <div className="text-5xl mb-3">⏯️</div>
              <h2 id="resume-title" className="text-xl font-black text-gray-800 mb-2">
                Voulez-vous reprendre la partie en cours ?
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Manche {resume.state.currentRound}/3 · {resume.state.teams.map((t) => `${t.name} ${t.score}`).join(' · ')}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleDiscard}
                  className="flex-1 py-3 rounded-2xl font-bold bg-gray-100 text-gray-700 active:scale-95 transition-transform"
                >
                  Nouvelle partie
                </button>
                <button
                  autoFocus
                  onClick={handleResume}
                  className="flex-1 py-3 rounded-2xl font-bold bg-gradient-to-r from-sky-400 to-blue-600 text-white active:scale-95 transition-transform"
                >
                  Reprendre
                </button>
              </div>
            </div>
          </div>
        )}
        {currentScreen === 'results' && (
          <ResultsScreen
            teams={finalTeams}
            roundScores={roundScores}
            onReplay={handleStartGame}
            onBackToMenu={handleBackToMenu}
          />
        )}
      </div>
    </>
  );
}

export default App;
