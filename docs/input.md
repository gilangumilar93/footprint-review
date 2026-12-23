# Offline interface

Run npm run --silent review with stdin redirected from a private file outside the repository. For restricted environments use node --permission --allow-fs-read=./src src/cli.js directly. Use one UTF-8 JSON object per run. See ../examples for fixtures.

| Key | Allowed values |
|---|---|
| kind | phone or email |
| identifier | International phone starting with + and 8–15 digits, or a simple ASCII email |
| country | Optional ID for Indonesian +628 mobile numbers, enabling local 08 matching |
| control | yes, no or unknown. Default unknown |
| evidence | Up to 100 objects with source, text and optional stage. Text up to 30,000 UTF-16 units |
| changes | Up to 20 reusable topic names. consent, recovery, verification, reporting, retention or providers. Other values are redacted |

Sources are mail, public, settings and breach-notice. Stages are reference, sent, acknowledged, verification-needed, bounced, refused, provider-confirmed or source-checked. The caller supplies labels. The CLI never verifies claims or acts on them.

Output indexes begin at zero. Candidates are text matches only. Phone punctuation can be ambiguous when numbers are adjacent. A matching product number may be a false positive. No fuzzy matches, internationalized addresses, or provider-specific aliases are resolved. Domain matching ignores case. Local parts preserve case, dots and plus tags.

The runner rejects extra CLI arguments, unexpected fields and input above 1 MiB. Exit 0 means processing completed. Exit 2 indicates rejected input. Neither proves a removal. For integration pass stdin through a pipe without a shell. Validate the exit code before parsing stdout.
