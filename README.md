# Grafterr Landing Page

A pixel-perfect, fully responsive landing page for Grafterr's restaurant technology platform.

## Stack

**React 18** + **Vite** + **Styled-components** + **PropTypes**

## Setup

```bash
npm install
npm run dev        # development server → http://localhost:5173
npm run build      # production build
npm run preview    # preview production build
```

## Approach

### Architecture
- **Functional components only** with React hooks throughout
- **Custom hooks** for data fetching (`useContent`) and carousel state (`useCarousel`)
- **Styled-components** for all styling — no inline styles, no CSS frameworks
- **CSS custom properties** (variables) for design tokens (colours, spacing, typography, shadows)

### Data Layer
All content lives in `src/data/content.json` and is served through `src/services/api.js` which wraps each fetch in a 1000–1500ms simulated network delay.

Three named exports:
- `fetchHeroContent()` → Promise
- `fetchFeaturesContent()` → Promise
- `fetchNavigation()` → Promise

The `useContent(fetchFn)` hook handles loading, error, and retry state for any of these.

### Sections
1. **Navbar** — sticky with backdrop blur, dynamic logo + links from JSON
2. **Hero Section** — gradient headline, rich-text subheadline, gradient CTA button, two animated floating shapes (teal organic blob + coral rectangle) with independent floating keyframe animations
3. **Features Section** — accent title, subtitle with gradient divider, 3-product carousel

### Carousel
- Built with `useCarousel` hook tracking `currentIndex`
- Responsive `itemsPerView`: 1 (mobile <768px) / 2 (tablet <1024px) / 3 (desktop)
- `transform: translateX` with mathematically correct gap-aware formula for smooth 300ms cubic-bezier transitions
- Touch swipe support via `onTouchStart` / `onTouchMove` / `onTouchEnd`
- Arrow buttons disabled at boundaries

### Loading & Error States
- Shimmer skeleton components shown during the 1–1.5s data fetch
- Fade-in animation when content loads (`opacity: 0` → `opacity: 1` with `translateY`)
- Error state shows a message + **Retry** button that re-invokes the fetch

### Animations
- Floating shapes: independent `keyframes` with different durations and delays for organic motion
- Gradient button: shimmer animation on hover
- Fade-in on content load with staggered delay
- Product card hover: `translateY(-4px)` lift with shadow
- Arrow button hover: inverted fill

## Assumptions
- Product images are custom SVGs (Figma source assets not publicly accessible)
- Grafterr logo created as SVG matching brand gradient
- Grafterr accent colour for "Grafterr" text in features title is `#f97316` (orange) based on the gradient
- Font is **DM Sans** (close match to Figma's humanist sans-serif) loaded from Google Fonts

## Deployment

Push to GitHub and deploy via [Vercel](https://vercel.com) or [Netlify](https://netlify.com) — both auto-detect Vite projects with no configuration needed.

Live URL: *(add after deployment)*
