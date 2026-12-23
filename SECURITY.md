# Privacy and isolation

Keep raw identifiers and evidence on your device. Use an encrypted, user-only directory outside this checkout. Prefer a pipe, disable transcript collection where appropriate and avoid command-line identifiers. Output aliases reduce exposure but case context can still be identifying. The Node permission model is an extra limit, not a network firewall. Review all code before use. Do not forward excerpts to AI providers without explicit consent.

## Isolated demo

Build from a clean checkout with only synthetic data. The build may fetch the base image. The run uses no network, no host volumes, no extra capabilities, a read-only filesystem and a non-root user.

~~~sh
docker build -t footprint-review:local .
docker run --rm -i --network none --read-only --cap-drop ALL --security-opt no-new-privileges --pids-limit 64 --memory 128m footprint-review:local < examples/phone.json
~~~

Separate private investigations from public development. Never place real evidence, API keys, OTPs or support links in tickets. Disable automatic external actions in your agent host. Agent instructions cannot enforce a sandbox against a malicious host. For security reports use private repository reporting if enabled. Otherwise request a private channel without including any evidence.

If control is uncertain, use a trusted device to verify recovery methods first. Do not ask a new subscriber to relay a code. A public-search opt-out does not remove stolen copies. No identity concealment, access bypass or unauthorized scanning is supported.
