# Second Accountant independent release review

**APPROVED FOR PUBLIC DEVELOPMENT RELEASE** for the source-only offline ZIP identified below. No release-blocking findings remain within the documented scope. This technical review used fictional records. It does not confer accounting sign-off or authorize a publication action.

| Artifact | Verified value |
| --- | --- |
| Version | 2026.11.29-dev.2 |
| Filename | second-accountant.zip |
| SHA-256 | 3821a4193e88e825c051e604ad0ae79c49b33b8d1477c86c0f7f16ff3f975a49 |
| Byte and member counts | 177,323 bytes, 98 regular-file members |
| SHA256SUMS.txt SHA-256 | 33636b51bfaa3c3ea6462a5ed85ba47b1a97f05b5a04e616863f3c01cfed7f1b |
| Execution | Fresh ZIP extraction, Python 3.12.14 on Linux, Chromium, local SQLite, Tk callback tests with dialogs/widgets mocked |

## Evidence from the exact ZIP

- All 97 payload digests matched the shipped manifest, staged bytes and independent extraction. The archive passed its CRC checks. It contained no duplicate, absolute or traversing paths, symlinks, archive comments, member comments or extra fields. Every original public-baseline path survived. Ten files were added. The two replaced paths were README.md and START.html. GUIDED_CASE.html is byte-identical to the original public START.html and linked from the new dashboard. START_HERE.txt retains the prior onboarding component's dev.1 label.
- All 276 package tests and all 25 separately run bundled handoff tests passed. Both PDF fixture commands completed with visual-source verification and filing flags false. The documented save/resume handoff completed and retained its accounting HOLD.
- An independently constructed January accrual case started with CAD 500 capital, invoiced CAD 200 plus CAD 10 fictional tax, received CAD 80, purchased CAD 30 materials plus CAD 1.50 fictional input tax on credit, and closed period earnings. The engine produced CAD 170 profit, CAD 130 customer balance, CAD 31.50 supplier balance, CAD 711.50 assets, CAD 41.50 liabilities and CAD 670 posted equity. Debits equalled credits. The separate workpaper produced CAD 8.50 given independently supplied amounts. The case assumed the supplied tax treatments solely for testing.
- The original unmarked closing transfer now holds the income statement. A declared closing entry affects equity and preserves period earnings. No selected journal history yields blank income and balance-sheet figures. Holds exclude whole unapproved or unbalanced entries. The journal has a reviewed-subset basis, with documented counterparty-qualified document references and separately required AR/AP controls.
- GST34 regular-method arithmetic uses lines 103, 104, 106 and 107. The shipped fixture yields CAD 101.25. Missing required inputs leave net tax blank. Additional contradictory line 105 and duplicate JSON fields were rejected. Output keeps source references and does not claim eligibility, remittance, T1/T2 calculation or filing. The line arithmetic was cross-checked against the CRA's RC4022, “Line 109 – Net tax.”
- A complete fictional coverage manifest remained explicitly unauthenticated and removing its first month held the report. Native-bank import callbacks loaded a normal and a BOM-prefixed manifest, reconciled the correct first corporate scope and 29 rows, displayed the journal, saved a new JSON and refused to overwrite an existing result. Tk was available without a graphical display, so this verifies the application handlers and SQLite engine, not a real native window.
- Chromium at 390 and 1366 pixels loaded the offline dashboard. The embedded fixture matched fresh engine JSON. Filtering returned four ambiguous rows. A supplied report outside source coverage showed zero rows together with HOLD, the actual corporate scope and every evidence request. Invalid imports and altered status, treatment or filing claims were rejected. Reset restored all 29 fictional rows. No HTTP/S requests or page exceptions were observed.
- Input boundaries, browser text rendering, offline policy, local evidence writes, and use of parameterized database lookups were inspected. The unencrypted SQLite originals are disclosed. Imported JSON is supplied evidence without external authentication. The reviewed test cases do not establish resistance to arbitrary hostile documents, host compromise or native dependency defects.

## Privacy and redistribution

All filenames, file types, human-readable package text and example identifier fields were checked for personal records, tax/account identifiers, secrets, local paths and private service links. The bundled PDFs were checked using extracted page text, metadata and PDF objects. Their visible contents and authorship properties identify fictional fixtures. Neither contains embedded files, links, annotations, image payloads or scripted actions. No actual customer or financial records were accessed.

Two adapted normalization functions identify their Gideon Books origins. The Apache 2.0 license and attribution notice remain. The starter and handoff components retain their scoped MIT notices. The handoff component's eight listed checksums matched. The Bob text's historical private-version marker was reviewed in the already-public baseline. It does not disclose an underlying private archive. The optional PDF libraries are installed separately. The guide identifies PyMuPDF's separate AGPL/commercial terms. No library binary, upstream proprietary artwork, private archive or local evidence store is included. This decision covers the reviewed source ZIP. A bundled installer, network service, or expanded reuse requires its own license assessment.

The thirteen prior public portfolio ZIPs also passed a filename/manifest-level screening for obvious private archives, credential files, logs and database exports. That secondary screening does not supply content-level clearance for those products.

## Flagship acceptance remains open

End-to-end flagship acceptance still requires an independent qualified accounting/tax review against authoritative books and expected statements, source coverage and opening/closing controls, verified treatment of realistic mixed and shareholder transactions, independently validated return/software pathways and broader document-format accuracy. The current package supports scoped offline preparation, evidence review and manual transfer. It cannot establish authenticity, full records, jurisdiction-wide coverage, tax liability or filing readiness. External professional sign-off, production or adversarial assurance, native Windows/macOS behavior, and licensing for any future combined redistribution remain unverified.

Official references checked include the [CRA GST/HST registrant guide](https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4022/general-information-gst-hst-registrants.html), [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0), [MIT License](https://opensource.org/license/mit), and [PyMuPDF licensing](https://pymupdf.readthedocs.io/en/latest/about.html#license-and-copyright).
