import { CategoryId, Difficulty } from '../../types/game';
import { ALL_CATEGORY_IDS, CATEGORIES, cardsFor } from '../../data/cards';
import { CARD_CHOICES, TIME_CHOICES } from '../../game/storage';

const DIFFICULTIES: { value: Difficulty; label: string; emoji: string }[] = [
  { value: 'facile', label: 'Facile', emoji: '🙂' },
  { value: 'moyen', label: 'Moyen', emoji: '😎' },
  { value: 'difficile', label: 'Difficile', emoji: '🔥' },
];

function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; content: React.ReactNode }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-2 p-1.5 bg-white/60 rounded-2xl">
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <button
            key={String(o.value)}
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(o.value)}
            className={`flex-1 py-3 short:py-2 px-2 rounded-xl font-bold transition-all duration-200 ${
              selected
                ? 'bg-gradient-to-r from-sky-400 to-blue-600 text-white shadow-lg scale-[1.03]'
                : 'text-gray-600 hover:bg-white'
            }`}
          >
            {o.content}
          </button>
        );
      })}
    </div>
  );
}

export function DifficultyPicker({ value, onChange }: { value: Difficulty; onChange: (d: Difficulty) => void }) {
  return (
    <Segmented
      label="Difficulté"
      value={value}
      onChange={onChange}
      options={DIFFICULTIES.map((d) => ({
        value: d.value,
        content: (
          <span className="flex flex-col items-center leading-tight">
            <span className="text-xl">{d.emoji}</span>
            <span className="text-sm">{d.label}</span>
          </span>
        ),
      }))}
    />
  );
}

export function TimePicker({ value, onChange }: { value: number; onChange: (t: number) => void }) {
  return (
    <Segmented
      label="Temps par tour"
      value={value}
      onChange={onChange}
      options={TIME_CHOICES.map((t) => ({ value: t, content: `${t}s` }))}
    />
  );
}

export function CardCountPicker({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <Segmented
      label="Nombre de cartes"
      value={value}
      onChange={onChange}
      options={CARD_CHOICES.map((n) => ({ value: n, content: n }))}
    />
  );
}

export function CategoryPicker({
  value,
  onChange,
  difficulty,
  cardCount,
}: {
  value: CategoryId[];
  onChange: (c: CategoryId[]) => void;
  difficulty: Difficulty;
  cardCount: number;
}) {
  const all = value.length === ALL_CATEGORY_IDS.length;
  const available = cardsFor(difficulty, value).length;

  // from "everything", tapping a theme means "only this one"; never leave the selection empty
  const toggle = (id: CategoryId) => {
    if (all) return onChange([id]);
    const next = value.includes(id) ? value.filter((c) => c !== id) : [...value, id];
    onChange(next.length ? next : ALL_CATEGORY_IDS);
  };

  const chip = (selected: boolean) =>
    `px-3 py-2.5 rounded-full text-sm font-bold transition-colors active:scale-95 ${
      selected ? 'bg-blue-600 text-white shadow' : 'bg-white/80 text-gray-700 hover:bg-white'
    }`;

  return (
    <div>
      <div role="group" aria-label="Thèmes" className="flex flex-wrap gap-2">
        <button aria-pressed={all} onClick={() => onChange(ALL_CATEGORY_IDS)} className={chip(all)}>
          🎲 Tout mélanger
        </button>
        {CATEGORIES.map((c) => {
          const selected = !all && value.includes(c.id);
          return (
            <button key={c.id} aria-pressed={selected} onClick={() => toggle(c.id)} className={chip(selected)}>
              {c.emoji} {c.label}
            </button>
          );
        })}
      </div>
      {available < cardCount && (
        <p role="status" className="mt-3 text-sm font-semibold text-amber-900 bg-amber-100 rounded-xl px-3 py-2">
          Seulement {available} cartes avec ces thèmes : la partie se jouera avec {available} cartes.
        </p>
      )}
    </div>
  );
}
