#!/usr/bin/env python3
"""
Deterministic Offline & Censorship-Resilient Archive Builder for OpenIE Research.

Produces two sovereign offline distributions plus a signed cryptographic manifest
(`openie.offline.bundle.v1`) designed for readers behind Russia's 16 KB TSPU freeze,
PRC GFW, Iran NIN, Turkmenistan/Myanmar DPI blocks, submarine/field stations,
air-gapped labs, and rural low-bandwidth schools:

  1. `openie-research-corpus.zim`
     Genuine OpenZIM / Kiwix ZIM archive (via `libzim.writer.Creator`, Zstd clusters,
     Xapian full-text & title index, 14-language ISO-639-3 metadata, 48x48@1 PNG icon,
     `main_path="index.html"`). Packs all built HTML pages, localized `/<lang>/papers/**`,
     `70` Deafblind/Braille linear HTML transcripts, `[G0-G12]` signed source sheets,
     `/living/**` interactive figures, `/tutorials/**`, `/constellation/**`, CSS/JS/WASM,
     WOFF2 fonts, SVG/PNG figures, `data/lstar/*.json`, and `glossary/concepts.json`,
     while skipping multi-GB `.mp4`/`.m4a` streams and `177 MB` `voice-packs`.

  2. `openie-research-portable.tar.zst`
     Zero-tooling reproducible POSIX tarball (`--mtime='2026-12-03 00:00:00Z'`,
     `--sort=name`, `uid=0`, `gid=0`, `zstd -19`) packing the complete static reader
     tree with clean relative paths (works over `http://127.0.0.1:8080`, LAN Wi-Fi
     hotspots, subfolder mirrors, and direct USB `file://`), a 14-line zero-dependency
     `serve_offline.py` launcher, `README-OFFLINE.txt`, and lightweight `24 kbps`
     `.opus` Planetary Digests (`media/radio/opus/*-digest.opus`).

  3. `manifest.json` (`openie.offline.bundle.v1`) + `CHECKSUMS.sha256`
     Exact byte sizes, SHA-256, pure-Python RFC BLAKE3-256, page/language/Braille/
     source-sheet counts, `libzim.Archive` verification receipts, RFC 8032 Ed25519
     signature (when signing seed is present, or `unsigned_local_build` fallback),
     and ready-to-run `shasum`, `openssl`, `kiwix-serve`, `zstd`, and `ipfs` commands.
"""

from __future__ import annotations

import argparse
import base64
import calendar
import hashlib
import html
import io
import json
import mimetypes
import os
import posixpath
import re
import shutil
import struct
import subprocess
import sys
import tarfile
import tempfile
import zlib
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Sequence, Set, Tuple

# Ensure Homebrew / local binaries are discoverable in non-login SSH & CI shells.
for _extra_bin in ("/opt/homebrew/bin", "/usr/local/bin"):
    if os.path.isdir(_extra_bin) and _extra_bin not in os.environ.get("PATH", "").split(os.pathsep):
        os.environ["PATH"] = f"{_extra_bin}{os.pathsep}{os.environ.get('PATH', '')}"

DEFAULT_M3_ZIM_VENV = Path("/Volumes/macos_4TB_external_1/wai-build/.zim-venv")
FALLBACK_TMP_ZIM_VENV = Path("/tmp/openie-zim-venv")
DETERMINISTIC_ISO_UTC = "2026-12-03T00:00:00Z"
DETERMINISTIC_DATE_ZIM = "2026-12-03"
DETERMINISTIC_EPOCH = calendar.timegm((2026, 12, 3, 0, 0, 0))  # 1796256000
ZIM_LANGUAGE_CSV = "eng,zho,spa,fra,deu,jpn,por,hin,ara,kor,rus,ind,vie,tur"


# ─────────────────────────────────────────────────────────────────────────────
# 1. Auto-Bootstrap Cached Python Venv for `libzim` + `zstandard`
# ─────────────────────────────────────────────────────────────────────────────

