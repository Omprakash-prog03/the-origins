# The Origins - Architecture & Design Document

## Executive Summary
The Origins is a production-ready, world-class visual encyclopedia of human history. It combines premium UI/UX comparable to Apple and Stripe with deep historical data, interactive timelines, and cinematic animations.

---

## 1. Tech Stack

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Modern styling with CSS Grid, Flexbox, custom properties
- **JavaScript (Vanilla ES6+)** - No frameworks initially, but can scale to React/Vue if needed
- **Gsap** - Premium animations and timeline controls
- **Three.js** (optional) - 3D world map visualization

### Backend (Future)
- **Node.js + Express** - API server
- **PostgreSQL** - Relational database for historical data
- **Redis** - Caching and search optimization
- **Elasticsearch** - Full-text search across 500k+ events

### Infrastructure
- **Vercel/Netlify** - Frontend deployment
- **AWS/DigitalOcean** - Backend hosting
- **CDN** - Global content delivery
- **Build Tools**: Webpack/Vite for asset bundling

---

## 2. Folder Structure

```
the-origins/
├── index.html                 # Landing page
├── public/
│   ├── images/
│   │   ├── heroes/           # Hero images for events
│   │   ├── maps/             # Historical maps
│   │   ├── people/           # Historical figures
│   │   └── civilizations/    # Civilization images
│   ├── icons/                # SVG icons
│   └── data/
│       ├── events.json       # All historical events
│       ├── people.json       # Historical figures
│       ├── civilizations.json # Civilizations data
│       └── eras.json         # Eras and periods
├── src/
│   ├── css/
│   │   ├── reset.css         # CSS reset and base
│   │   ├── variables.css     # Design tokens
│   │   ├── typography.css    # Font sizing, weights
│   │   ├── components.css    # Component styles
│   │   ├── animations.css    # GSAP animations
│   │   └── responsive.css    # Media queries
│   ├── js/
│   │   ├── main.js           # App entry point
│   │   ├── router.js         # Page routing
│   │   ├── data-loader.js    # JSON data fetching
│   │   ├── components/
│   │   │   ├── timeline.js   # Timeline explorer component
│   │   │   ├── year-view.js  # Year view component
│   │   │   ├── event-card.js # Event card component
│   │   │   ├── map.js        # Interactive map
│   │   │   └── search.js     # Search engine
│   │   ├── animations/
│   │   │   ├── page-transitions.js
│   │   │   ├── scroll-effects.js
│   │   │   └── timeline-zoom.js
│   │   ├── utils/
│   │   │   ├── date-utils.js
│   │   │   ├── formatting.js
│   │   │   └── math-helpers.js
│   │   └── state/
│   │       └── store.js      # Global state management
│   └── pages/
│       ├── hero.html         # Landing page
│       ├── timeline.html     # Timeline explorer
│       ├── year.html         # Year view
│       ├── event.html        # Event detail page
│       ├── person.html       # Historical figure page
│       └── civilization.html # Civilization page
├── docs/
│   ├── design-system.md      # Colors, typography, spacing
│   ├── component-library.md  # UI component specs
│   └── data-schema.md        # Data structure documentation
├── package.json
├── webpack.config.js
└── README.md
```

---

## 3. Database Schema

### Core Entities

```
eras (id, name, start_year, end_year, description, color)
centuries (id, era_id, name, start_year, end_year)
years (id, century_id, year, world_population, major_events_count)
events (id, title, year, month, day, category, description, impact, source, coordinates)
people (id, name, birth_year, death_year, biography, achievements, civilization_id)
civilizations (id, name, start_year, end_year, origin_location, description)
locations (id, name, latitude, longitude, region, current_country)
relationships (id, entity_type_1, entity_id_1, relationship_type, entity_type_2, entity_id_2)
```

---

## 4. Design System

### Color Palette
```
Primary: #0a0e27 (Deep Navy)
Secondary: #1a1f3a (Dark Blue)
Accent: #6366f1 (Indigo)
Accent Light: #818cf8 (Light Indigo)
Text Primary: #f5f7fa (Off-white)
Text Secondary: #b0b8c1 (Gray)
Border: rgba(255, 255, 255, 0.08)
Glass: rgba(255, 255, 255, 0.05)
```

