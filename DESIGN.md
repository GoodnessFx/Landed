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

## Responsive and Accessibility

- Mobile is primary; layouts become two columns from 960px.
- Touch targets are at least 48×48px.
- Body text maintains WCAG AA contrast and a 16px reading size.
- Focus is never removed. Keyboard order follows visual order.
- Arabic switches the document to RTL; financial figures stay directionally isolated.
- Chinese labels are tested for natural wrapping without fixed-height text containers.