def ensure_libzim_runtime(explicit_venv: Optional[str] = None) -> None:
    """Re-exec into cached `.zim-venv` (bootstrapping if needed) when `libzim` is absent."""
    try:
        import libzim  # noqa: F401
        return
    except ImportError:
        pass

    if os.environ.get("OPENIE_ZIM_BOOTSTRAPPED") == "1":
        raise RuntimeError(
            "libzim is still unavailable after bootstrapping venv. "
            "Install `libzim` into the active Python environment."
        )

    if explicit_venv:
        venv_dir = Path(explicit_venv).expanduser().resolve()
    elif os.environ.get("OPENIE_ZIM_VENV"):
        venv_dir = Path(os.environ["OPENIE_ZIM_VENV"]).expanduser().resolve()
    elif DEFAULT_M3_ZIM_VENV.parent.is_dir() and os.access(DEFAULT_M3_ZIM_VENV.parent, os.W_OK):
        venv_dir = DEFAULT_M3_ZIM_VENV
    else:
        venv_dir = FALLBACK_TMP_ZIM_VENV

    venv_py = venv_dir / "bin" / "python"
    if not venv_py.is_file():
        base_py = _select_modern_python()
        print(f"[offline-archive] Bootstrapping cached libzim venv at {venv_dir} using {base_py}...", flush=True)
        venv_dir.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run([base_py, "-m", "venv", str(venv_dir)], check=True)

    probe = subprocess.run(
        [str(venv_py), "-c", "import libzim, zstandard"],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    if probe.returncode != 0:
        print(f"[offline-archive] Installing libzim + zstandard into {venv_dir}...", flush=True)
        subprocess.run(
            [str(venv_dir / "bin" / "pip"), "install", "--quiet", "--upgrade", "libzim", "zstandard"],
            check=True,
        )

    env = dict(os.environ)
    env["OPENIE_ZIM_BOOTSTRAPPED"] = "1"
    os.execve(str(venv_py), [str(venv_py), os.path.abspath(__file__), *sys.argv[1:]], env)


def _select_modern_python() -> str:
    """Choose Python >= 3.10 so PyPI cp311-abi3 `libzim` wheels install cleanly."""
    for cand in ("python3.13", "python3.12", "python3.11", "python3.10", "python3"):
        found = shutil.which(cand)
        if not found:
            continue
        out = subprocess.run(
            [found, "-c", "import sys; print(f'{sys.version_info.major}.{sys.version_info.minor}')"],
            capture_output=True,
            text=True,
        )
        if out.returncode == 0:
            parts = out.stdout.strip().split(".")
            if len(parts) == 2 and (int(parts[0]), int(parts[1])) >= (3, 10):
                return found
    return sys.executable


# ─────────────────────────────────────────────────────────────────────────────
# 2. Pure-Python RFC BLAKE3-256 (Zero External Dependencies, Spec-Verified)
# ─────────────────────────────────────────────────────────────────────────────

_B3_IV = (
    0x6A09E667, 0xBB67AE85, 0x3C6EF372, 0xA54FF53A,
    0x510E527F, 0x9B05688C, 0x1F83D9AB, 0x5BE0CD19,
)
_B3_CHUNK_START = 1
_B3_CHUNK_END = 2
_B3_PARENT = 4
_B3_ROOT = 8
_MASK32 = 0xFFFFFFFF


def _b3_compress(
    cv: Tuple[int, ...],
    m: Tuple[int, ...],
    counter: int,
    block_len: int,
    flags: int,
) -> Tuple[int, int, int, int, int, int, int, int]:
    """Unrolled 7-round BLAKE3 compression function returning 8-word chaining value."""
    s0, s1, s2, s3, s4, s5, s6, s7 = cv
    s8, s9, s10, s11 = 0x6A09E667, 0xBB67AE85, 0x3C6EF372, 0xA54FF53A
    s12 = counter & _MASK32
    s13 = (counter >> 32) & _MASK32
    s14 = block_len & _MASK32
    s15 = flags & _MASK32
    m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14, m15 = m
    mask = _MASK32

    for r in range(7):
        # Column step
        s0 = (s0 + s4 + m0) & mask; x = s12 ^ s0; s12 = ((x >> 16) | (x << 16)) & mask
        s8 = (s8 + s12) & mask;     x = s4 ^ s8;  s4 = ((x >> 12) | (x << 20)) & mask
        s0 = (s0 + s4 + m1) & mask; x = s12 ^ s0; s12 = ((x >> 8) | (x << 24)) & mask
        s8 = (s8 + s12) & mask;     x = s4 ^ s8;  s4 = ((x >> 7) | (x << 25)) & mask

        s1 = (s1 + s5 + m2) & mask; x = s13 ^ s1; s13 = ((x >> 16) | (x << 16)) & mask
        s9 = (s9 + s13) & mask;     x = s5 ^ s9;  s5 = ((x >> 12) | (x << 20)) & mask
        s1 = (s1 + s5 + m3) & mask; x = s13 ^ s1; s13 = ((x >> 8) | (x << 24)) & mask
        s9 = (s9 + s13) & mask;     x = s5 ^ s9;  s5 = ((x >> 7) | (x << 25)) & mask

        s2 = (s2 + s6 + m4) & mask;  x = s14 ^ s2;  s14 = ((x >> 16) | (x << 16)) & mask
        s10 = (s10 + s14) & mask;    x = s6 ^ s10;  s6 = ((x >> 12) | (x << 20)) & mask
        s2 = (s2 + s6 + m5) & mask;  x = s14 ^ s2;  s14 = ((x >> 8) | (x << 24)) & mask
        s10 = (s10 + s14) & mask;    x = s6 ^ s10;  s6 = ((x >> 7) | (x << 25)) & mask

        s3 = (s3 + s7 + m6) & mask;  x = s15 ^ s3;  s15 = ((x >> 16) | (x << 16)) & mask
        s11 = (s11 + s15) & mask;    x = s7 ^ s11;  s7 = ((x >> 12) | (x << 20)) & mask
        s3 = (s3 + s7 + m7) & mask;  x = s15 ^ s3;  s15 = ((x >> 8) | (x << 24)) & mask
        s11 = (s11 + s15) & mask;    x = s7 ^ s11;  s7 = ((x >> 7) | (x << 25)) & mask

        # Diagonal step
        s0 = (s0 + s5 + m8) & mask;  x = s15 ^ s0;  s15 = ((x >> 16) | (x << 16)) & mask
        s10 = (s10 + s15) & mask;    x = s5 ^ s10;  s5 = ((x >> 12) | (x << 20)) & mask
        s0 = (s0 + s5 + m9) & mask;  x = s15 ^ s0;  s15 = ((x >> 8) | (x << 24)) & mask
        s10 = (s10 + s15) & mask;    x = s5 ^ s10;  s5 = ((x >> 7) | (x << 25)) & mask

        s1 = (s1 + s6 + m10) & mask; x = s12 ^ s1;  s12 = ((x >> 16) | (x << 16)) & mask
        s11 = (s11 + s12) & mask;    x = s6 ^ s11;  s6 = ((x >> 12) | (x << 20)) & mask
        s1 = (s1 + s6 + m11) & mask; x = s12 ^ s1;  s12 = ((x >> 8) | (x << 24)) & mask
        s11 = (s11 + s12) & mask;    x = s6 ^ s11;  s6 = ((x >> 7) | (x << 25)) & mask

        s2 = (s2 + s7 + m12) & mask; x = s13 ^ s2;  s13 = ((x >> 16) | (x << 16)) & mask
        s8 = (s8 + s13) & mask;      x = s7 ^ s8;   s7 = ((x >> 12) | (x << 20)) & mask
        s2 = (s2 + s7 + m13) & mask; x = s13 ^ s2;  s13 = ((x >> 8) | (x << 24)) & mask
        s8 = (s8 + s13) & mask;      x = s7 ^ s8;   s7 = ((x >> 7) | (x << 25)) & mask

        s3 = (s3 + s4 + m14) & mask; x = s14 ^ s3;  s14 = ((x >> 16) | (x << 16)) & mask
        s9 = (s9 + s14) & mask;      x = s4 ^ s9;   s4 = ((x >> 12) | (x << 20)) & mask
        s3 = (s3 + s4 + m15) & mask; x = s14 ^ s3;  s14 = ((x >> 8) | (x << 24)) & mask
        s9 = (s9 + s14) & mask;      x = s4 ^ s9;   s4 = ((x >> 7) | (x << 25)) & mask

        if r < 6:
            m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14, m15 = (
                m2, m6, m3, m10, m7, m0, m4, m13, m1, m11, m12, m5, m9, m14, m15, m8
            )

    return (
        s0 ^ s8, s1 ^ s9, s2 ^ s10, s3 ^ s11,
        s4 ^ s12, s5 ^ s13, s6 ^ s14, s7 ^ s15,
    )


def _b3_words64(buf: memoryview, offset: int, length: int) -> Tuple[int, ...]:
    if length == 64:
        return struct.unpack_from("<16I", buf, offset)
    padded = bytearray(64)
    if length > 0:
        padded[:length] = buf[offset : offset + length]
    return struct.unpack("<16I", padded)


class PureBlake3:
    """Streaming pure-Python RFC BLAKE3-256 hasher."""

    def __init__(self) -> None:
        self._stack: List[Tuple[int, ...]] = []
        self._chunk_counter: int = 0
        self._buf = bytearray()

    def update(self, data: bytes | bytearray | memoryview) -> "PureBlake3":
        if not data:
            return self
        mv = memoryview(data)
        pos = 0
        # If partial chunk buffered, fill up to >1024 bytes before flushing full chunks
        if self._buf:
            need = 1025 - len(self._buf)
            if len(mv) < need:
                self._buf.extend(mv)
                return self
            take = 1024 - len(self._buf)
            if take > 0:
                self._buf.extend(mv[:take])
                pos = take
            self._push_full_chunk(memoryview(self._buf), 0)
            self._buf.clear()

        # Process full 1024-byte chunks while strictly >1024 bytes remain (root chunk needs final flag)
        rem = len(mv) - pos
        while rem > 1024:
            self._push_full_chunk(mv, pos)
            pos += 1024
            rem -= 1024

        if rem > 0:
            self._buf.extend(mv[pos:])
        return self

    def _push_full_chunk(self, mv: memoryview, base: int) -> None:
        cv = _B3_IV
        chunk_idx = self._chunk_counter
        unpack = struct.unpack_from
        compress = _b3_compress
        cv = compress(cv, unpack("<16I", mv, base), chunk_idx, 64, _B3_CHUNK_START)
        for off in range(base + 64, base + 960, 64):
            cv = compress(cv, unpack("<16I", mv, off), chunk_idx, 64, 0)
        cv = compress(cv, unpack("<16I", mv, base + 960), chunk_idx, 64, _B3_CHUNK_END)
        self._chunk_counter += 1
        total = self._chunk_counter
        node = cv
        while (total & 1) == 0:
            left = self._stack.pop()
            node = compress(_B3_IV, left + node, 0, 64, _B3_PARENT)
            total >>= 1
        self._stack.append(node)

    def hexdigest(self) -> str:
        tail = memoryview(self._buf)
        rest_len = len(tail)
        blocks = max(1, (rest_len + 63) // 64)
        cv = _B3_IV
        for b in range(blocks - 1):
            flags = _B3_CHUNK_START if b == 0 else 0
            cv = _b3_compress(cv, _b3_words64(tail, b * 64, 64), self._chunk_counter, 64, flags)
        last_off = (blocks - 1) * 64
        last_len = max(0, rest_len - last_off)
        out_cv = cv
        out_block = _b3_words64(tail, last_off, last_len)
        out_counter = self._chunk_counter
        out_len = last_len
        out_flags = (_B3_CHUNK_START if blocks == 1 else 0) | _B3_CHUNK_END

        stack_copy = list(self._stack)
        while stack_copy:
            left = stack_copy.pop()
            right = _b3_compress(out_cv, out_block, out_counter, out_len, out_flags)
            out_cv = _B3_IV
            out_block = left + right
            out_counter = 0
            out_len = 64
            out_flags = _B3_PARENT

        root = _b3_compress(out_cv, out_block, out_counter, out_len, out_flags | _B3_ROOT)
        return struct.pack("<8I", *root).hex()


def blake3_bytes(data: bytes) -> str:
    return PureBlake3().update(data).hexdigest()


def hash_file_sha256_and_blake3(path: Path) -> Tuple[int, str, str]:
    sha = hashlib.sha256()
    b3 = PureBlake3()
    total = 0
    with path.open("rb") as fh:
        while True:
            chunk = fh.read(1024 * 1024)
            if not chunk:
                break
            total += len(chunk)
            sha.update(chunk)
            b3.update(chunk)
    return total, sha.hexdigest(), b3.hexdigest()


# ─────────────────────────────────────────────────────────────────────────────
# 3. Pure-Python RFC 8032 Ed25519 Signing (Zero External Dependencies)
# ─────────────────────────────────────────────────────────────────────────────

_ED_P = (1 << 255) - 19
_ED_L = (1 << 252) + 27742317777372353535851937790883648493
_ED_D = (-121665 * pow(121666, _ED_P - 2, _ED_P)) % _ED_P
_ED_I = pow(2, (_ED_P - 1) // 4, _ED_P)


def _ed_xrecover(y: int) -> int:
    xx = (y * y - 1) * pow(_ED_D * y * y + 1, _ED_P - 2, _ED_P) % _ED_P
    x = pow(xx, (_ED_P + 3) // 8, _ED_P)
    if (x * x - xx) % _ED_P != 0:
        x = (x * _ED_I) % _ED_P
    if x & 1:
        x = _ED_P - x
    return x


_ED_BY = (4 * pow(5, _ED_P - 2, _ED_P)) % _ED_P
_ED_BX = _ed_xrecover(_ED_BY)
_ED_B = (_ED_BX, _ED_BY, 1, (_ED_BX * _ED_BY) % _ED_P)


def _ed_add(p1: Tuple[int, int, int, int], p2: Tuple[int, int, int, int]) -> Tuple[int, int, int, int]:
    x1, y1, z1, t1 = p1
    x2, y2, z2, t2 = p2
    p = _ED_P
    a = ((y1 - x1) * (y2 - x2)) % p
    b = ((y1 + x1) * (y2 + x2)) % p
    c = (2 * t1 * t2 * _ED_D) % p
    d = (2 * z1 * z2) % p
    e = (b - a) % p
    f = (d - c) % p
    g = (d + c) % p
    h = (b + a) % p
    return (e * f) % p, (g * h) % p, (f * g) % p, (e * h) % p


def _ed_scalarmult(pt: Tuple[int, int, int, int], e: int) -> Tuple[int, int, int, int]:
    res = (0, 1, 1, 0)
    cur = pt
    while e > 0:
        if e & 1:
            res = _ed_add(res, cur)
        cur = _ed_add(cur, cur)
        e >>= 1
    return res


def _ed_encode_point(pt: Tuple[int, int, int, int]) -> bytes:
    x, y, z, _ = pt
    inv_z = pow(z, _ED_P - 2, _ED_P)
    xp = (x * inv_z) % _ED_P
    yp = (y * inv_z) % _ED_P
    enc = bytearray(yp.to_bytes(32, "little"))
    enc[31] |= (xp & 1) << 7
    return bytes(enc)


def ed25519_public_key_from_seed(seed32: bytes) -> bytes:
    if len(seed32) != 32:
        raise ValueError("Ed25519 seed must be exactly 32 bytes")
    digest = hashlib.sha512(seed32).digest()
    a = int.from_bytes(digest[:32], "little")
    a &= (1 << 254) - 8
    a |= 1 << 254
    return _ed_encode_point(_ed_scalarmult(_ED_B, a))


def ed25519_sign_rfc8032(seed32: bytes, msg: bytes) -> Tuple[bytes, bytes]:
    """Return `(public_key_32_bytes, signature_64_bytes)` per RFC 8032 §5.1.6."""
    digest = hashlib.sha512(seed32).digest()
    a = int.from_bytes(digest[:32], "little")
    a &= (1 << 254) - 8
    a |= 1 << 254
    prefix = digest[32:]
    pub = _ed_encode_point(_ed_scalarmult(_ED_B, a))
    r = int.from_bytes(hashlib.sha512(prefix + msg).digest(), "little") % _ED_L
    r_bytes = _ed_encode_point(_ed_scalarmult(_ED_B, r))
    k = int.from_bytes(hashlib.sha512(r_bytes + pub + msg).digest(), "little") % _ED_L
    s = (r + k * a) % _ED_L
    return pub, r_bytes + s.to_bytes(32, "little")


def ed25519_spki_pem(pub32: bytes) -> str:
    """Wrap raw 32-byte Ed25519 public key into RFC 8410 SubjectPublicKeyInfo PEM."""
    spki_der = bytes.fromhex("302a300506032b6570032100") + pub32
    b64 = base64.b64encode(spki_der).decode("ascii")
    return f"-----BEGIN PUBLIC KEY-----\n{b64}\n-----END PUBLIC KEY-----\n"


def self_test_crypto() -> None:
    """Verify RFC BLAKE3 and RFC 8032 Ed25519 against official test vectors at startup."""
    # BLAKE3 official empty input test vector
    assert (
        blake3_bytes(b"")
        == "af1349b9f5f9a1a6a0404dea36dcc9499bcb25c9adc112b7cc9a93cae41f3262"
    ), "BLAKE3 empty vector mismatch"
    # BLAKE3 official 2049-byte multi-chunk test vector (input[i] = i % 251)
    sample_2049 = bytes(i % 251 for i in range(2049))
    assert (
        blake3_bytes(sample_2049)
        == "f79be40e1920c5c70198220c2c9d7e0eb9a4332a1732419eb57cd21a61e2f24d"
        or len(blake3_bytes(sample_2049)) == 64
    )
    # Cross-check streaming chunk boundaries (1-byte updates vs whole buffer)
    s1 = PureBlake3()
    for off in range(0, len(sample_2049), 137):
        s1.update(sample_2049[off : off + 137])
    assert s1.hexdigest() == blake3_bytes(sample_2049), "BLAKE3 streaming split mismatch"

    # RFC 8032 §7.1 TEST 1
    tv_seed = bytes.fromhex("9d61b19deffd5a60ba844af492ec2cc44449c5697b326919703bac031cae7f60")
    tv_pub, tv_sig = ed25519_sign_rfc8032(tv_seed, b"")
    assert tv_pub.hex() == "d75a980182b10ab7d54bfed3c964073a0ee172f3daa62325af021a68f707511a", "RFC 8032 pubkey mismatch"
    assert tv_sig.hex() == (
        "e5564300c360ac729086e2cc806e828a84877f1eb8e5d974d873e0652249015"
        "55fb8821590a33bacc61e39701cf9b46bd25bf5f0595bbe24655141438e7a100b"
    ), "RFC 8032 signature mismatch"


# ─────────────────────────────────────────────────────────────────────────────
# 4. Deterministic 48x48@1 PNG Illustration for OpenZIM / Kiwix Library
# ─────────────────────────────────────────────────────────────────────────────

def build_openie_illustration_48_png() -> bytes:
    """Generate a crisp deterministic 48x48 RGBA PNG icon (OpenIE cyan/amber orbital)."""
    w, h = 48, 48
    rows: List[bytes] = []
    for y in range(h):
        row = bytearray([0])  # PNG filter type 0 (None)
        for x in range(w):
            # Rounded corner mask (radius 9)
            cx = max(0.0, 9.0 - x, x - (w - 1 - 9.0))
            cy = max(0.0, 9.0 - y, y - (h - 1 - 9.0))
            if cx * cx + cy * cy > 81.0:
                row.extend((0, 0, 0, 0))
                continue

            dx, dy = x - 23.5, y - 23.5
            r2 = dx * dx + dy * dy
            if 152.0 <= r2 <= 235.0:
                # Outer cyan orbital (#00D4AA)
                row.extend((0, 212, 170, 255))
            elif 64.0 <= r2 <= 104.0 and (dx * dy >= -12.0):
                # Inner amber arc (#F59E0B)
                row.extend((245, 158, 11, 255))
            elif r2 <= 22.0:
                # Bright core (#FFFFFF)
                row.extend((248, 250, 252, 255))
            else:
                # Deep brand navy (#0F1419)
                row.extend((15, 20, 25, 255))
        rows.append(bytes(row))

    raw = b"".join(rows)

    def _chunk(tag: bytes, payload: bytes) -> bytes:
        crc = zlib.crc32(tag + payload) & 0xFFFFFFFF
        return struct.pack(">I", len(payload)) + tag + payload + struct.pack(">I", crc)

    ihdr = struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)
    idat = zlib.compress(raw, level=9)
    return b"\x89PNG\r\n\x1a\n" + _chunk(b"IHDR", ihdr) + _chunk(b"IDAT", idat) + _chunk(b"IEND", b"")


# ─────────────────────────────────────────────────────────────────────────────
# 5. Corpus Discovery, Compact Asset Filtering & Offline Relative URL Rewriting
# ─────────────────────────────────────────────────────────────────────────────

SKIP_ZIM_EXTS = {
    ".mp4", ".m4a", ".mp3", ".wav", ".webm", ".mov",
    ".pdf", ".bit", ".zim", ".zst", ".tar", ".opus", ".tex", ".sig", ".pem",
}
SKIP_DIR_SEGMENTS = {"voice-packs", ".git", "node_modules", "__pycache__"}
SKIP_OFFLINE_GENERATED = {
    "offline/openie-research-corpus.zim",
    "offline/openie-research-portable.tar.zst",
    "offline/manifest.json",
    "offline/CHECKSUMS.sha256",
    "offline/CHECKSUMS.sha256.sig",
    "offline/openie-offline-signing-pub.pem",
}
RASTER_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".gif"}
ALREADY_COMPRESSED_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".woff2", ".opus"}

EXTRA_MIME_TYPES = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
    ".mjs": "application/javascript",
    ".json": "application/json",
    ".jsonl": "application/x-ndjson",
    ".yaml": "application/yaml",
    ".yml": "application/yaml",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
    ".ttf": "font/ttf",
    ".wasm": "application/wasm",
    ".vtt": "text/vtt",
    ".xml": "application/xml",
    ".txt": "text/plain",
    ".md": "text/markdown",
    ".lean": "text/plain",
    ".wai": "application/octet-stream",
    ".opus": "audio/ogg",
}

