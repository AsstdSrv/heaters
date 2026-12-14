# heate.rs

Interactive consumer water heater site built directly on the Claude 3D cutaway prototype (`three.js` r128 procedural PBR gas tank + animated microscope lens + Archivo / IBM Plex editorial UI), upgraded with conversion-focused hero CTAs, anti-spam trust reassurance, 1-tap 3D age presets, clickable milestones, live Call options, and Home Check prefill.

**Live site (GitHub Pages):** https://asstdsrv.github.io/heaters/

## The home page: `index.html`
- **Hero + Procedural 3D Cutaway Tank**: Spin by dragging or arrow keys, jump in 1 tap (`Brand new` · `Year 11` · `About to leak`), scrub **Age (0–15)** and **Cut it open**, or click any milestone pill. Includes immediate ZIP price lookup, urgent leak shortcut, live local Call CTA, and 3 anti-spam checks.
- **Safety Thermostat & Animated Microscope (`#safety`)**: Slide `100°F–150°F` to see real-time germ growth conditions (CDC / Wisconsin DHS), skin burn times (CPSC), live 3D tank water tinting, and a 1-click **Add a safe mixing valve** toggle (`140°F` tank / `120°F` tap).
- **3 Big Reasons + Expandable 10 (`#reasons`)**: Top 3 conversion reasons visible immediately, with a 1-click **Show all 10 reasons** toggle.
- **Live Home Check (`#check`) & Visual Quote Checker (`#quote-check`)**: Never hidden behind an email wall; carries answers into the quote form, keeps email-only report/reminders strictly isolated from calls, and hides Call buttons honestly for uncovered ZIPs starting with `5`.
- **6-Step Quote Wizard (`#quotes`) & Emergency Shutoff (`#emergency`)**: Handles urgent leaks (skips straight to Contact), renters (helpful landlord guidance), and mobile sticky `Call pro` + `See local price` bar.

## Ten long-form guides: `articles/`
One 2,000+ word guide per reason, each with sourced charts, images rendered from the site's 3D heater, an FAQ with search markup, and three quote CTAs. Every reason card on the home page links to its guide (`#read-<key>` opens it inside the home page; `articles/<slug>.html` is the standalone page). Author and reviewer names are placeholders until real people are assigned.

## Run locally
Open `index.html` directly in any modern browser, or run:
```bash
python3 -m http.server 8080
```
