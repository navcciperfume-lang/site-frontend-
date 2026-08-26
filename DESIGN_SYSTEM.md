# NAVCCI Design System

Extracted from the existing NAVCCI visual language. Do not invent unrelated styles — follow this document.

---

## Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-bg` | `#f4f1ea` | Page background, main canvas |
| `--color-surface` | `#efe8de` | Card backgrounds, secondary surfaces |
| `--color-surface-hover` | `#e6ddd0` | Hover states on surfaces |
| `--color-text-primary` | `#171713` | Headings, body text, icons |
| `--color-text-secondary` | `#655e53` | Descriptions, subtitles |
| `--color-text-muted` | `#817767` | Labels, captions, timestamps |
| `--color-accent` | `#987000` | Links, focus rings, highlights |
| `--color-accent-light` | `#d4a843` | Hover states, secondary accent |
| `--color-border` | `#e0ddd4` | Subtle dividers |
| `--color-white` | `#ffffff` | Cart drawer bg, modals |
| `--color-success` | `#28a745` | Toast success |
| `--color-error` | `#dc3545` | Toast error, destructive actions |

---

## Typography

### Font Families
- **Headings:** `"Instrument Serif", serif`
- **Body/UI:** `"Instrument Sans", sans-serif`
- **Monospace/Code:** `monospace` (admin JSON editors only)

### Font Weights
| Weight | Value | Usage |
|--------|-------|-------|
| Regular | 400 | Body text, Instrument Serif headings |
| Medium | 500 | UI labels, button text, nav links |
| Semibold | 600 | Section headings, form labels |

### Font Sizes
| Size | Usage |
|------|-------|
| 48px | Hero page titles (Privacy, Refund, 404) |
| 36px | Error page heading |
| 24-32px | Section headings (Hero Carousel) |
| 18-20px | Card titles, product names |
| 14-16px | Body text, descriptions, form inputs |
| 12-13px | Labels, captions, button text, meta info |
| 11px | Compact buttons (ADD TO CART) |

### Letter Spacing
| Value | Usage |
|-------|-------|
| `0.06em` | Uppercase button text, nav links |
| `0.14em` | "VIEW ALL FRAGRANCES", section labels |
| `0.2em` | Spacing variant for wider labels |

---

## Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | 4px | Tight inner spacing |
| `--space-sm` | 8px | Card gaps, inline spacing |
| `--space-md` | 12px | Component inner gaps |
| `--space-base` | 16px | Standard margins, padding |
| `--space-lg` | 24px | Section padding, form spacing |
| `--space-xl` | 32px | Large section gaps |
| `--space-2xl` | 48px | Major section separators |
| `--space-3xl` | 80px | Page bottom padding |

---

## Border Radius

| Value | Usage |
|-------|-------|
| 0 (none) | Primary buttons, nav links, cards |
| 2px | Subtle rounding (admin only) |
| 4px | Admin sections, toasts |
| 50% | Circular avatars, icon backgrounds |

---

## Buttons

### Primary Button
- Background: `#171713`
- Text: `#f4f1ea`
- Font: Instrument Sans, 13px, weight 500
- Letter spacing: `0.06em`
- Text transform: uppercase
- Padding: `12px 32px`
- Border: none
- Border radius: 0
- Cursor: pointer
- Hover: `#2a2a24` (subtle lighten)
- Focus visible: `2px solid #987000`, offset 2px

### Secondary/Ghost Button
- Background: transparent
- Border: `1px solid #171713`
- Text: `#171713`
- Same font/padding as primary
- Hover: `#171713` bg, `#f4f1ea` text

### ADD TO CART Button (pcard-bag)
- Background: `#EFE8DE`
- Text: `#171713`
- Font: Instrument Sans, 11px, weight 500
- Height: 36px
- Width: 36px (collapsed) → 124px (expanded on hover)
- Text slides in from left, icon anchored right
- Hover: text appears, width expands

---

## Input Fields

- Background: `#ffffff`
- Border: `1px solid #e0ddd4`
- Border radius: 0
- Padding: `12px 16px`
- Font: Instrument Sans, 14px
- Focus: `1px solid #987000` (gold accent)
- Placeholder color: `#817767`
- Error: `1px solid #dc3545`

---

## Breakpoints

| Name | Value | Target |
|------|-------|--------|
| Mobile | < 600px | Phones |
| Tablet | 600px - 809px | Small tablets |
| Desktop | 810px+ | Desktop/laptop |
| Large | 1200px+ | Wide screens |

---

## Shadows

| Type | Value | Usage |
|------|-------|-------|
| Subtle | `0 1px 3px rgba(0,0,0,0.08)` | Cards on hover |
| Medium | `0 4px 12px rgba(0,0,0,0.15)` | Toasts, dropdowns |
| Heavy | `0 8px 32px rgba(0,0,0,0.2)` | Cart drawer, modals |

---

## Animation

### Easing Curves
| Name | Value | Usage |
|------|-------|-------|
| Default | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Page transitions, fade-ins |
| Spring | Framer Motion spring | Micro-interactions |
| Smooth | `cubic-bezier(0.4, 0, 0.2, 1)` | Hover states |

### Durations
| Duration | Usage |
|----------|-------|
| 0.2s | Hover states, focus rings |
| 0.3s | Page transitions, fade animations |
| 0.35s | Underline fill animations |
| 0.4s | Section reveal animations |
| 4s | Toast auto-dismiss |

### Page Transitions
- All page transitions use fade: opacity 0→1→0
- Duration: 0.3s
- Mode: `wait` (exit completes before enter)

---

## Component Patterns

### Card (Product, Category)
- Background: `#efe8de`
- No border radius
- No border
- Overflow: hidden (image bleeds to edges)
- Image on top, info below
- Hover: subtle lift or image overlay

### Section Layout
- Max width: 1200px (content), 800px (text pages)
- Horizontal padding: 24px
- Vertical gap between sections: 48px
- Background: `#f4f1ea` (default)
- Centered content with flex column

### Navigation
- Fixed top, z-index: 100
- Background: transparent → `#f4f1ea` on scroll
- Font: Instrument Sans, 13px, weight 500
- Uppercase with `0.06em` letter spacing
- Cart icon: bag SVG, 24px

### Mobile Menu (FullscreenMenu)
- Full viewport overlay
- Background: `#f4f1ea`
- Links stacked vertically, large text
- Close via X button or Escape key

---

## States Summary

### Interactive States
| State | Visual |
|-------|--------|
| Idle | Default appearance |
| Hover | Subtle background change, underline animation |
| Focus | `2px solid #987000` outline, offset 2px |
| Active | Slightly darker background |
| Loading | Spinner (24px, gold top border) |
| Success | Green toast notification |
| Error | Red toast notification |
| Disabled | Reduced opacity, no pointer events |

### Destructive Actions
- Red tint (`#dc3545`) for remove/delete
- Confirmation via clear visual feedback
- Never destructive by accident (requires explicit click)

---

## Accessibility

- All interactive elements must have visible focus states
- `prefers-reduced-motion`: disable animations
- Minimum contrast ratio: 4.5:1 for text
- Skip-to-content link for keyboard navigation
- ARIA labels on icon-only buttons
- Semantic HTML: `<main>`, `<nav>`, `<header>`, `<footer>`