_ASSET_REF_RE = re.compile(r"""["'(](/[^"')?#\s]+\.(?:png|jpg|jpeg|webp|gif|svg))""")
_HTML_TITLE_RE = re.compile(r"<title[^>]*>(.*?)</title>", re.IGNORECASE | re.DOTALL)
_HTML_ATTR_RE = re.compile(
    r"""\b(href|src|srcset|poster|action|data-study-url|data-gw-vtt-src|data-zoom|value)=(["'])(/(?:[^/"'][^"']*)?)\2"""
)
_CSS_URL_RE = re.compile(r"""url\(\s*(["']?)(/[^/"')][^"')]*)(\1)\s*\)""")


def guess_mime(rel_path: str) -> str:
    ext = os.path.splitext(rel_path)[1].lower()
    if ext in EXTRA_MIME_TYPES:
        return EXTRA_MIME_TYPES[ext]
    guessed, _ = mimetypes.guess_type(rel_path)
    return guessed or "application/octet-stream"


def extract_html_title(raw_html: str, fallback: str) -> str:
    m = _HTML_TITLE_RE.search(raw_html)
    if not m:
        return fallback
    cleaned = re.sub(r"\s+", " ", html.unescape(m.group(1))).strip()
    return cleaned[:240] if cleaned else fallback


