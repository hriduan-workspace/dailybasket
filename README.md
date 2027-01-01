# DailyBasket

DailyBasket website UI in the Garden Estate design.

Planned supershop chain for Bangladesh. Farm produce, daily groceries,
household essentials and everyday care in clean neighbourhood stores.
Planning design only. Nothing here claims incorporation, revenue,
customers or dates. Unknown items read Not stated.

## Locked design

Garden Estate. Dark mode uses deep forest, graphite green, lime and amber.
Light mode uses mint, ivory and forest. Premium rounded cards with soft
organic curves. Serif headlines. Identical content and module order in
both themes.

## Structure

Clean directory URLs only. No file-name links.

- `/` home with hero, category doors, offers status, store finder status,
  SwiftHaul delivery panel, honest planning status, quality promise
- `/shop/` planned range with live search. Prices Not stated.
- `/categories/` eight planned departments
- `/locations/` store status. Addresses Not stated.
- `/about/` network role, Fawzia Agro supply, SwiftHaul delivery
- `/contact/` contact status. Every channel Not stated.
- `404.html` custom not-found page, never linked in navigation
- `assets/tokens.css` Garden Estate tokens
- `assets/site.css` layout and responsive rules, mobile to TV widths
- `assets/site.js` theme toggle with persistence plus shop search

## Run locally

```bash
python3 -m http.server 8765
```

Open http://127.0.0.1:8765/ in a browser.

## Deployment

GitHub Pages from the main branch root. Custom domain skipped for now by
Hriduan direction on 1 January 2027. Live URL:
https://rdxsiam717-bot.github.io/dailybasket/

## Custom domain switch, one place

`site.config.json` holds the single central `base_url`. Canonical tags,
Open Graph URLs, sitemap, robots, structured data and share links all
generate from that one value. Internal links stay clean and relative.
A runtime fallback in `assets/site.js` also points canonical and share
URLs at the live host in real time.

When the custom domain and hosting are ready:

1. Change `base_url` in `site.config.json` to the new domain.
2. Rebuild the pages from the generator.
3. Redeploy.

Every public URL updates immediately and consistently. Nothing else
changes. The switch path was tested with a sample domain on
1 January 2027: canonicals, sitemap, robots and 404 links moved with
zero old-host remnants.

## Interlinks

Fawzia Agro is the farm supply partner. SwiftHaul is the delivery partner.
Omor Consortium is the parent group in the plan. Live URLs for sister sites
are Not stated yet. No placeholder URL ships.
