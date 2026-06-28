# Design

## Brand Direction

Origine ora si presenta come un brand design studio editoriale e premium per PMI, attivita locali, ristoranti e professionisti. La scena fisica e un atelier creativo luminoso: lavanda, carta bianca, dettagli morbidi, foto sovrapposte, note scritte a mano e movimento lento. Deve sembrare umano, costoso, curato e artistico, meno startup tech e piu studio di comunicazione di fascia alta.

## Color

Color strategy: full palette.

La palette usa una base chiara con lavanda, lilla, viola profondo, rosa morbido e un piccolo accento verde pera. I glow sono ampi, organici e luminosi, mai neon, mai SaaS purple-blue. Il testo resta in viola molto scuro per contrasto.

```css
:root {
  --bg: oklch(0.985 0.018 306);
  --paper: oklch(0.995 0.006 305);
  --mist: oklch(0.955 0.035 306);
  --lavender: oklch(0.86 0.1 310);
  --lilac: oklch(0.74 0.16 306);
  --violet: oklch(0.49 0.22 300);
  --violet-deep: oklch(0.24 0.11 298);
  --rose: oklch(0.83 0.09 350);
  --pear: oklch(0.9 0.09 126);
}
```

## Typography

Voice words: editorial, human, luminous.

Display: Bebas Neue for large condensed titles and art-directed section headings.
Body: Inter for clear, premium utility text.
Annotations: Caveat for handwritten notes, used sparingly as emotional texture.

Headings are oversized but capped for mobile safety. Body line length should stay around 65 characters.

## Layout

The page uses asymmetry, large white space, overlapping imagery and editorial pacing. Hero is typography-dominant, with the studio image crossing into the composition. Sections alternate between airy manifesto blocks, organic proof modules and rounded editorial panels. Avoid standard SaaS card grids.

## Imagery

The current image remains `assets/hero-studio.png`. It is used as an editorial studio texture, overlapping typography and proof sections. If real assets become available, replace it with:

- portrait or behind-the-scenes images of Dario,
- short video stills from social production,
- real client content frames,
- details from strategy sessions and shoots.

## Components

- Navigation: floating glass bar with a restrained blur.
- Buttons: rounded pill CTAs, violet primary, white secondary.
- Notes: Caveat annotations placed as art-direction details.
- Service modules: large rounded editorial panels, not identical feature cards.
- Proof: integrated editorial proof, not a generic metric row.
- CTA: large lavender/violet closing moment with one clear action.

## Motion

Motion uses Lenis for smooth scroll and GSAP for slow, cinematic reveals. Parallax is subtle and only applied to hero/media/annotation elements. Ambient particles are minimal. All motion respects `prefers-reduced-motion`.
