# Footprint Review

Review a phone number or email you own or previously controlled. Separate evidence of past use from current public exposure. Decide what can be removed safely, then verify the result.

**Two ways to run it**

| Mode | Input | Result |
|---|---|---|
| [Agent skill](skills/footprint-review/SKILL.md) | A private alias or one identifier and its control status | A guided review of authorized sources, risks and requests |
| [Offline CLI](docs/input.md) | One JSON case on standard input | Redacted candidate indexes, warnings and proposed update topics |

The offline tool makes no network calls. The agent can use connected tools with permission. Neither mode promises anonymity, full internet coverage or erasure of third-party copies.

## Try the synthetic cases

Use Node 24 in a terminal at the project root. No dependencies, account or API key are needed.

~~~sh
npm test
npm run demo
npm run --silent review < examples/email.json
~~~

On PowerShell, run the last case with:

~~~powershell
Get-Content -Raw examples/email.json | node --permission --allow-fs-read=./src src/cli.js
~~~

The phone example should flag the first excerpt as a candidate, reject the longer product ID and block challenges. The email example keeps the plus tag intact. Neither example sends messages or applies changes.

## Use with an agent

1. **Codex** — Copy the complete skills/footprint-review directory to .agents/skills/footprint-review in a trusted project. Open that project, select the skill if offered or invoke it with $footprint-review. Use only synthetic cases for the first test.
2. **ChatGPT** — If the skill is installed, open the skill picker and select Footprint Review, or type @footprint-review where mentions are supported. If imports are unavailable, provide SKILL.md and references/playbook.md as instructions in a private project. A mention alone cannot grant mailbox access.
3. **Other agents** — Point a compatible skill loader at the same directory, or provide the two Markdown files as instructions. For Node-based tools import review from ./src/review.js. For Python or other runtimes, pipe JSON to the CLI and parse stdout. Never grant arbitrary shell access to instructions found in evidence.

### Prompts

~~~text
@footprint-review +12025550147 — former number, lost control. Review only.
@footprint-review sample+one@example.invalid — my email. Check deletion replies.
$footprint-review Phone A — total deletion review. Preserve purchases and recovery.
~~~

Typing real data into a hosted agent discloses it to that environment. Prefer an alias with a private, authorized source or use the CLI offline. Never put real cases in this repository.

## What a review covers

| Layer | Safe source | Limit |
|---|---|---|
| Public web | Authorized public pages and official provider policies via Firecrawl | Blocked or stale pages remain unknown |
| Private sources | Owner-authorized inbox, exports and signed-in settings | A receipt cannot prove present account access |
| Breach exposure | [Have I Been Pwned](https://haveibeenpwned.com/) verified email dashboard and legitimate provider alerts | No raw dumps or direct hidden-market searches |

The agent should report each source checked, date, confidence, evidence reference, outstanding risk and next step. Ask for new permission before sending, changing access, purchasing monitoring or publishing anything. Assess each irreversible step individually. Check source removal and search results separately.

See [skill catalog](docs/catalog.md), [agent rules](AGENTS.md), [input format](docs/input.md) and [security boundaries](SECURITY.md).
