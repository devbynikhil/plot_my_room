# Plot My Room

AI-powered room visualization app that converts 2D floor plans into polished rendered outputs.

## Author

- Name: Nikhil Kumar
- Email: nk10nikhil@gmail.com
- Username: nk10nikhil

## Overview

Plot My Room is built with React Router, Vite, TypeScript, and Tailwind CSS. It allows users to:

- Upload floor plan images
- Generate AI-rendered room visualizations
- Compare original and rendered images
- Save and revisit previous projects
- Export generated render results
- Switch between light and dark themes

## Tech Stack

- React 19
- React Router 7
- TypeScript
- Tailwind CSS 4
- Vite
- Puter SDK integration for auth, storage, and workers

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables in `.env`:

```env
VITE_PUTER_WORKER_URL=""
```

3. Start development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`

## Scripts

- `npm run dev` - Start dev server
- `npm run build` - Create production build
- `npm run start` - Serve production build
- `npm run typecheck` - Run type generation and TypeScript checks
