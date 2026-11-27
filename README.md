# makefun-black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Muspinku/makefun-black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Muspinku/makefun-black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon — a Black Friday deal finder with 28 real deals, each checked 27 Nov 2026 at its store or in a deals source that names the store, with an honest verdict on whether it is really a deal.

## About

Most deal sites just repeat the sale sticker. Bargain Beacon lists 28 Black Friday and Cyber Monday deals across laptops, audio, tablets, wearables, gaming, TVs, phones, streaming and home & kitchen, from Amazon, Best Buy, Walmart, Target and Dell — and says plainly which ones are new lows, which are strong cuts, and which are only modest or fair, with the evidence for each verdict. Every deal shows its product, store, sale price, usual price, discount, store link and check time, and every price names the source it was read in.

Search and filters (category, store, minimum discount) and sorting (best deals first, biggest discount, biggest saving, lowest price) all work on the page, and each deal has its own page with the full facts. The site is plain static files under `app/` — no build step, no network requests, no external fonts or images — so it works from any static server on a desktop or a phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. `main.ts` hands the site in for the make.fun bounty: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=muspinku&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