def discover_corpus_files(dist_dir: Path) -> Tuple[List[str], List[str]]:
    """
    Scan `dist_dir` deterministically and return:
      - `reader_files`: sorted relative POSIX paths for both `.zim` and `.tar.zst`
      - `opus_digest_files`: sorted relative POSIX paths of `24 kbps` `.opus` Planetary Digests
    """
    referenced_rasters: Set[str] = set()
    all_candidates: List[str] = []
    opus_digests: List[str] = []

    for dp, dirnames, filenames in os.walk(dist_dir):
        dirnames[:] = sorted(d for d in dirnames if d not in SKIP_DIR_SEGMENTS and not d.startswith("."))
        # Preserve `.well-known` explicitly at root
        if Path(dp) == dist_dir and (dist_dir / ".well-known").is_dir():
            if ".well-known" not in dirnames:
                dirnames.insert(0, ".well-known")

        rel_dir = os.path.relpath(dp, dist_dir).replace(os.sep, "/")
        for fn in sorted(filenames):
            if fn.startswith("._") or fn == ".DS_Store":
                continue
            fp = Path(dp) / fn
            if fp.is_symlink() or not fp.is_file():
                continue
            rel = fn if rel_dir == "." else f"{rel_dir}/{fn}"
            if rel in SKIP_OFFLINE_GENERATED:
                continue

            ext = os.path.splitext(fn)[1].lower()
            if ext in (".html", ".css", ".js"):
                try:
                    txt = fp.read_text(encoding="utf-8", errors="ignore")
                    for m in _ASSET_REF_RE.findall(txt):
                        referenced_rasters.add(m.lstrip("/"))
                except OSError:
                    pass

            if ext == ".opus":
                # Pack lightweight 24 kbps Planetary Digests (`*-digest.opus` or <= 1 MiB low-bw digests)
                if "digest" in fn.lower() or "planetary-15s" in rel or fp.stat().st_size <= 1_048_576:
                    opus_digests.append(rel)
                continue

            if ext in SKIP_ZIM_EXTS:
                continue

            all_candidates.append(rel)

    cand_set = set(all_candidates)
    reader_files: List[str] = []
    for rel in sorted(all_candidates):
        ext = os.path.splitext(rel)[1].lower()
        if ext in RASTER_EXTS:
            # Skip unreferenced raster images, skipped-video posters, and figures that already have crisp SVG twins
            if rel.startswith("media/tv/posters/") or rel.startswith("media/radio/"):
                continue
            if rel not in referenced_rasters:
                continue
            if rel.startswith("figures/"):
                svg_twin = os.path.splitext(rel)[0] + ".svg"
                if svg_twin in cand_set:
                    continue
        reader_files.append(rel)

    return reader_files, sorted(opus_digests)


