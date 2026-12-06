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

## Demo 2: Matt's Auto Detail SWFL (Naples, FL), detail / ceramic / PPF / tint / wraps
- Live: https://srod24.github.io/prospect-demo/matts-auto-detail-swfl/
- Real business site (source of every fact): https://www.mattsautodetailswfl.com , phone (239) 241-7055, 1301 Rail Head Blvd STE 5, Naples
- Source: `public/matts-auto-detail-swfl/` (same engine as demo 1; bot.js = their knowledge base). Research copies: `source/matts-*.html|txt` (not committed)
- Tests: `node test/bot-matts.test.js`. Screenshots: `python3 test/shot-matts.py <url> screenshots-keep/ <prefix>`

Rules: no invented prices/reviews/services/phone numbers. Reviews are labeled SAMPLE. Photo/video slots are placeholders (`window.PC_PHOTOS` at the top of index.html).
Leads are stored in the visitor's own browser only; nothing is emailed, texted or sent.
