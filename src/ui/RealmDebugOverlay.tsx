import { useGameState } from '../state/gameState';
import { Realm } from '../core/realms';
import { saveGame, loadGame } from '../core/saveLoad';
import { Map, Home, Shield, Save, Upload } from 'lucide-react';

export const RealmDebugOverlay = () => {
    const { currentRealm, setRealm } = useGameState();

    const tabs = [
        { id: Realm.CITY_VIEW, label: 'City', icon: Map },
        { id: Realm.INTERIOR_VIEW, label: 'Interior', icon: Home },
        { id: Realm.PARK_TD_VIEW, label: 'Park Defense', icon: Shield },
    ];

    return (
        <div className="fixed top-4 right-4 z-50 flex flex-col items-end gap-4">
            {/* Realm Tabs */}
            <div className="bg-sims-ui/90 backdrop-blur-sm p-1.5 rounded-full shadow-lg border border-sims-ui-border flex gap-1">
                {tabs.map((tab) => {
                    const isActive = currentRealm === tab.id;
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setRealm(tab.id)}
                            className={`
                flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all
                ${isActive
                                    ? 'bg-sims-accent text-white shadow-md'
                                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'}
              `}
                        >
                            <Icon size={16} />
                            <span>{tab.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* System Menu */}
            <div className="bg-sims-ui/90 backdrop-blur-sm p-2 rounded-xl shadow-lg border border-sims-ui-border flex gap-2">
                <button
                    onClick={saveGame}
                    className="p-2 text-gray-500 hover:text-sims-accent hover:bg-gray-50 rounded-lg transition-colors"
                    title="Save Game"
                >
                    <Save size={20} />
                </button>
                <button
                    onClick={loadGame}
                    className="p-2 text-gray-500 hover:text-sims-accent hover:bg-gray-50 rounded-lg transition-colors"
                    title="Load Game"
                >
                    <Upload size={20} />
                </button>
            </div>
        </div>
    );
};
