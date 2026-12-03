#!/usr/bin/env python3
"""Fetch official SIL OFL-1.1 Noto variable TTFs from googlefonts/noto-fonts
and subset 6 non-Latin WOFF2 slices (wght 400..700, full OpenType GSUB/GPOS shaping).

Run on M3 Ultra (`dcharlot@100.100.141.123`) with `/opt/homebrew/bin/python3.14`
and `/opt/homebrew/bin/pyftsubset`:
    python3 scripts/fonts/subset_nonlatin_noto.py --out-dir /tmp/noto-woff2-out
"""

from __future__ import annotations

import argparse
import hashlib
import os
import shutil
import subprocess
import tempfile
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

NOTO_RAW_BASE = "https://raw.githubusercontent.com/googlefonts/noto-fonts/main/unhinted/variable-ttf"

FONT_SPECS = [
    {
        "family": "Noto Sans Arabic",
        "source_ttf": "NotoSansArabic-VF.ttf",
        "out_woff2": "noto-sans-arabic-v1.woff2",
        "langs": "ar, fa, ps",
        "unicodes": "U+0600-06FF,U+0750-077F,U+0870-08FF,U+200C-200F,U+2010-2011,U+204F,U+25CC,U+2E41,U+FB50-FDFF,U+FE70-FEFF",
        "required_features": {"ccmp", "locl", "isol", "init", "medi", "fina", "rlig", "mark", "mkmk"},
    },
    {
        "family": "Noto Nastaliq Urdu",
        "source_ttf": "NotoNastaliqUrdu-VF.ttf",
        "out_woff2": "noto-nastaliq-urdu-v1.woff2",
        "langs": "ur",
        "unicodes": "U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200F,U+2010-2011,U+25CC,U+FB50-FDFF,U+FE70-FEFF",
        "required_features": {"ccmp", "isol", "init", "medi", "fina", "curs", "mark", "mkmk"},
    },
    {
        "family": "Noto Sans Devanagari",
        "source_ttf": "NotoSansDevanagari-VF.ttf",
        "out_woff2": "noto-sans-devanagari-v1.woff2",
        "langs": "hi, mr, ne",
        "unicodes": "U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF",
        "required_features": {"akhn", "rphf", "blwf", "half", "pstf", "cjct", "pres", "abvs", "blws", "psts", "haln"},
    },
    {
        "family": "Noto Sans Bengali",
        "source_ttf": "NotoSansBengali-VF.ttf",
        "out_woff2": "noto-sans-bengali-v1.woff2",
        "langs": "bn",
        "unicodes": "U+0951-0952,U+0964-0965,U+0980-09FE,U+1CD0-1CF9,U+200C-200D,U+20B9,U+25CC,U+A8F1",
        "required_features": {"akhn", "rphf", "blwf", "half", "pstf", "vatu", "init", "pres", "abvs", "blws", "psts", "haln"},
    },
    {
        "family": "Noto Sans Ethiopic",
        "source_ttf": "NotoSansEthiopic-VF.ttf",
        "out_woff2": "noto-sans-ethiopic-v1.woff2",
        "langs": "am, ti",
        "unicodes": "U+1200-139F,U+2D80-2DDF,U+AB00-AB2F,U+1E7E0-1E7FF",
        "required_features": {"ccmp", "mark", "mkmk"},
    },
    {
        "family": "Noto Sans",
        "source_ttf": "NotoSans-VF.ttf",
        "out_woff2": "noto-sans-cyrillic-v1.woff2",
        "langs": "ru, uk, bg",
        "unicodes": "U+0301,U+0400-04FF,U+0500-052F,U+2116,U+2DE0-2DFF,U+A640-A69F",
        "required_features": {"ccmp", "locl", "mark", "mkmk"},
    },
]


def extract_features(tt: TTFont) -> set[str]:
    feats: set[str] = set()
    for table_tag in ("GSUB", "GPOS"):
        if table_tag in tt:
            tbl = tt[table_tag].table
            if getattr(tbl, "FeatureList", None):
                for rec in tbl.FeatureList.FeatureRecord:
                    feats.add(rec.FeatureTag)
    return feats


