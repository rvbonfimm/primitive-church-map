# Jornada Igreja Primitiva (Primitive Church Map)

Interactive historical map to explore the missionary journeys in Acts, with timeline navigation and a GPS-like simulation mode.

## Product Idea

Primitive Church Map is a visual storytelling app focused on the spread of the Gospel in the early church period. The core idea is to let users move between city-by-city journey steps, see route progression on a real map, and study each stop with contextual notes.

Current product pillars:

- Journey exploration: choose a missionary journey and inspect each stop.
- Timeline controls: move forward/backward through route steps.
- GPS simulation mode: animate movement through selected journey stops.
- Historical context panel: per-city description, period, and biblical references.
- Route overview mode: show all journeys simultaneously on map.
- Route identity: each journey has its own route color and a fixed visible legend.

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- Framer Motion
- Lucide React

### Mapping

- Google Maps JavaScript API via `@vis.gl/react-google-maps`
- `AdvancedMarker` and `Polyline` for route visualization

### State Management

- Zustand

### Code Quality

- ESLint 10

## Development Environment Guidance

### Required

- Node.js 20+ (recommended: latest LTS)
- npm 10+
- Git

### Recommended VS Code Extensions

- ESLint
- Tailwind CSS IntelliSense
- TypeScript and JavaScript Language Features (built-in)

### Environment Variables (Recommended)

The app uses Google Maps API. For production-safe setup, prefer environment variables instead of hardcoded keys.

Create a `.env.local` file in project root:

```bash
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
VITE_GOOGLE_MAP_ID=your_google_map_id
```

Then consume these variables in app code with `import.meta.env`.

Note: the current codebase may still contain inline constants; moving to env vars is the recommended next step.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start local development server:

```bash
npm run dev
```

3. Open the URL shown in terminal (usually `http://localhost:5173`).

## Scripts

- `npm run dev`: start Vite dev server
- `npm run build`: type-check and build for production
- `npm run preview`: preview production build locally
- `npm run lint`: run ESLint

## Project Structure

```text
src/
	App.tsx                 # Main UI and map orchestration
	index.css               # Tailwind import / global styles
	data/
		viagens.ts            # Journey datasets
	store/
		useMapStore.ts        # Zustand store for journey/map controls
```

## UX and Behavior Notes

- On initial load, map can show all journeys as overview routes.
- GPS mode focuses on the selected journey and animates route progression.
- Manual controls and timeline support step-by-step exploration.
- Map zoom is user-controlled (no forced zoom resets on step changes).

## Build and Deployment Notes

- Run `npm run build` before deploy.
- Ensure Google Maps API key is restricted by domain and API scope.
- For static hosting, deploy `dist/` output.

## Roadmap Ideas

- Persist selected journey and UI preferences.
- Add fixed mobile-first legend drawer behavior.
- Add language toggle and content localization.
- Add analytics for most-viewed routes and stops.
