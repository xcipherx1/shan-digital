# Design direction — one identity, everywhere

## Why it feels "AI-made" today

| Problem | In the code now |
|---|---|
| **Four typefaces, no roles** | Syne + Space Grotesk + Newsreader italic + SF system stack |
| **Motion grab-bag** | Preloader, custom cursor, magnetic buttons, marquee, GSAP scroll reveals, local-search radar — each section moves its own way |
| **Every section is a one-off layout** | No shared section grammar, so pages don't feel like one site |
| **Lime everywhere** | Used as decoration, so it no longer means anything |

Good brands repeat a few decisions everywhere. We have too many decisions,
each used once.

## The idea: **"The Dot"**

The mark is already right: an S and a **lime dot**. The dot is the **pin on
the map**, the spot at the top of Google, the client being *found*. Make it the
one recurring signature:

- The full stop in every headline is the lime dot (as in "Shan.").
- Section numbers sit in a dot (`●01`).
- List bullets, active nav, progress, "you are here" states — all the dot.
- Results: the dot marks the number that matters ("Position 17.6 ●").
- The one signature motion: the dot **drops in like a map pin** on the hero
  headline and on primary-button hover. Nothing else does anything clever.

## Type — two families, fixed roles

| Role | Face | Use |
|---|---|---|
| Display | **Syne 700/800** (kept: it's the wordmark) | H1, H2, big numbers. Never body. |
| Text + UI | **System SF stack** | Body, nav, buttons, labels (uppercase, +0.12em), tables (tabular numbers) |

**Removed:** Space Grotesk, Newsreader. Scale: 14 / 16 / 18 / 24 / 32 / 48 /
72, nothing in between.

## Colour — ratio is the identity

| Token | Hex | Share |
|---|---|---|
| Ink | `#0a0b10` | ~60% — default surface |
| Paper | `#f4f1ea` | ~30% — **proof sections** (case studies, screenshots, reviews read best on paper) |
| Mist / muted | `#edede6` / `#9da3b4` | text |
| **Lime** | `#c9f73a` | **≤5%** — the dot, the primary CTA, the one key number. Nothing else. |

The ink → paper → ink rhythm through a page is the section structure you can
see.

## One section grammar

Every section, on every page: `●01 LABEL` → H2 (ends in the dot) → one-line
lede → content → **at most one** CTA. 12-column grid, 1200px max, spacing
96/128px desktop, 64px mobile.

**Fixed section library** — pages are built only from these:
1. Hero — plain answer + short form
2. Proof strip — real numbers, each with its source ("Search Console, 16 months")
3. Service cards
4. Sector rows (roofing, taxi, clinics, trades)
5. Case study — screenshot on paper, before/after numbers
6. Reviews — verbatim Google reviews with name + date
7. Process — 4 steps
8. Pricing
9. FAQ
10. CTA band

## Motion — one language

- One curve: `cubic-bezier(0.2, 0.8, 0.2, 1)`. Two durations: 200ms (UI),
  600ms (reveal).
- One reveal: fade + 12px rise, 60ms stagger, once.
- One signature: the dot drop.
- **Cut:** preloader, custom cursor, magnetic buttons, marquee, radar/3D.
  They cost load time (and Core Web Vitals) and they're what reads as
  "template".
- `prefers-reduced-motion` → no motion at all.

## Imagery

Real only: Search Console and Ads screenshots in one consistent browser frame,
real client site captures, real Google reviews. No stock, no AI people.

## Voice

Plain trade English. Answer first. Short sentences. Numbers with sources.

## Order of work

1. Rebuild the **homepage** as the reference implementation of all of the above.
2. You approve it.
3. Every other page is assembled from the same section library.
