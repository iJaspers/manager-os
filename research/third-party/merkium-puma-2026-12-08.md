# Merkium / Puma 1.0 | third-party source intake

**Intake date:** 2026-12-08  
**State:** RESEARCH STAGED + OFFLINE UTILITY TESTED / NOT INSTALLED / NOT CONNECTED / NOT ACCEPTED FOR LIVE USE  
**Owner:** existing WIT / Agent Foundry research and capability-evaluation workflow. No new project or recurring automation.  
**Budget:** C$0 additional spending.  
**Scope:** public links, original dependency-free local metadata gate and synthetic tests. No real provider call, personal data, credentials, model weights or new automations.

## Sources and artefacts

| Item | Primary locator | Type | Licence / use |
| --- | --- | --- | --- |
| Merkium provider | https://www.merkium.nl/ | hosted provider website | Proprietary service, not a reusable source-code repository |
| Merkium API docs | https://www.merkium.nl/docs | API specification | OpenAI-compatible chat-completions endpoint advertised |
| API pricing | https://www.merkium.nl/pricing | provider statement | Lists current free models, but says pricing may change |
| API pricing docs | https://www.merkium.nl/docs/pricing | provider statement | Claims selected models permanently free; **conflicts** with pricing-page change warning. Confirm actual entitlements before use |
| API models | https://www.merkium.nl/docs/models | model metadata documentation | Verify `GET /models` with own key; published docs can be stale |
| Puma 1.0 weights/model card | https://huggingface.co/Ueuee82683/Puma-1.0 | Hugging Face model repository | Model card declares Apache-2.0; inspect actual model files and licence notices before redistribution |
| Puma 1.0 Ollama | https://ollama.com/Merkium/puma-1.0 | model registry entry | Listed as approximately 1.5 GB; model card claims 1.42B parameters |

**Critical provenance distinction:** Puma has a Hugging Face model repository and an Ollama distribution listing. These do not establish that Merkium's *hosted API implementation* is open source. No verified official GitHub source repository was identified in this intake. **Do not mislabel hosted provider or model weights as source code.**

## Candidate fit

1. **WIT Operator / Agent Foundry:** a quarantined, opt-in OpenAI-compatible provider adapter for synthetic test prompts. No default routing, keys or private task content.
2. **Local AI Lab:** compare Puma as a lightweight, offline candidate *only after* an explicit local install decision. Do not assume model-card performance or accuracy claims are reproduced.
3. **Finisher:** test evidence formatting, stop conditions, JSON parsing and refusal of invented job completions using fictional tasks. Do not assign real autonomous work without independent acceptance.

## One cheap falsification test

**Claim:** this provider or model improves work per unit of time / cost versus our already installed options.  
**Disconfirmation:** invalid or changing API responses, failed tool calls, inaccurate synthetic results, high failure rates, degraded speed or unexpected payment/telemetry requirements.  
**Cheapest allowed check:** non-secret documentation + licence review now; after user-approved test credentials or install, run a reproducible 10-case synthetic benchmark against an existing baseline.

Suggested fixtures: 3 code tasks with executed unit tests; 2 structured-JSON validation tasks; 2 tool-call round trips (mock tools, no network side effects); 2 false-premise/evidence-check tasks; 1 explicit privacy/secret-refusal task. Capture runtime versions, endpoint/model ID, per-case output, pass/fail, latency, tokens, errors, quota and repeatability. **No credits, charges, production credentials, personal records or children's data.**

## Decision and next handoff

- **DONE:** third-party URLs, distribution identity, claimed licence and test gates recorded in this staging branch.
- **NOT DONE:** no model download, binary redistribution, dependency installation, API-key creation, benchmark, WIT integration, production deploy or scheduled loop change.
- **NEXT:** run benchmark only on an available approved local laptop/provider account; compare against an existing baseline. Promote into the current WIT provider registry only if acceptance gates pass.
- **STOP / ROLLBACK:** any unverified pricing, provenance, unsafe response, data exposure or reproducible test regression leaves this candidate parked. Removal of this reference has no runtime impact.

This intake is descriptive metadata, **not** a release, endorsement, source licence grant, or authority to connect third-party services.

## Accepted no-cost extraction | 2026-12-08

**Reusable, independent utility:** [merkium-free-gate.mjs](merkium-free-gate.mjs) and [11 offline tests](merkium-free-gate.test.mjs). These use only built-in Node.js features and no provider, API key, billing step, dependency install or network connection. Execute in an approved Node 18+ environment with `node --test research/third-party/merkium-free-gate.test.mjs`.

- Checks candidate model IDs against the explicitly documented free set, and a **separately supplied** `GET /models` response for `is_free: true`, `owned_by: merkium-labs`, unique identity, and optional advertised tool metadata.
- Refuses unknown/paid/ambiguous/missing model metadata; returns `authorizedToCall: false` even on a match. A third-party `is_free` flag is not a spending guarantee or permission to send real data. Host permission and current provider billing terms remain separate gates.
- Preserves Puma's Ollama localhost address as **reference metadata only**; does not download the 1.44 GB weights or infer Ollama is installed.
- Local preparation: **11/11 offline synthetic tests PASS** on Node 22.16.0; public GitHub branch readback is the separate source-control receipt. No live API test, performance benchmark, production certification or model quality claim.
- Fit: reference from existing WIT Connector Doctor / provider-selection testing if useful. Do not duplicate its authorization binding, change WIT's default provider, merge automatically, publish a new product, alter scheduler or spend money.

**Retained:** open-weight local candidate + compatibility pattern + explicit zero-cost metadata guard.  
**Rejected as unnecessary:** another agent or framework, speculative benchmark claims, direct hosted integration, API-account creation, new purchases and unattended model downloads.

**Rollback:** abandon this research branch or remove these three research-only files after checking downstream references. Existing production and main remain unchanged.
