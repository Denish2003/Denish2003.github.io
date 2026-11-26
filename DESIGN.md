# Design system

The portfolio uses an evidence index: projects are records to inspect, not decorative
cards. Keep the existing dark canvas, orange wordmark accent, real project imagery, and
two-family type system. Use color to distinguish project disciplines only where that
distinction helps scanning.
Use screenshots of the work itself when available; a client logo is not a substitute for
project evidence.

## Color

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#08080a` | Page canvas |
| `--bg-2` | `#0f0f12` | Raised surface |
| `--bg-3` | `#161619` | Interactive surface |
| `--text` | `#f0f0ef` | Primary text |
| `--text-2` | `#9a9aa6` | Supporting text |
| `--accent` | `#f05525` | Existing orange identity and primary action |
| `--indigo` | `#818cf8` | Engineering labels |
| `--teal` | `#63d9bc` | Research labels |
| `--focus-ring` | `#ff805c` | Keyboard focus |

Use the text tokens for readable content; do not use dimmed text as a substitute for
hierarchy. Text contrast is at least 4.5:1 against its rendered surface.
Use orange for identity and primary actions, indigo for engineering labels, and teal for
research labels. Reserve raised surfaces for interactive controls or content that needs
to be grouped; project records and skill categories stay unboxed.

## Typography

| Token | Value | Use |
| --- | --- | --- |
| `--font-display` | Space Grotesk | Headings and the existing wordmark |
| `--font-body` | Inter | Paragraphs, controls, and metadata |
| `--type-2xs` | `0.6875rem` | Compact metadata |
| `--type-xs` | `0.75rem` | Secondary labels |
| `--type-sm` | `0.8125rem` | Supporting UI |
| `--type-md` | `0.875rem` | Compact body/UI |
| `--type-body` | `0.9375rem` | Body text |
| `--type-base` | `1rem` | Default text |
| `--type-lg` | `1.125rem` | Introductory text |
| `--type-xl` | `1.25rem` | Small headings |
| `--type-display` | `clamp(2.75rem, 5vw, 4.5rem)` | Page headings |
| `--type-heading` | `clamp(2rem, 4vw, 3.5rem)` | Section headings |
| `--type-record` | `clamp(1.25rem, 2.2vw, 1.75rem)` | Project titles |

Large headings use responsive `clamp()` values in the stylesheet. Do not add a third
decorative font or use monospace as ornament. Labels use sentence case and do not rely on
tracking or all-caps for hierarchy.

## Spacing and layout

| Token | Value |
| --- | --- |
| `--space-1` | `0.25rem` |
| `--space-2` | `0.5rem` |
| `--space-3` | `0.75rem` |
| `--space-4` | `1rem` |
| `--space-5` | `1.5rem` |
| `--space-6` | `2rem` |
| `--space-7` | `3rem` |
| `--space-8` | `4rem` |
| `--space-9` | `5rem` |

The content measure is `--max-w: 1200px`; horizontal page padding is
`--pad: clamp(16px, 4vw, 48px)`. Use these scales for repeated spacing. Responsive
values may use `clamp()` when they describe a layout transition.

## Shape and motion

| Token | Value | Use |
| --- | --- | --- |
| `--radius-control` | `0.25rem` | Small controls |
| `--radius-small` | `0.5rem` | Small media corners |
| `--radius-card` | `0.875rem` | Portraits, art tiles, and grouped action links |
| `--radius-pill` | `999px` | Existing pill controls |
| `--ease` | `cubic-bezier(0.16, 1, 0.3, 1)` | Existing interaction easing |
| `--duration-fast` | `0.15s` | Brief feedback |
| `--duration-base` | `0.25s` | Standard feedback |
| `--duration-slow` | `0.35s` | Larger state changes |

Motion is feedback, not decoration. Respect reduced-motion preferences, keep content
visible in its final position immediately, and avoid hover movement on non-interactive
content. Route changes and filters update without entrance or exit choreography; subtle
transitions are reserved for focus, hover, and expanded states.
