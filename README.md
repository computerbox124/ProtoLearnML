# NeuroPath - Machine Learning Course Platform

An interactive machine learning learning platform built with Next.js 16.1.0, featuring visualizations, checkpoints, and comprehensive course content.

## Features

- 📚 Comprehensive ML curriculum covering Linear Algebra, Probability, Calculus, and ML Foundations
- 🎥 Interactive video player with visualizations
- ✅ Checkpoint system that pauses lessons to test understanding
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎨 Modern UI with dark mode
- 💾 Progress tracking with localStorage
- 🔍 Full-screen video player support

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
ProtoLearnML/
├── app/                    # Next.js App Router
├── components/             # React components
│   ├── layout/            # Layout components (Sidebar, Header)
│   ├── player/            # Video player components
│   ├── checkpoints/      # Checkpoint system
│   ├── visualizers/       # Visualization components
│   └── content/           # Content tabs (Learn, Quiz, Assignment)
├── lib/                    # Utilities and hooks
│   ├── data/             # Curriculum data
│   ├── utils/            # Utility functions
│   └── hooks/            # Custom React hooks
└── types/                  # TypeScript type definitions
```

## Deployment

The app is configured for Vercel deployment. Simply connect your repository to Vercel and deploy.

## Technologies

- Next.js 16.1.0
- React 19
- TypeScript
- Tailwind CSS
- Lucide React (icons)
- Framer Motion (animations)