### Typography
```
Font Family: -apple-system, BlinkMacSystemFont, 'Segoe UI'
Sizes: 12px, 14px, 16px, 18px, 20px, 24px, 32px, 48px, 64px
Weights: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)
Line Height: 1.5 (body), 1.2 (headings)
Letter Spacing: -0.5px (headings), 0 (body), 0.5px (labels)
```

### Spacing Scale
```
xs: 0.5rem (8px)
sm: 1rem (16px)
md: 2rem (32px)
lg: 3rem (48px)
xl: 4rem (64px)
2xl: 6rem (96px)
```

### Shadows & Effects
```
Small: 0 2px 8px rgba(0, 0, 0, 0.16)
Medium: 0 8px 32px rgba(0, 0, 0, 0.24)
Large: 0 20px 64px rgba(0, 0, 0, 0.32)
Blur: 20px (glassmorphism)
```

---

## 5. Component Architecture

### Core Components

#### 1. Timeline Explorer
- Horizontal scrollable timeline
- Era groupings with zoom levels
- Year-by-year drill-down
- GSAP animations for smooth transitions
- Interactive markers for major events

#### 2. Year View
- Grid layout showing all categories
- Event cards with lazy loading
- World map for selected year
- Population stats and metrics
- Related people section

#### 3. Event Cards
- Hero image
- Title and summary
- Timeline indicator
- Impact badge
- Click to expand to detail page

#### 4. Navigation
- Fixed header with logo
- Search integration
- Breadcrumb trail
- Back navigation

#### 5. Interactive Map
- Canvas or SVG-based world map
- Era-based border rendering
- Hover to highlight regions
- Click to view region events

#### 6. Search System
- Real-time filtering
- Faceted search (people, events, years)
- Typeahead suggestions
- Full-text matching

---

## 6. Animation Strategy

### Principles
- Smooth, 60fps animations
- Purposeful motion (never distracting)
- Consistent easing functions
- Staggered animations for groups
- GPU-accelerated transforms

### Animation Types

#### 1. Page Transitions
- Fade in/out with scale
- Duration: 400-600ms
- Easing: cubic-bezier(0.4, 0, 0.2, 1)

#### 2. Timeline Zoom
- Smooth camera movement
- Parallax background layers
- Duration: 600-1000ms
- Cascading card animations

#### 3. Scroll Effects
- Parallax backgrounds
- Sticky elements
- Progressive reveals
- Smooth scroll-to behavior

#### 4. Interactive Hover
- Card lift (translateY)
- Background shifts
- Glow effects (box-shadow)
- Subtle scale transforms

#### 5. Loading States
- Skeleton screens
- Pulse animations
- Progress indicators
- Smooth state transitions

---

## 7. Data Model & Relationships

```
Era (1900-2000)
├── Century (1900-2000)
│   ├── Year (1945)
│   │   ├── Event (Atomic Bomb)
│   │   │   ├── Location (Japan)
│   │   │   ├── People (Oppenheimer, Truman)
│   │   │   └── Related Events
│   │   └── Event (United Nations Founded)
│   │       └── Location (San Francisco)
├── Civilization (Modern Era)
├── People
└── Locations
```

### Relationship Types
- `founded_in` (Event → Location, Civilization → Location)
- `influenced_by` (Person → Event)
- `occurred_during` (Event → Year)
- `participated_in` (Person → Event)
- `leader_of` (Person → Civilization)
- `succeeded_by` (Civilization → Civilization)

---

## 8. Pages & User Flows

### Page 1: Landing Page (`/`)
- Hero section with animated background
- Interactive timeline preview
- CTA: "Explore Timeline"
- Statistics: Years covered, Events, Civilizations
- Feature highlights

### Page 2: Timeline Explorer (`/timeline`)
- Full-width interactive timeline
- Zoom controls (Era → Century → Year)
- Event density visualization
- Quick jump to specific year
- Advanced filters

### Page 3: Year View (`/year/:year`)
- World population metric
- Major nations grid
- Events by category (Politics, Science, Culture, etc.)
- People born/died that year
- World map for that period

