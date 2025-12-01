import { useGameState } from '../state/gameState';
import { Realm } from '../core/realms';
import { saveGame, loadGame } from '../core/saveLoad';

export const RealmDebugOverlay = () => {
    const { currentRealm, setRealm } = useGameState();

    return (
        <div className="fixed top-4 right-4 bg-black/80 text-white p-4 rounded shadow-lg z-50 flex flex-col gap-4">
            <div>
                <h3 className="font-bold mb-2 text-sm uppercase text-gray-400">Debug: Switch Realm</h3>
                <div className="flex flex-col gap-2">
                    {Object.values(Realm).map((realm) => (
                        <button
                            key={realm}
                            onClick={() => setRealm(realm)}
                            className={`px-3 py-1 text-sm rounded ${currentRealm === realm
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-700 hover:bg-gray-600'
                                }`}
                        >
                            {realm}
                        </button>
                    ))}
                </div>
            </div>

            <div className="border-t border-gray-700 pt-4">
                <h3 className="font-bold mb-2 text-sm uppercase text-gray-400">System</h3>
                <div className="flex gap-2">
                    <button onClick={saveGame} className="px-3 py-1 bg-green-700 hover:bg-green-600 rounded text-sm">Save</button>
                    <button onClick={loadGame} className="px-3 py-1 bg-yellow-700 hover:bg-yellow-600 rounded text-sm">Load</button>
                </div>
            </div>
        </div>
    );
};
