import { useGameState } from '../../state/gameState';
import { Realm } from '../../core/realms';

export const InteriorView = () => {
    const { currentLotId, setRealm } = useGameState();

    return (
        <div className="w-full h-full flex items-center justify-center p-8">
            <div className="bg-sims-ui/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-sims-ui-border max-w-2xl w-full text-center">
                <h1 className="text-4xl font-bold text-sims-text mb-2">Interior View</h1>
                <p className="text-xl text-sims-accent font-medium mb-8">{currentLotId}</p>

                <div className="bg-gray-50 rounded-2xl p-12 mb-8 border border-dashed border-gray-300">
                    <p className="text-gray-400 italic">
                        Interior customization coming soon...
                    </p>
                </div>

                <button
                    onClick={() => setRealm(Realm.CITY_VIEW)}
                    className="px-8 py-3 rounded-xl font-bold bg-sims-text text-white shadow-lg hover:bg-gray-800 hover:-translate-y-1 transition-all"
                >
                    Back to City
                </button>
            </div>
        </div>
    );
};
