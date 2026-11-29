"""Read-only exact routing, optional discovery and explicit local pointer checks."""
import argparse
import json
import stat
import unicodedata
from pathlib import Path, PurePosixPath

MAX_BYTES = 64 * 1024
STATES = {"documented", "experimental"}


def _norm(value):
    if not isinstance(value, str):
        raise ValueError("not text")
    if any(unicodedata.category(ch).startswith("C") for ch in value):
        raise ValueError("invalid control or invisible format character")
    value = " ".join(unicodedata.normalize("NFC", value.casefold()).split())
    if not value or len(value) > 120:
        raise ValueError("invalid text length")
    return value


def _strict_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("duplicate map key")
        result[key] = value
    return result


def _records(raw):
    if not isinstance(raw, (str, bytes)) or len(raw if isinstance(raw, bytes) else raw.encode("utf-8")) > MAX_BYTES:
        raise ValueError("map byte limit exceeded")
    index = json.loads(raw, object_pairs_hook=_strict_object)
    if not isinstance(index, dict) or set(index) != {"schema", "records"} or type(index["schema"]) is not int or index["schema"] != 1:
        raise ValueError("unsupported map schema")
    records = index["records"]
    if not isinstance(records, list) or not 1 <= len(records) <= 64:
        raise ValueError("invalid record count")
    validated, seen = [], set()
    for rec in records:
        if not isinstance(rec, dict) or set(rec) != {"id", "aliases", "state", "source"}:
            raise ValueError("invalid record")
        uid = _norm(rec["id"])
        aliases = rec["aliases"]
        source = rec["source"]
        if (uid in seen or not isinstance(aliases, list) or not 1 <= len(aliases) <= 12
                or rec["state"] not in STATES or not isinstance(source, str)
                or not source or len(source) > 240 or "\\" in source
                or any(c not in "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/._-" for c in source)
                or PurePosixPath(source).is_absolute() or ".." in source.split("/")
                or "." in source.split("/") or "" in source.split("/")):
            raise ValueError("invalid record fields")
        seen.add(uid)
        terms = {_norm(alias) for alias in aliases} | {uid}
        validated.append((rec, terms))
    return validated


def _pointer(rec):
    return {k: rec[k] for k in ("id", "state", "source")}


def resolve(raw, topic):
    query = _norm(topic)
    matches = [_pointer(rec) for rec, terms in _records(raw) if query in terms]
    return {"status": {0: "UNKNOWN", 1: "ROUTED"}.get(len(matches), "AMBIGUOUS"),
            "matches": sorted(matches, key=lambda item: item["id"]),
            "scope": "declared local source pointers, not verification or approval"}


def discover(raw, topic):
    """Suggestions only; never infer routing or release approval from a match."""
    query = _norm(topic)
    tokens = query.split()
    matches = []
    for rec, terms in _records(raw):
        corpus = " ".join(sorted(terms)) + " " + rec["source"].casefold()
        if all(token in corpus for token in tokens):
            matches.append(_pointer(rec))
    return {"status": "SUGGESTIONS" if matches else "NO_SUGGESTIONS",
            "matches": sorted(matches, key=lambda item: item["id"]),
            "scope": "candidate pointers only; exact routing unchanged"}


def audit_links(raw, repo_root):
    """Check only declared relative paths under an explicitly chosen local root.

    No file contents are read, no links followed, no repair or write performed.
    This is a local metadata check, not a hardened filesystem sandbox.
    """
    records = _records(raw)
    root = Path(repo_root).resolve(strict=True)
    if not root.is_dir():
        raise ValueError("root is not a directory")
    results = []
    for rec, _ in records:
        current = root
        state = "PRESENT"
        parts = PurePosixPath(rec["source"]).parts
        for i, part in enumerate(parts):
            current = current / part
            try:
                mode = current.lstat().st_mode
            except (FileNotFoundError, NotADirectoryError):
                state = "MISSING"
                break
            except OSError:
                state = "UNKNOWN"
                break
            if stat.S_ISLNK(mode):
                state = "SYMLINK_HOLD"
                break
            if i < len(parts) - 1 and not stat.S_ISDIR(mode):
                state = "MISSING"
                break
            if i == len(parts) - 1 and not stat.S_ISREG(mode):
                state = "TYPE_HOLD"
        results.append({**_pointer(rec), "pointer_status": state})
    return {"status": "AUDITED", "matches": sorted(results, key=lambda item: item["id"]),
            "scope": "local path metadata only; no content, repair or approval"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("topic", nargs="?")
    modes = parser.add_mutually_exclusive_group()
    modes.add_argument("--suggest", action="store_true")
    modes.add_argument("--audit-links", action="store_true")
    parser.add_argument("--repo-root", type=Path)
    args = parser.parse_args()
    if args.audit_links:
        if args.repo_root is None or args.topic is not None:
            parser.error("--audit-links requires --repo-root and no topic")
    elif args.topic is None or args.repo_root is not None:
        parser.error("a topic is required; --repo-root is for --audit-links only")
    path = Path(__file__).with_name("topics.json")
    try:
        with path.open("rb") as stream:
            raw = stream.read(MAX_BYTES + 1)
        if len(raw) > MAX_BYTES:
            raise ValueError("map byte limit exceeded")
        output = (audit_links(raw, args.repo_root) if args.audit_links else
                  discover(raw, args.topic) if args.suggest else resolve(raw, args.topic))
    except (OSError, ValueError, TypeError, RecursionError):
        print(json.dumps({"status": "HOLD", "matches": []}))
        return 2
    print(json.dumps(output, sort_keys=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
