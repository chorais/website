# Fugue Brand Palette

Finalised from the hero artwork and the Metropolitan Fugue identity. This is the
canonical record; `fugue/assets/site.css` implements it as CSS custom properties.

The palette has a clear relationship with the poster artwork (`fugue-hero-portrait.png`),
the header logo (`fugue-main-logo.png`), and the app icon (`fugue-icon.png`).

## Core five

### 1. Midnight Navy

- **HEX:** `#10243A`
- **Usage:** wordmark, titles, app icon background, navigation, primary UI elements
- **Meaning:** structure, foundation, composition

Primary brand colour. Implemented in the theme as the raised panel colour (`--card`).

### 2. Slate Steel

- **HEX:** `#5C7082`
- **Usage:** secondary graphic elements, supporting voice lanes, information design
- **Meaning:** counterpoint, response, variation

Implemented as `--steel`; lifted to `--mist` (`#93A5B8`) for secondary text on the
Deep Ink ground.

### 3. Warm Ivory

- **HEX:** `#EFE7D6`
- **Usage:** website backgrounds, documentation, hero sections, posters
- **Meaning:** score, manuscript, space

Implemented as `--ivory`; on this dark reading room it carries primary text, and the
wordmark plate in the split hero.

### 4. Brass Gold

- **HEX:** `#C99B45`
- **Usage:** key paths, highlights, active states, brand accents
- **Meaning:** theme, subject, recurrence

Implemented as `--brass`; links, active navigation, and key paths across the site.
Darkened to `--brass-deep` (`#A87F33`) for small text on light grounds.

### 5. Petrol Blue

- **HEX:** `#2D6A85`
- **Usage:** supporting visual accents, additional voice lane, charts and diagrams
- **Meaning:** evolution, continuation

Implemented as `--petrol`; lifted to `--petrol-bright` (`#6FA3C0`) for accent text
on the Deep Ink ground.

## Extended supporting palette

| Name | HEX | For |
|---|---|---|
| Soft Cream | `#F7F1E4` | cards, panels, secondary backgrounds |
| Deep Ink | `#0B1725` | high-contrast typography, dark mode surfaces |
| Warm Brass Highlight | `#D8AA52` | hover states, interactive emphasis, decorative highlights |

Deep Ink is the site stage (`--stage`); Warm Brass Highlight is applied on link and
tile hover (`--brass-bright`).

## Ecosystem alignment

- **Lattice:** navy, cyan, authority gold. Keywords: network, knowledge, structure.
- **Chord:** burgundy, violet, sage. Keywords: interpretation, harmony, relationships.
- **Fugue:** Midnight Navy, Slate Steel, Warm Ivory, Brass Gold, Petrol Blue.
  Keywords: recurrence, variation, composition, counterpoint.

The three palettes keep the sites distinguishable while remaining part of the same
overall family.

## Design rule

The most important rule for Fugue:

> Gold should represent the recurring subject.

When using diagrams, animations, flows and journeys, the gold path is the one that
recurs and reappears, mirroring the role of the subject in a musical fugue. In the
stack-card gradients on the landing page, for example, the contracts lane runs
through brass gold, and the skills lane runs through petrol blue.
