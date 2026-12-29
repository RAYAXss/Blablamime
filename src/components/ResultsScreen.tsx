import { Trophy, Medal, Home, TrendingUp, RotateCcw } from 'lucide-react';
import { Team } from '../types/game';

interface ResultsScreenProps {
  teams: Team[];
  roundScores: number[][];
  onReplay: () => void;
  onBackToMenu: () => void;
}

export default function ResultsScreen({ teams, roundScores, onReplay, onBackToMenu }: ResultsScreenProps) {
  const sortedTeams = [...teams].sort((a, b) => b.score - a.score);
  const best = sortedTeams[0].score;
  const winners = sortedTeams.filter((t) => t.score === best);
  // tied teams share the same rank
  const rankOf = (team: Team) => sortedTeams.findIndex((t) => t.score === team.score);

  const getRoundName = (round: number) => {
    const names = ['Raconte', 'Un seul mot', 'Mime'];
    return names[round] || `Manche ${round + 1}`;
  };

  const getPositionColor = (index: number) => {
    const colors = [
      'from-yellow-400 to-yellow-600',
      'from-gray-300 to-gray-500',
      'from-orange-400 to-orange-600',
      'from-blue-400 to-blue-600',
    ];
    return colors[index] || 'from-sky-300 to-sky-500';
  };

  const getPositionIcon = (index: number) => {
    if (index === 0) return <Trophy size={32} />;
    if (index === 1) return <Medal size={32} />;
    if (index === 2) return <Medal size={28} />;
    return <Medal size={24} />;
  };

  return (
    <div className="min-h-full p-4 max-md:short:p-3 md:py-8 flex flex-col justify-center">
      <div className="w-full max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-3 md:mb-6">
          <div className="bg-gradient-to-r from-yellow-400 via-sky-400 to-blue-600 p-4 max-md:short:p-2 md:p-8 text-center">
            <Trophy className="mx-auto mb-4 text-white max-md:hidden" size={64} />
            <h1 className="text-3xl max-md:short:text-2xl md:text-5xl font-bold text-white md:mb-2">{winners.length > 1 ? 'Égalité !' : 'Victoire !'}</h1>
            <p className="text-xl max-md:short:text-base md:text-2xl text-white font-semibold">{winners.map((t) => t.name).join(' & ')}</p>
            <p className="text-2xl max-md:short:text-lg md:text-4xl font-bold text-white md:mt-4">{best} points</p>
          </div>

          <div className="p-3 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 max-md:hidden flex items-center gap-3">
              <TrendingUp className="text-blue-600" size={32} />
              Classement final
            </h2>

            <div className="space-y-2 md:space-y-4 md:mb-8">
              {sortedTeams.map((team) => (
                <div
                  key={team.id}
                  className={`bg-gradient-to-r ${getPositionColor(rankOf(team))} rounded-2xl px-3 py-2 max-md:short:py-1.5 md:p-6 text-white shadow-lg transform transition-all hover:scale-102`}
                >
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex items-center gap-3 md:gap-4">
                      <div className="flex items-center justify-center w-10 h-10 md:w-16 md:h-16 bg-white bg-opacity-30 rounded-full flex-shrink-0">
                        {getPositionIcon(rankOf(team))}
                      </div>
                      <div className="min-w-0">
                        <p className="text-lg max-md:short:text-base max-md:truncate md:text-2xl font-bold">{team.name}</p>
                        <p className="text-xs md:text-sm opacity-90 max-md:truncate">
                          {team.players.map((p) => p.name).join(', ')}
                        </p>
                        <p className="md:hidden text-xs font-semibold truncate">
                          {[0, 1, 2].map((r) => `${getRoundName(r)} ${roundScores[r]?.[teams.indexOf(team)] ?? 0}`).join(' · ')}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-3xl md:text-5xl font-bold">{team.score}</p>
                      <p className="text-xs max-md:short:hidden md:text-sm opacity-90">points</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 max-md:hidden">
              Détail par manche
            </h3>

            <div className="max-md:hidden overflow-x-auto rounded-xl">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-yellow-100 to-sky-100">
                    <th className="px-1 md:px-4 py-3 text-left font-semibold text-gray-800 rounded-tl-xl text-xs md:text-base">
                      Équipe
                    </th>
                    {[0, 1, 2].map((roundIndex) => (
                      <th
                        key={roundIndex}
                        className={`px-1 md:px-4 py-3 text-center font-semibold text-gray-800 text-xs md:text-base ${
                          roundIndex === 2 ? 'rounded-tr-xl' : ''
                        }`}
                      >
                        {getRoundName(roundIndex)}
                      </th>
                    ))}
                    <th className="px-1 md:px-4 py-3 text-center font-semibold text-gray-800 text-xs md:text-base">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedTeams.map((team, teamIndex) => (
                    <tr
                      key={team.id}
                      className={`${
                        teamIndex % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                      } hover:bg-sky-50 transition-colors`}
                    >
                      <td className="px-1 md:px-4 py-3 font-medium text-gray-800 text-xs md:text-base">
                        {team.name}
                      </td>
                      {[0, 1, 2].map((roundIndex) => {
                        const originalIndex = teams.findIndex((t) => t.id === team.id);
                        const score = roundScores[roundIndex]?.[originalIndex] || 0;
                        return (
                          <td key={roundIndex} className="px-1 md:px-4 py-3 text-center text-gray-700 text-sm md:text-base">
                            {score}
                          </td>
                        );
                      })}
                      <td className="px-1 md:px-4 py-3 text-center font-bold text-blue-600 text-sm md:text-base">
                        {team.score}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
        <button
          onClick={onReplay}
          className="w-full bg-gradient-to-br from-yellow-300 to-orange-400 text-blue-900 py-4 max-md:short:py-3 rounded-2xl font-black text-xl shadow-lg hover:shadow-2xl active:scale-[0.98] transition-all flex items-center justify-center gap-3"
        >
          <RotateCcw size={24} />
          Revanche !
        </button>
        <button
          onClick={onBackToMenu}
          className="w-full bg-white text-blue-600 py-4 max-md:short:py-3 rounded-2xl font-bold text-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-3"
        >
          <Home size={24} />
          Menu
        </button>
        </div>
      </div>
    </div>
  );
}