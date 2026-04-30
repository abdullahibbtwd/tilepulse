# TilePulse

TilePulse is a browser-based hand betting game built with React, TypeScript, and Zustand.  
The core mechanic is a higher-or-lower bet between consecutive hands of tiles, with dynamic special tile values and game-over conditions.

## Tech Stack

- React 19 + TypeScript
- Zustand for state management
- Framer Motion for UI animation
- Tailwind CSS for styling
- Lucide React for icons
- localStorage for leaderboard persistence

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Install and Run

```bash
npm install
npm start
```

The app runs at `http://localhost:3000`.

## Game Rules

### Deck Composition

- Number tiles: 9 (values `1` to `9`)
- Dragon tiles: 3
- Wind tiles: 4

Total unique tile types: 16.

The deck is composed of these tile categories, with multiple instances combined during play and reshuffling.

### Round Flow

1. Start with a current hand of 3 tiles.
2. Place a bet: `higher` or `lower`.
3. Draw the next hand of 3 tiles.
4. Compare hand totals.
5. Resolve result (`win`, `loss`, or `draw`).

### Special Tile Behavior

- Dragon/Wind tiles start at value `5`.
- Value updates are applied based on the hand the player bet on.
- Update amount per round:
  - `win`: `+1` per special tile occurrence
  - `loss`: `-1` per special tile occurrence
  - `draw`: no change
- If a special tile appears multiple times in a hand, the effect stacks per occurrence.

### Game Over Conditions

Game ends when either:

- Any special tile reaches `<= 0` or `>= 10`, or
- Deck reshuffle limit is exceeded.

Current configuration allows up to 3 reshuffles; game ends when it would become the 4th.

## Requirement Coverage

### Landing Page

- Primary `New Game` entry action is implemented.
- Leaderboard is shown on landing and loaded from `localStorage`.

### Game Mechanics

- Tile categories implemented: Number, Dragon, Wind.
- Dynamic scaling for special tiles is implemented per occurrence in the bet hand.
- Deck system uses draw pile, discard pile, and reshuffle flow.
- Reshuffle limit is enforced and triggers game over.

### Gameplay Interface

- Betting actions implemented: `Higher` / `Lower`.
- Hand state is visible via current hand and previous hand history.
- Draw and discard counters are visible in the top status area.
- Game Over screen includes final score and reason metadata.

## Leaderboard Behavior

- Stored in `localStorage`.
- Top scores are sorted descending and capped to configured size.
- Existing player entries are replaced on save by name (case-insensitive).
- Game Over screen shows:
  - end reason,
  - current score,
  - existing highest score for the active player name,
  - save action only when current score improves the existing best.

## Architecture

The project is organized with clear separation between domain logic, state, and UI.

```text
src/
  constants/     # game config values
  domain/        # pure game logic and engine
  store/         # Zustand stores
  hooks/         # app-level composition hooks
  components/    # UI components and page layouts
```

### Key Modules

- `src/domain/gameEngine.ts`
  - `initGame()`: initializes shuffled deck and first hand.
  - `processRound()`: resolves a full round (bet -> draw -> compare -> update) deterministically.
- `src/store/gameStore.ts`
  - central game state and actions.
- `src/store/leaderboardStore.ts`
  - leaderboard persistence and updates.

## Scalability Considerations

- Domain logic is isolated from the rendering layer.
- Round resolution is centralized in a deterministic engine (`processRound`).
- State transitions are explicit and status-driven in a single store.
- Tile modeling supports independent per-tile value tracking.
- Current structure is extension-ready for:
  - new tile categories or rules,
  - alternate scoring modes,
  - multiplayer/session synchronization.

## Future Improvements

- Multiplayer support with synchronized state.
- Optional probability hints for player decision-making.
- Additional tile abilities and round modifiers.

## Scripts

- `npm start` - run development server
- `npm run build` - production build
- `npm test` - run test runner

## Notes

- UI and game logic are intentionally decoupled for maintainability.
- The game flow is state-driven via `status` (`idle`, `betting`, `reveal`, `gameover`).
- All tile rendering uses icon-based visuals with type-based style grouping.

## AI Usage

AI assistance was used for:

- UI/UX ideation and visual refinement,
- wording and structure improvements,
- implementation support for iterative debugging.

Core game rules, architecture decisions, and final logic behavior were authored, integrated, and validated manually.
