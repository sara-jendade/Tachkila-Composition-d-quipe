# Tachkila — Football Team Builder

Tachkila is a browser-based football lineup builder. Pick a formation, add your squad, drag players onto the pitch, and get a shareable graphic of your starting XI in seconds. The interface is in French.

## Features

* **Six formations:** 4-4-2, 4-3-3, 4-2-3-1, 3-5-2, 5-3-2 and 4-1-4-1, each with dedicated slot positions.
* **Drag & drop or tap-to-place:** move players from the bench or squad list onto compatible positions. Dropping onto an occupied slot swaps the two players.
* **Role-aware pitch:** goalkeeper, defender, midfielder and attacker slots only accept matching players, with clear feedback when a position is not compatible.
* **Squad management:** add, edit and delete players, with jersey-number validation, duplicate-number checks and live search.
* **Lineup tools:** auto-fill the best available XI, clear the pitch, switch formation with automatic rebalancing, and undo destructive actions.
* **Live side rails (wide screens):** a starting-XI checklist on the left and a role-balance summary on the right.
* **Autosave:** the team name, formation and squad are stored locally in the browser.
* **Share & export:** copy a link that contains the full lineup, or download a 1080 × 1920 PNG poster.
* **Responsive layout:** dedicated layouts for desktop, tablet and mobile, with touch-friendly selection.
* **Keyboard shortcuts:** `⌘/Ctrl + K` or `/` to search, `Escape` to cancel a selection or close a dialog.

## Technologies

* **HTML5** for the page structure.
* **Tailwind CSS** (browser CDN, no build step) plus a custom stylesheet for the design system, pitch and animations.
* **Vanilla JavaScript** for state management, drag & drop, persistence, sharing and canvas export.
* **Google Fonts:** Bebas Neue for display type and Inter for body text.

## Project Structure

```text
Tachkila-Composition-d-equipe/
├── index.html              # Page structure and Tailwind layout
├── index.js                # Application logic (state, interactions, export)
├── style.css               # Design system, pitch and responsive styles
├── logo/
│   ├── tachkila-mark.svg   # Header / favicon mark
│   └── …                   # Brand assets
└── README.md
```

## Getting Started

No installation or build step is required.

1. Clone or download the repository.
2. Open `index.html` directly in a modern browser, or serve the folder locally:

   ```bash
   python3 -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

The Google Fonts and Tailwind CDN links require an internet connection on first load.

## How to Use

1. Rename the team in the header and choose a formation.
2. Add players with the **Ajouter un joueur** button. Give each player a role and a unique number.
3. Drag a player onto a matching position, or tap the player and then tap a slot.
4. Use **Auto** to fill the remaining positions with the best available players.
5. Check the side rails to see the starting XI and role balance.
6. Share the lineup with the link button or download a PNG with the export button.

## Data & Privacy

Everything stays in the browser. The current team is saved under the `tachkila:v2` localStorage key, and data from the older `joueurs` key is migrated automatically. Share links encode the lineup in the URL fragment, so no server is involved.

## Links

* **Jira:** https://sarajendade.atlassian.net/jira/software/projects/TASKS/boards/67
* **Canva:** https://canva.link/hnu01j3e6o1mkcu
* **Vercel:** https://tachkila-composition-d-quipe.vercel.app/
