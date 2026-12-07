# Cloud9 x JetBrains — DraftForge: Submission Draft (Devpost)

Status 7 Des 2026 ~07:20 WIB: DRAFT ONLY — NOT submitted. See STATUS.md for blockers.

## Hackathon
- Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — https://cloud9.devpost.com/
- Category: **Category 2 (LoL): Macro Scouting & Draft Management System**
- Deadline: **12 Jan 2027 11:00 PT = 13 Jan 2027 02:00 WIB**
- Prizes Cat 2: winner $6,000 + $100 Cloud9 gift card + 1-yr JetBrains All Products Pack + GRID Premium + GDC ticket + trip; runner-up $2,000 + gift card + pack. Bonus Best AI-Powered Workflow Story: $1,000 + gift card + pack.
- Rules verified live 7 Des 2026 from https://cloud9.devpost.com/rules — Indonesia NOT excluded; no purchase/payment necessary; registrants get 1 All Products Pack code + 1 AI Ultimate code while supplies last, emailed within 5 business days of registering; AI Ultimate needs an IDE/All Products Pack license, trial, or EAP to activate (student licences not valid).

## Project
- **DraftForge** — Fearless Draft organizer + explainable pick recommendations + opponent macro scouting. Original fictional 15-champion pool (no Riot names/assets); GRID data optional and not used.
- Local MVP: `~/workspace/cloud9-jetbrains/` — tests **7/7 PASS** (re-verified 7 Des 2026: `node test/draft.test.js`).
- Run: `npm test` / `npm start` → http://localhost:4173 — no dependencies, no build step, works offline.

## Intended submission fields (fill on Devpost form)
- **Title:** DraftForge — Macro Scouting & Fearless Draft Organizer
- **Tagline:** Fearless Draft tracking, explainable pick recommendations, and opponent macro scouting on one screen for LoL coaches.
- **Repo (planned):** https://github.com/officialtirmawati/draftforge — PUBLIC, MIT LICENSE at root. ⚠️ NOT CREATED YET (blocker #1).
- **Demo link (planned):** https://officialtirmawati.github.io/draftforge/ — GitHub Pages from the repo. ⚠️ Pages NOT enabled yet (blocker #2, needs repo first).
- **Video:** <3 min public YouTube demo — ⚠️ NOT recorded/uploaded yet (blocker #3).
- **Description:** DraftForge replaces spreadsheet chaos in pre-match prep. (1) Fearless Draft tracking — champions played in earlier series games are automatically unavailable. (2) Explainable pick recommendations — every score lists its reasons (crowd-control gap, frontline gap, peel vs all-in, punish poke), never a black box. (3) Opponent macro scouting — first-dragon / first-Baron rates and gold@15 tendencies turned into concrete prep notes. Built with WebStorm (see JetBrains section) with AI-agent assistance (Muse) for code, tests, and docs, directed and reviewed by the entrant.
- **Methodology:** Coaches lose draft time to three questions: what is still legal under Fearless rules, what does the comp still need, and what does the opponent tend to do early? DraftForge answers all three on one screen. Pick scoring is a transparent weighted model over crowd control, durability, and damage, adjusted for team-composition gaps and opponent style; each adjustment emits a human-readable reason so a coach can accept or override it. Macro scouting aggregates simple robust rates (first dragon/Baron, gold at 15) rather than fragile win-probability models, and only surfaces a note when a tendency is strong (≥60%).
- **JetBrains tools used:** WebStorm 2026.3.0.1 — ✅ DONE genuinely 7 Des 2026: project opened in WebStorm; full code inspection run headlessly (see `WEBSTORM-EVIDENCE.md` + `inspection-report` in repo). Junie/AI Ultimate use ONLY after Devpost codes arrive (email ≤5 business days after registration) — do NOT claim before then.
- **Bonus prize (Best AI-Powered Workflow Story):** link to `AI_SHOWCASE.md` in the public repo (update it with the genuine WebStorm/Junie experience after it happens; nothing claims tool use that hasn't happened).
- **Built with / tags:** JavaScript, WebStorm, Junie (only if genuinely used)

## Checklist before submit
- [ ] Devpost registration done (Join Hackathon on cloud9.devpost.com) — browser task
- [ ] JetBrains codes claimed via registration email (no card needed; codes by email ≤5 business days) — wait for email
- [ ] Public repo https://github.com/officialtirmawati/draftforge created + all files pushed + LICENSE visible
- [ ] WebStorm genuine use done + evidence file updated (inspection log)
- [ ] Junie/AI Ultimate genuine use done if codes arrive in time (optional but strengthens entry; WebStorm alone already satisfies "≥1 JetBrains tool")
- [ ] GitHub Pages demo link live and verified in a browser
- [ ] Demo video <3 min recorded (screen capture of working app) + public on YouTube
- [ ] AI_SHOWCASE.md updated with genuine experience only
- [ ] Devpost submission form filled + submitted, URL saved
