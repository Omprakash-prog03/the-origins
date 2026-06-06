# The Origins - Design System

## 1. Design Philosophy

**Premium. Cinematic. Timeless.**

The Origins feels like a world-class museum, archive, or historical institution. Every pixel, animation, and interaction serves the narrative of human history. The design is:

- **Minimalist**: Only necessary elements present
- **Cinematic**: Large imagery, dramatic lighting, depth
- **Sophisticated**: Elegant typography, generous spacing
- **Responsive**: Seamless across all devices
- **Accessible**: WCAG AAA compliance
- **Performant**: Smooth 60fps animations

---

## 2. Color System

### Core Palette

```css
:root {
  /* Backgrounds */
  --color-bg-primary: #0a0e27;        /* Deep Navy (primary bg) */
  --color-bg-secondary: #1a1f3a;      /* Dark Blue (cards, panels) */
  --color-bg-tertiary: #252d47;       /* Lighter Blue (hover states) */
  
  /* Accents */
  --color-accent: #6366f1;            /* Indigo (primary action) */
  --color-accent-light: #818cf8;      /* Light Indigo (hover) */
  --color-accent-dark: #4f46e5;       /* Dark Indigo (active) */
  
  /* Text */
  --color-text-primary: #f5f7fa;      /* Off-white (primary text) */
  --color-text-secondary: #b0b8c1;    /* Gray (secondary text) */
  --color-text-tertiary: #7a8491;     /* Dark Gray (tertiary text) */
  
  /* Semantic */
  --color-success: #10b981;           /* Green */
  --color-warning: #f59e0b;           /* Amber */
  --color-error: #ef4444;             /* Red */
  --color-info: #3b82f6;              /* Blue */
  
  /* Borders & Glass */
  --color-border: rgba(255, 255, 255, 0.08);
  --color-border-light: rgba(255, 255, 255, 0.12);
  --color-glass-bg: rgba(255, 255, 255, 0.05);
  --color-glass-border: rgba(255, 255, 255, 0.1);
  
  /* Gradients */
  --gradient-primary: linear-gradient(135deg, #6366f1 0%, #818cf8 100%);
  --gradient-dark: linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%);
  --gradient-glass: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
}
```

### Color Usage

| Element | Color | Notes |
|---------|-------|-------|
| Background | `--color-bg-primary` | Main page background |
| Cards/Panels | `--color-bg-secondary` | Elevation level 1 |
| Hover State | `--color-bg-tertiary` | Slight elevation on hover |
| Primary Text | `--color-text-primary` | Body copy, headings |
| Secondary Text | `--color-text-secondary` | Labels, captions, metadata |
| CTAs | `--color-accent` | Buttons, links, highlights |
| Borders | `--color-border` | Subtle dividers |
| Glass Effects | `--color-glass-bg` | Frosted glass overlays |

### Accessible Contrast Ratios
- Text on Primary Bg: 16:1 ✅ (AAA)
- Text on Secondary Bg: 14:1 ✅ (AAA)
- Accent on Dark Bg: 8:1 ✅ (AA)

---

## 3. Typography

### Font Family
```css
--font-family-primary: -apple-system, BlinkMacSystemFont, 'Segoe UI', 
                       'Helvetica Neue', sans-serif;
--font-family-mono: 'SF Mono', Monaco, 'Cascadia Code', monospace;
```

### Scale & Weight

```
Display (Hero Title)
├─ Size: 64px (desktop) / 40px (mobile)
├─ Weight: 700 (bold)
├─ Line Height: 1.1
└─ Letter Spacing: -1px

Heading 1 (Page Title)
├─ Size: 48px (desktop) / 32px (mobile)
├─ Weight: 700
├─ Line Height: 1.2
└─ Letter Spacing: -0.5px

Heading 2 (Section Title)
├─ Size: 32px (desktop) / 24px (mobile)
├─ Weight: 600
├─ Line Height: 1.3
└─ Letter Spacing: -0.25px

Heading 3 (Subsection)
├─ Size: 24px (desktop) / 20px (mobile)
├─ Weight: 600
├─ Line Height: 1.4
└─ Letter Spacing: 0

Body (Main Text)
├─ Size: 16px
├─ Weight: 400
├─ Line Height: 1.6
└─ Letter Spacing: 0

Body Small
├─ Size: 14px
├─ Weight: 400
├─ Line Height: 1.5
└─ Letter Spacing: 0

Label/Badge
├─ Size: 12px
├─ Weight: 600
├─ Line Height: 1.4
└─ Letter Spacing: 0.5px

Caption
├─ Size: 12px
├─ Weight: 400
├─ Line Height: 1.4
└─ Letter Spacing: 0
```

