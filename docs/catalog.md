# Skill catalog

| Invocation | Starting point | Required stop |
|---|---|---|
| @footprint-review Phone A | Validate country and control, check historical notices and approved public sources | Unknown control blocks OTP, calls, resets and other challenges |
| @footprint-review Email A | Match exact mailbox and inspect owner-authorized notifications | Verification links and secrets stay with the owner |
| @footprint-review status | Search private threads and sent records for the active case | Acknowledgment alone cannot close a case |
| @footprint-review total-deletion | List source removal, index removal, unlinking, retention and closure separately | Require a fresh approval per irreversible step |

These are natural-language requests to the agent. The CLI accepts JSON only.

## Example review

A provider acknowledges a request. A week later the provider reports removal. The authorized page now returns 404. Record both the provider response and the independent check, with dates. The source may be marked removed, while search snippets and mirrors remain separate open checks. Do not call a login page, CAPTCHA or temporary outage a successful removal.

## Update cycle

On every run consider workflow gaps, not new personal facts. A new verification method could justify a change. An individual support ticket cannot become a training example. Show the proposed behavior before changing anything. If declined, keep the current version. If approved, edit the narrowest rule and add synthetic regression coverage. Roll back by reverting that change and rerunning tests. This is invocation-based. No background worker is installed.
