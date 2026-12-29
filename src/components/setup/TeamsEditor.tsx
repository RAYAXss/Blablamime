import { useEffect, useRef, useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCenter,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Plus, Shuffle, X, ArrowRightLeft, UserPlus, Dices } from 'lucide-react';
import { Player, Team } from '../../types/game';
import {
  MAX_TEAMS,
  MIN_TEAMS,
  MAX_NAME,
  addNames,
  addSeat,
  fillBlanks,
  playerLabels,
  addTeam,
  movePlayer,
  removePlayer,
  removeTeam,
  renamePlayer,
  shuffleTeams,
} from '../../game/teams';
import { FUN_NAMES } from '../../data/funNames';

const TEAM_COLORS = ['#facc15', '#38bdf8', '#2563eb', '#f97316'];

interface TeamsEditorProps {
  teams: Team[];
  setTeams: (teams: Team[]) => void;
  recentNames: string[];
}

const pid = (id: number) => `p-${id}`;
const tid = (id: number) => `team-${id}`;

/** "Suivant" on the keyboard jumps to the next name; after the last one it closes the keyboard. */
function focusNext(input: HTMLInputElement) {
  const all = [...(input.closest('[data-teams]')?.querySelectorAll<HTMLInputElement>('input[data-player]') ?? [])];
  const next = all[all.indexOf(input) + 1];
  if (next) next.focus();
  else input.blur();
}

function PlayerChip({
  player,
  label,
  color,
  teams,
  setTeams,
}: {
  player: Player;
  label: string; // typed name, or "Joueur N" for an empty seat
  color: string;
  teams: Team[];
  setTeams: (t: Team[]) => void;
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id: pid(player.id) });
  const nextTeam = (player.teamId + 1) % teams.length;

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition, borderLeftColor: color }}
      className={`flex items-center gap-1 bg-white rounded-xl border border-gray-200 border-l-4 pl-1 pr-1 py-1 ${
        isDragging ? 'opacity-40' : ''
      } shadow-sm`}
    >
      <button
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        aria-label={`Glisser ${label}`}
        className="p-2 text-gray-400 cursor-grab active:cursor-grabbing"
        style={{ touchAction: 'none' }}
      >
        <GripVertical size={18} />
      </button>
      <input
        value={player.name}
        onChange={(e) => setTeams(renamePlayer(teams, player.id, e.target.value))}
        onKeyDown={(e) => e.key === 'Enter' && focusNext(e.currentTarget)}
        placeholder={label}
        maxLength={MAX_NAME}
        enterKeyHint="next"
        autoComplete="off"
        autoCapitalize="words"
        data-player={player.id}
        aria-label={`Prénom de ${label}`}
        className="flex-1 min-w-0 bg-transparent px-1 py-1 text-base font-medium text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-sky-50 rounded"
      />
      <button
        onClick={() => setTeams(movePlayer(teams, player.id, nextTeam))}
        aria-label={`Déplacer ${label} vers Équipe ${nextTeam + 1}`}
        title={`Vers Équipe ${nextTeam + 1}`}
        className="p-2 text-sky-500 hover:bg-sky-50 rounded-lg"
      >
        <ArrowRightLeft size={16} />
      </button>
      <button
        onClick={() => setTeams(removePlayer(teams, player.id))}
        aria-label={`Retirer ${label}`}
        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg"
      >
        <X size={16} />
      </button>
    </li>
  );
}

