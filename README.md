# heate.rs

Plain-English, conversion-focused consumer water heater decision site — combining an interactive near-photoreal 3D cutaway tank, safety thermostat + microscope explorer, live Home Check risk estimator, visual Quote Checker, and honest lead funnel.

**Live site (GitHub Pages):** https://asstdsrv.github.io/heaters/

## Highlights
- **Tap-first hero funnel**: Immediate 3-step lead flow above the fold (`Leaking/no hot water`, `Old/noisy`, `Newer lower-bill`, or `Check a quote`), plus strict email-only report capture.
- **Interactive 3D water heater**: Still-first WebP paint (`~5 KB`) that lazy-loads real meshopt-compressed `.glb` models (`Gas tank`, `Electric`, `Tankless`, `Heat pump`) with smooth **Age (0–15 yr)** and **Cut it open (0–100%)** sliders, clickable plain-English milestones, and automatic reduced-motion / data-saver still fallback.
- **Safety thermostat & microscope**: Live `100°F–150°F` slider comparing germ growth (CDC / Wisconsin DHS) and burn times (CPSC), with a one-tap **Add a safe mixer valve** toggle (`140°F` tank / `120°F` faucet) that also tints the 3D tank water.
- **Live Home Check (`#check`) & Visual Quote Checker (`#quote-check`)**: Never gated behind an email wall; shows honest no-coverage messaging for uncovered ZIPs (try `99501` or any ZIP starting with `5`).
- **Honesty & sources**: Every statistic links to its official primary source on tap (IBHS, DOE, ENERGY STAR, Ferguson, Federal Register, IRS, CDC, Wisconsin DHS, CPSC). Zero fake urgency, zero pre-ticked consent, plain disclosure that `heate.rs` connects homeowners with independent licensed plumbers and does not install.

## Run locally
```bash
python3 -m http.server 8080
# Open http://localhost:8080
```