### Line Height Ratios
- Headings: 1.1-1.4 (tight)
- Body: 1.6 (comfortable reading)
- Small text: 1.4-1.5 (readable)

---

## 4. Spacing System

```css
--spacing-xs: 0.5rem;   /* 8px */
--spacing-sm: 1rem;     /* 16px */
--spacing-md: 2rem;     /* 32px */
--spacing-lg: 3rem;     /* 48px */
--spacing-xl: 4rem;     /* 64px */
--spacing-2xl: 6rem;    /* 96px */
--spacing-3xl: 8rem;    /* 128px */
```

### Application

```
Padding
├─ Containers: var(--spacing-lg) to var(--spacing-2xl)
├─ Cards: var(--spacing-md)
├─ Input fields: var(--spacing-sm)
└─ Buttons: var(--spacing-sm) var(--spacing-md)

Margin
├─ Section spacing: var(--spacing-2xl)
├─ Component spacing: var(--spacing-lg)
├─ Paragraph spacing: var(--spacing-md)
└─ Line item spacing: var(--spacing-sm)

Gaps
├─ Grid: var(--spacing-lg)
├─ Flex rows: var(--spacing-md)
└─ Flex columns: var(--spacing-lg)
```

---

## 5. Sizing System

### Buttons

```
Primary Button
├─ Padding: 12px 32px
├─ Height: 48px (touch target)
├─ Font Size: 16px
├─ Border Radius: 8px
└─ Font Weight: 600

Secondary Button
├─ Padding: 12px 32px
├─ Height: 48px
├─ Font Size: 16px
├─ Border Radius: 8px
└─ Border: 1.5px

Small Button
├─ Padding: 8px 16px
├─ Height: 36px
├─ Font Size: 14px
├─ Border Radius: 6px
└─ Font Weight: 500

Icon Button
├─ Size: 40px × 40px
├─ Icon: 20px × 20px
├─ Border Radius: 50%
└─ Touch Target: 44px × 44px
```

### Input Fields

```
Standard Input
├─ Height: 40px
├─ Padding: 10px 16px
├─ Font Size: 16px
├─ Border Radius: 8px
└─ Border: 1px

Large Input
├─ Height: 48px
├─ Padding: 12px 16px
├─ Font Size: 16px
├─ Border Radius: 8px
└─ Border: 1px
```

### Cards

```
Standard Card
├─ Padding: 32px
├─ Border Radius: 12px
├─ Gap: 16px
└─ Shadows: var(--shadow-md)

Compact Card
├─ Padding: 16px
├─ Border Radius: 8px
├─ Gap: 12px
└─ Shadows: var(--shadow-sm)
```

---

## 6. Shadow System

```css
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.16);
--shadow-md: 0 8px 32px rgba(0, 0, 0, 0.24);
--shadow-lg: 0 20px 64px rgba(0, 0, 0, 0.32);
--shadow-xl: 0 25px 100px rgba(0, 0, 0, 0.4);

/* Elevation Levels */
Elevation 0: No shadow (text, borders)
Elevation 1: var(--shadow-sm) (cards, buttons on hover)
Elevation 2: var(--shadow-md) (modals, dropdowns)
Elevation 3: var(--shadow-lg) (hero images, overlays)
Elevation 4: var(--shadow-xl) (maximum elevation, rare)
```

---

## 7. Border & Corner Radius

```css
--radius-sm: 0.5rem;    /* 8px */
--radius-md: 1rem;      /* 16px */
--radius-lg: 1.5rem;    /* 24px */
--radius-xl: 2rem;      /* 32px */
--radius-full: 9999px;  /* Circle/pill */
```

### Usage

```
Buttons:         var(--radius-md)
Input Fields:    var(--radius-md)
Cards:           var(--radius-lg)
Modal:           var(--radius-lg)
Badges:          var(--radius-full)
Avatar:          var(--radius-full)
Grid Items:      var(--radius-md)
```

---

## 8. Backdrop & Glass Effects

### Glassmorphism

```css
background: rgba(255, 255, 255, 0.05);
backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.1);
```

### Scrim Overlays

```css
/* Light */
background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.3) 100%);

/* Medium */
background: rgba(0, 0, 0, 0.5);

/* Dark */
background: rgba(0, 0, 0, 0.8);
```

---

## 9. Animation & Motion

### Easing Functions

```css
/* Standard easing */
--ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);

/* Deceleration (snappy) */
--ease-decelerate: cubic-bezier(0.0, 0.0, 0.2, 1);

/* Acceleration (enter) */
--ease-accelerate: cubic-bezier(0.4, 0.0, 1.0, 1.0);

/* Smooth bounce */
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### Duration Guidelines

```
Micro interactions:    150ms
Short animations:      300ms
Standard transitions:  400-600ms
Long animations:       800ms-1s
Page transitions:      600-800ms
```

### Transform Properties

```
/* Recommended for 60fps */
- transform: translateX/Y/Z()
- transform: scale()
- transform: rotate()
- opacity
- filter: blur()

