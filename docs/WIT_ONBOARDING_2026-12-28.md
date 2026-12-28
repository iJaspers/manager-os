# WIT first-run onboarding repair — 2026-12-28

Edition WIT-ONBOARD-2026.12.28.1. Core release MOS-2026.10.12.1 remains unchanged.

## Observed baseline
The public beginner guide explicitly provides a fictional exercise without uploads or tools. The downloads page calls the October starter optional; the actual starter is headed MANAGER OS and contains a FIRST RUN section but does not explicitly trigger commissioning on "upload and integrate" or require a fresh-chat verification status. Report generation and installation could be confused.

## Repair
One uploadable text artifact combines the new explicit commissioning flow and the exact retained starter. It distinguishes demo from installation, explains the rename, checks existing records, scopes permission choices, classifies connector evidence, requires a verified save/readback or a complete manual handoff, completes one safe task, and separates pending resume from commissioned. No new provider integration code, automatic installation, permissions, subscriptions, or scheduling is supplied.

## Test receipt
21/21 bounded local checks passed: exact SHA-256 of unchanged embedded legacy core; 12 literal contract checks; 7 independently specified scenario-oracle outcomes (empty, summary-only, optional-denied/manual, failed required save, saved/no resume, all gates, failed resume); and a clean temporary local Home write/readback from a separate Python process using fictional fields. This is a structural/scenario test and an actual local storage roundtrip, not an independent AI-host behavior test. No live third-party connector permission or fresh model conversation was exercised. First-time users should run the guided commissioning and actual fresh-chat resume on their own host. Report host results without private data.

Artifact: downloads/WIT_START_HERE_2026.12.28.1.txt
Size: 25859 bytes
SHA-256: 3be26c113b982b59e3f869dbc370a46f7018a749b17b2cc327d186cdeaa2bf7d

Rollback: direct new users to the prior unchanged stable starter; retain immutable release artifacts and existing local records. No automatic changes to existing installations.
