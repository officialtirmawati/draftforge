# DraftForge — Macro Scouting & Fearless Draft Organizer

Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — **Category 2 (LoL): Macro Scouting & Draft Management System**.

DraftForge replaces spreadsheet chaos in pre-match prep with:

- **Fearless Draft tracking** — champions played in earlier series games are automatically unavailable.
- **Explainable pick recommendations** — every score lists its reasons (crowd-control gap, frontline gap, peel vs all-in, punish poke), never a black box.
- **Opponent macro scouting** — first-dragon / first-Baron rates and gold@15 tendencies turned into concrete prep notes.
- **Original fictional champion pool** (15 champions, 3 per role) — no Riot names, artwork, or assets; GRID data is optional per the rules and not required.

## Run

```bash
npm test          # 7 logic tests
npm start         # http://localhost:4173
```

No dependencies, no build step, works offline.

## Methodology

Coaches lose draft time to three questions: *what is still legal under Fearless rules, what does our comp still need, and what does the opponent tend to do early?* DraftForge answers all three on one screen. Pick scoring is a transparent weighted model over crowd control, durability, and damage, adjusted for team composition gaps and opponent style; each adjustment emits a human-readable reason so a coach can accept or override it. Macro scouting aggregates simple, robust rates (first dragon/Baron, gold at 15) rather than fragile win-probability models, and only surfaces a note when a tendency is strong (≥60%).

## JetBrains tooling & AI disclosure

- Intended JetBrains tool: **WebStorm 2026.3.0.1** — the project was genuinely opened in WebStorm on 7 Dec 2026 and a full code inspection was run headlessly (`bin/inspect.sh`, Project Default profile); see `WEBSTORM-EVIDENCE.md` and `inspection-report`. Junie / AI Ultimate use is still pending the Devpost registration codes (emailed ≤5 business days after registering) and is **not** claimed.
- This MVP was built with AI agent assistance (Muse) for code, tests, and documentation, directed and reviewed by the entrant. See `AI_SHOWCASE.md` for the bonus-prize workflow story draft.
- All champion names, data, and sample matches are original/synthetic.

## Rules verified (official Devpost rules, checked 6 Dec 2026)

- Registration/submission: 17 Nov 2026 11:00 PT – **12 Jan 2027 11:00 PT (= 13 Jan 2027 02:00 WIB)**.
- Indonesia is not on the excluded list (Brazil, Quebec, Russia, Crimea, Cuba, Iran, North Korea, comprehensively sanctioned countries).
- Working project using ≥1 JetBrains tool (IDE, Air, or Junie); new or significantly updated after 17 Nov 2026.
- Public open-source repo (GitHub/GitLab/Bitbucket) with license; working demo link; demo video <3 min on public YouTube; methodology write-up; English materials.
- Prizes per category: winner $6,000 + $100 Cloud9 Store gift card + 1-year JetBrains All Products Pack + GDC ticket/trip; runner-up $2,000 + gift card + pack. Bonus Best AI-Powered Workflow Story: $1,000 + gift card + pack.
- Registrants get All Products Pack + AI Ultimate codes while supplies last.

Source: https://cloud9.devpost.com/rules

## Still to do before submit

1. Register on Devpost, claim JetBrains codes (emailed ≤5 business days after registering; no card needed).
2. Push public repo with MIT license visible.
3. Record <3 min public YouTube demo.
4. Optional: import real scouting data (CSV/GRID) replacing the synthetic sample; optional: genuine Junie/AI Ultimate session once codes arrive.
