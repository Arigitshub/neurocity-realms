import { useGameState } from '../state/gameState';
import { useCityStore } from '../realms/city/cityLogic';

const SAVE_KEY = 'neurocity_save_v1';

export const saveGame = () => {
    const gameState = useGameState.getState();
    const cityState = useCityStore.getState();

    const saveData = {
        version: 1,
        timestamp: Date.now(),
        game: {
            money: gameState.money,
            population: gameState.population,
            happiness: gameState.happiness,
            currentRealm: gameState.currentRealm,
        },
        city: {
            width: cityState.width,
            height: cityState.height,
            tiles: cityState.tiles,
        }
    };

    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
        alert('Game Saved!');
    } catch (e) {
        console.error('Save failed', e);
        alert('Save failed!');
    }
};

export const loadGame = () => {
    const json = localStorage.getItem(SAVE_KEY);
    if (!json) {
        alert('No save found!');
        return;
    }

    try {
        const data = JSON.parse(json);
        if (data.version !== 1) {
            alert('Incompatible save version!');
            return;
        }

        // Restore Game State
        useGameState.setState({
            money: data.game.money,
            population: data.game.population,
            happiness: data.game.happiness,
            currentRealm: data.game.currentRealm,
        });

        // Restore City State
        useCityStore.setState({
            width: data.city.width,
            height: data.city.height,
            tiles: data.city.tiles,
        });

        alert('Game Loaded!');
    } catch (e) {
        console.error('Load failed', e);
        alert('Load failed!');
    }
};
