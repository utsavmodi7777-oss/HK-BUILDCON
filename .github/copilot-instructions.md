# Copilot Instructions for H&K BUILDCON React/Vite Project

## Project Architecture
- **Frontend:** React (TypeScript) using Vite for fast development/builds.
- **Styling:** Tailwind CSS for utility-first, responsive design.
- **Maps Integration:** Google Maps API is used to display project locations with custom markers and info windows. See `src/components/GoogleMapsComponent.tsx`, `InteractiveMap.tsx`, and related files.
- **Component Structure:**
  - Main app logic in `src/App.tsx`.
  - Map components in `src/components/` (multiple versions for fallback/testing).
  - Footer, Logo, and TeamContact components for layout and branding.

## Developer Workflows
- **Start Development Server:**
  - Run from the `project` folder:
    ```
    npm install
    npm run dev
    ```
  - The site runs at `http://localhost:5173/`.
- **Build for Production:**
    ```
    npm run build
    ```
- **Preview Production Build:**
    ```
    npm run preview
    ```
- **Tasks:** VS Code tasks are defined in `.vscode/tasks.json` for easy dev server startup.

## Conventions & Patterns
- **Component Exports:** All major components use named exports (e.g., `export const GoogleMapsComponent`).
- **TypeScript:** Custom types for project data and Google Maps API are defined in `src/vite-env.d.ts`.
- **Google Maps:**
  - API key is hardcoded for development; update as needed for production.
  - Multiple map components exist; use `GoogleMapsComponent` for the latest integration.
  - Custom SVG markers and info windows are used for project display.
- **Fallbacks:** If Google Maps fails, fallback components like `SimpleMap.tsx` provide basic UI.
- **Styling:** Tailwind classes are used throughout; avoid inline styles except for dynamic SVGs.

## Integration Points
- **External APIs:**
  - Google Maps JavaScript API (see API key in map components).
- **Icons:** Lucide React icons for UI elements.

## Key Files & Directories
- `src/App.tsx`: Main app logic and routing.
- `src/components/GoogleMapsComponent.tsx`: Main Google Maps integration.
- `src/components/InteractiveMap.tsx`, `InteractiveMapFixed.tsx`, `InteractiveMapNew.tsx`: Alternative/fallback map implementations.
- `src/components/SimpleMap.tsx`: Basic fallback map UI.
- `src/components/Footer.tsx`: Footer with navigation, contact, and social links.
- `src/vite-env.d.ts`: TypeScript declarations for Google Maps API.
- `.vscode/tasks.json`: VS Code task for dev server.

## Patterns & Gotchas
- **Folder Structure:** All source code is under `src/`; assets in `public/`.
- **API Key Management:** API key is visible in code; rotate for production.
- **TypeScript Errors:** If Google Maps types fail, fallback to `any` or use custom declarations in `vite-env.d.ts`.
- **Build Errors:** Always run commands from the `project` folder, not the workspace root.

---

If any section is unclear or missing, please specify what needs more detail or examples. This document will be updated to match your team's real workflows and patterns.
