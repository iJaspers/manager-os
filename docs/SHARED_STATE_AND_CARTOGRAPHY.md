# Shared state, cartography and Combo-breaker

**2026-11-29 | Maintainer review candidate.** This is a proposed architecture supplement, not a stable release, deployed runtime, new permission or automatic local adoption. It extends the existing one-owner, canonical-record, update, Airlock and recovery contracts. No private operator records are included.

## One record, many projections

Wit organizes and reasons about records. The shared-state layer records identity, meaning, provenance, authority and change history. Maps, tables, timelines, dependency views and agent consoles are projections of that state, not independent writable masters. Keep one authoritative owner per record; outside sources remain authoritative for their own facts. A portable local snapshot does not acquire write authority over them.

- Stable opaque IDs survive renames, moves and regenerated views. Keep aliases and historical IDs as references; never infer identity solely from matching names or similar content.
- Distinguish a record's working state, evidence strength, visibility, source, owner, historical dates and the next action. Keep observed, planned, inferred, disputed and unknown claims distinct. Preserve partial date precision; do not invent missing dates.
- Relationships need stable endpoints, direction, typed verbs, evidence and an explicit uncertainty class. A layout, pathway, animation or semantic similarity is not proof of causation, completed work, live execution or financial flow.
- Use one shared revision across derived views. Preserve familiar positions when semantics permit. Historical playback must distinguish earliest-known evidence from actual past status and relationship reconstruction. Record missing evidence instead of filling it by inference.

## Reviewed local changes

Propose → inspect exact before/after values and reason → approve that proposal for its identified base revision → validate scope and current base → stage a new snapshot → regenerate and check every affected projection → verify outputs and record receipt → human accepts or rejects the candidate.

Bind approval to the exact proposed change and its base version. A digest detects drift; it is not authentication, a signature or an authorization grant. Refuse stale proposals, unexpected changes, duplicate IDs, invalid links, unsupported fields and accidental changes to evidence or historical records. Never replay a stale approved edit against a newer base. Preserve old versions; a failed render or validation must not promote a candidate.

Treat a local candidate as a separate version until its owner accepts it. Do not promise atomic shared writes, synchronization or concurrency protection that the host cannot provide. A hosted multi-writer implementation needs verified authorization, transactional conflict handling, tenant isolation and recovery tests before enabling writes. No credentials, new infrastructure or unattended operations follow from this supplement.

## Combo-breaker: recover before creating

1. Identify the existing owner, sources, prior artifacts, exact version and finish line.
2. Reuse the strongest existing representation or engine; recover relevant historical records before creating new identities.
3. Link related but distinct records. Merge confirmed duplicate identities only with an explicit reviewed crosswalk preserving old IDs and evidence. Do not erase superseded work or turn historical records into active commitments.
4. Record a claim, disconfirming observation and cheapest permitted test. Prove a useful capability before expanding visual complexity or starting a second product.
5. Build views over shared data, not competing stores. Consolidate only when ownership, permissions, schema and recovery remain clear.
6. Stop when another pass adds no material value; record the exact blocker and next useful independent task.

## Projection and release gates

Start with a readable static interface; add optional motion, richer search or semantic zoom progressively. Provide pause and reduced-motion behavior. Treat animated signals as illustrations of recorded links, never live telemetry without a verified source. Test representative desktop and narrow/touch layouts; simulated devices are not physical-device acceptance.

A personal prototype may inform a public tool, but the public distribution must be generated independently from fictional or expressly public data. Review the full artifact, archive members, script payloads, metadata and links; do not copy the private snapshot and merely hide private fields in the UI. Separate sanitized preview publication from stable adoption, licensing approval, and actual user feedback.

## Acceptance and current limits

A bounded local implementation should demonstrate: exact approval binding; stale-base rejection; stable IDs, evidence and history preserved; cross-view parity; failed-build rollback; output-integrity verification; readable static fallback; and no unexpected network requests. Use synthetic edits in disposable copies. Acceptance does not prove remote authority, authenticated approvals, multi-agent synchronization or physical-device compatibility.

The next development priority is reliable shared-state editing and recovery, then bounded host adapters and operator coordination. Keep existing owners and permission boundaries. No new canonical tool identity or public contribution scope is created by this documentation.