function TeamColumn({
  team,
  teams,
  setTeams,
  labels,
  onAddSeat,
}: {
  team: Team;
  teams: Team[];
  setTeams: (t: Team[]) => void;
  labels: Map<number, string>;
  onAddSeat: () => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: tid(team.id) });
  const color = TEAM_COLORS[team.id % TEAM_COLORS.length];
  return (
    <div
      ref={setNodeRef}
      className={`rounded-2xl p-3 border-2 transition-colors ${
        isOver ? 'border-sky-400 bg-sky-50/80' : 'border-transparent bg-white/70'
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-gray-800 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full" style={{ background: color }} />
          {team.name}
          <span className="text-xs font-medium text-gray-500">({team.players.length})</span>
        </h3>
        {teams.length > MIN_TEAMS && (
          <button
            onClick={() => setTeams(removeTeam(teams, team.id))}
            aria-label={`Supprimer ${team.name}`}
            className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg"
          >
            <X size={16} />
          </button>
        )}
      </div>
      <SortableContext items={team.players.map((p) => pid(p.id))} strategy={verticalListSortingStrategy}>
        <ul className="space-y-1.5 min-h-[44px]">
          {team.players.map((p) => (
            <PlayerChip key={p.id} player={p} label={labels.get(p.id) ?? ''} color={color} teams={teams} setTeams={setTeams} />
          ))}
          {team.players.length === 0 && (
            <li className="text-sm text-gray-600 italic text-center py-2.5 border-2 border-dashed border-gray-200 rounded-xl">
              Glisse un joueur ici
            </li>
          )}
        </ul>
      </SortableContext>
      <button
        onClick={onAddSeat}
        className="mt-1.5 w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-bold text-blue-700 hover:bg-white active:scale-95 transition-transform"
      >
        <Plus size={16} /> Ajouter un joueur
      </button>
      {team.players.length === 1 && (
        <p role="status" className="mt-1 text-sm text-amber-900 bg-amber-100 rounded-xl px-3 py-2">
          Il faut être au moins 2 : une personne fait deviner, l'autre cherche.
        </p>
      )}
    </div>
  );
}

export default function TeamsEditor({ teams, setTeams, recentNames }: TeamsEditorProps) {
  const [newName, setNewName] = useState('');
  const [activeId, setActiveId] = useState<number | null>(null);
  const [focusId, setFocusId] = useState<number | null>(null); // seat just added
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const allPlayers = teams.flatMap((t) => t.players);
  const labels = playerLabels(teams);
  const hasBlanks = allPlayers.some((p) => !p.name.trim());
  const playing = new Set(allPlayers.map((p) => p.name.trim().toLowerCase()));
  const suggestions = recentNames.filter((n) => !playing.has(n.toLowerCase()));
  const active = allPlayers.find((p) => p.id === activeId);

  const submit = () => {
    inputRef.current?.focus();
    if (!newName.trim()) return;
    setTeams(addNames(teams, newName));
    setNewName('');
  };

  // a list copied from a chat or a note has one name per line, which <input> would glue together
  const onPaste = (e: React.ClipboardEvent) => {
    const text = e.clipboardData.getData('text');
    if (!/[\n\r]/.test(text.trim())) return;
    e.preventDefault();
    setTeams(addNames(teams, `${newName}\n${text}`));
    setNewName('');
  };

  const addEmptySeat = (teamId: number) => {
    const next = addSeat(teams, teamId);
    setTeams(next);
    setFocusId(next[teamId].players[next[teamId].players.length - 1].id);
  };

  useEffect(() => {
    if (focusId === null) return;
    rootRef.current?.querySelector<HTMLInputElement>(`input[data-player="${focusId}"]`)?.focus();
    setFocusId(null);
  }, [focusId]);

  const onDragStart = (e: DragStartEvent) => setActiveId(Number(String(e.active.id).slice(2)));

  const onDragEnd = ({ active: a, over }: DragEndEvent) => {
    setActiveId(null);
    if (!over) return;
    const playerId = Number(String(a.id).slice(2));
    const overId = String(over.id);
    if (overId.startsWith('team-')) {
      setTeams(movePlayer(teams, playerId, Number(overId.slice(5))));
      return;
    }
    const target = allPlayers.find((p) => pid(p.id) === overId);
    if (!target || target.id === playerId) return;
    const team = teams[target.teamId];
    // same semantics as arrayMove: the dragged player takes the target's slot
    const index = team.players.findIndex((p) => p.id === target.id);
    setTeams(movePlayer(teams, playerId, target.teamId, index));
  };

  return (
    <div ref={rootRef} data-teams className="space-y-3">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          onPaste={onPaste}
          autoComplete="off"
          autoCapitalize="words"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Léa, Tom, Inès…"
          aria-label="Prénoms à ajouter, séparés par des virgules"
          enterKeyHint="done"
          className="flex-1 min-w-0 px-4 py-3 rounded-xl border border-gray-200 bg-white text-base focus:ring-2 focus:ring-sky-400 focus:outline-none"
        />
        <button
          onClick={submit}
          aria-label="Ajouter les joueurs"
          className="px-4 rounded-xl bg-gradient-to-r from-yellow-400 to-sky-400 text-white font-bold active:scale-95 transition-transform"
        >
          <UserPlus size={22} />
        </button>
      </div>

      {suggestions.length > 0 && (
        <div role="group" aria-label="Joueurs récents" className="flex flex-wrap gap-2">
          {suggestions.map((n) => (
            <button
              key={n}
              onClick={() => setTeams(addNames(teams, n))}
              className="px-3 py-2 rounded-full bg-white/90 text-sm font-bold text-gray-800 shadow-sm active:scale-95 transition-transform"
            >
              + {n}
            </button>
          ))}
        </div>
      )}

      {hasBlanks && (
        <button
          onClick={() => setTeams(fillBlanks(teams, FUN_NAMES))}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-yellow-300 font-semibold text-blue-900 active:scale-95 transition-transform"
        >
          <Dices size={18} /> Remplir avec des surnoms rigolos
        </button>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => setTeams(shuffleTeams(teams))}
          disabled={allPlayers.length < 2}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/80 border border-gray-200 font-semibold text-gray-700 active:scale-95 transition-transform disabled:opacity-40"
        >
          <Shuffle size={18} /> Mélanger
        </button>
        <button
          onClick={() => setTeams(addTeam(teams))}
          disabled={teams.length >= MAX_TEAMS}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/80 border border-gray-200 font-semibold text-gray-700 active:scale-95 transition-transform disabled:opacity-40"
        >
          <Plus size={18} /> Équipe
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onDragCancel={() => setActiveId(null)}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {teams.map((team) => (
            <TeamColumn key={team.id} team={team} teams={teams} setTeams={setTeams} labels={labels} onAddSeat={() => addEmptySeat(team.id)} />
          ))}
        </div>
        <DragOverlay>
          {active ? (
            <div
              className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 border-l-4 px-3 py-2.5 shadow-2xl scale-105 font-medium text-gray-800"
              style={{ borderLeftColor: TEAM_COLORS[active.teamId % TEAM_COLORS.length] }}
            >
              <GripVertical size={18} className="text-gray-400" />
              {labels.get(active.id)}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