def clamp_variable_axes(src_ttf: Path, dst_ttf: Path) -> tuple[float, float]:
    tt = TTFont(str(src_ttf))
    limits: dict[str, float | tuple[float, float]] = {}
    wght_range = (400.0, 700.0)
    if "fvar" in tt:
        for ax in tt["fvar"].axes:
            if ax.axisTag == "wdth":
                limits["wdth"] = 100.0
            elif ax.axisTag == "wght":
                lo = max(400.0, float(ax.minValue))
                hi = min(700.0, float(ax.maxValue))
                limits["wght"] = (lo, hi)
                wght_range = (lo, hi)
        if limits:
            tt = instancer.instantiateVariableFont(tt, limits, inplace=False)
    tt.save(str(dst_ttf))
    tt.close()
    return wght_range


def main() -> None:
    parser = argparse.ArgumentParser(description="Subset non-Latin Noto OFL-1.1 WOFF2 slices.")
    parser.add_argument("--out-dir", required=True, help="Output directory for subsetted .woff2 files")
    parser.add_argument(
        "--pyftsubset",
        default=shutil.which("pyftsubset") or "/opt/homebrew/bin/pyftsubset",
        help="Path to pyftsubset binary",
    )
    args = parser.parse_args()

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix="noto-subset-") as tmp:
        tmp_dir = Path(tmp)
        results = []
        for spec in FONT_SPECS:
            raw_path = tmp_dir / spec["source_ttf"]
            inst_path = tmp_dir / f"clamped-{spec['source_ttf']}"
            out_path = out_dir / spec["out_woff2"]
            url = f"{NOTO_RAW_BASE}/{spec['source_ttf']}"

            print(f"[fetch] {url}")
            subprocess.run(["curl", "-fsSL", url, "-o", str(raw_path)], check=True)
            wght_lo, wght_hi = clamp_variable_axes(raw_path, inst_path)

            cmd = [
                args.pyftsubset,
                str(inst_path),
                f"--output-file={out_path}",
                "--flavor=woff2",
                "--layout-features=*",
                f"--unicodes={spec['unicodes']}",
                "--name-IDs=*",
                "--glyph-names",
                "--no-hinting",
                "--desubroutinize",
            ]
            # Note: drop --glyph-names to keep WOFF2 compact while keeping all GSUB/GPOS & OFL name records
            cmd = [c for c in cmd if c != "--glyph-names"]
            subprocess.run(cmd, check=True)

            verify_tt = TTFont(str(out_path))
            feats = extract_features(verify_tt)
            glyph_count = len(verify_tt.getGlyphOrder())
            verify_tt.close()

            missing = spec["required_features"] - feats
            if missing:
                print(f"  [warn] {spec['out_woff2']}: missing optional features {sorted(missing)} (present: {sorted(feats)})")

            raw_bytes = out_path.read_bytes()
            sha256 = hashlib.sha256(raw_bytes).hexdigest()
            results.append(
                {
                    "family": spec["family"],
                    "file": spec["out_woff2"],
                    "bytes": len(raw_bytes),
                    "glyphs": glyph_count,
                    "wght": f"{int(wght_lo)} {int(wght_hi)}",
                    "unicodes": spec["unicodes"],
                    "features_count": len(feats),
                    "sha256": sha256,
                }
            )
            print(
                f"[ok] {spec['out_woff2']:30s} | {len(raw_bytes):7,d} B ({len(raw_bytes)/1024:5.1f} KB) "
                f"| glyphs={glyph_count:4d} | features={len(feats):2d} | wght={int(wght_lo)}..{int(wght_hi)}"
            )

        print("\n/* Ready-to-paste @font-face CSS rules */")
        for r in results:
            print(
                f"@font-face {{ font-family: '{r['family']}'; font-style: normal; font-weight: {r['wght']}; "
                f"font-display: swap; src: url('/fonts/{r['file']}') format('woff2'); "
                f"unicode-range: {r['unicodes']}; }}"
            )


if __name__ == "__main__":
    main()
