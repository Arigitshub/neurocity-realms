import { useGameState } from '../state/gameState';

export const HUD = () => {
    const { money, population, happiness, currentRealm } = useGameState();

    return (
        <div className="fixed top-0 left-0 w-full p-4 pointer-events-none flex justify-between items-start z-40">
            <div className="bg-slate-900/90 text-white p-3 rounded-lg shadow-xl pointer-events-auto border border-slate-700">
                <div className="flex gap-6 text-sm font-mono">
                    <div className="flex flex-col">
                        <span className="text-gray-400 text-xs">MONEY</span>
                        <span className="text-green-400 font-bold">${money.toLocaleString()}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-gray-400 text-xs">POPULATION</span>
                        <span className="text-blue-400 font-bold">{population.toLocaleString()}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-gray-400 text-xs">HAPPINESS</span>
                        <span className="text-yellow-400 font-bold">{happiness}%</span>
                    </div>
                </div>
            </div>

            <div className="bg-slate-900/90 text-white px-4 py-2 rounded-full shadow-xl border border-slate-700">
                <span className="text-xs font-bold tracking-widest text-purple-400">
                    {currentRealm.replace(/_/g, ' ')}
                </span>
            </div>
        </div>
    );
};
