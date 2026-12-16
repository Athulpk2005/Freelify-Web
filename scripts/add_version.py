#!/usr/bin/env python3
"""Add or validate Spotify installer entries in public/data/versions.json."""

import argparse
import json
import os
import re
import sys
import urllib.request

DEFAULT_MANIFEST = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "public",
    "data",
    "versions.json",
)

WIN_RE = re.compile(r"^spotify_installer-((\d+\.\d+\.\d+\.\d+)\.g[0-9a-f]+)-(x86|x64|arm64)\.exe$", re.I)


def fetch_size(url: str) -> int:
    req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "Freelify-Archive/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return int(resp.headers.get("Content-Length") or 0)


def validate_manifest(path: str) -> None:
    with open(path, "r", encoding="utf-8") as fh:
        data = json.load(fh)
    if not isinstance(data, dict):
        raise ValueError("versions.json root must be a JSON object")
    for ver, entry in data.items():
        if "fullversion" not in entry:
            raise ValueError(f"Entry {ver} missing fullversion")
    print(f"Validated {path}: {len(data)} custom version(s)")


def add_url(path: str, url: str) -> None:
    filename = os.path.basename(urllib.request.urlparse(url).path)
    match = WIN_RE.match(filename)
    if not match:
        raise SystemExit(f"Unsupported installer filename: {filename}")

    fullversion, short_ver, arch = match.group(1), match.group(2), match.group(3).lower()
    size = fetch_size(url)

    with open(path, "r", encoding="utf-8") as fh:
        data = json.load(fh)

    entry = data.get(short_ver, {"fullversion": fullversion, "win": {}})
    entry["fullversion"] = fullversion
    entry.setdefault("win", {})[arch] = {"url": url, "size": size}

    # Keep newest additions at the top
    updated = {short_ver: entry}
    for k, v in data.items():
        if k != short_ver:
            updated[k] = v

    with open(path, "w", encoding="utf-8") as fh:
        json.dump(updated, fh, indent=2)
        fh.write("\n")

    print(f"Added {short_ver} ({arch}, {size} bytes) to {path}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest", default=DEFAULT_MANIFEST)
    parser.add_argument("--validate", action="store_true")
    parser.add_argument("--url", help="Official Spotify installer URL to add")
    args = parser.parse_args()

    if args.validate:
        validate_manifest(args.manifest)
    elif args.url:
        add_url(args.manifest, args.url)
    else:
        parser.print_help()
        sys.exit(1)


if __name__ == "__main__":
    main()
