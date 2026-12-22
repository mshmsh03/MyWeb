---
name: Mustafa Deari Ahmed
description: The Showroom. One set of blocks stands in front of the name and turns into what the visitor needs, on a ground whose colour changes with it.
colors:
  paper: "#f7f8f5"
  sun: "#f4d925"
  sun-floor: "#e6c90f"
  orange: "#ff6a2b"
  orange-floor: "#f25d1f"
  mint: "#cfe3da"
  green: "#37ab7e"
  green-floor: "#309c72"
  ink: "#14191a"
  ink-soft: "#4a5753"
  action: "#14191a"
  action-lit: "#333d3f"
  shell: "#fbfcfa"
  marker: "#f2d24b"
rounded:
  part: "8px"
  card: "14px"
---

# Design System: Mustafa Deari Ahmed

## Overview

**The Showroom.** The name fills the width and one set of eighteen blocks stands in front of it. A strip along the foot asks what the visitor needs. Each answer builds the same blocks into something else (a page, a till, a chart, a leaflet) and changes the words and the colour of the whole screen. The clients, the work examples and the request follow below.

- One thing at a time, large. The small ones in the strip only say what a choice will build.
- The same blocks every time. A shape never adds, hides or repaints one (the three yellow ones take another colour while they are loose on yellow, where they would be lost).
- Colour is the ground, not decoration: a section is one flat colour from edge to edge.
- Blocks are plain colour, built from ordinary elements with CSS 3D transforms. Devices further down are pale, and their screens are real HTML.
- Work is shown as large pictures of the work.
- One ink, graphite, on every ground. The one filled action is graphite with white text.
- Every need ends in a request the visitor sends from their own phone.

Chosen by the owner on 2026-12-22 from drawn directions, first the Showroom, then its blocks (`docs/decisions.md`). It replaced "The Bench", a green cutting mat with a lamp.

## Colour

A section names its ground with a class (`app/globals.css`); everything inside takes its colours from there, so a component never needs to know where it stands.

| Ground | Used for | Ink | Soft ink | Ink on its floor |
|---|---|---|---|---|
| paper `#f7f8f5` (no class) | Clients, Work examples, Projects, plain bands | 16.6 | 7.1 | 15.2 |
| `.on-sun` `#f4d925` | An idea, and explaining; About; 404 and offline | 12.5 | 7.7 | 10.8 |
| `.on-green` `#37ab7e` | Being found; the site viewer | 6.2 | 5.8 | 5.2 |
| `.on-orange` `#ff6a2b` | Selling; the live till; the Qasa page | 6.2 | 5.9 | 5.4 |
| `.on-mint` `#cfe3da` | Keeping track; the request; Contact | 13.2 | 7.0 | 11.8 |

The numbers are computed contrast ratios; text needs 4.5. Each ground also sets a floor (one shade down, what a device stands on), a line, a soft ink and the tint of its shadows. `.ground` paints the colour; the `.on-*` class chooses it.

