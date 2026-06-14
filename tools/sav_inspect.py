"""Inspect a decrypted DBXV2 save: hexdump, markers, and string extraction."""

from __future__ import annotations

import re
import sys
from pathlib import Path


def hexdump(b: bytes, base: int = 0) -> str:
    out = []
    for i in range(0, len(b), 16):
        chunk = b[i : i + 16]
        hx = " ".join(f"{c:02X}" for c in chunk).ljust(47)
        asc = "".join(chr(c) if 32 <= c <= 126 else "." for c in chunk)
        out.append(f"{base + i:08X}  {hx}  {asc}")
    return "\n".join(out)


def ascii_runs(b: bytes, minlen: int = 4):
    for m in re.finditer(rb"[\x20-\x7e]{%d,}" % minlen, b):
        yield m.start(), m.group().decode("latin1")


def utf16_runs(b: bytes, minlen: int = 3):
    # printable ASCII char followed by 0x00, repeated
    for m in re.finditer(rb"(?:[\x20-\x7e]\x00){%d,}" % minlen, b):
        yield m.start(), m.group().decode("utf-16-le")


def main() -> int:
    path = Path(sys.argv[1])
    b = path.read_bytes()
    print(f"file={path.name}  size={len(b)} (0x{len(b):X})\n")

    # Optional: python sav_inspect.py <file> <hexoffset> <len>  -> just dump region
    if len(sys.argv) >= 4:
        off = int(sys.argv[2], 16)
        ln = int(sys.argv[3], 16)
        print(f"=== dump 0x{off:X}..0x{off + ln:X} ===")
        print(hexdump(b[off : off + ln], off))
        return 0

    print("=== first 0x120 bytes ===")
    print(hexdump(b[:0x120]))

    sav = [m.start() for m in re.finditer(rb"#SAV", b)]
    print(f"\n#SAV markers: {[hex(x) for x in sav]}")

    print("\n=== UTF-16LE strings (>=3 chars), first 60 ===")
    seen = 0
    for off, s in utf16_runs(b, 3):
        if seen >= 60:
            break
        print(f"  0x{off:06X}  {s!r}")
        seen += 1

    print("\n=== ASCII strings (>=5 chars), first 80 ===")
    seen = 0
    for off, s in ascii_runs(b, 5):
        if seen >= 80:
            break
        print(f"  0x{off:06X}  {s!r}")
        seen += 1

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
