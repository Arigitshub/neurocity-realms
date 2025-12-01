import { useGameState } from './state/gameState';
import { Realm } from './core/realms';
import { CityView } from './realms/city/CityView';
import { InteriorView } from './realms/interior/InteriorView';
import { ParkTDView } from './realms/parkTD/ParkTDView';
import { HUD } from './ui/HUD';
import { RealmDebugOverlay } from './ui/RealmDebugOverlay';
import { GameLoop } from './core/GameLoop';

function App() {
    const currentRealm = useGameState((state) => state.currentRealm);

    const renderRealm = () => {
        switch (currentRealm) {
            case Realm.CITY_VIEW:
                return <CityView />;
            case Realm.INTERIOR_VIEW:
                return <InteriorView />;
            case Realm.PARK_TD_VIEW:
                return <ParkTDView />;
            default:
                return <CityView />;
        }
    };

    return (
        <div className="w-full h-screen bg-gradient-to-b from-sims-sky-start to-sims-sky-end overflow-hidden relative font-sans text-sims-text">
            <GameLoop />
            <HUD />
            <RealmDebugOverlay />
            <main className="w-full h-full flex items-center justify-center">
                {renderRealm()}
            </main>
        </div>
    );
}

export default App;
