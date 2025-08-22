# Fitness AI Game

A viral fitness knowledge game ecosystem built as a Progressive Web App, designed to teach fitness through engaging quiz formats while building community and social engagement.

## 🎯 Project Overview

The Fitness AI Game platform combines AI-generated content with expert validation, real-time social features, and gamification mechanics to create an engaging fitness education experience. Built as a PWA for seamless cross-device experiences.

## ✨ Features

- **Multi-Game Quiz System**: Equipment Identification, Form Check, Nutrition Myths, Injury Prevention, and more
- **Avatar Progression**: Visual avatar that changes based on quiz performance and fitness knowledge
- **Social Sharing**: Viral mechanics with challenge URLs and social media optimization
- **Friend Leagues**: Weekly competitions and real-time duels
- **PWA Support**: Offline capabilities and app-like experience
- **Premium Features**: Advanced customization and detailed analytics

## 🚀 Getting Started

### Prerequisites

- Node.js 16.0.0 or higher
- npm 8.0.0 or higher

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd fitness-ai-game
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env
# Edit .env with your configuration values
```

4. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components and routing
├── hooks/              # Custom React hooks
├── stores/             # State management (Zustand)
├── services/           # API services and external integrations
├── types/              # TypeScript type definitions
├── utils/              # Utility functions and helpers
└── assets/             # Static assets and images
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking

## 🧪 Testing

The project uses Jest and React Testing Library for comprehensive testing:

```bash
npm run test              # Run all tests
npm run test:watch        # Run tests in watch mode
npm run test:coverage     # Run tests with coverage report
```

## 📱 PWA Features

- Service Worker for offline functionality
- Web App Manifest for installability
- Push notifications support
- Background sync capabilities

## 🔧 Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Testing**: Jest, React Testing Library
- **PWA**: Vite PWA Plugin, Workbox

## 📊 Environment Configuration

Create a `.env` file based on `env.example` with the following variables:

- `VITE_API_URL`: Backend API endpoint
- `VITE_APP_ENV`: Environment (development/staging/production)
- `VITE_GOOGLE_CLIENT_ID`: Google OAuth client ID
- `VITE_DISCORD_CLIENT_ID`: Discord OAuth client ID
- `VITE_STRIPE_PUBLISHABLE_KEY`: Stripe payment key

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions, please open an issue in the GitHub repository or contact the development team.

## 🚧 Development Status

This project is currently in active development. See the [tasks.md](.kiro/specs/fitness-ai-game/tasks.md) file for the current implementation status and roadmap.
