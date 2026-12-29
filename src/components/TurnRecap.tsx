import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { Card, Team } from '../types/game';

interface TurnRecapProps {
  playerName: string;
  found: Card[];
  /** Card still on screen when the time ran out */
  lastCard?: Card;
  teams: Team[];
  currentTeamIndex: number;
  onConfirm: (found: Card[]) => void;
}

/** End of turn: check the words and fix a wrong swipe before the points are counted. */
export default function TurnRecap({ playerName, found, lastCard, teams, currentTeamIndex, onConfirm }: TurnRecapProps) {
  const cards = lastCard ? [...found, lastCard] : found;
  const [kept, setKept] = useState(() => new Set(found.map((c) => c.word)));
  // the button sits where "Trouvé" was: ignore taps meant for the last card
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setArmed(true), 700);
    return () => clearTimeout(t);
  }, []);

  const toggle = (word: string) =>
    setKept((prev) => {
      const next = new Set(prev);
      if (!next.delete(word)) next.add(word);
      return next;
    });

  const points = kept.size;

  return (
    <div className="h-full flex items-center justify-center p-4 pt-16 short:pt-14">
      <div className="w-full max-w-md max-h-full flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden animate-rise-in">
        <div className="bg-gradient-to-br from-sky-400 to-blue-600 shrink-0 p-5 short:p-3 text-white text-center">
          <p className="font-semibold">{lastCard ? 'Temps écoulé !' : 'Plus aucune carte !'}</p>
          <h2 className="text-3xl font-black mt-1">
            +{points} point{points > 1 ? 's' : ''}
          </h2>
          <p className="text-sm mt-1 truncate">{playerName}</p>
        </div>

        <div className="p-5 short:p-4 flex-1 min-h-0 flex flex-col">
          <p className="text-sm text-gray-600 text-center mb-3">Une erreur ? Touche un mot pour le corriger.</p>
          <ul className="flex flex-wrap content-start justify-center gap-2 min-h-0 overflow-y-auto overscroll-contain mb-4">
            {cards.map((c) => {
              const ok = kept.has(c.word);
              return (
                <li key={c.word} className="max-w-full">
                  <button
                    role="checkbox"
                    aria-checked={ok}
                    onClick={() => toggle(c.word)}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-bold transition-colors ${
                      ok ? 'bg-green-50 text-green-900' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    <span className="flex-1 min-w-0 break-words">{c.word}</span>
                    {ok ? <Check className="text-green-600 shrink-0" size={16} /> : <X className="text-gray-500 shrink-0" size={16} />}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-gray-600 mb-4">
            {teams.map((t, i) => (
              <span key={t.id} className={i === currentTeamIndex ? 'font-black text-blue-700' : 'font-semibold'}>
                {t.name} : {t.score + (i === currentTeamIndex ? points : 0)}
              </span>
            ))}
          </div>

          <button
            onClick={() => onConfirm(cards.filter((c) => kept.has(c.word)))}
            disabled={!armed}
            className="shrink-0 w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-blue-700 active:scale-[0.98] transition-all disabled:opacity-60"
          >
            Valider <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
