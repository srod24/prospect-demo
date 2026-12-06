# Prospect demos (PerformCore sales samples)

Private, demo-only mockups PerformCore builds to show a local business what a conversion-focused one-page site + "Need a quick answer?" helper could do.
**Every demo is a mockup, clearly bannered "DEMO, not affiliated/official", and never contacts anyone.**

## Demo 1: Personalized Pest Control (Naples, FL)
- Live: https://srod24.github.io/prospect-demo/personalized-pest-control/
- Real business site (source of every fact): https://personalizedpestcontrolnaples.com , phone (239) 455-8444
- Source: `public/personalized-pest-control/` (index.html, bot.js = rule-based KB, concierge.js/css = chat UI, demo-api.js = browser-only lead store)
- Local-only research copies of their pages (not committed): `source/`
- Tests: `node test/bot.test.js`. Screenshots: `python3 test/shot.py <url> screenshots-keep/`
- Publish: `tools/publish_pages.sh` (pushes `public/` to the gh-pages branch)

Rules: no invented prices/reviews/services/phone numbers. Reviews are labeled SAMPLE. Photo/video slots are placeholders (`window.PC_PHOTOS` at the top of index.html).
Leads are stored in the visitor's own browser only; nothing is emailed, texted or sent.
