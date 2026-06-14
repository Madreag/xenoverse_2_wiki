"""Map non-zero regions of a decrypted DBXV2 save and scan for name-like data."""

from __future__ import annotations

import re
import sys
from pathlib import Path


def main() -> int:
    b = Path(sys.argv[1]).read_bytes()
    n = len(b)
    nz = sum(1 for c in b if c)
    print(f"size={n} (0x{n:X})  nonzero={nz} ({100 * nz / n:.1f}%)")

    # Non-zero region map at 256-byte granularity
    BLK = 0x100
    runs = []
    start = None
    for i in range(0, n, BLK):
        dense = any(b[i : i + BLK])
        if dense and start is None:
            start = i
        elif not dense and start is not None:
            runs.append((start, i))
            start = None
    if start is not None:
        runs.append((start, n))
    print(f"\nnon-zero regions (>=1 byte per 0x100 block): {len(runs)}")
    for s, e in runs[:40]:
        print(f"  0x{s:06X} - 0x{e:06X}  ({e - s} bytes)")

    # UTF-16LE and UTF-16BE name candidates anywhere
    print("\nUTF-16LE runs (>=2 chars):")
    hits = 0
    for m in re.finditer(rb"(?:[\x20-\x7e]\x00){2,}", b):
        print(f"  0x{m.start():06X}  {m.group().decode('utf-16-le')!r}")
        hits += 1
        if hits >= 40:
            break
    if not hits:
        print("  (none)")

    print("\nUTF-16BE runs (>=2 chars):")
    hits = 0
    for m in re.finditer(rb"(?:\x00[\x20-\x7e]){2,}", b):
        print(f"  0x{m.start():06X}  {m.group().decode('utf-16-be')!r}")
        hits += 1
        if hits >= 40:
            break
    if not hits:
        print("  (none)")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
