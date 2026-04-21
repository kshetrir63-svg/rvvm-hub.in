# Design Brief: RVVM HUB

## Purpose & Tone
Premium Indian e-commerce multi-category platform. Tone: Luxury, trustworthy, aspirational. Black + white + gold signals premium positioning. Clean, modern, editorial aesthetic.

## Visual Direction
Luxury e-commerce with precision. Black primary (authority, luxury), white (clarity, trust), gold accents (premium, celebration). No gradients; strength through color authority and intentional hierarchy.

## Color Palette

| Token           | OKLCH           | Hex       | Usage                          |
|-----------------|-----------------|-----------|--------------------------------|
| Primary (Black) | 0.15 0 0        | #000000   | Nav, primary buttons, text     |
| Background      | 0.99 0 0        | #FFFFFF   | Page background, cards         |
| Muted BG        | 0.98 0 0        | #F5F5F5   | Section dividers, input fields |
| Foreground      | 0.15 0 0        | #1A1A1A   | Body text, emphasis            |
| Accent (Gold)   | 0.69 0.18 56    | #D4AF37   | CTAs, hover, highlights        |
| Secondary Gray  | 0.58 0 0        | #999999   | Secondary text, disabled       |
| Dark Gray       | 0.22 0 0        | #333333   | Emphasis, borders              |

## Typography
**Display & Body**: Poppins, weights 400 (regular) / 600 (semibold) / 700 (bold).
**Type Scale**: H1 36px/700 (hero), H2 28px/700 (section titles), H3 22px/600 (subsections), Body 16px/400 (default), Small 14px/500 (metadata).

## Structural Zones

| Zone              | Treatment                                           |
|-------------------|-----------------------------------------------------|
| Header/Nav        | Black bg, white text, gold accent on CTA. Sticky.  |
| Hero Banner       | Black bg, gold text accent, white body text.       |
| Product Cards     | White bg, subtle shadow (0 2px 8px rgba 0 0 0 8%). |
| Category Grid     | White cards, 4-col desktop / 2-col tablet / 1-col mobile. |
| Trust Section     | Light gray bg, centered grid, gold checkmarks.     |
| Footer            | Black bg, white text, gold links.                  |
| Input Fields      | Light gray border, white bg, focus: gold ring.     |

## Component Patterns
**Buttons**: Primary (black bg, white text, hover: gold bg, black text). Secondary (gold bg, black text, hover: darker gold). Disabled (gray, no pointer).
**Product Cards**: White background, image top, 2px border on hover (gold). Rounded corners 8px. Shadow lift on hover.
**Category Icons**: 64x64px centered in card, simple solid fills (black/gold).
**Trust Badges**: Icon + label, gold checkmark, black text on white bg.

## Spacing & Rhythm
**Density**: Moderate. 16px gutter, 32px section padding. 8px micro-spacing for internal card elements.
**Grid**: 12-column desktop, 4-col tablet, 2-col mobile.

## Motion
**Transition Default**: 0.3s cubic-bezier(0.4, 0, 0.2, 1).
**Effects**: Shadow hover lift (card → 0 8px 24px), button: 0.2s scale(1.02) on press, text underline: 0.3s width expansion.
**No**: Bouncy animations, parallax, auto-play video.

## Differentiation
Precision luxury through restraint. Gold accents used sparingly (CTAs, emphasis, hover states only). White space priority. Clean typography with intentional hierarchy. Premium Indian market positioning through black/white/gold + modern editorial grid.

## Constraints
- No purple, blue, or rainbow palettes — gold + black + white only
- Rounded corners max 12px (8px standard)
- Shadows subtle (8% opacity max)
- Text sizes locked: 4-tier hierarchy
- No arbitrary colors in components — use semantic tokens only
