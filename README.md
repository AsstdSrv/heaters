# heate.rs

Ultra-simple, 3-screen, conversion-focused water heater decision site — built so a 12-year-old understands it in 2 seconds while staying 100% honest and source-backed.

**Live site (GitHub Pages):** https://asstdsrv.github.io/heaters/

## What makes v2 convert
- **Screen 1 — 1-Tap Age → Instant Price Reveal + 3-Button 3D Tank**: Visitors tap their tank's age (`Under 6 yrs`, `6–9 yrs`, `10+ years`, `No idea`, or `It's leaking right now`), enter their 5-digit ZIP, and immediately see their ballpark local installed price (`$1,750–$3,100`) alongside a live **Call local pro (2-min estimate)** box and a 1-tap callback/quote form with anti-spam reassurance (*1 local plumber, never shared with 10 companies*). Beside it, a real rotatable WebGL 3D cutaway tank switches cleanly between **Brand new**, **10 years old**, and **About to leak**.
- **Screen 2 — 3 Plain-English Reasons + 1-Click Safe Hot Water**: Three scannable stat cards (`7 in 10` quit by leaking, `10 years` average life, `1/4 power` with heat-pump units) plus a 1-click toggle comparing a plain `120°F` tank vs. a new tank + safe mixer valve (`140°F` tank / `120°F` faucet).
- **Screen 3 — Zero-Pressure Call Relief + 1-Line Quote Sanity Check**: Live local-pro call card beside an instant visual `$0–$6,000` quote fairness bar.
- **Strict honesty built in**: Every stat opens its official source on tap (IBHS, Ferguson, DOE, ENERGY STAR, CDC, CPSC, IRS, Federal Register). Low-risk visitors get a gentle email reminder instead of a hard sell, email-only signups never trigger calls/texts, and uncovered ZIPs (`99501` or any ZIP starting with `5`) hide Call buttons and show an honest no-coverage flow.

## Run locally
```bash
python3 -m http.server 8080
```
