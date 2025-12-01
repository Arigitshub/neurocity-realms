import { useGameState } from '../../state/gameState';
import { Realm } from '../../core/realms';

export const InteriorView = () => {
    const { setRealm } = useGameState();

    return (
        <div className="w-full h-full bg-amber-900/20 flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg shadow-2xl max-w-md text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Interior View</h2>
                <p className="text-gray-600 mb-6">
                    You are inside a building. This is a placeholder for the interior simulation.
                </p>
                <button
                    onClick={() => setRealm(Realm.CITY_VIEW)}
                    className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                >
                    Back to City
                </button>
            </div>
        </div>
    );
};
