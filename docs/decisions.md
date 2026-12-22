# Decisions

Read this before proposing a new look or bringing back something listed under
Declined.

## 2026-12-22: not only websites and tills ("Same blocks")

**Question.** The owner does not want the site to sort the work into websites
and point of sale: he is a computer engineer who does many things. How should
the first screen say that, still in 3D, with the finished work kept for work
examples?

**Options shown, as pictures.**
- A, Open it up: one object that comes apart into the layers of a job.
- B, Same blocks: one set of blocks that turns into whatever is needed.
- C, The street: a small street where each building is a kind of work.

**Pick.** B, by the owner. The clients' logos were his request.

**Why.** The same eighteen blocks becoming a page, a till, a chart or a leaflet
says it without a sentence: what changes is the problem, not the person. The
strip asks what the visitor needs, in their words, not what the service is
called.

**What follows from it.**
- Five needs: an idea, get found, sell, keep track, explain. They are one list
  (`lib/needs.js`) that the first screen, the blocks and the request builder
  share, and a test keeps them in step.
- The laptop and the till left the first screen. The site viewer and the
  working till stay on the page as work examples, named by what the visitor
  does with them, not as services.
- Green is back, for being found. A colour now belongs to a need.
- Opening a device used to grow its screen into its exhibit. There is no such
  device any more, so that transition went.
- A Clients section shows five logos: Ellin Company, Bright Volition, Chrispy,
  Krofi and War Pharmacy. Four are the clients' own files; War Pharmacy's is
  the vector redrawn from their small copy in October, the one in their till.

**Revisit when** a client asks not to be shown, a need is added (the strip has
room for five on a desktop), or more jobs have real pictures.

## 2026-12-22: hardware repair removed

**Decision.** The site no longer offers hardware repair, by the owner: it is
not work he will take on.

**What went.** The computer on the first screen, its green ground, the
teardown exhibit and its tests, the "Hardware repair" choice in the request
builder, and every mention in the three languages, the page descriptions and
the link pictures. The role line says "Computer Engineering Student", without
"Software & Hardware". The "Why" line on About still names hardware internals:
it is about interest, not a service.

The teardown is in git before this change.

## 2026-12-22: client names in Arabic and Kurdish

The owner's own spellings: Ellin is ئيلين in Arabic and ئیلین in Kurdish.
Bright Volition is الإرادة المشرقة in Arabic, as on the client's logo and site,
and برایت ڤۆلیشن in Kurdish.

## 2026-12-22: the Showroom replaces the Bench

**Question.** How should the site look better, keeping what works on it?

**Options shown, as pictures.**
- A, Showroom: one large device in front of the name, chosen like a car; each
  service its own colour; projects as large pictures.
- B, the Bench improved: the green cutting mat kept, tidied and better lit.
- C, Two scripts: the name in Latin and Arabic letters as the main picture.

**Pick.** A, by the owner.

**Why.** The Bench showed three small devices at once on a dark pattern, so
nothing led. One large device gives the first screen a single thing to look at,
and a colour per service tells the visitor where they are.

**What follows from it.**
- The lamp (light and dark) went with the mat it lit.
- The header is quiet and scrolls away; Effects moved into the command menu.
- The home page shows three jobs as pictures; the full list is on Projects.
- The green is a little lighter than in the picture shown, for contrast.
- The app icon is the M of the name on yellow.

**Revisit when** more jobs have real pictures.

## Declined

- 2026-10-08: the terminal look, and the "job tickets" look (too simple).
- 2026-12-22: B and C of the Showroom's three directions.
- 2026-12-22: hardware repair as a service.
- 2026-12-22: the work sorted into websites and point of sale.
- 2026-12-22: A (Open it up) and C (The street) of the general first screen.