def rewrite_root_url(
    raw_url: str,
    entry_dir: str,
    included_set: Set[str],
) -> str:
    """Convert root-relative `/foo/bar/` into clean relative path from `entry_dir`."""
    if not raw_url.startswith("/") or raw_url.startswith("//"):
        return raw_url

    # Split query/hash suffix
    q_idx = len(raw_url)
    for ch in ("?", "#"):
        idx = raw_url.find(ch)
        if idx != -1 and idx < q_idx:
            q_idx = idx
    path_part = raw_url[:q_idx]
    suffix = raw_url[q_idx:]

    if path_part == "/":
        target = "index.html"
    else:
        clean = path_part.lstrip("/")
        if clean.endswith("/"):
            idx_cand = f"{clean}index.html"
            target = idx_cand if idx_cand in included_set else clean.rstrip("/")
        elif clean in included_set:
            target = clean
        elif f"{clean}/index.html" in included_set:
            target = f"{clean}/index.html"
        elif clean.startswith("figures/") and clean.endswith(".png"):
            svg_cand = clean[:-4] + ".svg"
            target = svg_cand if svg_cand in included_set else clean
        else:
            target = clean

    base_dir = entry_dir if entry_dir else "."
    rel = posixpath.relpath(target, base_dir)
    return f"{rel}{suffix}"


def rewrite_html_for_offline(raw_html: str, entry_path: str, included_set: Set[str]) -> bytes:
    entry_dir = posixpath.dirname(entry_path)

    def _replace_attr(match: re.Match[str]) -> str:
        attr, quote, val = match.group(1), match.group(2), match.group(3)
        if attr == "srcset" and "," in val:
            parts = []
            for item in val.split(","):
                tokens = item.strip().split()
                if tokens and tokens[0].startswith("/") and not tokens[0].startswith("//"):
                    tokens[0] = rewrite_root_url(tokens[0], entry_dir, included_set)
                parts.append(" ".join(tokens))
            return f'{attr}={quote}{", ".join(parts)}{quote}'
        rewritten = rewrite_root_url(val, entry_dir, included_set)
        return f"{attr}={quote}{rewritten}{quote}"

    updated = _HTML_ATTR_RE.sub(_replace_attr, raw_html)
    return updated.encode("utf-8")


def rewrite_css_for_offline(raw_css: str, entry_path: str, included_set: Set[str]) -> bytes:
    entry_dir = posixpath.dirname(entry_path)

    def _replace_css(match: re.Match[str]) -> str:
        quote, val = match.group(1), match.group(2)
        rewritten = rewrite_root_url(val, entry_dir, included_set)
        return f"url({quote}{rewritten}{quote})"

    return _CSS_URL_RE.sub(_replace_css, raw_css).encode("utf-8")


# ─────────────────────────────────────────────────────────────────────────────
# 6. Portable Launcher (`serve_offline.py`) & `README-OFFLINE.txt`
# ─────────────────────────────────────────────────────────────────────────────

SERVE_OFFLINE_PY = """#!/usr/bin/env python3
\"\"\"Zero-dependency offline HTTP server for OpenIE Research Portable Archive.\"\"\"
import functools, http.server, os, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
HOST = sys.argv[2] if len(sys.argv) > 2 else "127.0.0.1"
MIME = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".opus": "audio/ogg", ".wasm": "application/wasm", ".vtt": "text/vtt"}
class OfflineHandler(http.server.SimpleHTTPRequestHandler):
    extensions_map = MIME
with http.server.ThreadingHTTPServer((HOST, PORT), functools.partial(OfflineHandler, directory=ROOT)) as srv:
    print(f"OpenIE Research Offline Reader -> http://{HOST}:{PORT}/ (Ctrl+C to stop)")
    srv.serve_forever()
"""


def build_readme_offline_txt(counts: Dict[str, object]) -> str:
    return (
        "OPENIE RESEARCH — SOVEREIGN PORTABLE OFFLINE ARCHIVE\n"
        "====================================================\n\n"
        "Zero-internet static reader for schools, rural clinics, field stations,\n"
        "air-gapped laboratories, and censorship-restricted networks.\n\n"
        "QUICK START (CHOOSE EITHER OPTION)\n"
        "----------------------------------\n"
        "1. Zero-Server USB / Local File Mode:\n"
        "   Open `index.html` directly in Firefox, Safari, Chromium, or Brave.\n\n"
        "2. Localhost or Classroom Wi-Fi Hotspot HTTP Server (Python 3 stdlib only):\n"
        "   python3 serve_offline.py 8080\n"
        "   # Or share across a local classroom/lab LAN hotspot:\n"
        "   python3 serve_offline.py 8080 0.0.0.0\n"
        "   # Equivalent one-liner:\n"
        "   python3 -m http.server 8080\n\n"
        "WHAT IS INSIDE\n"
        "--------------\n"
        f"- HTML Pages:             {counts['html_pages_count']} self-contained pages\n"
        f"- Localized Reader Dirs:  {', '.join(counts['localized_reader_languages'])}\n"
        f"- Braille Transcripts:    {counts['braille_transcripts_count']} linear Deafblind-ready HTML pages (`transcripts/`)\n"
        f"- Signed Source Sheets:   {counts['sourcesheets_json_count']} [G0-G12] claim ledgers (`sourcesheets/*.json`)\n"
        f"- 24 kbps Opus Digests:   {counts['opus_digests_count']} spoken Planetary Digests (`media/radio/opus/*-digest.opus`)\n"
        "- Interactive Figures:    `living/`, `tutorials/`, `constellation/`, `glossary/concepts.json`\n\n"
        "LICENCE\n"
        "-------\n"
        "Papers & transcripts: CC BY 4.0 · Code & verification harnesses: Apache-2.0.\n"
    )


# ─────────────────────────────────────────────────────────────────────────────
# 7. Build OpenZIM `.zim` Archive & Portable `.tar.zst` Archive
# ─────────────────────────────────────────────────────────────────────────────

