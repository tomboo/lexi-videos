# Changelog

All notable changes to the Lexi Videos project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial project setup with Vite, React 18, and TypeScript
- Tailwind CSS v4 integration with custom configuration
  - Custom videos color palette (videos-50 through videos-900) with #E11D48 as primary
  - 8px spacing grid system (space-1: 4px through space-32: 128px)
  - Lexi design system type scale (text-xs through display-lg)
  - Semantic colors (success, warning, error, info)
  - Dark mode support via class-based strategy
- Google Fonts Inter integration for typography
- Firebase v12 integration
  - Firebase Authentication setup
  - Firestore database configuration
  - Firebase initialization module (src/lib/firebase.ts)
- React Router v7 implementation with 5 core routes
  - Landing page (/)
  - Login page (/auth/login)
  - Video library (/library)
  - Video player with AI chat (/watch/:videoId)
  - Collections management (/collections)
- Lucide React icon library integration
- Utility packages for component styling
  - class-variance-authority
  - clsx
  - tailwind-merge
- Core page components
  - Landing page with feature showcase
  - Login page with authentication UI
  - Library page with search and video grid
  - Watch page with video player and AI chat sidebar
  - Collections page with collection cards
- Reusable component classes
  - `.card` - Card component with shadow and padding
  - `.btn` - Base button component
  - `.btn-primary` - Primary button with videos color
  - `.btn-secondary` - Secondary button with neutral colors
- TypeScript type definitions
  - Video interface
  - Collection interface
  - User interface
  - ChatMessage interface
- Utility functions
  - cn() utility for className merging
- Environment configuration
  - .env.example with Firebase and API key placeholders
  - TypeScript environment variable types
- Project documentation
  - Comprehensive README with setup instructions
  - Project structure documentation
  - Design system documentation

### Fixed
- Updated placeholder image URLs from via.placeholder.com to placehold.co
- Configured Tailwind CSS v4 with @tailwindcss/postcss plugin
- Fixed PostCSS configuration for Tailwind v4 compatibility
- Converted Tailwind config from v3 JS format to v4 CSS @theme directive
- Updated CSS to use CSS custom properties instead of theme() functions

### Technical Details
- Node.js 18+ required
- Uses Vite 6 for build tooling
- ESLint configured with React plugin
- TypeScript strict mode enabled
- Hot module replacement (HMR) enabled for development

---

## Version History

### [0.0.0] - 2025-10-15

Initial release - Project scaffolding and core setup complete.

---

## Categories

- **Added**: New features
- **Changed**: Changes to existing functionality
- **Deprecated**: Soon-to-be removed features
- **Removed**: Removed features
- **Fixed**: Bug fixes
- **Security**: Security improvements