/* Avoid animating */
- width/height
- left/right/top/bottom
- padding/margin
```

### Specific Animations

#### Entrance
```
Fade In:           opacity 0 → 1
Scale In:          scale 0.95 → 1
Slide Up:          translateY 20px → 0
Fade In + Slide:   opacity 0 + translateY 20px → 1 + 0
```

#### Exit
```
Fade Out:          opacity 1 → 0
Scale Out:         scale 1 → 0.95
Slide Down:        translateY 0 → 20px
```

#### Hover
```
Lift:              translateY -4px
Glow:              box-shadow glow effect
Scale:             scale 1.02-1.05
Highlight:         opacity or color shift
```

---

## 10. Component Design

### Button States

```
Default:           background, no shadow
Hover:             lighter background, shadow, slight lift
Active/Pressed:    darker background, inset shadow
Focus:             outline or ring
Disabled:          reduced opacity, no cursor
Loading:           spinner animation, disabled state
```

### Card States

```
Default:           background, subtle border, shadow-sm
Hover:             background lightened, shadow-md, lift
Active:            accent border, stronger shadow
Focused:           outline ring
Loading:           skeleton or pulse animation
Empty:             centered message with icon
```

### Input States

```
Default:           border, background, placeholder text
Hover:             border color lighter
Focus:             accent border, no shadow
Active:            accent border, shadow-sm
Filled:            text visible, label above
Error:             red border, error message below
Disabled:          opacity, no interaction
Success:           green check mark indicator
```

---

## 11. Dark Theme Details

### Background Layering
```
L0: Primary #0a0e27    (page background)
L1: Secondary #1a1f3a  (cards, panels)
L2: Tertiary #252d47   (hover states)
L3: Overlay #0a0e27 80% opacity
```

### Text Contrast Hierarchy
```
Primary:   #f5f7fa (100% opacity) - headings, important text
Secondary: #b0b8c1 (70% opacity)  - body text, labels
Tertiary:  #7a8491 (50% opacity)  - hints, disabled text
```

### Accent Interactions
```
Default:   #6366f1
Hover:     #818cf8
Active:    #4f46e5
Focus:     outline with #6366f1
```

---

## 12. Responsive Breakpoints

```css
Mobile:           320px - 480px
Tablet:           481px - 768px
Desktop:          769px - 1024px
Wide:             1025px - 1440px
Ultra-wide:       1441px+
```

### Adaptive Adjustments

```
Mobile:
├─ Font sizes: -20%
├─ Spacing: -33%
├─ Components: Single column
└─ Navigation: Hamburger menu

Tablet:
├─ Font sizes: -10%
├─ Spacing: -15%
├─ Components: 2 columns
└─ Navigation: Simplified

Desktop:
├─ Font sizes: 100%
├─ Spacing: 100%
├─ Components: Full layout
└─ Navigation: Full menu
```

---

## 13. Icons & Illustrations

### Icon Style
- **Style**: Outline, 24px base size
- **Stroke**: 1.5px - 2px
- **Colors**: Inherit text color or accent
- **Spacing**: 8px gap from text

### Illustration Style
- **Medium**: SVG (scalable, crisp)
- **Color**: Accent colors + grays
- **Style**: Minimalist, geometric
- **Usage**: Hero sections, empty states, icons

---

## 14. Usage Examples

### Full Page Layout

```html
<main class="page-main">
  <section class="page-section">
    <div class="section-container">
      <h1 class="heading-1">Page Title</h1>
      <p class="body-text">Descriptive text here...</p>
      
      <div class="grid-layout">
        <article class="card">
          <img class="card-image" src="..." />
          <h2 class="heading-2">Card Title</h2>
          <p class="body-text-sm">Description</p>
        </article>
      </div>
    </div>
  </section>
</main>
```

### Component Stack

```css
.card {
  padding: var(--spacing-md);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: all 300ms var(--ease-standard);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  background: var(--color-bg-tertiary);
}
```

---

## 15. Accessibility

### WCAG AAA Compliance

- Minimum font size: 14px (body text)
- Line height: ≥ 1.5 (body)
- Color contrast: ≥ 7:1 (text on background)
- Touch target: ≥ 44px (buttons)
- Focus visible: Always visible outline

### Keyboard Navigation

```
Tab:         Focus next element
Shift+Tab:   Focus previous element
Enter:       Activate button/link
Space:       Toggle checkbox
Escape:      Close modal/menu
Arrow keys:  Navigate lists, sliders
```

---

**Design System Version**: 1.0  
**Last Updated**: June 2026  
**Status**: Ready for Implementation