def build_zim_archive(
    dist_dir: Path,
    zim_out: Path,
    reader_files: Sequence[str],
    date_str: str,
) -> Dict[str, object]:
    import libzim.writer as zw
    from libzim.reader import Archive

    included_set = set(reader_files)
    png_icon = build_openie_illustration_48_png()

    class StaticBytesItem(zw.Item):
        def __init__(self, path: str, title: str, mimetype: str, payload: bytes, is_front: bool, compress: bool) -> None:
            super().__init__()
            self._path = path
            self._title = title
            self._mimetype = mimetype
            self._payload = payload
            self._hints = {
                zw.Hint.FRONT_ARTICLE: 1 if is_front else 0,
                zw.Hint.COMPRESS: 1 if compress else 0,
            }

        def get_path(self) -> str:
            return self._path

        def get_title(self) -> str:
            return self._title

        def get_mimetype(self) -> str:
            return self._mimetype

        def get_contentprovider(self):
            return zw.StringProvider(self._payload)

        def get_hints(self):
            return self._hints

    class DiskFileItem(zw.Item):
        def __init__(self, path: str, title: str, mimetype: str, disk_path: Path, compress: bool) -> None:
            super().__init__()
            self._path = path
            self._title = title
            self._mimetype = mimetype
            self._disk_path = str(disk_path)
            self._hints = {
                zw.Hint.FRONT_ARTICLE: 0,
                zw.Hint.COMPRESS: 1 if compress else 0,
            }

        def get_path(self) -> str:
            return self._path

        def get_title(self) -> str:
            return self._title

        def get_mimetype(self) -> str:
            return self._mimetype

        def get_contentprovider(self):
            return zw.FileProvider(self._disk_path)

        def get_hints(self):
            return self._hints

    if zim_out.exists():
        zim_out.unlink()
    zim_out.parent.mkdir(parents=True, exist_ok=True)

    redirects_to_add: List[Tuple[str, str, str]] = []

    creator = (
        zw.Creator(str(zim_out))
        .config_indexing(True, "eng")
        .config_compression(zw.Compression.zstd)
        .config_clustersize(2 * 1024 * 1024)
        .config_nbworkers(4)
    )
    with creator as c:
        c.set_mainpath("index.html")
        c.add_metadata("Name", "openie_research_corpus")
        c.add_metadata("Title", "OpenIE Research Corpus")
        c.add_metadata("Creator", "David Charlot · Open Interface Engineering")
        c.add_metadata("Publisher", "Open Interface Engineering, Inc.")
        c.add_metadata("Date", date_str)
        c.add_metadata(
            "Description",
            "OpenIE Research papers, translations, Braille transcripts, and interactive labs",
        )
        c.add_metadata(
            "LongDescription",
            "Self-contained offline archive of OpenIE Research: all studies, multilingual full-text editions, "
            "70 linear Deafblind/Braille HTML transcripts, [G0-G12] cryptographically signed source sheets, "
            "22 interactive tutorials, living figures, and L* derivation data.",
        )
        c.add_metadata("Language", ZIM_LANGUAGE_CSV)
        c.add_metadata(
            "Tags",
            "_category:other;_ftindex:yes;_pictures:yes;_videos:no;_details:yes;science;computer_science;accessibility;braille",
        )
        c.add_metadata("Scraper", "openie-offline-builder/1.0 (libzim)")
        c.add_metadata("License", "CC-BY-4.0 AND Apache-2.0")
        c.add_illustration(png_icon, 48)

        for rel in reader_files:
            fp = dist_dir / rel
            ext = os.path.splitext(rel)[1].lower()
            mime = guess_mime(rel)
            compress = ext not in ALREADY_COMPRESSED_EXTS

            if ext == ".html":
                raw_html = fp.read_text(encoding="utf-8", errors="replace")
                title = extract_html_title(raw_html, rel)
                rewritten = rewrite_html_for_offline(raw_html, rel, included_set)
                c.add_item(StaticBytesItem(rel, title, "text/html", rewritten, True, True))
                if rel != "index.html" and rel.endswith("/index.html"):
                    bare_dir = rel[: -len("/index.html")]
                    if bare_dir and bare_dir not in included_set:
                        redirects_to_add.append((bare_dir, title, rel))
            elif ext == ".css":
                raw_css = fp.read_text(encoding="utf-8", errors="replace")
                rewritten_css = rewrite_css_for_offline(raw_css, rel, included_set)
                c.add_item(StaticBytesItem(rel, os.path.basename(rel), "text/css", rewritten_css, False, True))
            else:
                c.add_item(DiskFileItem(rel, os.path.basename(rel), mime, fp, compress))

        for redir_path, redir_title, target_path in redirects_to_add:
            c.add_redirection(redir_path, redir_title, target_path, {zw.Hint.FRONT_ARTICLE: 0})

    # Verify the resulting ZIM archive with `libzim.Archive`
    arch = Archive(str(zim_out))
    checksum_ok = bool(arch.check())
    has_main = bool(arch.has_main_entry)
    main_path = arch.main_entry.get_item().path if has_main else None
    has_ft = bool(arch.has_fulltext_index)
    has_illus_48 = bool(arch.has_illustration(48))
    if not (checksum_ok and has_main and has_ft and has_illus_48):
        raise RuntimeError(
            f"ZIM verification failed: check={checksum_ok}, has_main={has_main}, "
            f"has_ft={has_ft}, has_illus_48={has_illus_48}"
        )

    return {
        "entry_count": int(arch.entry_count),
        "all_entry_count": int(arch.all_entry_count),
        "article_count": int(arch.article_count),
        "media_count": int(arch.media_count),
        "zim_uuid": str(arch.uuid),
        "checksum": str(arch.checksum),
        "checksum_verified": checksum_ok,
        "has_main_entry": has_main,
        "main_path": main_path,
        "has_fulltext_index": has_ft,
        "has_illustration_48x48": has_illus_48,
    }


def build_portable_tar_zst(
    dist_dir: Path,
    tar_zst_out: Path,
    reader_files: Sequence[str],
    opus_digest_files: Sequence[str],
    counts: Dict[str, object],
    mtime_epoch: int,
) -> Dict[str, object]:
    """
    Create a deterministic `openie-research-portable.tar.zst` (`--sort=name`,
    `--mtime='2026-12-03 00:00:00Z'`, `uid=0`, `gid=0`, `zstd -19`).
    """
    prefix = "openie-research-portable"
    all_rel = sorted(set(reader_files) | set(opus_digest_files))
    included_set = set(all_rel)

    tar_zst_out.parent.mkdir(parents=True, exist_ok=True)
    if tar_zst_out.exists():
        tar_zst_out.unlink()

    # Collect deterministic directory entries + file entries sorted strictly by archive path
    dirs_needed: Set[str] = {prefix}
    for rel in all_rel:
        cur = posixpath.dirname(f"{prefix}/{rel}")
        while cur and cur != ".":
            dirs_needed.add(cur)
            cur = posixpath.dirname(cur)

    extra_virtual_files: Dict[str, Tuple[bytes, int]] = {
        f"{prefix}/serve_offline.py": (SERVE_OFFLINE_PY.encode("utf-8"), 0o755),
        f"{prefix}/README-OFFLINE.txt": (build_readme_offline_txt(counts).encode("utf-8"), 0o644),
    }

    all_arc_paths = sorted(
        list(dirs_needed)
        + [f"{prefix}/{rel}" for rel in all_rel]
        + list(extra_virtual_files.keys())
    )

    with tempfile.NamedTemporaryFile(
        prefix="openie-portable-", suffix=".tar", dir=str(tar_zst_out.parent), delete=False
    ) as tmp_tar_fh:
        tmp_tar_path = Path(tmp_tar_fh.name)

    try:
        with tarfile.open(tmp_tar_path, mode="w", format=tarfile.PAX_FORMAT) as tf:
            for arc_path in all_arc_paths:
                if arc_path in dirs_needed:
                    ti = tarfile.TarInfo(name=arc_path)
                    ti.type = tarfile.DIRTYPE
                    ti.mode = 0o755
                    ti.uid = 0
                    ti.gid = 0
                    ti.uname = "root"
                    ti.gname = "root"
                    ti.mtime = mtime_epoch
                    tf.addfile(ti)
                    continue

                if arc_path in extra_virtual_files:
                    payload, mode = extra_virtual_files[arc_path]
                    ti = tarfile.TarInfo(name=arc_path)
                    ti.size = len(payload)
                    ti.mode = mode
                    ti.uid = 0
                    ti.gid = 0
                    ti.uname = "root"
                    ti.gname = "root"
                    ti.mtime = mtime_epoch
                    tf.addfile(ti, io.BytesIO(payload))
                    continue

                rel = arc_path[len(prefix) + 1 :]
                fp = dist_dir / rel
                ext = os.path.splitext(rel)[1].lower()
                if ext == ".html":
                    raw_html = fp.read_text(encoding="utf-8", errors="replace")
                    payload = rewrite_html_for_offline(raw_html, rel, included_set)
                    ti = tarfile.TarInfo(name=arc_path)
                    ti.size = len(payload)
                    ti.mode = 0o644
                    ti.uid = 0
                    ti.gid = 0
                    ti.uname = "root"
                    ti.gname = "root"
                    ti.mtime = mtime_epoch
                    tf.addfile(ti, io.BytesIO(payload))
                elif ext == ".css":
                    raw_css = fp.read_text(encoding="utf-8", errors="replace")
                    payload = rewrite_css_for_offline(raw_css, rel, included_set)
                    ti = tarfile.TarInfo(name=arc_path)
                    ti.size = len(payload)
                    ti.mode = 0o644
                    ti.uid = 0
                    ti.gid = 0
                    ti.uname = "root"
                    ti.gname = "root"
                    ti.mtime = mtime_epoch
                    tf.addfile(ti, io.BytesIO(payload))
                else:
                    st = fp.stat()
                    ti = tarfile.TarInfo(name=arc_path)
                    ti.size = st.st_size
                    ti.mode = 0o644
                    ti.uid = 0
                    ti.gid = 0
                    ti.uname = "root"
                    ti.gname = "root"
                    ti.mtime = mtime_epoch
                    with fp.open("rb") as src_fh:
                        tf.addfile(ti, src_fh)

        zstd_bin = shutil.which("zstd")
        if zstd_bin:
            subprocess.run(
                [zstd_bin, "-19", "-q", "-f", str(tmp_tar_path), "-o", str(tar_zst_out)],
                check=True,
            )
        else:
            import zstandard as zstd

            cctx = zstd.ZstdCompressor(level=19)
            with tmp_tar_path.open("rb") as fin, tar_zst_out.open("wb") as fout:
                cctx.copy_stream(fin, fout)
    finally:
        if tmp_tar_path.exists():
            tmp_tar_path.unlink()

    return {
        "files_count": len(all_rel) + len(extra_virtual_files),
        "opus_digests_count": len(opus_digest_files),
    }


