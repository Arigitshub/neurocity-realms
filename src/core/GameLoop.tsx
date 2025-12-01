import { useEffect } from 'react';
import { useGameState } from '../state/gameState';
import { useCityStore, TileType } from '../realms/city/cityLogic';

const TICK_RATE = 1000; // 1 second

export const GameLoop = () => {
    const { addMoney, setPopulation, setHappiness } = useGameState();
    const { tiles } = useCityStore();

    useEffect(() => {
        const interval = setInterval(() => {
            // Calculate income
            let income = 0;
            let newPop = 0;
            let happinessPoints = 0;
            let totalBuildings = 0;

            tiles.forEach(tile => {
                if (tile === TileType.HOUSE) {
                    newPop += 4; // 4 people per house
                    income += 1; // Tax
                    totalBuildings++;
                } else if (tile === TileType.BUSINESS) {
                    income += 5; // Business income
                    totalBuildings++;
                } else if (tile === TileType.PARK) {
                    happinessPoints += 5;
                    totalBuildings++;
                }
            });

            // Update state
            if (income > 0) addMoney(income);
            setPopulation(newPop);

            // Simple happiness calculation
            const baseHappiness = 50;
            // If we have buildings, average happiness depends on parks ratio?
            // Simplified: Base + (Parks * 5) - (Businesses * 1)
            // Clamped 0-100
            let newHappiness = baseHappiness;
            if (totalBuildings > 0) {
                // This is just a placeholder logic
                newHappiness = Math.min(100, Math.max(0, baseHappiness + happinessPoints));
            }
            setHappiness(newHappiness);

        }, TICK_RATE);

        return () => clearInterval(interval);
    }, [tiles, addMoney, setPopulation, setHappiness]);

    return null;
};
