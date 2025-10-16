# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Lexi Videos is a personal video library application powered by AI, built with React 18, TypeScript, and Firebase. Users can organize videos, create collections, and interact with video content through an AI chat interface.

## Development Commands

```bash
npm run dev      # Start Vite dev server (typically on port 5173)
npm run build    # Type-check with tsc and build for production
npm run preview  # Preview production build locally
npm run lint     # Run ESLint on the codebase
```

## Architecture & Key Patterns

### Routing Architecture
The application uses React Router v7 with a simple client-side routing structure defined in `src/App.tsx`:
- All routes are rendered through `<BrowserRouter>` with nested `<Route>` components
- Page components are located in `src/pages/` directory
- Route parameters (e.g., `:videoId`) are accessed via `useParams()` hook

### Firebase Integration
Firebase services are centralized in `src/lib/firebase.ts`:
- Exports `auth` (Firebase Authentication) and `db` (Firestore) instances
- Configuration pulled from environment variables prefixed with `VITE_`
- All Firebase imports should reference this single initialization file

### Type System
TypeScript interfaces are defined in `src/types/index.ts`:
- `Video`: Core video entity with metadata, thumbnail, duration, transcript
- `Collection`: Grouping of videos with color coding
- `User`: Firebase user data
- `ChatMessage`: AI chat messages linked to specific videos

### Environment Variables
All environment variables must be prefixed with `VITE_` to be exposed to the client:
- Firebase config: `VITE_FIREBASE_*`
- API keys: `VITE_YOUTUBE_API_KEY`, `VITE_ANTHROPIC_API_KEY`
- Access via `import.meta.env.VITE_*`
- Reference `.env.example` for required variables

## Styling System (Tailwind CSS v4)

### Critical Tailwind v4 Implementation Details
This project uses **Tailwind CSS v4**, which has significant differences from v3:

1. **PostCSS Plugin**: Must use `@tailwindcss/postcss` (NOT `tailwindcss` directly)
   - Configured in `postcss.config.js` as `'@tailwindcss/postcss': {}`

2. **CSS Configuration**: Tailwind v4 uses CSS-based configuration via `@theme` directive
   - All theme customization is in `src/styles/index.css` using CSS custom properties
   - NO `tailwind.config.js` file should exist
   - Import Tailwind: `@import 'tailwindcss';` (NOT `@tailwind base/components/utilities`)

3. **Theme Definition**: Custom properties defined in `@theme {}` block
   - Colors: `--color-videos-500`, `--color-neutral-900`, etc.
   - Spacing: `--spacing-4` (16px on 8px grid system)
   - Font sizes: `--font-size-display-lg`, `--font-size-base`, etc.
   - Access in custom CSS: `var(--color-videos-500)` or direct Tailwind classes

### Design System Colors
- **Primary Brand**: `videos-*` color scale (rose red, primary: `videos-500` #E11D48)
- **Neutrals**: `neutral-*` scale (50-900)
- **Semantic**: `success`, `warning`, `error`, `info` (single color values)

### Spacing System
8px grid: `space-1` = 4px, `space-2` = 8px, `space-4` = 16px, etc.

### Component Classes
Reusable component classes defined in `@layer components`:
- `.card`: White background, rounded corners, shadow, padding
- `.btn`: Base button with padding and transitions
- `.btn-primary`: Videos-colored button
- `.btn-secondary`: Neutral-colored button

### Dark Mode
- Class-based strategy: add `dark` class to `<html>` element
- Dark mode variants defined in CSS with `.dark` selector
- Component classes (`.card`, `.btn-secondary`) have built-in dark mode support

### Typography
- Font: Inter (loaded from Google Fonts)
- Custom type scale: `text-xs` (12px) to `display-lg` (48px)
- Heading elements (h1-h6) are pre-styled in `@layer base`

## Placeholder Images
Use `placehold.co` service for placeholder images:
```
https://placehold.co/320x180/e11d48/ffffff?text=Video+Title
```
Do NOT use `via.placeholder.com` (DNS resolution issues).

## Utility Functions
`src/lib/utils.ts` exports `cn()` function for className merging:
```typescript
import { cn } from '@/lib/utils'
// Combines clsx and tailwind-merge for optimal className handling
```

## Firebase Setup Requirements
When implementing Firebase features:
1. Authentication uses Email/Password provider
2. Firestore for video and collection data storage
3. Cloud Functions (planned) for backend video processing
4. Always import from `src/lib/firebase.ts`, never initialize Firebase elsewhere

## External APIs
- **YouTube API**: For importing video content (key in env)
- **Anthropic API**: For AI-powered video chat features (key in env)

## Code Organization Principles
- **Pages**: Full-page components in `src/pages/` (Landing, Login, Library, Watch, Collections)
- **Components**: Reusable UI components in `src/components/` (currently empty, ready for extraction)
- **Hooks**: Custom React hooks in `src/hooks/` (currently empty)
- **Lib**: Utility functions and service initialization in `src/lib/`
- **Types**: Centralized TypeScript definitions in `src/types/`

## Important Constraints
- Node.js 18+ required
- TypeScript strict mode is enabled
- All environment variables must be prefixed with `VITE_`
- Vite's HMR relies on ES modules (`type: "module"` in package.json)
