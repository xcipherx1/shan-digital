# Shan Digital: design system

The site looks like the work. A local rank grid shows where one business ranks from 49 places across a town; every signature element is built from it.

## Colour

Two themes, each the inverse of the other. Tokens live in `src/app/globals.css`; use the tokens, never raw colours.

| Token | Light | Dark | Use |
|---|---|---|---|
| `ground` | white | `#0a0b0d` | page |
| `surface` | `#eef2e8` | `#171b19` | alternate sections, cards |
| `fg` | `#0a0b0d` | white | all type |
| `btn` / `btn-ink` | black / lime | lime / black | buttons |
| `hot` | `#3c6600` | lime | green used as text |
| `line` | 20% black | 24% white | hairlines |

- `.night` is a dark panel in both themes (nav, footer, proof). `.lime` is the finish in both themes (audit band, featured plan).
- No grey type. If copy needs to be quieter, make it smaller or lighter in weight, not paler.
- Lime text only ever sits on black. On white, use `hot`.
- Rank colours (`src/components/map/rank.ts`): red 11 or lower, amber 4 to 10, lime top three.
- The theme follows the visitor's device until they use the toggle, then it is remembered.

## Type

Mona Sans only. `font-display` is the same family at 116% width. Body is 18px or larger in running copy.

## Signature pieces (`src/components/map`)

- `Journey` + `RankScene`: homepage hero. Drag the pin or click the map and the town re-ranks; scrolling does the work.
- `RankBoard`: flat grid in inner page heroes. Re-ranks around the cursor.
- `RankWord`: footer wordmark spelt in rankings. The cursor knocks places down; they climb back.
- `LiveLogo`: the dot counts from 20 to 1 as you read.
- `WorkTile`: a project's picture. Screenshot, page jump, or social handle.

## Pages

Pages compose `src/components/site/blocks.tsx` and `Section`. Each inner page opens like a search: the query in a search bar, then the answer as the headline. Each ends on `AuditBand` (contact has the form at the top instead).

## Rules

- Not used: kicker labels, section numbers, pill buttons, glows, gradient text, emoji icons, preloaders, custom cursors.
- Motion goes through the data attributes in `Choreo.tsx` and must do nothing under reduced motion.
- Every number names its source. Illustrations say so. If we don't know our scope on a project, `did` and `services` stay empty and the page claims nothing.
