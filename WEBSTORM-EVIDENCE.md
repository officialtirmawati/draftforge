# WebStorm — genuine-use evidence (7 Dec 2026)

No JetBrains tool use is claimed beyond what is documented here.

## What actually ran
- **Download:** WebStorm 2026.3.0.1 Linux tarball (1,230,324,255 bytes) from
  `https://download.jetbrains.com/webstorm/WebStorm-2026.3.0.1.tar.gz`,
  verified against the official `.sha256` — `OK`. Installed at
  `~/tools/WebStorm-263.7307.348` (build WS-263.7307.348).
- **Activation:** none required for this run — the headless inspection ran under
  the trial path; no licence, account, or card was used or claimed.
- **Command (7 Dec 2026 ~00:24 WIB):**
  `./bin/inspect.sh ~/workspace/cloud9-jetbrains -e ~/workspace/cloud9-jetbrains/inspection-report -v1 -format plain`
- **Log excerpt** (`WEBSTORM-INSPECT.log`, kept locally, not in repo):
  `Starting up WebStorm 2026.3.0.1 (build WS-263.7307.348)…done.`
  `Opening project….done.`
  `Inspecting with the 'Project Default' profile`
  `Analyzing code .......... Done.`
- **Report:** `inspection-report` (plain text, committed in this repo).

## Findings review
- "Unused global symbol" warnings for `POOL`, `recommend`, `scorePick`, etc.:
  artefacts — the offline inspection did not follow the ES-module imports in
  `index.html` and `test/draft.test.js`, which do use them. Runtime tests pass 7/7.
- `test/draft.test.js:6` signature note on `recommend({role:"Mid"})`: inference
  artefact of the `role=null` destructuring default; runtime behaviour verified.
- Grammar/style notes on the Markdown docs: noted, not blocking.
- No finding required a code change; no code was changed to chase the linter.

## Still NOT done / NOT claimed
- Junie and JetBrains AI Ultimate: **not used yet** — they need the All Products
  Pack / AI Ultimate codes that Devpost emails ≤5 business days after hackathon
  registration. Registration itself is still pending (browser task).
- No GUI editing session in WebStorm has taken place; the genuine use so far is
  the headless project open + full inspection above.
