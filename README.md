# Lexi Videos

Your personal video library powered by AI. Organize, search, and interact with your video content like never before.

## Tech Stack

- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 4
- **Routing**: React Router v7
- **Backend**: Firebase (Auth, Firestore, Cloud Functions)
- **Icons**: Lucide React
- **Utilities**: class-variance-authority, clsx, tailwind-merge

## Features

- Video Library Management
- Custom Collections
- AI-Powered Video Chat
- YouTube Integration
- Dark Mode Support
- Responsive Design

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Firebase project (for backend services)
- YouTube API key (for video imports)
- Anthropic API key (for AI features)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd lexi-videos
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Then edit `.env` and fill in your actual API keys and Firebase configuration:
- Get Firebase config from [Firebase Console](https://console.firebase.google.com/)
- Get YouTube API key from [Google Cloud Console](https://console.cloud.google.com/)
- Get Anthropic API key from [Anthropic Console](https://console.anthropic.com/)

4. Start the development server:
```bash
npm run dev
```

The app should now be running at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Project Structure

```
lexi-videos/
├── src/
│   ├── components/     # Reusable React components
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── pages/          # Page components
│   ├── styles/         # Global styles
│   ├── types/          # TypeScript type definitions
│   ├── App.tsx         # Main app component with routing
│   ├── main.tsx        # Application entry point
│   └── vite-env.d.ts   # Vite environment types
├── public/             # Static assets
├── .env.example        # Environment variables template
├── index.html          # HTML entry point
├── tailwind.config.js  # Tailwind CSS configuration
├── tsconfig.json       # TypeScript configuration
└── vite.config.ts      # Vite configuration
```

## Design System

### Color Palette

**Primary (Videos Rose Red)**
- videos-50 to videos-900 (Primary color: videos-500 #E11D48)

**Neutrals**
- neutral-50 to neutral-900

**Semantic Colors**
- Success: #22C55E
- Warning: #F59E0B
- Error: #EF4444
- Info: #3B82F6

### Typography

- Font Family: Inter (loaded from Google Fonts)
- Type Scale: text-xs (12px) to display-lg (48px)
- Line heights follow Lexi design system standards

### Spacing

8px grid system:
- space-1: 4px
- space-2: 8px
- space-3: 12px
- space-4: 16px
- etc.

### Components

Default styling includes:
- Border radius: 8px
- Card shadow: shadow-md
- Elevated elements: shadow-lg

## Routes

- `/` - Landing/Welcome page
- `/auth/login` - Authentication page
- `/library` - Video library view
- `/watch/:videoId` - Video player with AI chat
- `/collections` - Collection management

## Dark Mode

The app supports dark mode using Tailwind's class-based strategy. Toggle dark mode by adding/removing the `dark` class on the `<html>` element.

## Firebase Setup

1. Create a new Firebase project
2. Enable Authentication (Email/Password)
3. Create a Firestore database
4. Set up Cloud Functions (optional, for backend processing)
5. Copy your Firebase config to `.env`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
