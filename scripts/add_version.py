#!/usr/bin/env python3
"""Add or validate Spotify installer entries in data/versions.json."""

import argparse
import json
import os
import re
import sys
import urllib.request
from datetime import date

MANIFEST_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "versions.json")
INSTALLER_RE = re.compile(
    r"spotify_installer-(?P<full>(?P<short>\d+\.\d+\.\d+\.\d+)\.g[0-9a-f]+)-(?P<arch>x86|x64|arm64)\.exe$",
    re.IGNORECASE,
)


def fetch_content_length(url: str) -> int:
    req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "Freelify-Version-Bot/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        length = resp.headers.get("Content-Length")
        return int(length) if length and length.isdigit() else 0


def load_manifest(path: str) -> dict:
    if not os.path.exists(path):
        return {}
    with open(path, "r", encoding="utf-8") as fh:
        return json.load(fh)


def save_manifest(path: str, data: dict) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(data, fh, indent=2)
        fh.write("\n")


def validate_manifest(data: dict) -> list[str]:
    errors = []
    for ver, entry in data.items():
        if not isinstance(entry, dict) or "fullversion" not in entry or "win" not in entry:
            errors.append(f"{ver}: missing 'fullversion' or 'win'")
            continue
        for arch, asset in entry.get("win", {}).items():
            if arch not in ("x86", "x64", "arm64"):
                errors.append(f"{ver}: unsupported arch '{arch}'")
            if not isinstance(asset, dict) or not asset.get("url"):
                errors.append(f"{ver}.{arch}: missing 'url'")
    return errors


def add_url(data: dict, url: str, size_override: int | None = None) -> dict:
    filename = url.split("?")[0].rstrip("/").split("/")[-1]
    match = INSTALLER_RE.search(filename)
    if not match:
        raise ValueError(
            f"URL filename '{filename}' does not match spotify_installer-<version>.g<hash>-<arch>.exe"
        )

    short_ver = match.group("short")
    full_ver = match.group("full")
    arch = match.group("arch").lower()
    size = size_override if size_override is not None else fetch_content_length(url)

    entry = data.get(short_ver, {
        "fullversion": full_ver,
        "released": date.today().isoformat(),
        "win": {},
    })
    entry["fullversion"] = full_ver
    entry.setdefault("win", {})[arch] = {"url": url, "size": size}

    # Prepend updated entry at top of manifest
    new_data = {short_ver: entry}
    for k, v in data.items():
        if k != short_ver:
            new_data[k] = v
    return new_data


def main() -> int:
    parser = argparse.ArgumentParser(description="Manage data/versions.json for Freelify-Web")
    parser.add_argument("--manifest", default=MANIFEST_PATH)
    parser.add_argument("--validate", action="store_true", help="Validate versions.json schema")
    parser.add_argument("--url", action="append", default=[], help="Spotify installer URL to add")
    parser.add_argument("--size", type=int, default=None, help="Optional file size in bytes")
    args = parser.parse_args()

    data = load_manifest(args.manifest)

    if args.url:
        for u in args.url:
            data = add_url(data, u.strip(), args.size)
        save_manifest(args.manifest, data)
        print(f"Updated {args.manifest} ({len(data)} versions)")

    if args.validate or not args.url:
        errs = validate_manifest(data)
        if errs:
            for e in errs:
                print(f"ERROR: {e}", file=sys.stderr)
            return 1
        print(f"Validated {args.manifest} ({len(data)} versions, 0 errors)")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
