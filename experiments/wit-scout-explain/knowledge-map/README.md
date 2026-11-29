# Scout knowledge navigation experiment

**Public offline experiment 0.1 — packaging revision 2026-11-29.**

Find the declared source for a topic, discover possible matches, or audit that declared local file paths exist. This optional tool complements Scout's source-context review; it is not a semantic search engine, a new memory store or a grant of authority.

[Download the six-file experiment ZIP](https://0673fc92-1e06-494f-9e10-27641a3a4576.usrfiles.com/archives/ecce1a_0469742d07964191a9b3514d5ed3d5a2.zip) (7,680 bytes; SHA-256 `61303323937b0ded554b47b8946350ce2c57f62363b23b1eb2356cad558bd3a3`). The archive was locally hash-checked and tested after extraction. Wix returned READY for the upload; independent anonymous download readback could not be completed. The source files in this directory provide a separate inspection route.

## Start locally

Extract the ZIP and open a terminal in its folder. Python 3 is required; no external dependencies or account. Tested on Python 3.13.5/Linux.

```sh
python -B knowledge_map.py "source coverage"
python -B knowledge_map.py "scout"
python -B knowledge_map.py --suggest "source"
python -B knowledge_map.py "source"
python -B -m unittest discover -v
```

Expected statuses: ROUTED, AMBIGUOUS, SUGGESTIONS, UNKNOWN. Exact routing never selects an ambiguous winner. Suggestions are not exact routes. ROUTED identifies one declared source pointer, not evidence that the source was read, verified or approved.

The included topics map uses three already public repository paths. To check declared paths within a trusted local repository:

```sh
python -B knowledge_map.py --audit-links --repo-root /path/to/your/trusted/local/repository
```

The audit checks local path metadata only; it does not read contents, repair links, follow declared symlinks or write. Missing targets are expected when auditing only the extracted ZIP, because the full repository documents are not bundled. This is not a hardened filesystem sandbox; use a trusted, stable directory. Edit a private copy of topics.json to supply your own non-sensitive local pointers. Keep private data out of public reports.

## Verification and limitations

Four unchanged source/data/test blobs matched GitHub exactly:

| File | Git blob SHA-1 |
|---|---|
| knowledge_map.py | `65dac01a210f8ea5131462d1c0e9d9e93956efc8` |
| topics.json | `a0994b70bd0c23c3a0e6b6e5f4795c66c94e708b` |
| test_knowledge_map.py | `8634aa201b2d9eb6d4f444e0eaba13b32b5fcdf0` |
| test_magpie_discovery.py | `efef7f2c7f08bc4cc5bea28a5b316c235daaa996` |

All 28 existing unit tests passed locally and again from a clean extraction, with five CLI smoke checks. The ZIP contains those four files, a start guide and a five-member checksum manifest. No network, service, private data, credentials or vendor code is included. No native mobile, cross-host, independent security or hosted synchronization acceptance is claimed. No stable framework or release manifest change.

## Provenance and rights

A small optional topic map inspired by the idea of navigable knowledge maps in [Understand Anything](https://github.com/Egonex-AI/Understand-Anything/tree/5338971c07a560c5fb6b26d85ad348b01315e2da). No upstream code, graph service, indexing or dependency is used. It complements Scout's existing source-context view, which answers a different question: what evidence participated in this handoff?

This packaging of existing public source adds no new blanket redistribution license or contribution scope. See [existing contribution policy](../../../CONTRIBUTING.md). Update the existing source documents, not this map, for changes to release status.
