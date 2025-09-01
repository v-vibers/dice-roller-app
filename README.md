# 🎲 Dice Roller App

A modern dice rolling application built with React, TypeScript, and Vite. Roll various types of dice, track your rolls, and enjoy a clean, responsive interface.

## Features

- **Multiple Dice Types**: Support for D4, D6, D8, D10, D12, and D20
- **Configurable Dice Count**: Roll 1-6 dice at once
- **Roll History**: Track your last 10 rolls with timestamps
- **Responsive Design**: Works on desktop and mobile devices
- **Visual Dice**: Unicode dice emojis for D6, numbers for other dice types
- **Smooth Animations**: Rolling animations and visual feedback

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

### Testing

Run the test suite:
```bash
npm test        # Run tests in watch mode
npm run test:run # Run tests once
```

### Building

Build for production:
```bash
npm run build
```

### Linting

Run ESLint:
```bash
npm run lint
```

## Project Structure

```
src/
├── App.tsx          # Main application component
├── App.css          # Application styles
├── App.test.tsx     # Test suite
├── main.tsx         # Application entry point
└── test/
    └── setup.ts     # Test configuration
```

## Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Vitest** - Testing framework
- **React Testing Library** - Component testing utilities
- **ESLint** - Code linting
