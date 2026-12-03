#!/usr/bin/env python3
"""CLI entrypoint for Wave-1 + Wave-2 deterministic L*_phi derivation & replay verification."""
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from run_wave1_tracks import main

if __name__ == "__main__":
    raise SystemExit(main())