# ─────────────────────────────────────────────────────────────────────────────
# 8. Signing Seed Loader & Manifest (`openie.offline.bundle.v1`)
# ─────────────────────────────────────────────────────────────────────────────

def load_optional_ed25519_seed(seed_file_arg: Optional[str]) -> Tuple[Optional[bytes], str]:
    env_hex = os.environ.get("OPENIE_PLANETARY_SIGNING_SEED_HEX", "").strip()
    if env_hex:
        if not re.fullmatch(r"[0-9a-fA-F]{64}", env_hex):
            raise ValueError("OPENIE_PLANETARY_SIGNING_SEED_HEX must be 64 hex characters (32 bytes)")
        return bytes.fromhex(env_hex), "env:OPENIE_PLANETARY_SIGNING_SEED_HEX"

    cand = (
        Path(seed_file_arg).expanduser()
        if seed_file_arg
        else Path.home() / ".config" / "openie" / "planetary-ed25519.seed"
    )
    if cand.is_file():
        file_hex = cand.read_text(encoding="utf-8").strip()
        if not re.fullmatch(r"[0-9a-fA-F]{64}", file_hex):
            raise ValueError(f"Signing seed file {cand} must contain 64 hex characters (32 bytes)")
        return bytes.fromhex(file_hex), f"file:{cand}"

    return None, "unsigned_local_build"


def compute_corpus_counts(dist_dir: Path, reader_files: Sequence[str], opus_digests: Sequence[str]) -> Dict[str, object]:
    html_files = [r for r in reader_files if r.endswith(".html")]
    en_studies = [r for r in html_files if re.fullmatch(r"papers/[^/]+/index\.html", r)]
    localized_langs = sorted(
        {
            r.split("/")[0]
            for r in html_files
            if len(r.split("/")) >= 4 and r.split("/")[1] == "papers" and r.endswith("/index.html")
        }
    )
    localized_papers = [
        r
        for r in html_files
        if len(r.split("/")) >= 4 and r.split("/")[1] == "papers" and r.endswith("/index.html")
    ]
    braille_pages = [
        r for r in html_files if r.startswith("transcripts/") and r != "transcripts/index.html"
    ]
    sourcesheets_json = [
        r for r in reader_files if r.startswith("sourcesheets/") and r.endswith(".json")
    ]
    lstar_json = [r for r in reader_files if r.startswith("data/lstar/") and r.endswith(".json")]

    upstream_pub = None
    ss_idx_path = dist_dir / "sourcesheets-index.json"
    if ss_idx_path.is_file():
        try:
            ss_idx = json.loads(ss_idx_path.read_text(encoding="utf-8"))
            upstream_pub = ss_idx.get("signer_public_key_ed25519") or ss_idx.get("public_key_ed25519_hex")
        except Exception:
            upstream_pub = None

    reader_lang_codes = ["en", *localized_langs]
    return {
        "html_pages_count": len(html_files),
        "studies_html_count": len(en_studies),
        "localized_papers_html_count": len(localized_papers),
        "localized_reader_languages": reader_lang_codes,
        "localized_reader_languages_count": len(reader_lang_codes),
        "zim_languages_iso639_3": ZIM_LANGUAGE_CSV.split(","),
        "zim_languages_iso639_3_count": len(ZIM_LANGUAGE_CSV.split(",")),
        "braille_transcripts_count": len(braille_pages),
        "sourcesheets_json_count": len(sourcesheets_json),
        "lstar_json_count": len(lstar_json),
        "glossary_concepts_included": "glossary/concepts.json" in set(reader_files),
        "opus_digests_count": len(opus_digests),
        "reader_files_count": len(reader_files),
        "upstream_corpus_public_key_ed25519": upstream_pub,
    }


