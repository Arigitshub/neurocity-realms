import { useGameState } from '../state/gameState';
import { Coins, Users, Smile } from 'lucide-react';

export const HUD = () => {
  const { money, population, happiness } = useGameState();

  return (
    <div className="fixed top-4 left-4 z-40 flex flex-col gap-2 pointer-events-none">
      <div className="bg-sims-ui/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-sims-ui-border pointer-events-auto min-w-[200px]">
        <h1 className="text-xl font-bold text-sims-accent mb-3 tracking-tight">Neurocity</h1>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sims-text">
              <Coins size={18} className="text-yellow-500" />
              <span className="font-semibold text-sm">Funds</span>
            </div>
            <span className="font-bold text-lg">${money.toLocaleString()}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sims-text">
              <Users size={18} className="text-blue-500" />
              <span className="font-semibold text-sm">Pop</span>
            </div>
            <span className="font-bold text-lg">{population.toLocaleString()}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sims-text">
              <Smile size={18} className="text-sims-accent" />
              <span className="font-semibold text-sm">Happy</span>
            </div>
            <span className="font-bold text-lg">{happiness}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
