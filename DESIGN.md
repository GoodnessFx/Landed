# Landed 落地 — Design System

## Principles

- Trust before novelty. Every screen should feel calm, legible, and financially precise.
- White is the primary visual surface. Use structure, spacing, and hairline borders instead of decoration.
- The customer is buying one transfer. Never imply a wallet, stored balance, deposit, or top-up.
- Destination, payout currency, and receiver amount remain visually prominent throughout the product.
- Receiver banking details always start blank and are never embedded in client code.
- Sandbox states are explicit; previews must never imply that real money moved.

## Tokens

| Token           | Value     | Use                                          |
| --------------- | --------- | -------------------------------------------- |
| `--paper`       | `#FFFFFF` | Page and cards                               |
| `--soft`        | `#F7F7F5` | Quiet section surfaces                       |
| `--line`        | `#E8E8E4` | Borders and dividers                         |
| `--ink`         | `#111111` | Primary text                                 |
| `--muted`       | `#666660` | Secondary text                               |
| `--accent`      | `#F4C44E` | Primary actions, highlights, and key figures |
| `--accent-dark` | `#E5B53B` | Hover and pressed states                     |
| `--accent-ink`  | `#111111` | Text and icons on warm-yellow surfaces       |
| `--danger`      | `#B42318` | Errors only                                  |

- Typography: Inter for Latin and `Noto Sans SC` for Chinese, Japanese, and Korean, with system fallbacks.
- Money uses tabular numerals and strong hierarchy.
- Spacing follows an 8px base scale: 4, 8, 16, 24, 32, 48, 64, 96.
- Radii: 14px controls, 16px cards, pill only for compact status labels.

## Components

- **Buttons:** minimum 48px high, pill radius for primary actions, full-width on mobile. Dark buttons sit on light surfaces; warm-yellow buttons sit on black surfaces. Focus uses a visible warm-yellow ring.
- **Inputs:** 52px minimum height, white background, hairline border, visible label, no placeholder-only labeling.
- **Cards:** white or warm-neutral background, 1px border, restrained shadows only for interactive destination cards.
- **Financial summary:** labels muted; payout amount uses warm yellow on black or dark amber on white, always with tabular numerals.
- **Navigation:** quiet text links, one compact primary action, language control at both header and footer.
- **Feedback:** inline validation for fields, compact toast for transient outcomes, skeletons for async content.

## Motion

- Duration: 150–250ms, `cubic-bezier(0.22, 1, 0.36, 1)`.
- Use opacity and short vertical translations only; avoid ornamental movement.
- Pressed controls scale to 0.97.
- Splash is under 1.5 seconds, first visit only.
- `prefers-reduced-motion: reduce` disables nonessential animation and skips the splash.
- Motion powers the restrained header progress, hero parallax, region reveals, and mobile-menu transitions.
- The gold Landed emblem is an optimized transparent WebP; no 3D or shader runtime is required.

## Saved UI/UX Resource Post

### Inspiration galleries

- [Scrolltide](https://scrolltide.co) — 600+ prompts and 200+ coded components for 3D and scroll websites.
- [Scroll Shaders](https://scrollshaders.com) — 117 animated shaders across 11 styles; commercial license required for downloaded code/assets.
- [Footer Design](https://footer.design) — curated footer inspiration.
- [CTA Gallery](https://cta.gallery) — call-to-action ideas and writing patterns.
- [Refero Styles](https://styles.refero.design) — styles and `DESIGN.md` references from real products.

### Open-source animation repositories

1. [Remotion](https://github.com/remotion-dev/remotion)
2. [Motion Canvas](https://github.com/motion-canvas/motion-canvas)
3. [Motion](https://github.com/motiondivision/motion) — selected for Landed; already installed as `motion`.
4. [Ola](https://github.com/franciscop/ola)
5. [Anime.js](https://github.com/juliangarnier/anime)
6. [Manim](https://github.com/ManimCommunity/manim)
7. [Shifty](https://github.com/jeremyckahn/shifty)
8. [Two.js](https://github.com/jonobr1/two.js)
9. [Lottie Web](https://github.com/airbnb/lottie-web)
10. [TweenJS](https://github.com/CreateJS/TweenJS)
11. [Lume](https://github.com/lume/lume)
12. [gifenc](https://github.com/mattdesl/gifenc)
13. [Konva](https://github.com/konvajs/konva)
14. [Blender](https://github.com/blender/blender)
15. [Three.js](https://github.com/mrdoob/three.js)
16. [Godot](https://github.com/godotengine/godot)
17. [Babylon.js](https://github.com/BabylonJS/Babylon.js)
18. [Proton](https://github.com/drawcall/Proton)

### Selection rule

Use the lightest tool that improves clarity or feedback. Video renderers, game engines, physics engines, and full 3D stacks are references only unless a future feature genuinely needs them; installing all of them would add unnecessary bundle size and maintenance cost.

## Responsive and Accessibility

- Mobile is primary; layouts become two columns from 960px.
- Touch targets are at least 48×48px.
- Body text maintains WCAG AA contrast and a 16px reading size.
- Focus is never removed. Keyboard order follows visual order.
- Arabic switches the document to RTL; financial figures stay directionally isolated.
- Chinese labels are tested for natural wrapping without fixed-height text containers.
