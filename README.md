# The Kashmir Archive

A permanent digital archive of Kashmir's documented history — books, newspapers, academic papers, magazines, videos, and cultural records, freely accessible to all.

## Features

- **Hero Slideshow** — Cinematic crossfade slideshow with 5 slides on the homepage
- **Books Library** — Searchable, filterable catalog with pagination
- **Academic Papers** — Research papers searchable by discipline and language
- **Magazine Archive** — 12 publications with issue grids organized by year
- **Newspaper Archive** — 6 publications with year-based drilldown navigation
- **Videos** — Curated documentaries, films, and news reports with category filters
- **Culture & Arts** — Visual gallery of Kashmiri cultural heritage
- **About Page** — Full mission statement, stats, and principles
- **Contact Page** — Working contact form with validation
- **Donate Page** — Multi-method donation interface with FAQ
- **Fully Responsive** — Mobile hamburger menu, tablet, and desktop layouts
- **CMS Ready** — Optional Directus CMS integration with fallback data

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 + custom CSS design system
- **Font**: DM Sans (Google Fonts)
- **CMS** (optional): Directus
- **Deployment**: Vercel

## Quick Start (Local Development)

```bash
# Install dependencies
bun install

# Start dev server
bun run dev

# Open http://localhost:3000
```

## Deploy on Vercel

### Option A: Using the Vercel Dashboard

1. **Push to GitHub**
   - Create a new GitHub repository
   - Push all files to the repository

2. **Import to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js — no configuration needed
   - Click **Deploy**

3. **Optional: Add Directus CMS**
   - Set up a Directus instance (e.g., on Railway)
   - Add environment variable in Vercel:
     - `NEXT_PUBLIC_DIRECTUS_URL` = your Directus URL
   - Without this, the site uses built-in fallback data

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_DIRECTUS_URL` | Directus CMS API URL | No (uses fallback data if not set) |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Nav + Footer
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Design system + responsive styles
│   ├── books/              # Books listing page
│   ├── academia/           # Academic papers page
│   ├── magazines/          # Magazine brands + [slug] pages
│   ├── newspapers/         # Newspaper brands + [slug] pages
│   ├── videos/             # Videos page
│   ├── culture/            # Culture & Arts gallery
│   ├── about/              # About page
│   ├── contact/            # Contact form page
│   └── donate/             # Donation page
├── components/
│   └── kashmir/
│       ├── Nav.tsx              # Responsive nav with mobile menu
│       ├── Footer.tsx           # Footer with newsletter
│       ├── HeroSlideshow.tsx    # Hero crossfade slideshow
│       ├── BookSlider.tsx       # Responsive book carousel
│       ├── VideoGrid.tsx        # Video preview grid
│       ├── IssueList.tsx        # Paginated issue list
│       ├── MagazineIssueGrid.tsx # Magazine issue grid by year
│       └── NewspaperYearDrilldown.tsx # Newspaper year cards
└── lib/
    ├── brands.ts           # Magazine & newspaper brand data
    ├── directus.ts         # Directus CMS API client
    └── archive-data.ts     # Fallback data (books, papers, videos)
```

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--slate-dark` | `#2A343C` | Nav background, dark sections |
| `--slate` | `#3E4D57` | Secondary dark |
| `--linen` | `#E8E6D9` | Page background |
| `--white` | `#FAFAF8` | Card backgrounds |
| `--ink` | `#1A1C1B` | Primary text |
| `--green` | `#2D5A3D` | Accent color, CTAs |
| `--red` | `#D93025` | Disclaimer labels |
| `--border` | `#D0CEC4` | Borders, dividers |

## Responsive Breakpoints

- **Mobile**: ≤ 480px (1 column, hamburger menu, swipe-friendly cards)
- **Tablet**: 481px – 768px (2 columns, condensed nav)
- **Desktop**: 769px – 1024px (3 columns, full nav)
- **Large**: > 1024px (4 columns, full layout)

## Build & Lint

```bash
# Run ESLint
bun run lint

# Build for production
bun run build
```

## License

All content is preserved for educational and historical purposes. No copyright infringement intended.
