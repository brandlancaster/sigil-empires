# Sigil Empires: The Shattered Reach

Public v1 website. Static HTML, CSS, and a small script for the mobile menu. There is no framework and no build step.

## Cloudflare Pages

- Build command: none
- Build output directory: `/` (the repository root)

## Pages

- `index.html` — Home and game overview
- `rules.html` — Combat, fealty, territory, and Crowns
- `membership.html` — The $15 monthly membership
- `join.html` — Join, with a contact placeholder
- `kingdoms.html` — The seven Kingdoms
- `kingdoms/argos.html`
- `kingdoms/gladia.html`
- `kingdoms/jahara.html`
- `kingdoms/stormgard.html`
- `kingdoms/ferrum.html`
- `kingdoms/florence.html`
- `kingdoms/leon.html`
- `404.html` — Unknown addresses

Shared files: `css/site.css`, `js/nav.js`, `assets/textures/`, `assets/medallions/`, `favicon.svg`.

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.

## Materials

`assets/scenes/` holds the commissioned town, oak, parchment, and stone photographs as WebP. Every page, including home, uses the dusk town behind a centered parchment column. Kingdom coins are the cast-bronze photographs in `assets/medallions/` (`-256` and `-512` WebP, with PNG fallbacks). The earlier drawings are in `assets/medallions/legacy/`. `assets/medallions/seal.svg` is a proposed site seal in the same bronze, not a charge from the design document.

## Content and placeholders

Copy is taken from the v1 site brief (the design document as of November 30, 2026). The site does not add lore, prices, dates, venues, or a contact channel.

Still open, because the source does not have them yet:

- **Contact.** `join.html` says “Contact details coming soon.” An HTML comment marked `OWNER` sits on that section. There is no email address, social link, phone number, or form.
- **Enrollment.** Membership is stated as $15 a month. There is no payment or signup flow.
- **Kingdom colors.** The document names the colors and does not give hex values. The stylesheet uses contrast-safe interpretations of those names.
- **Rules.** Marked under development. Tribute and the Land Fund are marked as not live.
- **Events.** No calendar and no confirmed venue. Dos Picos County Park and Felicita are named only as examples from the plan.
