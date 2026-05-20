# Reelax – Movie Streaming Platform UI

A pixel-perfect React JS implementation of the Reelax streaming platform UI built as part of the Reelax hiring assignment.

## 🎬 Tech Stack

- **React 19** + **Vite** (fast HMR dev server)
- **React Router DOM v7** – client-side routing
- **Vanilla CSS** – design system with CSS custom properties
- **Component-based architecture** – fully modular

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar/          # Sticky nav with search & scroll effects
│   ├── Hero/            # Full-screen featured movie banner
│   ├── MovieCard/       # Individual movie card with hover overlay
│   ├── MovieRow/        # Horizontal scrollable row with arrows
│   ├── CategoryFilter/  # Genre filter pill tabs
│   └── Footer/          # Footer with links & social
├── pages/
│   ├── HomePage.jsx     # Main landing page
│   ├── MoviesPage.jsx   # Movies listing
│   ├── ShowsPage.jsx    # TV Shows listing
│   └── WatchlistPage.jsx # Saved watchlist
├── data/
│   └── movies.js        # Static movie data
├── App.jsx              # Router + layout
└── index.css            # Global design tokens & styles
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## ✨ Features

- **Full-screen Hero** with animated backdrop, IMDb rating, genre badges & CTA buttons
- **Horizontal movie rows** with keyboard-accessible scroll arrows & edge fade
- **Movie cards** with hover overlay (play, wishlist, info), poster zoom, and rating badge
- **Category filter** sticky bar with active pill state
- **Continue Watching** section with progress bars
- **Search bar** toggle in navbar
- **Responsive** layout for desktop, tablet & mobile
- **Dark theme** with red accent gradient design system

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#0A0A0F` |
| Accent | `#E50914 → #FF6B35` |
| Text Primary | `#FFFFFF` |
| Text Secondary | `#B3B3C3` |
| Font | Inter (Google Fonts) |

## 📄 Pages

| Route | Page |
|---|---|
| `/` | Home (Hero + Rows + Continue Watching) |
| `/movies` | Movies listing |
| `/shows` | TV Shows listing |
| `/watchlist` | My List (empty state) |
