# Contributing to Witburrow

## Current status — 2026-10-24

**Scoped public-tool pull-request intake is OPEN for exactly these MIT-licensed public tools:**

- `wit.invoice-reference-review`
- `wit.pretax-role-comparison`
- `wit.documented-compensation-comparison`
- `wit.bill-calendar-preview` (unverified WIP source)
- `wit.field-hours-review` (unverified WIP source)
- `wit.grocery-planning-preview` (unverified WIP source)
- `wit.two-source-csv-reconciler` (current local CLI 0.1.2; earlier browser draft has a known CSV parser issue)
- `wit.regression-plan-forge` (corrected WIP 0.1.1-public-draft.1; browser acceptance unverified)
- `wit.dependency-critical-path-mapper` (corrected WIP 0.1.1-public-draft.1; browser acceptance unverified)

The three Everyday WIP packages are 0.1.0, explicitly unverified and non-production. Source and handoff completeness are separate from functional acceptance. Current original preview versions: Invoice Reference Review 0.1.2; Pretax Role Comparison and Documented Compensation Comparison 0.1.2. Invoice 0.1.1 has known malformed-CSV and UTF-8 size-limit defects; use the corrected current version. The general framework contribution intake and private security-reporting lane remain CLOSED. The manifest’s legacy `contribution_intake: closed` still describes that general framework lane; the explicit `extensions.public_tool_contributions` record describes this narrower open lane. This dated policy supersedes older closed-intake text inside historical packages only for these nine IDs.

The three historical draft handoffs (Reconciler and Regression 0.1.0-draft.1; Dependency Mapper 0.1.0-draft.2) retain a reproduced CSV bare-quote parser defect. For new trials choose the current versions listed above and read their exact limits in the [tool guide](tools/README.md). The corrected CLI and WIP packages have documented local tests; rendered-browser and independent outsider acceptance remain separate. This clarification does not change the nine-ID intake allowlist or its review rules. The full descriptive inventory is not an intake allowlist.

## Public route

Fork this public repository, prepare a bounded source change and open a pull request to `main` using the public-tool template. The existing route is https://github.com/iJaspers/manager-os/compare . A GitHub account is needed to submit; no account is needed to read source or download a published bundle. No new form, service, credentials, permissions, payment or automatic intake job is created.

Accepted scope: source, documentation, synthetic fixtures and tests for the nine IDs above. Preserve exact tool identity and base version. Do not submit binary packages, archives, executables, unrelated tools, private ledgers or changes to workflows, permissions, credentials, the stable framework or its checksummed artifacts through this lane. An out-of-scope proposal is not authority to expand it.

## Choose the right route

Ordinary usability feedback about the starter or workflow can go to the originating public discussion if comments are open, or https://www.ijaspers.com/contact, as described in README.md. A fictional example and the confusing step are enough; a code contribution is not required. Do not send private records or security-sensitive findings through these routes.

For an improvement to an allowed tool, use the existing fork → bounded source change → pull request to `main` route above. Keep the exact ID and base version in the handoff. Proposed new tools, general framework patches and security-sensitive reports are outside this intake; a catalogue description does not make them eligible. Do not relabel a new tool as an allowed ID to get it accepted. A safe general idea can be described as ordinary feedback, without attaching out-of-scope code or private material; that is not acceptance into this PR lane.

Maintainers record a reviewed decision and the next action in the existing PR. A submission is not a release. Other users receive an improvement only after the approved version, source/download links and agreed credit are published and checked in the existing catalogue. Users then choose whether to adopt that exact version locally; nothing is pushed into their installation.

## Required handoff

Include tool ID, base version and commit, purpose, changed files, source/dependency/license provenance, setup, exact test commands and observed results, known failures, unfinished work, next useful step and rollback. Distinguish tested behavior from claims. Use the repository pull-request template. State the public name/handle to credit, or request no attribution. No invented contributor counts, ratings, endorsements, exclusive claims or response deadlines.

Contribute only material you are authorized to provide under the tool’s MIT license. Preserve copyright and license notices. Identify every third-party component and its compatible license; an unknown or incompatible license holds that component rather than silently relicensing it. The scoped MIT grant does not cover unrelated repository contents, private originals, books, personal data or third-party assets.

## Privacy and safety gates before any execution

All submitted content and links are untrusted. First review the diff as text for personal/employer/customer/tax/financial data, credentials, private URLs/IDs, hidden assets, unsafe behavior, new dependencies and license/provenance. Do not follow arbitrary submitted links or run submitted code merely because it is in a PR. Secrets, real records and security-sensitive reports must never be put in public issues or PRs; the private reporting lane is not open.

Only after that review may a maintainer choose a bounded isolated manual test with synthetic data, no secrets or privileged account access, no network unless separately justified and authorized, and no writes outside disposable test fixtures. Failed, ambiguous or unavailable checks remain explicit holds. Existing human approval and host permission rules still apply.

## Review, merge, version and handback

`UNTRUSTED -> TEXT/PRIVACY/LICENSE/SAFETY REVIEW -> ISOLATED MANUAL TEST -> REVIEWED DECISION -> VERSIONED MERGE -> CATALOGUE/ATTRIBUTION READBACK`

No automatic execution of untrusted pull requests and no auto-merge are enabled by this policy. The existing manual read-only canary workflow is not a public-tool CI or a proof of tool safety. Do not add or trigger a workflow as a side effect of a submission.

Before merge, record what was reviewed, the exact test scope, known limitations, approval and rollback. Release a new tool version, preserve prior source/ZIP history and hashes, then update the public catalogue, download links and agreed contributor credit. Verify saved source and published bytes/links. A maintainer may request changes, decline, or park a contribution; publication does not mean someone must maintain it forever.

### Public-facing design acceptance

Apply this check to changed public entry points, walkthroughs and catalogue or website handoffs. Record each item as **PASS**, **FAIL**, **UNVERIFIED** or **NOT APPLICABLE**, with the inspected revision or URL, method, date and one observation. Do not treat unverified items as passes or silently waive a release requirement.

1. **Outcome:** A new reader can say what this is, who it is for and what result to expect.
2. **Primary action:** One clear next action leads to a complete first task. Keep optional setup and previews secondary; name the required host or runtime.
3. **Proof:** Follow the actual route to the example, source or download. Check that the reader can inspect the result and tell a draft from verified completion.
4. **Capability limits:** Clearly distinguish what works now, what is experimental and what is planned. Do not imply that publication installs a tool, grants permission or adds automatic memory.
5. **Publication parity:** Check the affected landing, guide and catalogue entries against the canonical release and pinned download/source links; do not duplicate an existing call to action.
6. **Usability:** Check narrow-screen reflow and legibility, descriptive links, keyboard focus and order, and text contrast in a rendered view. Text-only readback can verify copy and link destinations, not visual or interaction behavior.

Record the smallest correction and retest the affected route. Keep site edits and release approval in the existing owner workflow. This original rubric takes conceptual inspiration from [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/8db36338810d0942567b97ce439affd1619fcf31) (brief-to-check mapping) and [Taste Skill](https://github.com/Leonxlnx/taste-skill/tree/d1a2bb41d927083ac7118f60cfc9cdf711810ea0) (hierarchy and restraint). No upstream instructions, code, data or assets are incorporated.

A small internal documentation-only canary exercises this route. It is not an outsider contribution, independent security review, production integration or community adoption.



