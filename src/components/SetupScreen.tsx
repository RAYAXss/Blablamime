import { AppSettings, CategoryId, Difficulty, Team } from '../types/game';
import { LegalPage } from './Legal';
import MobileSetup from './setup/MobileSetup';
import DesktopSetup from './setup/DesktopSetup';

export interface SetupProps {
  teams: Team[];
  setTeams: (teams: Team[]) => void;
  difficulty: Difficulty;
  setDifficulty: (d: Difficulty) => void;
  timePerPlayer: number;
  setTimePerPlayer: (t: number) => void;
  cardCount: number;
  setCardCount: (n: number) => void;
  categories: CategoryId[];
  setCategories: (c: CategoryId[]) => void;
  appSettings: AppSettings;
  setAppSettings: (s: AppSettings) => void;
  onPlay: () => void;
  recentNames: string[];
  onOpenPage: (page: LegalPage) => void;
  onEraseData: () => void;
}

export default function SetupScreen(props: SetupProps) {
  return (
    <>
      <div className="md:hidden h-full">
        <MobileSetup {...props} />
      </div>
      <div className="hidden md:block h-full">
        <DesktopSetup {...props} />
      </div>
    </>
  );
}
