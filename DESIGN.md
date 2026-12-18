---
name: Studio Field Notes
colors:
  graphite: "#151613"
  graphite-raised: "#20211d"
  graphite-high: "#2b2c26"
  paper: "#f8f8f4"
  text-secondary: "#c8c9bf"
  text-muted: "#9b9d92"
  lime: "#c8f246"
  coral: "#ff795d"
  periwinkle: "#8587f4"
  lime-soft: "#d7ff70"
  indigo: "#b1b2ff"
  teal: "#78dec0"
typography:
  display: "Space Grotesk"
  body: Inter
  handwritten: Caveat
rounded:
  structural: "2px"
  control: "4px"
  small: "8px"
  card: "14px"
  pill: "999px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "24px"
  6: "32px"
  7: "48px"
  8: "64px"
  9: "80px"
components:
  - primary action
  - outline action
  - navigation
  - filter chip
  - project record
  - artwork tile
  - drawer artifact
---

## Overview

### Creative North Star: The Studio Field Notes

The portfolio behaves like a working studio notebook: considered and legible, with evidence of curiosity, experimentation, and a life beyond a single discipline. Its visual language pairs technical structure with tactile details and expressive color. Each page should feel authored and specific to its content rather than assembled from a familiar portfolio template.

The audience includes creative peers, recruiters, and collaborators exploring product design, product management, software engineering, and research work. Preserve the artistic and technical character together. Use color and interaction to clarify the purpose of content and invite exploration while keeping titles, project evidence, and navigation easy to scan.

### Key Characteristics

- Expressive precision: technical, curious, and human.
- Graphite and lime lead; coral, periwinkle, and teal mark distinct routes and content roles.
- Structural layouts and crisp offset shadows create a tactile feel without soft, generic elevation.
- Interaction is lively when it helps orientation, feedback, or discovery.

## Colors

The canvas uses layered graphite (`--bg`, `--bg-2`, `--bg-3`) with warm off-white text and quieter gray levels. Lime (`--accent`) is the identity and primary-action color. Coral, periwinkle, teal, and indigo distinguish secondary routes, tags, and accents. Assign accents by purpose and keep them consistent; do not use every accent at equal weight in one view. Paper and ink support light surfaces and legible contrast where needed.

Use `--border` and `--border-2` for restrained separation. Keep the subtle dotted canvas texture low contrast. Focus is a clear 3px lime ring with offset. The palette is a set of observed semantic colors, not a full tonal ramp; do not infer shades that are not defined in the implementation.

## Typography

Space Grotesk carries display titles and section headings. Inter handles body copy, controls, metadata, and longer reading. Caveat is a sparing handwritten note, reserved for personal annotations. Display and heading sizes are responsive clamps; project-record titles scale independently. Use tight tracking for large display text and tracked uppercase micro-labels only as supporting navigation or metadata. Main titles and artwork names remain more prominent than their category or medium.

## Layout

Use a 1200px maximum content width and responsive page padding from 16px to 48px. The fixed navigation is 64px tall. Give sections generous vertical breathing room, scaling from about 80px to 140px. The work index uses evidence-led open rows: metadata, a flexible title and description area, and optional imagery, separated with dividers rather than turning every item into a boxed card.

The art gallery uses a masonry-like column flow, with columns reducing at narrower widths. The drawer is an intentionally varied spread of individual artifacts: photographs, notes, writing, and document previews each get a presentation appropriate to their content. Avoid a single repeated card shape for all drawer contents. At 1100px, 768px, 480px, and 360px, progressively simplify columns and controls. Navigation becomes a full-screen menu at the tablet breakpoint. Preserve readable order, comfortable touch targets, and clear section hierarchy at every size.

## Elevation & Depth

Favor tonal layering, thin borders, and crisp offset shadows over blurred ambient shadows. The raised navigation uses a small dark offset; selected route and artifact surfaces can use larger hard offsets keyed to their semantic accent. Keep shadows directional and deliberate so they read as physical layers on the dark canvas. Avoid stacking multiple competing shadows on one element.

## Shapes

The visual language is mostly square and structural: controls and many cards use 2px corners, with tokenized 4px, 8px, and 14px radii available for controls, small surfaces, and media. Pills are reserved for chip-like forms. Circular forms belong to specific identity graphics and illustrations, not as a default card treatment. Thin borders and deliberate alignment do more work than rounded containers.

## Components

- **Primary action:** Lime fill with dark ink, compact 2px corners, purposeful sheen or small lift on hover, and a strong visible focus state.
- **Outline action:** Transparent surface and clear border; use lime emphasis on interaction while retaining readable contrast.
- **Navigation:** Raised graphite pill with active marker that takes the current route accent. At narrow widths, use the hamburger and full-screen menu with clear active state.
- **Filter chip:** Compact outlined control; selected state uses the lime fill. Keep filter feedback immediate and preserve the content layout.
- **Project record:** Open evidence row with distinct metadata and title hierarchy, optional preview image, and divider. Keep the title dominant.
- **Artwork tile:** Restrained border and small corner radius. Flip to reveal a short note; keep the separate zoom affordance available on the front and allow the back to flip home.
- **Drawer artifact:** Use content-specific presentations, such as an individual photograph, margin note, or scrollable PDF preview with its own open link. Allow the arrangement to feel collected but keep each item understandable and usable.

Interactive components should provide hover, active, keyboard focus, and reduced-motion behavior. Keep transitions short and purposeful, using the shared easing curve and 0.15s–0.35s durations. Avoid animation that delays access to content or obscures state.

## Do's and Don'ts

### Do

- Keep hierarchy clear: title first, then context and medium or metadata.
- Use accent colors to signal a real route, category, or action.
- Let content type determine how an artifact is presented.
- Use open layouts, dividers, and offset depth to preserve the studio-notebook character.
- Keep keyboard focus visible and honor reduced-motion preferences.

### Don't

- Use generic portfolio templates or turn every section into the same card grid.
- Make labels louder than the work they describe.
- Add decorative motion without a feedback or discovery purpose.
- Invent color ramps, shadows, or component conventions beyond the observed system.
