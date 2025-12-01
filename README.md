# Neurocity Realms

A multi-realm city building and simulation game.

## Tech Stack
- **Language**: TypeScript
- **Framework**: React + Vite
- **State**: Zustand
- **Styling**: Tailwind CSS
- **Rendering**: PixiJS (@pixi/react)

## Features
- **City Realm**: 
  - Grid-based city building.
  - Pan/Zoom camera (Drag to pan, Scroll to zoom).
  - Build Houses ($100).
  - Economy simulation (Taxes, Population).
- **Interior Realm**:
  - Click on a House to enter its interior.
  - Placeholder for future interior decoration.
- **Park/TD Realm**:
  - Tower Defense minigame.
  - Place towers to defend against waves.
  - Win rewards to use in the city.
- **Save/Load**:
  - Persist your city state to local storage.

## How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` (or the port shown in terminal).

## Controls
- **City View**:
  - **Left Click (Empty Tile)**: Build House.
  - **Left Click (House)**: Enter Interior.
  - **Drag**: Pan camera.
  - **Scroll**: Zoom.
- **Park TD**:
  - **Click**: Place Tower (50 Energy).
  - **Start Wave**: Begin the enemy wave.
- **Debug Overlay**:
  - Switch realms manually.
  - Save/Load game.