### Page 4: Event Detail (`/event/:id`)
- Hero image
- Title, summary, detailed description
- Timeline position with context
- Related events
- Related people
- Historical significance rating

### Page 5: Person Page (`/person/:id`)
- Biography
- Birth/death years with events
- Major achievements
- Related civilizations
- Related events timeline

### Page 6: Civilization Page (`/civilization/:id`)
- Overview map and timeline
- Key leaders
- Major achievements
- Cultural contributions
- Geographic extent

### Page 7: Search Results (`/search?q=query`)
- Categorized results (People, Events, Civilizations)
- Relevance ranking
- Quick preview on hover
- Filters and refinements

---

## 9. Starter Content Map

### Eras (15 total)
1. Human Evolution (4M BCE - 10K BCE)
2. Stone Age (10K BCE - 3K BCE)
3. Bronze Age (3K BCE - 1.2K BCE)
4. Iron Age (1.2K BCE - 500 BCE)
5. Classical Era (500 BCE - 500 CE)
6. Medieval Era (500 - 1400)
7. Renaissance (1400 - 1600)
8. Age of Exploration (1500 - 1800)
9. Enlightenment (1600 - 1800)
10. Industrial Revolution (1760 - 1840)
11. Modern Era (1840 - 1945)
12. Cold War (1945 - 1991)
13. Digital Age (1991 - 2000)
14. Internet Era (2000 - 2020)
15. AI Era (2020 - Present)

### Sample Events per Era (500+ total)
- 50+ events per major era
- 20+ events per century
- Focus on:
  - Politics & Wars
  - Science & Technology
  - Culture & Arts
  - Economy & Trade
  - Religion & Philosophy
  - Exploration & Geography

---

## 10. Performance Optimization

### Frontend
- Lazy loading for images
- Code splitting by page
- CSS minification and critical path
- Image optimization (WebP with fallbacks)
- Service Worker for offline support

### Backend (Future)
- Database indexing on frequently searched fields
- Redis caching for year/era queries
- CDN for static assets
- API response compression (gzip)

### Metrics
- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1
- Lighthouse Score: 95+

---

## 11. Deployment Strategy

### Development
```bash
npm install
npm run dev  # Local dev server with hot reload
```

### Build
```bash
npm run build  # Production build
npm run optimize  # Image optimization, minification
```

### Deployment
- **Frontend**: Vercel with automatic deploys
- **Backend**: AWS Lambda/EC2
- **CDN**: Cloudflare or AWS CloudFront
- **Database**: PostgreSQL on AWS RDS
- **Monitoring**: Sentry, DataDog

### Environments
- Development: localhost:3000
- Staging: staging.theorigins.com
- Production: theorigins.com

---

## 12. Future Enhancements

### Phase 2
- Advanced filtering and saved searches
- User accounts and bookmarking
- Collaborative timelines
- Historical articles and deep dives

### Phase 3
- 3D interactive globe
- AR historical scene recreation
- AI-powered natural language queries
- Multi-language support

### Phase 4
- Mobile app (React Native)
- Offline support (full data sync)
- Real-time collaborative exploration
- Academic API access

---

## 13. Content Generation Strategy

### Data Sources
- Wikipedia (events, people, dates)
- Academic databases (historical accuracy)
- Museums and archives (images, descriptions)
- Primary sources (letters, documents)

### AI-Assisted Content
- Event summaries (GPT-4)
- Biography generation
- Related entity suggestions
- Timeline conflict detection

### Quality Assurance
- Historian review (500+ events)
- Cross-reference verification
- Duplicate detection
- Temporal consistency checks

---

## Getting Started

### Phase 1: Foundation (Week 1-2)
✅ Architecture plan
✅ Design system
⏳ Data schema
⏳ Core pages (hero, timeline)

### Phase 2: Core Features (Week 3-4)
⏳ Timeline explorer
⏳ Year view
⏳ Event details
⏳ Initial 500 events

### Phase 3: Polish & Launch (Week 5-6)
⏳ Search system
⏳ Animations & interactions
⏳ Performance optimization
⏳ Launch

---

**Document Version**: 1.0  
**Last Updated**: June 2026  
**Status**: Ready for Implementation
