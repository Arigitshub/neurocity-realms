import { create } from 'zustand';
import { Realm } from '../core/realms';

interface GameState {
    currentRealm: Realm;
    currentLotId: string | null;

    // Resources
    money: number;
    population: number;
    happiness: number;

    // Actions
    setRealm: (realm: Realm) => void;
    setLotId: (lotId: string | null) => void;
    addMoney: (amount: number) => void;
    subtractMoney: (amount: number) => void;
    setPopulation: (amount: number) => void;
    setHappiness: (amount: number) => void;
}

export const useGameState = create<GameState>((set) => ({
    currentRealm: Realm.CITY_VIEW,
    currentLotId: null,

    money: 10000, // Starting money
    population: 0,
    happiness: 50,

    setRealm: (realm) => set({ currentRealm: realm }),
    setLotId: (lotId) => set({ currentLotId: lotId }),
    addMoney: (amount) => set((state) => ({ money: state.money + amount })),
    subtractMoney: (amount) => set((state) => ({ money: state.money - amount })),
    setPopulation: (amount) => set({ population: amount }),
    setHappiness: (amount) => set({ happiness: amount }),
}));
