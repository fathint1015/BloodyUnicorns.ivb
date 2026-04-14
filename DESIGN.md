# Design Brief: Bloody Unicorns

## Purpose
Premium cinematic single-page sports team landing page. Establish brand dominance through aggressive visuals, minimal text, and high-energy animations.

## Tone
Brutalist-minimal, aggressive, high-energy, premium. Industrial precision meets competitive passion.

## Differentiation
Cinematic scroll reveals with staggered timing, cursor glow effect, scroll progress bar (red), thin red borders on cards, glow hover states, subtle background motion.

## Color Palette

| Semantic | OKLCH | Role |
| --- | --- | --- |
| Background | `0.08 0 0` | Near-black base, #0a0a0a equivalent |
| Foreground | `0.95 0 0` | Off-white text on dark |
| Card | `0.12 0 0` | Elevated card surface |
| Primary (Red) | `0.54 0.27 29` | #ff1a1a equivalent, dominant accent |
| Secondary (Burgundy) | `0.27 0.27 26` | #8b0000 equivalent, secondary accent |
| Silver | `0.85 0.01 0` | #c0c0c0 equivalent, highlights |
| Border | `0.2 0 0` | Subtle dividers |
| Muted | `0.15 0 0` | Disabled/secondary surfaces |

## Typography

| Tier | Font | Usage |
| --- | --- | --- |
| Display | Bricolage Grotesque | Hero, section titles, bold callouts (700 weight) |
| Body | DM Sans | Paragraph text, descriptions (400–500) |
| Mono | Geist Mono | Code, tech specs (if needed) |

## Elevation & Depth
Cards elevated 1–2px on black with `border-red-thin`. Glow effects on hover via `glow-red` shadow utility. No drastic drop shadows; maintained brutalist aesthetic.

## Structural Zones

| Zone | Treatment | Details |
| --- | --- | --- |
| Header | `bg-background` with thin red top border | Navigation, logo, minimal chrome |
| Hero | `bg-background` full-bleed | Large typography, buttons with red glow |
| Content Sections | Alternating `bg-card`, `bg-background` | 16px vertical spacing, `border-red-thin` on cards |
| Footer | `bg-card` with `border-t border-border` | Social icons, contact info, centered layout |

## Spacing & Rhythm
Tight spacing (4px, 8px, 16px, 24px). Cards have 16px padding. Sections separated by 48px–64px gaps. No excessive whitespace; intentional density reinforces dominance.

## Motion
- **Scroll Reveal**: `scroll-reveal` animation (translateY 20px → 0, fade 0→1, 0.6s ease-out)
- **Glow Pulse**: `glow-pulse` keyframe (0.3–0.6 opacity shadow, 2s cycle)
- **Hover Glow**: Buttons/cards gain `glow-red` shadow on hover with smooth transition
- **Cursor Glow**: JavaScript red glow following cursor (soft, non-intrusive)
- **Scroll Progress**: Thin red line (1–2px height) at viewport top, width tied to scroll %

## Component Patterns
- **Buttons**: `bg-primary` with `text-background`, `glow-red` on hover, minimal padding (8px 16px)
- **Cards**: `bg-card` with `border-red-thin`, 16px padding, hover adds `glow-red-sm`
- **Text Hierarchy**: H1 48px, H2 32px, Body 16px, Caption 14px
- **Forms**: Input fields `bg-input` with `border-border`, focus ring `ring-primary`

## Signature Detail
Aggressive red glow on interactive elements (buttons, cards on hover) paired with near-black background. Thin red borders define structure without cluttering. Cursor glow and scroll progress bar create continuous visual feedback.

## Constraints
- No rounded corners except minimal 4px on inputs/buttons
- Red accent used sparingly (primary CTA, hover states, borders, progress bar)
- All typography from bundled fonts; no fallbacks to system fonts
- Dark mode only; no light theme variant
- Mobile-first responsive design (mobile, tablet, desktop)

## Signature Motion Choreography
1. Page load: Fade in (black → logo → sections)
2. Scroll down: Content sections fade and slide in via `scroll-reveal` stagger (100ms offset per section)
3. Hover: Buttons/cards gain `glow-red` shadow, smooth transition
4. Cursor: Red glow follows mouse (real-time), soft radial gradient
5. Scroll progress: Thin red line grows from 0–100% width as user scrolls
