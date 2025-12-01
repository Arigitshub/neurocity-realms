import { create } from 'zustand';

export enum TileType {
    EMPTY = 0,
    HOUSE = 1,
    BUSINESS = 2,
    PARK = 3,
}


export interface CityState {
    width: number;
    height: number;
    tiles: TileType[]; // 1D array: index = y * width + x

    // Actions
    initializeCity: (width: number, height: number) => void;
    placeBuilding: (x: number, y: number, type: TileType) => boolean;
    demolishBuilding: (x: number, y: number) => boolean;
    getTile: (x: number, y: number) => TileType;
}

export const useCityStore = create<CityState>((set, get) => ({
    width: 20,
    height: 20,
    tiles: [],

    initializeCity: (width, height) => {
        set({
            width,
            height,
            tiles: new Array(width * height).fill(TileType.EMPTY),
        });
    },

    placeBuilding: (x, y, type) => {
        const { width, height, tiles } = get();
        if (x < 0 || x >= width || y < 0 || y >= height) return false;

        const index = y * width + x;
        if (tiles[index] !== TileType.EMPTY) return false; // Occupied

        const newTiles = [...tiles];
        newTiles[index] = type;
        set({ tiles: newTiles });
        return true;
    },

    demolishBuilding: (x, y) => {
        const { width, height, tiles } = get();
        if (x < 0 || x >= width || y < 0 || y >= height) return false;

        const index = y * width + x;
        if (tiles[index] === TileType.EMPTY) return false; // Nothing to demolish

        const newTiles = [...tiles];
        newTiles[index] = TileType.EMPTY;
        set({ tiles: newTiles });
        return true;
    },

    getTile: (x, y) => {
        const { width, tiles } = get();
        return tiles[y * width + x];
    },
}));