Device colours do not change with the ground: `graphite`, `signal` (orange, inside a device's screen), `marker` (yellow), `screen`, `bubble`, and the pale shell (`#fbfcfa` top, `#eceeeb` front, `#dfe3df` side).

**The Whole Ground Rule.** A colour covers a section or a card, never a stripe, a badge or a glow. No gradients on a ground.

**The Need Colour Rule.** On the first screen a colour belongs to a need, and an exhibit stands on the colour of the need it answers: the site viewer on green, the till on orange. Work cards take any of the four, no two alike side by side. A new ground needs its contrast computed first.

**The Block Colours** are named in `components/showroom/blocks.css`: white, paper, graphite, mint, blue, orange, yellow and green, each with a lighter top and a darker side.

## Typography

Archivo with its width axis for Latin; IBM Plex Mono for money on the till only; Noto Kufi Arabic for headings and Noto Sans Arabic for text in Arabic and Kurdish.

- **The name:** weight 900, width 125, capitals, sized to fill the column (`100cqi / 6.17`), tracking -0.035em. Home page only.
- **Page title:** weight 900, width 120, `clamp(3rem, 9.5vw, 8rem)`.
- **Section heading:** the same, `clamp(2.1rem, 5vw, 4.25rem)`; group headings `clamp(1.5rem, 2.4vw, 2rem)`.
- **Names and tiles:** weight 800, width 112.
- **Body:** 400 at 17px, line-height 1.6; buttons 700.

**The No Tracking in Arabic Rule.** Letter-spacing is never applied to Arabic or Kurdish, positive or negative, and their text is never split into single letters or given a stroke. Every tracked style resets to normal under right-to-left, and any new one must do the same.

**The Latin Stays Latin Rule.** A machine string (a domain, the email address, the phone number) and a name written in Latin (the owner's name, Qasa POS, a client's name) stays in the Latin face and left to right in every language, isolated so the bidi algorithm cannot reorder it. Latin words inside an Arabic or Kurdish sentence ("Qasa", "Excel", "(POS)") are left to the Arabic face, because switching them to Archivo caused layout shift. The owner's name and the motto are never translated or transliterated.

## Layout

The column is at most 1312px, with gutters of 20px, 32px from 640px and 64px from 1024px. Bands have 64px above and below, 96px from 640px. Spacing is logical, so the page mirrors under right-to-left; the devices turn toward the reading direction.

**The first screen** is one grid (`components/showroom/showroom.css`). On a phone it is a column: name, blocks, strip, words, two buttons, and the choices are words that wrap. From 1024px the words stand on the reading side, the buttons on the other, and the strip runs along the foot, inside the height of the window; from 1280px each choice shows, small, what it builds.

**The header** has no ground of its own: the page's first section runs up behind it, so the first `section` of a page must carry the page's colour. It is one row from 768px and two on a phone, and it scrolls away. Search, the languages and Effects are in the command menu (the search button or Ctrl+K).

## Components

- **Buttons:** 52px tall, radius 8px. `fill` is graphite with white text, one per group; `outline` is a 2px inset line.
- **Text links:** 2px underline that thickens to 4px on hover.
- **Chips and choices:** outlined in ink; chosen is filled graphite with a tick.
- **The strip:** a radio group, so arrow keys work and it needs no script. The one chosen has the graphite tile. `:has()` turns the choice into the ground, the shape of the blocks and the words; without `:has()` the first stays and the strip is hidden.
- **The blocks** (`components/showroom/shapes.js`): every shape is a list of eighteen places in one order. A new shape needs its places there, its words in the three copy files, a line in `lib/needs.js` and a selector in `showroom.css` and `blocks.css`; `npm test` checks the first three.
- **Clients** (`components/Clients.jsx`): each logo in the client's own shape and colours, on the white front of a block, the name and the work under it. Never restyled to match the site.
- **Work cards** (`components/WorkCards.jsx`): one per job with a real picture, on a ground, radius 14px, the picture running off the foot of the card. Smaller and three in a row on Home, where each opens its exhibit. Jobs without a picture are lines in a ruled list.
- **Exhibits:** the site viewer and the till, each in a pale shell on its own ground. Each loads its code only when it is near the screen.
- **Request:** a form on mint beside a phone that shows the message as it is written.
- **Focus:** a 3px graphite ring on every control; white on the dark footer. The page jumps to a control reached by keyboard and glides only for a mouse or a finger.

Shadows belong to blocks, devices and pictures only, tinted by the ground (`--shadow-device`). Cards and sections are flat.

## Motion

Choosing a need flies the blocks to their new places (620ms, a few of them a moment later) while the ground changes (320ms). Only `transform` moves, so a budget phone can keep up. Under a mouse the blocks tilt at most 5 degrees up and down and 16 side to side, on a spring that stops when it settles. Going between a project and its page carries its screen across (View Transitions, 460ms). Nothing loops and nothing runs while the visitor is still.

Every animation hangs off `html[data-motion="on"]`. An inline script in the head sets it before first paint: on, unless the system asks for reduced motion or the visitor has switched Effects off (the stored choice wins over the system setting either way). If the page has not hydrated within eight seconds, it is switched off; if the bundle then does arrive, `MotionRoot` switches it back as the visitor has it (nothing replays, because what moves when first drawn has already been drawn). No script, a failed bundle, reduced motion and Effects off all give the same page, complete and still. Effects in the command menu switches it by hand; `MotionRoot` follows a change of the system setting live unless the visitor has chosen.

## Do's and Don'ts

- **Do** put a new section on a ground and let the tokens colour it; don't write hex values in a component.
- **Do** hang every animation off `html[data-motion="on"]` and keep the page complete without it.
- **Do** keep every tap target at least 44px, and give every slider or drag a button alternative.
- **Do** keep English, Arabic and Kurdish in step: the same sections, rows and order in each.
- **Do** keep the home page under 200KB of compressed JavaScript.
- **Don't** add a second filled action colour, a loop, a light or dark switch, or a pattern on a ground.
- **Don't** give a shadow to anything that is not a block, a device or a picture.

### Content and limits

The owner's standing content rules. They are design constraints here, not preferences.
- **Don't** put a status on a project: no "live", "shipped", version numbers or "in progress".
- **Don't** show a location for the owner, a dated timeline, courses or certificates, a skills list, technology tags, a GitHub link or a "designer" label.
- **Don't** offer a Network Setup service, or sort the work into websites and point of sale.
- **Don't** mention the Prayer Times app, the WebMCP till, GarageLog, Diyari, Steam Demo Remover or Al Rwad.
- **Don't** present Qasa POS as a client's product: it is a sample of what can be built for a client, and Chrispy POS is the client version of it.
- **Don't** invent facts, numbers, testimonials or pictures. A job gets a picture only when a real one is in the repository.
- **Don't** place a small label above a heading.

The limits the build stays inside.
- **Don't** use WebGL, a 3D library or a smooth-scroll library, and don't add a preloader, scroll-jacking or a custom cursor.
- **Don't** play sound without being asked.
- **Don't** add a backend, a tracker or a request to another host at run time apart from the visitor's own WhatsApp, mail and phone links, and don't add a dependency without a stated reason.
- **Don't** let a change push Largest Contentful Paint past 2.5s, Interaction to Next Paint past 200ms or Cumulative Layout Shift past 0.1 on a mid-range Android phone on slow 4G.

## Where things live

| Concern | File |
|---|---|
| Colours, grounds, fonts, radius, easing, the column, the view transitions | `app/globals.css` |
| Font loading; the inline script that sets `data-motion` before first paint | `app/[lang]/layout.jsx` |
| The first screen; the blocks and their shapes | `components/showroom/` |
| What the first screen offers; the clients | `lib/needs.js`; `lib/clients.js`, `components/Clients.jsx` |
| Links, buttons, bands, headings, ruled lists, device screens | `components/sections.jsx` |
| Work cards | `components/WorkCards.jsx`, `lib/jobs.js` |
| The exhibits, each with its own CSS | `components/exhibits/*/` |
| The request builder | `components/RequestBuilder.jsx`, `lib/request.js` |
| Header, footer, motion switch | `components/Header.jsx`, `Footer.jsx`, `MotionRoot.jsx` |
| The command menu | `components/command/`, `lib/menu.js` |
| Page arrangements; every word on the site | `app/[lang]/_pages/`, `app/[lang]/_content/` |
| The 404 and offline pages | `scripts/404.html`, `scripts/offline.html` |
| Link previews (made by `scripts/make-previews.mjs`); the app icon | `public/assets/preview/`, `public/assets/icons/` |
| Decisions; how the build stands | `docs/decisions.md`, `docs/HANDOFF.md` |
