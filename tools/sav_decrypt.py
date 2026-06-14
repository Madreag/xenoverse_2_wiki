"""Decrypt a Dragon Ball Xenoverse 2 PC save (DBXV2.sav) to a raw .dec blob.

Ported from Zhaxxy/xenoverse2_ps4_decrypt (the inner XV2 layer is identical on
PC and PS4) to the `cryptography` library instead of pycryptodome.

Read-only on the source save: never writes back to DBXV2.sav.
"""

from __future__ import annotations

import hashlib
import sys
from pathlib import Path

from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

HEADER_KEY = b"PR]-<Q9*WxHsV8rcW!JuH7k_ug:T5ApX"  # 32 bytes
HEADER_IV = b"_Y7]mD1ziyH#Ar=0"  # 16 bytes
MAGIC = b"H\x89\x01L"  # 0x4C018948 little-endian
INTERNAL_KEY_OFFSETS = (0x1C, 0x4C)


def _ctr(key: bytes, iv: bytes, data: bytes) -> bytes:
    dec = Cipher(algorithms.AES(key), modes.CTR(iv)).decryptor()
    return dec.update(data) + dec.finalize()


def decrypt_save(raw: bytes, *, check_hash: bool = True) -> bytes:
    if raw[0:4] != MAGIC:
        raise ValueError(f"bad magic: {raw[0:4].hex()} (not a DBXV2 save?)")

    stored_md5 = raw[0x10:0x20]
    if check_hash:
        got = hashlib.md5(raw[0x20:]).digest()
        if got != stored_md5:
            # PC saves checksum a different range than the PS4 tool assumes;
            # integrity is informational and does not gate decryption.
            print(
                f"  [warn] md5 over enc[0x20:] != stored "
                f"({got.hex()} vs {stored_md5.hex()}); continuing",
                file=sys.stderr,
            )

    dec_header = _ctr(HEADER_KEY, HEADER_IV, raw[0x20 : 0x20 + 0x80])
    enc_data_test = raw[0xA0 : 0xA0 + 0x10]

    chosen = None
    for off in INTERNAL_KEY_OFFSETS:
        key = dec_header[off : off + 0x20]
        iv = dec_header[off + 0x20 : off + 0x30]
        if _ctr(key, iv, enc_data_test).startswith(b"#SAV"):
            chosen = (off, key, iv)
            break
    if chosen is None:
        raise ValueError("could not locate internal save key (#SAV marker not found)")

    off, key, iv = chosen
    body = bytearray(_ctr(key, iv, raw[0xA0:]))
    body[-1] = off  # marker the re-encryptor reads back; harmless for inspection
    return bytes(dec_header) + bytes(body)


def main() -> int:
    if len(sys.argv) < 2:
        print("usage: python sav_decrypt.py <DBXV2.sav> [out.dec]")
        return 2
    src = Path(sys.argv[1])
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else src.with_suffix(".sav.dec")
    raw = src.read_bytes()
    dec = decrypt_save(raw)
    out.write_bytes(dec)
    sav_at = dec.find(b"#SAV")
    print(f"OK  in={len(raw)}B  out={len(dec)}B  '#SAV' at 0x{sav_at:X}  -> {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