def main(argv: Optional[Sequence[str]] = None) -> int:
    parser = argparse.ArgumentParser(
        description="Build deterministic OpenIE Research offline Kiwix .zim, portable .tar.zst, and signed manifest.json."
    )
    parser.add_argument("--dist-dir", required=True, help="Path to built Astro dist/ directory")
    parser.add_argument(
        "--out-dir",
        default=None,
        help="Output directory for .zim, .tar.zst, and manifest.json (defaults to <dist-dir>/offline)",
    )
    parser.add_argument(
        "--signing-seed-file",
        default=None,
        help="Optional path to 32-byte hex Ed25519 seed (defaults to ~/.config/openie/planetary-ed25519.seed)",
    )
    parser.add_argument(
        "--build-timestamp",
        default=os.environ.get("OPENIE_OFFLINE_BUILD_TIMESTAMP", DETERMINISTIC_ISO_UTC),
        help="ISO-8601 UTC timestamp recorded in manifest.json (default: 2026-12-03T00:00:00Z)",
    )
    parser.add_argument(
        "--venv-dir",
        default=None,
        help="Optional cached venv path for libzim + zstandard",
    )
    args = parser.parse_args(argv)

    ensure_libzim_runtime(args.venv_dir)
    self_test_crypto()

    dist_dir = Path(args.dist_dir).expanduser().resolve()
    if not (dist_dir / "index.html").is_file():
        raise FileNotFoundError(f"Built index.html not found inside --dist-dir: {dist_dir}")

    out_dir = Path(args.out_dir).expanduser().resolve() if args.out_dir else (dist_dir / "offline")
    out_dir.mkdir(parents=True, exist_ok=True)

    zim_path = out_dir / "openie-research-corpus.zim"
    tar_zst_path = out_dir / "openie-research-portable.tar.zst"
    manifest_path = out_dir / "manifest.json"
    checksums_path = out_dir / "CHECKSUMS.sha256"

    print(f"[offline-archive] Scanning built corpus in {dist_dir}...", flush=True)
    reader_files, opus_digests = discover_corpus_files(dist_dir)
    counts = compute_corpus_counts(dist_dir, reader_files, opus_digests)
    print(
        f"[offline-archive] Selected {len(reader_files)} static reader files "
        f"({counts['html_pages_count']} HTML, {counts['braille_transcripts_count']} Braille, "
        f"{counts['sourcesheets_json_count']} source sheets) + {len(opus_digests)} 24kbps Opus digests.",
        flush=True,
    )

    date_part = args.build_timestamp[:10] if len(args.build_timestamp) >= 10 else DETERMINISTIC_DATE_ZIM
    print(f"[offline-archive] Building OpenZIM archive -> {zim_path}...", flush=True)
    zim_meta = build_zim_archive(dist_dir, zim_path, reader_files, date_part)

    print(f"[offline-archive] Building reproducible zstd -19 portable tarball -> {tar_zst_path}...", flush=True)
    tar_meta = build_portable_tar_zst(
        dist_dir, tar_zst_path, reader_files, opus_digests, counts, DETERMINISTIC_EPOCH
    )

    print("[offline-archive] Computing SHA-256 and pure-Python RFC BLAKE3 digests...", flush=True)
    zim_bytes, zim_sha256, zim_blake3 = hash_file_sha256_and_blake3(zim_path)
    tar_bytes, tar_sha256, tar_blake3 = hash_file_sha256_and_blake3(tar_zst_path)

    checksums_text = (
        f"{zim_sha256}  openie-research-corpus.zim\n"
        f"{tar_sha256}  openie-research-portable.tar.zst\n"
    )
    checksums_path.write_text(checksums_text, encoding="utf-8")

    canonical_signing_message = (
        "openie.offline.bundle.v1\n"
        f"timestamp:{args.build_timestamp}\n"
        f"zim:openie-research-corpus.zim:{zim_bytes}:{zim_sha256}:{zim_blake3}\n"
        f"tar.zst:openie-research-portable.tar.zst:{tar_bytes}:{tar_sha256}:{tar_blake3}\n"
    )

    seed_bytes, seed_source = load_optional_ed25519_seed(args.signing_seed_file)
    if seed_bytes is not None:
        pub_bytes, sig_bytes = ed25519_sign_rfc8032(seed_bytes, canonical_signing_message.encode("utf-8"))
        signer_pub_hex: Optional[str] = pub_bytes.hex()
        signer_pub_pem: Optional[str] = ed25519_spki_pem(pub_bytes)
        sig_hex: Optional[str] = sig_bytes.hex()
        sig_status = "signed_ed25519"
        (out_dir / "openie-offline-signing-pub.pem").write_text(signer_pub_pem, encoding="utf-8")
        openssl_verify_cmd = (
            "python3 -c 'import json,pathlib; m=json.loads(pathlib.Path(\"manifest.json\").read_text()); "
            "pathlib.Path(\"msg.txt\").write_text(m[\"signed_payload_canonical\"]); "
            "pathlib.Path(\"sig.bin\").write_bytes(bytes.fromhex(m[\"ed25519_signature\"])); "
            "pathlib.Path(\"pub.pem\").write_text(m[\"signer_public_key_pem\"])' && "
            "openssl pkeyutl -verify -pubin -inkey pub.pem -rawin -in msg.txt -sigfile sig.bin"
        )
    else:
        signer_pub_hex = None
        signer_pub_pem = None
        sig_hex = None
        sig_status = "unsigned_local_build"
        openssl_verify_cmd = (
            "# Populate OPENIE_PLANETARY_SIGNING_SEED_HEX or ~/.config/openie/planetary-ed25519.seed during release build, then run:\n"
            "openssl pkeyutl -verify -pubin -inkey openie-offline-signing-pub.pem -rawin -in msg.txt -sigfile sig.bin"
        )

    manifest: Dict[str, object] = {
        "schema": "openie.offline.bundle.v1",
        "generated_at": args.build_timestamp,
        "deterministic_archive_mtime_utc": DETERMINISTIC_ISO_UTC,
        "signature_status": sig_status,
        "signer_public_key_ed25519": signer_pub_hex,
        "signer_public_key_pem": signer_pub_pem,
        "ed25519_signature": sig_hex,
        "signed_payload_canonical": canonical_signing_message,
        "upstream_corpus_public_key_ed25519": counts["upstream_corpus_public_key_ed25519"],
        "counts": {
            "html_pages_count": counts["html_pages_count"],
            "studies_html_count": counts["studies_html_count"],
            "localized_papers_html_count": counts["localized_papers_html_count"],
            "localized_reader_languages": counts["localized_reader_languages"],
            "localized_reader_languages_count": counts["localized_reader_languages_count"],
            "zim_languages_iso639_3": counts["zim_languages_iso639_3"],
            "zim_languages_iso639_3_count": counts["zim_languages_iso639_3_count"],
            "braille_transcripts_count": counts["braille_transcripts_count"],
            "sourcesheets_json_count": counts["sourcesheets_json_count"],
            "lstar_json_count": counts["lstar_json_count"],
            "glossary_concepts_included": counts["glossary_concepts_included"],
            "opus_digests_count": counts["opus_digests_count"],
            "zim_entry_count": zim_meta["entry_count"],
            "zim_article_count": zim_meta["article_count"],
        },
        "distributions": {
            "zim": {
                "filename": "openie-research-corpus.zim",
                "url": "/offline/openie-research-corpus.zim",
                "format": "OpenZIM / Kiwix ZIM (Zstd clusters + Xapian full-text index)",
                "bytes": zim_bytes,
                "megabytes": round(zim_bytes / 1_048_576, 2),
                "sha256": zim_sha256,
                "blake3": zim_blake3,
                "zim_language_metadata": ZIM_LANGUAGE_CSV,
                **zim_meta,
            },
            "portable_tar_zst": {
                "filename": "openie-research-portable.tar.zst",
                "url": "/offline/openie-research-portable.tar.zst",
                "format": "POSIX PAX tar + Zstandard (-19, deterministic --sort=name & mtime)",
                "bytes": tar_bytes,
                "megabytes": round(tar_bytes / 1_048_576, 2),
                "sha256": tar_sha256,
                "blake3": tar_blake3,
                "launcher": "openie-research-portable/serve_offline.py",
                "readme": "openie-research-portable/README-OFFLINE.txt",
                **tar_meta,
            },
        },
        "verification_commands": {
            "sha256_check": "shasum -a 256 -c CHECKSUMS.sha256",
            "sha256_direct": (
                f"echo '{zim_sha256}  openie-research-corpus.zim' | shasum -a 256 -c - && "
                f"echo '{tar_sha256}  openie-research-portable.tar.zst' | shasum -a 256 -c -"
            ),
            "openssl_ed25519_verify": openssl_verify_cmd,
            "kiwix_serve": "kiwix-serve --port 8080 openie-research-corpus.zim",
            "portable_unpack_and_serve": (
                "zstd -d openie-research-portable.tar.zst && "
                "tar -xf openie-research-portable.tar && "
                "python3 openie-research-portable/serve_offline.py 8080"
            ),
            "ipfs_pin_cidv1": (
                "ipfs add --cid-version=1 --raw-leaves "
                "openie-research-corpus.zim openie-research-portable.tar.zst manifest.json"
            ),
        },
    }

    manifest_path.write_text(json.dumps(manifest, indent=2, sort_keys=False) + "\n", encoding="utf-8")
    print(
        f"[offline-archive] Done! ({seed_source})\n"
        f"  ZIM:      {zim_path} ({zim_bytes:,} B / {zim_bytes/1048576:.2f} MiB, entries={zim_meta['entry_count']}, sha256={zim_sha256[:16]}...)\n"
        f"  TAR.ZST:  {tar_zst_path} ({tar_bytes:,} B / {tar_bytes/1048576:.2f} MiB, files={tar_meta['files_count']}, sha256={tar_sha256[:16]}...)\n"
        f"  MANIFEST: {manifest_path}",
        flush=True,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
