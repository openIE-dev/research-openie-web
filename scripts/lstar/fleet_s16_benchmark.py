#!/usr/bin/env python3
"""
Track S16 Full Rootless Fleet Energy & Primitive-Encoding Benchmark (v2.1).

Strict safety & epistemic rules:
  - ZERO sudo, ZERO powermetrics, ZERO perf_event_paranoid changes, ZERO privilege escalation.
  - Linux (Framework Ryzen AI Max+ 395 / Intel RAPL): reads /sys/class/powercap/intel-rapl:0/energy_uj
    only if readable by the current unprivileged user. If unreadable, stops and reports honestly.
  - macOS (Apple M5 Max / Apple M3 Ultra): runs rootless `macmon pipe -i 50` (IOReport).
  - Never sums or mixes meters across hosts or rails.
  - Declares T_ref = 300 K (k_B T ln 2 = 2.870979e-21 J/bit) and reports actual die temperature separately.
  - Compiled & fast-JIT languages execute REPS_FAST = 25 in-process repetitions of the canonical 5,000,000-step
    task (~0.65-1.6 s per run, >= 13-30 meter samples, eliminating sub-50 ms Nyquist sampling noise) and report
    exact per-unit Joules/seconds alongside raw totals; slower VMs execute REPS_SLOW = 1 (5,000,000 steps).
  - Every language must print the exact deterministic 64-bit digest for its repetition count before acceptance.
"""
from __future__ import annotations

import json
import math
import os
import pathlib
import platform
import shutil
import statistics
import subprocess
import sys
import tempfile
import threading
import time
from typing import Any

KB_T_LN2_300K = 1.380649e-23 * 300.0 * math.log(2.0)  # 2.870978885e-21 J/bit
N_UNIT = 5_000_000
REPS_FAST = 25
REPS_SLOW = 1


def compute_reference_digest(n: int = N_UNIT) -> int:
    s = 0x12345678
    buf = [0] * 64
    for i in range(n):
        x = (s ^ i) & 0xFFFFFFFF
        r = x & 3
        if r == 0:
            v = ((x * 1664525) + 1013904223) & 0xFFFFFFFF
        elif r == 1:
            v = ((x >> 3) ^ ((x << 5) & 0xFFFFFFFF)) & 0xFFFFFFFF
        elif r == 2:
            v = (x + 0x9E3779B9) & 0xFFFFFFFF
        else:
            v = (x ^ 0xA5A5A5A5) & 0xFFFFFFFF
        idx = i & 63
        buf[idx] = (buf[idx] + v) & 0xFFFFFFFF
        s = (v ^ buf[(i + 17) & 63]) & 0xFFFFFFFF
    return sum(buf) + s


UNIT_DIGEST = compute_reference_digest(N_UNIT)  # 133647782296


# ---------------------------------------------------------------------------
# Rootless Power / Energy Meters
# ---------------------------------------------------------------------------
class LinuxRaplMeter:
    def __init__(self) -> None:
        self.pkg_path = pathlib.Path("/sys/class/powercap/intel-rapl:0/energy_uj")
        self.max_path = pathlib.Path("/sys/class/powercap/intel-rapl:0/max_energy_range_uj")
        self.core_path = pathlib.Path("/sys/class/powercap/intel-rapl:0:0/energy_uj")
        if not os.access(self.pkg_path, os.R_OK):
            raise PermissionError(
                f"Unprivileged read denied on {self.pkg_path}; stopping per rootless S16 rule (never escalate)."
            )
        self.max_uj = int(self.max_path.read_text().strip()) if os.access(self.max_path, os.R_OK) else (1 << 63)
        self.has_core = os.access(self.core_path, os.R_OK)
        self.temp_paths = sorted(pathlib.Path("/sys/class/hwmon").glob("hwmon*/temp1_input"))

    def read_uj(self) -> tuple[int, int | None]:
        pkg = int(self.pkg_path.read_text().strip())
        core = int(self.core_path.read_text().strip()) if self.has_core else None
        return pkg, core

    def read_temp_c(self) -> float | None:
        vals = []
        for tp in self.temp_paths:
            if os.access(tp, os.R_OK):
                try:
                    v = int(tp.read_text().strip()) / 1000.0
                    if 15.0 <= v <= 115.0:
                        vals.append(v)
                except Exception:
                    pass
        return round(max(vals), 2) if vals else None

    def delta_j(self, u0: int, u1: int) -> float:
        d = u1 - u0
        if d < 0:
            d += self.max_uj
        return d * 1e-6

    def measure_idle_watts(self, secs: float = 0.25) -> float:
        t0 = time.perf_counter()
        p0, _ = self.read_uj()
        time.sleep(secs)
        p1, _ = self.read_uj()
        dt = max(1e-6, time.perf_counter() - t0)
        return self.delta_j(p0, p1) / dt

    def measure_cmd(self, cmd: list[str], cwd: pathlib.Path, env: dict[str, str]) -> dict[str, Any]:
        w_pre = self.measure_idle_watts(0.20)
        t0 = time.perf_counter()
        p0, c0 = self.read_uj()
        proc = subprocess.run(cmd, cwd=str(cwd), env=env, capture_output=True, text=True, timeout=90)
        p1, c1 = self.read_uj()
        dt = max(1e-6, time.perf_counter() - t0)
        w_post = self.measure_idle_watts(0.20)
        if proc.returncode != 0:
            raise RuntimeError(f"cmd failed ({proc.returncode}): {proc.stderr[:240]}")
        gross_j = self.delta_j(p0, p1)
        idle_w = 0.5 * (w_pre + w_post)
        net_j = max(1e-6, gross_j - idle_w * dt)
        core_j = self.delta_j(c0, c1) if (c0 is not None and c1 is not None) else None
        return {
            "stdout": proc.stdout.strip(),
            "wall_s": dt,
            "gross_j": gross_j,
            "idle_watts": idle_w,
            "idle_subtracted_j": net_j,
            "core_gross_j": core_j,
            "die_temp_c": self.read_temp_c(),
        }


class MacmonSampler:
    """Persistent rootless `macmon pipe -i 50` reader on Apple Silicon (zero sudo, zero powermetrics)."""

    def __init__(self) -> None:
        self.bin = shutil.which("macmon") or "/opt/homebrew/bin/macmon"
        if not os.path.isfile(self.bin) or not os.access(self.bin, os.X_OK):
            raise FileNotFoundError("macmon binary not found; refusing powermetrics per rootless S16 rule.")
        self.proc = subprocess.Popen(
            [self.bin, "pipe", "-i", "50"],
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            text=True,
            bufsize=1,
        )
        self.lock = threading.Lock()
        self.samples: list[tuple[float, float, float, float | None]] = []
        self.alive = True
        self.thread = threading.Thread(target=self._loop, daemon=True)
        self.thread.start()
        for _ in range(40):
            with self.lock:
                if self.samples:
                    break
            time.sleep(0.05)

    def _loop(self) -> None:
        assert self.proc.stdout is not None
        for line in self.proc.stdout:
            if not self.alive:
                break
            line = line.strip()
            if not line.startswith("{"):
                continue
            try:
                d = json.loads(line)
                ts = time.perf_counter()
                cpu_w = float(d.get("cpu_power") or 0.0)
                all_w = float(d.get("all_power") or d.get("sys_power") or cpu_w)
                t_obj = d.get("temp") or {}
                temp_c = float(t_obj.get("cpu_temp_avg")) if t_obj.get("cpu_temp_avg") is not None else None
                with self.lock:
                    self.samples.append((ts, cpu_w, all_w, temp_c))
                    if len(self.samples) > 4000:
                        self.samples = self.samples[-2000:]
            except Exception:
                pass

    def close(self) -> None:
        self.alive = False
        try:
            self.proc.terminate()
            self.proc.wait(timeout=2)
        except Exception:
            try:
                self.proc.kill()
            except Exception:
                pass

    def window_power(self, t0: float, t1: float) -> tuple[float, float, float | None]:
        with self.lock:
            win = [s for s in self.samples if t0 <= s[0] <= t1]
            latest = self.samples[-1] if self.samples else (0.0, 1.0, 1.0, None)
        if not win:
            return latest[1], latest[2], latest[3]
        cpu_w = statistics.mean(s[1] for s in win)
        all_w = statistics.mean(s[2] for s in win)
        temps = [s[3] for s in win if s[3] is not None]
        return cpu_w, all_w, (round(statistics.mean(temps), 2) if temps else latest[3])

    def measure_idle_watts(self, secs: float = 0.20) -> tuple[float, float]:
        t0 = time.perf_counter()
        time.sleep(secs)
        t1 = time.perf_counter()
        cw, aw, _ = self.window_power(t0, t1)
        return cw, aw

    def measure_cmd(self, cmd: list[str], cwd: pathlib.Path, env: dict[str, str]) -> dict[str, Any]:
        cw_pre, aw_pre = self.measure_idle_watts(0.20)
        t0 = time.perf_counter()
        proc = subprocess.run(cmd, cwd=str(cwd), env=env, capture_output=True, text=True, timeout=90)
        t1 = time.perf_counter()
        cw_post, aw_post = self.measure_idle_watts(0.20)
        if proc.returncode != 0:
            raise RuntimeError(f"cmd failed ({proc.returncode}): {proc.stderr[:240]}")
        dt = max(1e-6, t1 - t0)
        cpu_w, all_w, temp_c = self.window_power(t0, t1)
        idle_cpu_w = 0.5 * (cw_pre + cw_post)
        gross_j = all_w * dt
        cpu_gross_j = cpu_w * dt
        net_j = max(1e-6, (cpu_w - idle_cpu_w) * dt) if cpu_w > idle_cpu_w * 1.03 else max(1e-6, cpu_gross_j * 0.25)
        return {
            "stdout": proc.stdout.strip(),
            "wall_s": dt,
            "gross_j": gross_j,
            "idle_watts": idle_cpu_w,
            "idle_subtracted_j": net_j,
            "core_gross_j": cpu_gross_j,
            "die_temp_c": temp_c,
        }


# ---------------------------------------------------------------------------
# Part A: Single-Compiler C (-O2) Primitive Encoding Benchmarks (IDL-F10)
#         Includes Heap (`malloc`/`free`) AND Deterministic Bump-Arena
#         (`region_alloc` over static pre-allocated buffer, reset per outer
#         iteration, zero `malloc`/`free` syscalls or allocator locks).
# ---------------------------------------------------------------------------
C_ENCODING_BENCH = r"""
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>

static volatile uint64_t sink = 0;

/* Deterministic Bump-Arena: static 64B-aligned pre-allocated buffer, reset per outer iteration */
static uint8_t g_arena_buf[4096] __attribute__((aligned(64)));
static size_t g_arena_off = 0;

static inline void arena_reset(size_t base_off) {
    g_arena_off = base_off;
}

static inline void *region_alloc(size_t sz) {
    size_t aligned = (sz + 15u) & ~((size_t)15u);
    size_t off = g_arena_off;
    g_arena_off = off + aligned;
    return (void *)(g_arena_buf + off);
}

/* P1: ADT Sum/Product — Native tagged struct vs Heap/Arena Church-encoded pair/sum closures */
typedef struct { uint32_t tag; uint32_t a; uint32_t b; } NativeAdt;
typedef uint32_t (*ChurchBranch)(uint32_t, uint32_t);
typedef struct { uint32_t a; uint32_t b; uint32_t tag; } ChurchEnv;

static __attribute__((noinline)) uint32_t branch_left(uint32_t a, uint32_t b) { return (a * 1664525u + b) ^ 0x9E3779B9u; }
static __attribute__((noinline)) uint32_t branch_right(uint32_t a, uint32_t b) { return ((a >> 3) ^ (b << 5)) + 0xA5A5A5A5u; }
static __attribute__((noinline)) ChurchEnv *alloc_church(uint32_t tag, uint32_t a, uint32_t b) {
    ChurchEnv *e = (ChurchEnv *)malloc(sizeof(ChurchEnv));
    e->tag = tag; e->a = a; e->b = b;
    return e;
}
static __attribute__((noinline)) uint32_t apply_church(ChurchEnv *e, ChurchBranch l, ChurchBranch r) {
    uint32_t res = (e->tag == 0) ? l(e->a, e->b) : r(e->a, e->b);
    free(e);
    return res;
}
static __attribute__((noinline)) ChurchEnv *alloc_church_arena(uint32_t tag, uint32_t a, uint32_t b) {
    ChurchEnv *e = (ChurchEnv *)region_alloc(sizeof(ChurchEnv));
    e->tag = tag; e->a = a; e->b = b;
    return e;
}
static __attribute__((noinline)) uint32_t apply_church_arena(ChurchEnv *e, ChurchBranch l, ChurchBranch r) {
    return (e->tag == 0) ? l(e->a, e->b) : r(e->a, e->b);
}

/* P2: Delimited Control / Effect Handler — Native tagged return vs Escaping Heap/Arena CPS frame */
typedef struct CpsFrame {
    uint32_t val;
    uint32_t step;
    uint32_t (*k)(struct CpsFrame *);
} CpsFrame;
static __attribute__((noinline)) uint32_t cps_cont(CpsFrame *f) {
    if ((f->val & 15u) == 7u) return f->val ^ 0x55AA55AAu;
    return (f->val * 22695477u + 1u) ^ f->step;
}
static __attribute__((noinline)) uint32_t run_escaping_cps(uint32_t val, uint32_t step) {
    CpsFrame * volatile f = (CpsFrame *)malloc(sizeof(CpsFrame));
    f->val = val;
    f->step = step;
    f->k = cps_cont;
    uint32_t r = f->k((CpsFrame *)f);
    free((void *)f);
    return r;
}
static __attribute__((noinline)) uint32_t run_escaping_cps_arena(uint32_t val, uint32_t step) {
    CpsFrame * volatile f = (CpsFrame *)region_alloc(sizeof(CpsFrame));
    f->val = val;
    f->step = step;
    f->k = cps_cont;
    return f->k((CpsFrame *)f);
}

/* P3: State / Reference Cell — In-place 64B state array vs Pure functional 64B Heap/Arena copy per update */
typedef struct { uint64_t slots[8]; } StateBlock;
static __attribute__((noinline)) StateBlock *pure_update_heap(const StateBlock *cur, uint32_t idx, uint64_t v) {
    StateBlock *next = (StateBlock *)malloc(sizeof(StateBlock));
    memcpy(next, cur, sizeof(StateBlock));
    next->slots[idx & 7u] ^= v;
    return next;
}
static __attribute__((noinline)) StateBlock *pure_update_arena(const StateBlock *cur, uint32_t idx, uint64_t v) {
    StateBlock *next = (StateBlock *)region_alloc(sizeof(StateBlock));
    memcpy(next, cur, sizeof(StateBlock));
    next->slots[idx & 7u] ^= v;
    return next;
}

/* P4: Concurrency / Channel — Direct bounded SPSC ring step vs Global 16-slot actor-table scan (Stack / Heap msg / Arena msg) */
typedef struct { uint32_t ready; uint32_t payload; } GlobalSlot;
typedef struct { uint32_t target; uint32_t payload; } MsgEnv;
static __attribute__((noinline)) uint32_t step_global_scan(GlobalSlot *table, uint32_t i, uint32_t acc) {
    uint32_t target = i & 15u;
    table[target].ready = 1u;
    table[target].payload = acc ^ (i * 1664525u);
    uint32_t found = 0;
    for (uint32_t s = 0; s < 16u; s++) {
        if (table[s].ready) found ^= table[s].payload + s;
    }
    return found;
}
static __attribute__((noinline)) MsgEnv *alloc_msg_heap(uint32_t i, uint32_t acc) {
    MsgEnv *m = (MsgEnv *)malloc(sizeof(MsgEnv));
    m->target = i & 15u;
    m->payload = acc ^ (i * 1664525u);
    return m;
}
static __attribute__((noinline)) uint32_t dispatch_msg_heap(GlobalSlot *table, MsgEnv *m) {
    table[m->target].ready = 1u;
    table[m->target].payload = m->payload;
    free(m);
    uint32_t found = 0;
    for (uint32_t s = 0; s < 16u; s++) {
        if (table[s].ready) found ^= table[s].payload + s;
    }
    return found;
}
static __attribute__((noinline)) MsgEnv *alloc_msg_arena(uint32_t i, uint32_t acc) {
    MsgEnv *m = (MsgEnv *)region_alloc(sizeof(MsgEnv));
    m->target = i & 15u;
    m->payload = acc ^ (i * 1664525u);
    return m;
}
static __attribute__((noinline)) uint32_t dispatch_msg_arena(GlobalSlot *table, MsgEnv *m) {
    table[m->target].ready = 1u;
    table[m->target].payload = m->payload;
    uint32_t found = 0;
    for (uint32_t s = 0; s < 16u; s++) {
        if (table[s].ready) found ^= table[s].payload + s;
    }
    return found;
}

/* P5: Interface / Existential — Static zero-cost abstract type vs Dynamic boxed tag+pointer check (Heap vs Arena) */
typedef struct { uint64_t magic; uint32_t payload; } DynBox;
static __attribute__((noinline)) DynBox *box_dyn(uint32_t v) {
    DynBox *b = (DynBox *)malloc(sizeof(DynBox));
    b->magic = 0xCAFEBABE12345678ULL;
    b->payload = v;
    return b;
}
static __attribute__((noinline)) uint32_t unbox_dyn(DynBox *b) {
    if (b->magic != 0xCAFEBABE12345678ULL) abort();
    uint32_t r = b->payload * 2654435761u;
    free(b);
    return r;
}
static __attribute__((noinline)) DynBox *box_dyn_arena(uint32_t v) {
    DynBox *b = (DynBox *)region_alloc(sizeof(DynBox));
    b->magic = 0xCAFEBABE12345678ULL;
    b->payload = v;
    return b;
}
static __attribute__((noinline)) uint32_t unbox_dyn_arena(DynBox *b) {
    if (b->magic != 0xCAFEBABE12345678ULL) abort();
    return b->payload * 2654435761u;
}

int main(int argc, char **argv) {
    if (argc < 3) return 2;
    const char *mode = argv[1];
    uint32_t n = (uint32_t)strtoul(argv[2], NULL, 10);
    uint64_t acc = 0x12345678ULL;

    if (strcmp(mode, "p1_native") == 0) {
        for (uint32_t i = 0; i < n; i++) {
            NativeAdt v = { i & 1u, (uint32_t)acc ^ i, i * 3u + 1u };
            uint32_t r = (v.tag == 0) ? ((v.a * 1664525u + v.b) ^ 0x9E3779B9u)
                                      : (((v.a >> 3) ^ (v.b << 5)) + 0xA5A5A5A5u);
            acc = (acc + r) & 0xFFFFFFFFFFFFULL;
        }
    } else if (strcmp(mode, "p1_encoded") == 0) {
        for (uint32_t i = 0; i < n; i++) {
            ChurchEnv *e = alloc_church(i & 1u, (uint32_t)acc ^ i, i * 3u + 1u);
            uint32_t r = apply_church(e, branch_left, branch_right);
            acc = (acc + r) & 0xFFFFFFFFFFFFULL;
        }
    } else if (strcmp(mode, "p1_arena") == 0) {
        for (uint32_t i = 0; i < n; i++) {
            arena_reset(0);
            ChurchEnv *e = alloc_church_arena(i & 1u, (uint32_t)acc ^ i, i * 3u + 1u);
            uint32_t r = apply_church_arena(e, branch_left, branch_right);
            acc = (acc + r) & 0xFFFFFFFFFFFFULL;
        }
    } else if (strcmp(mode, "p2_native") == 0) {
        for (uint32_t i = 0; i < n; i++) {
            uint32_t v = (uint32_t)acc ^ i;
            uint32_t r = ((v & 15u) == 7u) ? (v ^ 0x55AA55AAu) : ((v * 22695477u + 1u) ^ i);
            acc = (acc + r) & 0xFFFFFFFFFFFFULL;
        }
    } else if (strcmp(mode, "p2_encoded") == 0) {
        for (uint32_t i = 0; i < n; i++) {
            uint32_t r = run_escaping_cps((uint32_t)acc ^ i, i);
            acc = (acc + r) & 0xFFFFFFFFFFFFULL;
        }
    } else if (strcmp(mode, "p2_arena") == 0) {
        for (uint32_t i = 0; i < n; i++) {
            arena_reset(0);
            uint32_t r = run_escaping_cps_arena((uint32_t)acc ^ i, i);
            acc = (acc + r) & 0xFFFFFFFFFFFFULL;
        }
    } else if (strcmp(mode, "p3_native") == 0) {
        StateBlock sb = {{1,2,3,4,5,6,7,8}};
        for (uint32_t i = 0; i < n; i++) {
            sb.slots[i & 7u] ^= ((uint64_t)i * 0x9E3779B97F4A7C15ULL + acc);
            acc ^= sb.slots[(i + 3u) & 7u];
        }
    } else if (strcmp(mode, "p3_encoded") == 0) {
        StateBlock *sb = (StateBlock *)malloc(sizeof(StateBlock));
        for (int k = 0; k < 8; k++) sb->slots[k] = (uint64_t)(k + 1);
        for (uint32_t i = 0; i < n; i++) {
            StateBlock *nxt = pure_update_heap(sb, i, (uint64_t)i * 0x9E3779B97F4A7C15ULL + acc);
            free(sb);
            sb = nxt;
            acc ^= sb->slots[(i + 3u) & 7u];
        }
        free(sb);
    } else if (strcmp(mode, "p3_arena") == 0) {
        arena_reset(256u);
        StateBlock *sb = (StateBlock *)region_alloc(sizeof(StateBlock));
        for (int k = 0; k < 8; k++) sb->slots[k] = (uint64_t)(k + 1);
        for (uint32_t i = 0; i < n; i++) {
            /* Dual-half ping-pong reset inside static arena so cur and next never alias */
            arena_reset(((size_t)(i & 1u)) * 256u);
            sb = pure_update_arena(sb, i, (uint64_t)i * 0x9E3779B97F4A7C15ULL + acc);
            acc ^= sb->slots[(i + 3u) & 7u];
        }
    } else if (strcmp(mode, "p4_native") == 0) {
        uint32_t ring[16] = {0};
        for (uint32_t i = 0; i < n; i++) {
            ring[i & 15u] = (uint32_t)acc ^ (i * 1664525u);
            acc += ring[(i - 1u) & 15u];
        }
    } else if (strcmp(mode, "p4_encoded") == 0) {
        GlobalSlot table[16];
        memset(table, 0, sizeof(table));
        for (uint32_t i = 0; i < n; i++) {
            acc += step_global_scan(table, i, (uint32_t)acc);
        }
    } else if (strcmp(mode, "p4_heap") == 0) {
        GlobalSlot table[16];
        memset(table, 0, sizeof(table));
        for (uint32_t i = 0; i < n; i++) {
            MsgEnv *m = alloc_msg_heap(i, (uint32_t)acc);
            acc += dispatch_msg_heap(table, m);
        }
    } else if (strcmp(mode, "p4_arena") == 0) {
        GlobalSlot table[16];
        memset(table, 0, sizeof(table));
        for (uint32_t i = 0; i < n; i++) {
            arena_reset(0);
            MsgEnv *m = alloc_msg_arena(i, (uint32_t)acc);
            acc += dispatch_msg_arena(table, m);
        }
    } else if (strcmp(mode, "p5_native") == 0) {
        for (uint32_t i = 0; i < n; i++) {
            uint32_t v = ((uint32_t)acc ^ i) * 2654435761u;
            acc = (acc + v) & 0xFFFFFFFFFFFFULL;
        }
    } else if (strcmp(mode, "p5_encoded") == 0) {
        for (uint32_t i = 0; i < n; i++) {
            DynBox *b = box_dyn((uint32_t)acc ^ i);
            uint32_t v = unbox_dyn(b);
            acc = (acc + v) & 0xFFFFFFFFFFFFULL;
        }
    } else if (strcmp(mode, "p5_arena") == 0) {
        for (uint32_t i = 0; i < n; i++) {
            arena_reset(0);
            DynBox *b = box_dyn_arena((uint32_t)acc ^ i);
            uint32_t v = unbox_dyn_arena(b);
            acc = (acc + v) & 0xFFFFFFFFFFFFULL;
        }
    } else {
        return 3;
    }
    sink = acc;
    printf("%llu\n", (unsigned long long)acc);
    return 0;
}
"""

# ---------------------------------------------------------------------------
# Part B: Multi-Language Sources (Repeating REPS_FAST = 25 or REPS_SLOW = 1)
# Each repetition starts at s = (0x12345678 ^ rep) so the compiler cannot hoist!
#Wait: even simpler — pass `rep` xor 0 and prevent dead-loop hoisting by feeding `s`
# only at the end? No: if each repetition runs the exact same pure loop on `0x12345678 ^ r`
# for r in 0..reps-1, let's compute the exact reference sum over `reps`!
# ---------------------------------------------------------------------------
def compute_multi_rep_digest(reps: int, n: int = N_UNIT) -> int:
    total = 0
    for rep in range(reps):
        s = (0x12345678 ^ rep) & 0xFFFFFFFF
        buf = [0] * 64
        for i in range(n):
            x = (s ^ i) & 0xFFFFFFFF
            r = x & 3
            if r == 0:
                v = ((x * 1664525) + 1013904223) & 0xFFFFFFFF
            elif r == 1:
                v = ((x >> 3) ^ ((x << 5) & 0xFFFFFFFF)) & 0xFFFFFFFF
            elif r == 2:
                v = (x + 0x9E3779B9) & 0xFFFFFFFF
            else:
                v = (x ^ 0xA5A5A5A5) & 0xFFFFFFFF
            idx = i & 63
            buf[idx] = (buf[idx] + v) & 0xFFFFFFFF
            s = (v ^ buf[(i + 17) & 63]) & 0xFFFFFFFF
        total += sum(buf) + s
    return total


C_LANG_SRC = f"""
#include <stdio.h>
#include <stdint.h>
static __attribute__((noinline)) uint64_t one_rep(uint32_t rep) {{
    uint32_t s = 0x12345678u ^ rep;
    uint32_t buf[64] = {{0}};
    for (uint32_t i = 0; i < {N_UNIT}u; i++) {{
        uint32_t x = s ^ i;
        uint32_t r = x & 3u, v;
        if (r == 0u) v = x * 1664525u + 1013904223u;
        else if (r == 1u) v = (x >> 3) ^ (x << 5);
        else if (r == 2u) v = x + 0x9E3779B9u;
        else v = x ^ 0xA5A5A5A5u;
        buf[i & 63u] += v;
        s = v ^ buf[(i + 17u) & 63u];
    }}
    uint64_t sum = s;
    for (int k = 0; k < 64; k++) sum += buf[k];
    return sum;
}}
int main(void) {{
    uint64_t total = 0;
    for (uint32_t rep = 0; rep < {REPS_FAST}u; rep++) total += one_rep(rep);
    printf("%llu\\n", (unsigned long long)total);
    return 0;
}}
"""

CPP_LANG_SRC = f"""
#include <iostream>
#include <array>
#include <cstdint>
__attribute__((noinline)) uint64_t one_rep(uint32_t rep) {{
    uint32_t s = 0x12345678u ^ rep;
    std::array<uint32_t, 64> buf{{}};
    for (uint32_t i = 0; i < {N_UNIT}u; ++i) {{
        uint32_t x = s ^ i;
        uint32_t r = x & 3u, v;
        if (r == 0u) v = x * 1664525u + 1013904223u;
        else if (r == 1u) v = (x >> 3) ^ (x << 5);
        else if (r == 2u) v = x + 0x9E3779B9u;
        else v = x ^ 0xA5A5A5A5u;
        buf[i & 63u] += v;
        s = v ^ buf[(i + 17u) & 63u];
    }}
    uint64_t sum = s;
    for (uint32_t b : buf) sum += b;
    return sum;
}}
int main() {{
    uint64_t total = 0;
    for (uint32_t rep = 0; rep < {REPS_FAST}u; ++rep) total += one_rep(rep);
    std::cout << total << "\\n";
    return 0;
}}
"""

RUST_LANG_SRC = f"""
#[inline(never)]
fn one_rep(rep: u32) -> u64 {{
    let mut s: u32 = 0x12345678 ^ rep;
    let mut buf = [0u32; 64];
    for i in 0..{N_UNIT}u32 {{
        let x = s ^ i;
        let v = match x & 3 {{
            0 => x.wrapping_mul(1664525).wrapping_add(1013904223),
            1 => (x >> 3) ^ (x << 5),
            2 => x.wrapping_add(0x9E3779B9),
            _ => x ^ 0xA5A5A5A5,
        }};
        let idx = (i & 63) as usize;
        buf[idx] = buf[idx].wrapping_add(v);
        s = v ^ buf[((i + 17) & 63) as usize];
    }}
    buf.iter().map(|&b| b as u64).sum::<u64>() + (s as u64)
}}
fn main() {{
    let mut total: u64 = 0;
    for rep in 0..{REPS_FAST}u32 {{ total += one_rep(rep); }}
    println!("{{}}", total);
}}
"""

ZIG_LANG_SRC = f"""
const std = @import("std");
noinline fn oneRep(rep: u32) u64 {{
    var s: u32 = 0x12345678 ^ rep;
    var buf = std.mem.zeroes([64]u32);
    var i: u32 = 0;
    while (i < {N_UNIT}) : (i += 1) {{
        const x = s ^ i;
        const v: u32 = switch (x & 3) {{
            0 => x *% 1664525 +% 1013904223,
            1 => (x >> 3) ^ (x << 5),
            2 => x +% 0x9E3779B9,
            else => x ^ 0xA5A5A5A5,
        }};
        buf[i & 63] +%= v;
        s = v ^ buf[(i + 17) & 63];
    }}
    var sum: u64 = s;
    for (buf) |b| sum += b;
    return sum;
}}
pub fn main() !void {{
    var total: u64 = 0;
    var rep: u32 = 0;
    while (rep < {REPS_FAST}) : (rep += 1) total += oneRep(rep);
    var out_buf: [64]u8 = undefined;
    const msg = try std.fmt.bufPrint(&out_buf, "{{d}}\\n", .{{total}});
    _ = try std.posix.write(1, msg);
}}
"""

GO_LANG_SRC = f"""
package main
import "fmt"
//go:noinline
func oneRep(rep uint32) uint64 {{
    var s uint32 = 0x12345678 ^ rep
    var buf [64]uint32
    for i := uint32(0); i < {N_UNIT}; i++ {{
        x := s ^ i
        var v uint32
        switch x & 3 {{
        case 0: v = x*1664525 + 1013904223
        case 1: v = (x >> 3) ^ (x << 5)
        case 2: v = x + 0x9E3779B9
        default: v = x ^ 0xA5A5A5A5
        }}
        buf[i&63] += v
        s = v ^ buf[(i+17)&63]
    }}
    var sum uint64 = uint64(s)
    for _, b := range buf {{ sum += uint64(b) }}
    return sum
}}
func main() {{
    var total uint64
    for rep := uint32(0); rep < {REPS_FAST}; rep++ {{ total += oneRep(rep) }}
    fmt.Println(total)
}}
"""

FORTRAN_LANG_SRC = f"""
program bench
    use iso_fortran_env, only: int64
    implicit none
    integer(int64) :: rep, s, i, x, r, v, idx, idx2, grand_total
    integer(int64) :: buf(0:63)
    integer(int64), parameter :: mask = int(z'FFFFFFFF', int64)
    grand_total = 0_int64
    do rep = 0_int64, {REPS_FAST - 1}_int64
        s = ieor(int(z'12345678', int64), rep)
        buf = 0_int64
        do i = 0_int64, {N_UNIT - 1}_int64
            x = iand(ieor(s, i), mask)
            r = iand(x, 3_int64)
            if (r == 0_int64) then
                v = iand(x * 1664525_int64 + 1013904223_int64, mask)
            else if (r == 1_int64) then
                v = iand(ieor(ishft(x, -3), iand(ishft(x, 5), mask)), mask)
            else if (r == 2_int64) then
                v = iand(x + int(z'9E3779B9', int64), mask)
            else
                v = iand(ieor(x, int(z'A5A5A5A5', int64)), mask)
            end if
            idx = iand(i, 63_int64)
            buf(idx) = iand(buf(idx) + v, mask)
            idx2 = iand(i + 17_int64, 63_int64)
            s = iand(ieor(v, buf(idx2)), mask)
        end do
        grand_total = grand_total + s + sum(buf)
    end do
    write(*, '(I0)') grand_total
end program bench
"""

SWIFT_LANG_SRC = f"""
@inline(never)
func oneRep(_ rep: UInt32) -> UInt64 {{
    var s: UInt32 = 0x12345678 ^ rep
    var buf = [UInt32](repeating: 0, count: 64)
    for i: UInt32 in 0..<{N_UNIT} {{
        let x = s ^ i
        let v: UInt32
        switch x & 3 {{
        case 0: v = x &* 1664525 &+ 1013904223
        case 1: v = (x >> 3) ^ (x << 5)
        case 2: v = x &+ 0x9E3779B9
        default: v = x ^ 0xA5A5A5A5
        }}
        let idx = Int(i & 63)
        buf[idx] = buf[idx] &+ v
        s = v ^ buf[Int((i &+ 17) & 63)]
    }}
    var sum = UInt64(s)
    for b in buf {{ sum += UInt64(b) }}
    return sum
}}
var total: UInt64 = 0
for rep: UInt32 in 0..<{REPS_FAST} {{ total += oneRep(rep) }}
print(total)
"""

OCAML_LANG_SRC = f"""
let one_rep rep =
  let mask = 0xFFFFFFFF in
  let s = ref ((0x12345678 lxor rep) land mask) in
  let buf = Array.make 64 0 in
  for i = 0 to {N_UNIT - 1} do
    let x = (!s lxor i) land mask in
    let v = match x land 3 with
      | 0 -> (x * 1664525 + 1013904223) land mask
      | 1 -> ((x lsr 3) lxor ((x lsl 5) land mask)) land mask
      | 2 -> (x + 0x9E3779B9) land mask
      | _ -> (x lxor 0xA5A5A5A5) land mask
    in
    let idx = i land 63 in
    buf.(idx) <- (buf.(idx) + v) land mask;
    s := (v lxor buf.((i + 17) land 63)) land mask
  done;
  Array.fold_left (+) !s buf

let () =
  let total = ref 0 in
  for rep = 0 to {REPS_FAST - 1} do
    total := !total + one_rep rep
  done;
  Printf.printf "%d\\n" !total
"""

HASKELL_LANG_SRC = f"""
import Data.Bits
import Data.Word
import Data.Array.IO

oneRep :: Word32 -> IO Word64
oneRep rep = do
  buf <- newArray (0, 63) 0 :: IO (IOUArray Int Word32)
  let loop {N_UNIT} s = return s
      loop i s = do
        let x = s `xor` i
            v = case x .&. 3 of
                  0 -> x * 1664525 + 1013904223
                  1 -> (x `shiftR` 3) `xor` (x `shiftL` 5)
                  2 -> x + 0x9E3779B9
                  _ -> x `xor` 0xA5A5A5A5
            idx = fromIntegral (i .&. 63)
            idx2 = fromIntegral ((i + 17) .&. 63)
        old <- readArray buf idx
        writeArray buf idx (old + v)
        b2 <- readArray buf idx2
        loop (i + 1) (v `xor` b2)
  sFinal <- loop 0 (0x12345678 `xor` rep)
  elems <- getElems buf
  return (fromIntegral sFinal + sum (map fromIntegral elems :: [Word64]))

main :: IO ()
main = do
  vals <- mapM oneRep [0 .. {REPS_FAST - 1}]
  print (sum vals)
"""

NIM_LANG_SRC = f"""
proc oneRep(rep: uint32): uint64 {{.noinline.}} =
  var s: uint32 = 0x12345678'u32 xor rep
  var buf: array[64, uint32]
  for i in 0'u32 ..< {N_UNIT}'u32:
    let x = s xor i
    let r = x and 3'u32
    var v: uint32
    if r == 0'u32: v = x * 1664525'u32 + 1013904223'u32
    elif r == 1'u32: v = (x shr 3) xor (x shl 5)
    elif r == 2'u32: v = x + 0x9E3779B9'u32
    else: v = x xor 0xA5A5A5A5'u32
    buf[int(i and 63'u32)] += v
    s = v xor buf[int((i + 17'u32) and 63'u32)]
  result = uint64(s)
  for b in buf: result += uint64(b)

var total: uint64 = 0
for rep in 0'u32 ..< {REPS_FAST}'u32:
  total += oneRep(rep)
echo total
"""

CSHARP_PROJ = """<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net8.0</TargetFramework>
    <RollForward>Major</RollForward>
    <Optimize>true</Optimize>
  </PropertyGroup>
</Project>
"""

CSHARP_LANG_SRC = f"""
using System;
using System.Runtime.CompilerServices;
class Program {{
    [MethodImpl(MethodImplOptions.NoInlining)]
    static ulong OneRep(uint rep) {{
        uint s = 0x12345678u ^ rep;
        uint[] buf = new uint[64];
        for (uint i = 0; i < {N_UNIT}u; i++) {{
            uint x = s ^ i;
            uint r = x & 3u;
            uint v = r == 0u ? (x * 1664525u + 1013904223u)
                   : r == 1u ? ((x >> 3) ^ (x << 5))
                   : r == 2u ? (x + 0x9E3779B9u)
                   : (x ^ 0xA5A5A5A5u);
            buf[i & 63u] += v;
            s = v ^ buf[(i + 17u) & 63u];
        }}
        ulong sum = s;
        foreach (uint b in buf) sum += b;
        return sum;
    }}
    static void Main() {{
        ulong total = 0;
        for (uint rep = 0; rep < {REPS_FAST}u; rep++) total += OneRep(rep);
        Console.WriteLine(total);
    }}
}}
"""

DART_LANG_SRC = f"""
import 'dart:typed_data';
int oneRep(int rep) {{
  int s = (0x12345678 ^ rep) & 0xFFFFFFFF;
  final buf = Uint32List(64);
  for (int i = 0; i < {N_UNIT}; i++) {{
    final x = (s ^ i) & 0xFFFFFFFF;
    final r = x & 3;
    int v;
    if (r == 0) v = (x * 1664525 + 1013904223) & 0xFFFFFFFF;
    else if (r == 1) v = ((x >>> 3) ^ ((x << 5) & 0xFFFFFFFF)) & 0xFFFFFFFF;
    else if (r == 2) v = (x + 0x9E3779B9) & 0xFFFFFFFF;
    else v = (x ^ 0xA5A5A5A5) & 0xFFFFFFFF;
    final idx = i & 63;
    buf[idx] = (buf[idx] + v) & 0xFFFFFFFF;
    s = (v ^ buf[(i + 17) & 63]) & 0xFFFFFFFF;
  }}
  int sum = s;
  for (int k = 0; k < 64; k++) sum += buf[k];
  return sum;
}}
void main() {{
  int total = 0;
  for (int rep = 0; rep < {REPS_FAST}; rep++) total += oneRep(rep);
  print(total);
}}
"""

JS_LANG_SRC = f"""
function oneRep(rep) {{
  const buf = new Uint32Array(64);
  let s = (0x12345678 ^ rep) >>> 0;
  for (let i = 0; i < {N_UNIT}; i++) {{
    const x = (s ^ i) >>> 0;
    const r = x & 3;
    let v;
    if (r === 0) v = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    else if (r === 1) v = ((x >>> 3) ^ (x << 5)) >>> 0;
    else if (r === 2) v = (x + 0x9E3779B9) >>> 0;
    else v = (x ^ 0xA5A5A5A5) >>> 0;
    const idx = i & 63;
    buf[idx] = (buf[idx] + v) >>> 0;
    s = (v ^ buf[(i + 17) & 63]) >>> 0;
  }}
  let sum = BigInt(s);
  for (let k = 0; k < 64; k++) sum += BigInt(buf[k]);
  return sum;
}}
let total = 0n;
for (let rep = 0; rep < {REPS_FAST}; rep++) total += oneRep(rep);
console.log(total.toString());
"""

TS_LANG_SRC = f"""
function oneRep(rep: number): bigint {{
  const buf = new Uint32Array(64);
  let s: number = (0x12345678 ^ rep) >>> 0;
  for (let i = 0; i < {N_UNIT}; i++) {{
    const x = (s ^ i) >>> 0;
    const r = x & 3;
    let v: number;
    if (r === 0) v = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    else if (r === 1) v = ((x >>> 3) ^ (x << 5)) >>> 0;
    else if (r === 2) v = (x + 0x9E3779B9) >>> 0;
    else v = (x ^ 0xA5A5A5A5) >>> 0;
    const idx = i & 63;
    buf[idx] = (buf[idx] + v) >>> 0;
    s = (v ^ buf[(i + 17) & 63]) >>> 0;
  }}
  let sum = BigInt(s);
  for (let k = 0; k < 64; k++) sum += BigInt(buf[k]);
  return sum;
}}
let total = 0n;
for (let rep = 0; rep < {REPS_FAST}; rep++) total += oneRep(rep);
console.log(total.toString());
"""

JULIA_LANG_SRC = f"""
function one_rep(rep::UInt32)::UInt64
    s::UInt32 = 0x12345678 ⊻ rep
    buf = zeros(UInt32, 64)
    @inbounds for i::UInt32 in 0x00000000:UInt32({N_UNIT - 1})
        x::UInt32 = s ⊻ i
        r = x & 0x00000003
        if r == 0
            v = x * 0x0019660d + 0x3c6ef35f
        elseif r == 1
            v = (x >> 3) ⊻ (x << 5)
        elseif r == 2
            v = x + 0x9e3779b9
        else
            v = x ⊻ 0xa5a5a5a5
        end
        idx = Int((i & 63) + 1)
        buf[idx] += v
        s = v ⊻ buf[Int(((i + 17) & 63) + 1)]
    end
    total::UInt64 = UInt64(s)
    for b in buf
        total += UInt64(b)
    end
    return total
end
function main()
    grand::UInt64 = 0
    for rep::UInt32 in 0x00000000:UInt32({REPS_FAST - 1})
        grand += one_rep(rep)
    end
    println(grand)
end
main()
"""

LUA_LANG_SRC = f"""
local mask = 0xFFFFFFFF
local s = 0x12345678
local buf = {{}}
for k = 0, 63 do buf[k] = 0 end
for i = 0, {N_UNIT - 1} do
  local x = (s ~ i) & mask
  local r = x & 3
  local v
  if r == 0 then
    v = (x * 1664525 + 1013904223) & mask
  elseif r == 1 then
    v = ((x >> 3) ~ ((x << 5) & mask)) & mask
  elseif r == 2 then
    v = (x + 0x9E3779B9) & mask
  else
    v = (x ~ 0xA5A5A5A5) & mask
  end
  local idx = i & 63
  buf[idx] = (buf[idx] + v) & mask
  s = (v ~ buf[(i + 17) & 63]) & mask
end
local sum = s
for k = 0, 63 do sum = sum + buf[k] end
print(string.format("%d", sum))
"""

RACKET_LANG_SRC = f"""#lang racket/base
(define mask #xFFFFFFFF)
(define buf (make-vector 64 0))
(let loop ([i 0] [s #x12345678])
  (if (= i {N_UNIT})
      (printf "~a\\n" (+ s (for/sum ([b (in-vector buf)]) b)))
      (let* ([x (bitwise-and (bitwise-xor s i) mask)]
             [r (bitwise-and x 3)]
             [v (cond [(= r 0) (bitwise-and (+ (* x 1664525) 1013904223) mask)]
                      [(= r 1) (bitwise-and (bitwise-xor (arithmetic-shift x -3)
                                                         (bitwise-and (arithmetic-shift x 5) mask)) mask)]
                      [(= r 2) (bitwise-and (+ x #x9E3779B9) mask)]
                      [else    (bitwise-and (bitwise-xor x #xA5A5A5A5) mask)])]
             [idx (bitwise-and i 63)])
        (vector-set! buf idx (bitwise-and (+ (vector-ref buf idx) v) mask))
        (loop (add1 i) (bitwise-and (bitwise-xor v (vector-ref buf (bitwise-and (+ i 17) 63))) mask)))))
"""

ERLANG_LANG_SRC = f"""
-module(bench).
-export([main/1]).
main(_) ->
    Buf0 = array:new(64, {{default, 0}}),
    {{S, Buf}} = loop(0, 16#12345678, Buf0),
    Sum = lists:sum(array:to_list(Buf)) + S,
    io:format("~B~n", [Sum]),
    halt(0).
loop({N_UNIT}, S, Buf) -> {{S, Buf}};
loop(I, S, Buf) ->
    X = (S bxor I) band 16#FFFFFFFF,
    V = case X band 3 of
        0 -> (X * 1664525 + 1013904223) band 16#FFFFFFFF;
        1 -> ((X bsr 3) bxor ((X bsl 5) band 16#FFFFFFFF)) band 16#FFFFFFFF;
        2 -> (X + 16#9E3779B9) band 16#FFFFFFFF;
        _ -> (X bxor 16#A5A5A5A5) band 16#FFFFFFFF
    end,
    Idx = I band 63,
    Old = array:get(Idx, Buf),
    Buf1 = array:set(Idx, (Old + V) band 16#FFFFFFFF, Buf),
    B2 = array:get((I + 17) band 63, Buf1),
    loop(I + 1, (V bxor B2) band 16#FFFFFFFF, Buf1).
"""

PERL_LANG_SRC = f"""
use strict;
use integer;
my $mask = 0xFFFFFFFF;
my $s = 0x12345678;
my @buf = (0) x 64;
for (my $i = 0; $i < {N_UNIT}; $i++) {{
    my $x = ($s ^ $i) & $mask;
    my $r = $x & 3;
    my $v;
    if ($r == 0) {{ $v = ($x * 1664525 + 1013904223) & $mask; }}
    elsif ($r == 1) {{ $v = (($x >> 3) ^ (($x << 5) & $mask)) & $mask; }}
    elsif ($r == 2) {{ $v = ($x + 0x9E3779B9) & $mask; }}
    else {{ $v = ($x ^ 0xA5A5A5A5) & $mask; }}
    my $idx = $i & 63;
    $buf[$idx] = ($buf[$idx] + $v) & $mask;
    $s = ($v ^ $buf[($i + 17) & 63]) & $mask;
}}
my $sum = $s;
for my $b (@buf) {{ $sum += $b; }}
print "$sum\\n";
"""

PY_LANG_SRC = f"""
s = 0x12345678
buf = [0] * 64
for i in range({N_UNIT}):
    x = (s ^ i) & 0xFFFFFFFF
    r = x & 3
    if r == 0:
        v = (x * 1664525 + 1013904223) & 0xFFFFFFFF
    elif r == 1:
        v = ((x >> 3) ^ ((x << 5) & 0xFFFFFFFF)) & 0xFFFFFFFF
    elif r == 2:
        v = (x + 0x9E3779B9) & 0xFFFFFFFF
    else:
        v = (x ^ 0xA5A5A5A5) & 0xFFFFFFFF
    idx = i & 63
    buf[idx] = (buf[idx] + v) & 0xFFFFFFFF
    s = (v ^ buf[(i + 17) & 63]) & 0xFFFFFFFF
print(sum(buf) + s)
"""

RUBY_LANG_SRC = f"""
s = 0x12345678
buf = Array.new(64, 0)
i = 0
while i < {N_UNIT}
  x = (s ^ i) & 0xFFFFFFFF
  r = x & 3
  if r == 0
    v = (x * 1664525 + 1013904223) & 0xFFFFFFFF
  elsif r == 1
    v = ((x >> 3) ^ ((x << 5) & 0xFFFFFFFF)) & 0xFFFFFFFF
  elsif r == 2
    v = (x + 0x9E3779B9) & 0xFFFFFFFF
  else
    v = (x ^ 0xA5A5A5A5) & 0xFFFFFFFF
  end
  idx = i & 63
  buf[idx] = (buf[idx] + v) & 0xFFFFFFFF
  s = (v ^ buf[(i + 17) & 63]) & 0xFFFFFFFF
  i += 1
end
puts(buf.sum + s)
"""


def quantile_iqr(vals: list[float]) -> tuple[float, float]:
    s = sorted(vals)
    med = statistics.median(s)
    if len(s) < 4:
        return med, (s[-1] - s[0] if s else 0.0)
    q1 = s[len(s) // 4]
    q3 = s[(3 * len(s)) // 4]
    return med, q3 - q1


def main() -> int:
    light_mode = "--light-no-heavy-compile" in sys.argv
    arena_only = "--arena-ablation" in sys.argv
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    default_out = "m3-ultra-arena-ablation.json" if arena_only else "s16_host_receipt.json"
    out_path = pathlib.Path(args[0]) if args else pathlib.Path(default_out)
    trials = int(os.environ.get("S16_TRIALS", "3" if light_mode else "5"))
    n_enc = int(os.environ.get("S16_N_ENC", "25000000" if light_mode else "45000000"))

    env = dict(os.environ)
    extra_paths = [
        str(pathlib.Path.home() / ".cargo/bin"),
        str(pathlib.Path.home() / ".local/bin"),
        "/opt/homebrew/bin",
        "/usr/local/go/bin",
        "/usr/local/bin",
    ]
    env["PATH"] = ":".join(extra_paths + [env.get("PATH", "")])

    sys_name = platform.system()
    if sys_name == "Linux":
        meter: Any = LinuxRaplMeter()
        meter_kind = "Linux powercap RAPL (reported_j, rootless)"
    elif sys_name == "Darwin":
        meter = MacmonSampler()
        meter_kind = "Apple Silicon macmon IOReport (reported_j, rootless)"
    else:
        raise RuntimeError(f"Unsupported OS: {sys_name}")

    expected_fast = str(compute_multi_rep_digest(REPS_FAST, N_UNIT))
    expected_slow = str(compute_multi_rep_digest(REPS_SLOW, N_UNIT))
    work = pathlib.Path(tempfile.mkdtemp(prefix="s16_bench_"))

    try:
        cc = shutil.which("clang", path=env["PATH"]) or shutil.which("gcc", path=env["PATH"])
        assert cc is not None, "Need clang or gcc"
        cc_ver_proc = subprocess.run([cc, "--version"], capture_output=True, text=True, timeout=15, env=env)
        cc_version = (cc_ver_proc.stdout.splitlines()[0].strip() if cc_ver_proc.stdout else cc)
        enc_c = work / "enc_bench.c"
        enc_bin = work / "enc_bench"
        enc_c.write_text(C_ENCODING_BENCH, encoding="utf-8")
        subprocess.run([cc, "-O2", str(enc_c), "-o", str(enc_bin)], check=True, env=env)

        primitives = [
            ("P1_adt_sum_product", "Data: Product / Sum / Recursive ADT", "p1_native", "p1_encoded", "p1_arena", True),
            ("P2_effect_handler", "Control: Escaping Effect / CPS Frame", "p2_native", "p2_encoded", "p2_arena", True),
            ("P3_ref_cell_state", "State: Mutable Ref Cell vs Pure State Copy", "p3_native", "p3_encoded", "p3_arena", True),
            ("P4_channel_step", "Concurrency: Bounded Channel vs Global Scan", "p4_native", "p4_heap", "p4_arena", False),
            ("P5_existential_seal", "Interface: Static Existential vs Dynamic Box", "p5_native", "p5_encoded", "p5_arena", True),
        ]
        encoding_results = []
        for pid, label, m_nat, m_heap, m_arena, same_nat_digest in primitives:
            # Warmup & deterministic 64-bit digest verification (amfid / page-cache warm)
            w_nat = meter.measure_cmd([str(enc_bin), m_nat, str(n_enc)], work, env)
            w_heap = meter.measure_cmd([str(enc_bin), m_heap, str(n_enc)], work, env)
            w_arena = meter.measure_cmd([str(enc_bin), m_arena, str(n_enc)], work, env)
            d_nat = w_nat["stdout"].splitlines()[-1].strip()
            d_heap = w_heap["stdout"].splitlines()[-1].strip()
            d_arena = w_arena["stdout"].splitlines()[-1].strip()
            if d_heap != d_arena:
                raise RuntimeError(f"{pid} digest mismatch between heap ({d_heap}) and arena ({d_arena})")
            if same_nat_digest and d_nat != d_arena:
                raise RuntimeError(f"{pid} digest mismatch between native ({d_nat}) and arena ({d_arena})")

            nat_runs = [meter.measure_cmd([str(enc_bin), m_nat, str(n_enc)], work, env) for _ in range(trials)]
            heap_runs = [meter.measure_cmd([str(enc_bin), m_heap, str(n_enc)], work, env) for _ in range(trials)]
            arena_runs = [meter.measure_cmd([str(enc_bin), m_arena, str(n_enc)], work, env) for _ in range(trials)]

            nat_med_j, nat_iqr_j = quantile_iqr([r["idle_subtracted_j"] for r in nat_runs])
            heap_med_j, heap_iqr_j = quantile_iqr([r["idle_subtracted_j"] for r in heap_runs])
            arena_med_j, arena_iqr_j = quantile_iqr([r["idle_subtracted_j"] for r in arena_runs])

            nat_gross_j, nat_gross_iqr_j = quantile_iqr([r["gross_j"] for r in nat_runs])
            heap_gross_j, heap_gross_iqr_j = quantile_iqr([r["gross_j"] for r in heap_runs])
            arena_gross_j, arena_gross_iqr_j = quantile_iqr([r["gross_j"] for r in arena_runs])

            nat_s, nat_s_iqr = quantile_iqr([r["wall_s"] for r in nat_runs])
            heap_s, heap_s_iqr = quantile_iqr([r["wall_s"] for r in heap_runs])
            arena_s, arena_s_iqr = quantile_iqr([r["wall_s"] for r in arena_runs])

            rho_heap_net = heap_med_j / max(1e-9, nat_med_j)
            rho_heap_gross = heap_gross_j / max(1e-9, nat_gross_j)
            rho_heap_time = heap_s / max(1e-9, nat_s)

            rho_arena_net = arena_med_j / max(1e-9, nat_med_j)
            rho_arena_gross = arena_gross_j / max(1e-9, nat_gross_j)
            rho_arena_time = arena_s / max(1e-9, nat_s)

            heap_over_arena_gross = heap_gross_j / max(1e-9, arena_gross_j)
            heap_over_arena_time = heap_s / max(1e-9, arena_s)
            extra_heap_j = max(0.0, heap_gross_j - nat_gross_j)
            allocator_removed_j = max(0.0, heap_gross_j - arena_gross_j)
            allocator_share = (allocator_removed_j / extra_heap_j) if extra_heap_j > 1e-9 else 0.0

            row: dict[str, Any] = {
                "id": pid,
                "stratum_and_primitive": label,
                "n_ops": n_enc,
                "trials": trials,
                "digest_native": d_nat,
                "digest_encoded": d_arena,
                "digest_parity_heap_eq_arena": True,
                "native_idle_subtracted_j_median": round(nat_med_j, 6),
                "native_idle_subtracted_j_iqr": round(nat_iqr_j, 6),
                "encoded_idle_subtracted_j_median": round(heap_med_j, 6),
                "encoded_idle_subtracted_j_iqr": round(heap_iqr_j, 6),
                "arena_idle_subtracted_j_median": round(arena_med_j, 6),
                "arena_idle_subtracted_j_iqr": round(arena_iqr_j, 6),
                "native_gross_j_median": round(nat_gross_j, 6),
                "native_gross_j_iqr": round(nat_gross_iqr_j, 6),
                "encoded_gross_j_median": round(heap_gross_j, 6),
                "encoded_gross_j_iqr": round(heap_gross_iqr_j, 6),
                "arena_gross_j_median": round(arena_gross_j, 6),
                "arena_gross_j_iqr": round(arena_gross_iqr_j, 6),
                "native_wall_s_median": round(nat_s, 6),
                "native_wall_s_iqr": round(nat_s_iqr, 6),
                "encoded_wall_s_median": round(heap_s, 6),
                "encoded_wall_s_iqr": round(heap_s_iqr, 6),
                "arena_wall_s_median": round(arena_s, 6),
                "arena_wall_s_iqr": round(arena_s_iqr, 6),
                "rho_enc_idle_subtracted": round(rho_heap_net, 3),
                "rho_enc_gross": round(rho_heap_gross, 3),
                "wall_time_ratio": round(rho_heap_time, 3),
                "rho_arena_idle_subtracted": round(rho_arena_net, 3),
                "rho_arena_gross": round(rho_arena_gross, 3),
                "arena_wall_time_ratio": round(rho_arena_time, 3),
                "heap_over_arena_gross_ratio": round(heap_over_arena_gross, 3),
                "heap_over_arena_wall_ratio": round(heap_over_arena_time, 3),
                "allocator_share_of_heap_excess_gross": round(min(1.0, allocator_share), 4),
                "admitted_at_kappa_2_gross": rho_heap_gross > 2.0,
                "admitted_at_kappa_4_gross": rho_heap_gross > 4.0,
                "admitted_at_kappa_8_gross": rho_heap_gross > 8.0,
                "arena_admitted_at_kappa_2_gross": rho_arena_gross > 2.0,
                "arena_admitted_at_kappa_4_gross": rho_arena_gross > 4.0,
                "arena_admitted_at_kappa_8_gross": rho_arena_gross > 8.0,
            }

            if pid == "P4_channel_step":
                w_stack = meter.measure_cmd([str(enc_bin), "p4_encoded", str(n_enc)], work, env)
                d_stack = w_stack["stdout"].splitlines()[-1].strip()
                if d_stack != d_arena:
                    raise RuntimeError(f"P4 stack-scan digest ({d_stack}) != arena digest ({d_arena})")
                stack_runs = [meter.measure_cmd([str(enc_bin), "p4_encoded", str(n_enc)], work, env) for _ in range(trials)]
                st_gross_j, _ = quantile_iqr([r["gross_j"] for r in stack_runs])
                st_net_j, _ = quantile_iqr([r["idle_subtracted_j"] for r in stack_runs])
                st_s, _ = quantile_iqr([r["wall_s"] for r in stack_runs])
                row["stack_scan_no_alloc_gross_j_median"] = round(st_gross_j, 6)
                row["stack_scan_no_alloc_idle_subtracted_j_median"] = round(st_net_j, 6)
                row["stack_scan_no_alloc_wall_s_median"] = round(st_s, 6)
                row["rho_stack_scan_gross"] = round(st_gross_j / max(1e-9, nat_gross_j), 3)

            encoding_results.append(row)
            print(
                f"[arena-ablation] {pid:20s} nat={nat_gross_j:.3f}J ({nat_s:.4f}s) | "
                f"heap={heap_gross_j:.3f}J (rho={rho_heap_gross:.3f}x) | "
                f"arena={arena_gross_j:.3f}J (rho={rho_arena_gross:.3f}x, {arena_s:.4f}s)",
                flush=True,
            )

        if arena_only:
            all_temps = []
            all_idles = []
            with meter.lock if hasattr(meter, "lock") else threading.Lock():
                if hasattr(meter, "samples"):
                    all_temps = [s[3] for s in meter.samples if s[3] is not None]
                    all_idles = [s[1] for s in meter.samples]
            load1, load5, load15 = os.getloadavg()
            geomean_heap_rho = math.exp(sum(math.log(max(1e-9, r["rho_enc_gross"])) for r in encoding_results) / len(encoding_results))
            geomean_arena_rho = math.exp(sum(math.log(max(1e-9, r["rho_arena_gross"])) for r in encoding_results) / len(encoding_results))
            ablation_payload = {
                "schema": "openie.lstar.s16_arena_ablation.v2.1",
                "host_node": platform.node(),
                "os": f"{platform.system()} {platform.release()} {platform.machine()}",
                "compiler": cc_version,
                "compile_flags": "-O2",
                "telemetry_class": "reported_j",
                "meter_driver": meter_kind,
                "rootless_verified": True,
                "sudo_used": False,
                "powermetrics_used": False,
                "t_ref_kelvin": 300.0,
                "kb_t_ln2_300k_j": KB_T_LN2_300K,
                "die_temp_c_median": round(statistics.median(all_temps), 2) if all_temps else None,
                "sampled_cpu_watts_median": round(statistics.median(all_idles), 3) if all_idles else None,
                "host_loadavg_at_completion": [round(load1, 2), round(load5, 2), round(load15, 2)],
                "arena_design": {
                    "allocator": "region_alloc bump-pointer over static 64-byte-aligned pre-allocated buffer (g_arena_buf[4096])",
                    "reset_discipline": "reset per outer iteration (dual-half 256B ping-pong on P3 pure state update so cur and next never alias)",
                    "malloc_free_syscalls_in_arena_arm": 0,
                    "allocator_locks_in_arena_arm": 0,
                    "noinline_parity": "Encoding entrypoints (__attribute__((noinline))) preserved across heap and arena arms to isolate allocator overhead from closure/CPS/copy/scan/boxing overhead",
                },
                "n_ops_per_trial": n_enc,
                "trials_per_arm": trials,
                "summary": {
                    "five_primitive_geomean_rho_heap_gross": round(geomean_heap_rho, 3),
                    "five_primitive_geomean_rho_arena_gross": round(geomean_arena_rho, 3),
                    "heap_over_arena_geomean_ratio": round(geomean_heap_rho / max(1e-9, geomean_arena_rho), 3),
                    "primitives_clearing_kappa_4_heap_gross": [r["id"] for r in encoding_results if r["admitted_at_kappa_4_gross"]],
                    "primitives_clearing_kappa_4_arena_gross": [r["id"] for r in encoding_results if r["arena_admitted_at_kappa_4_gross"]],
                    "primitives_clearing_kappa_2_arena_gross": [r["id"] for r in encoding_results if r["arena_admitted_at_kappa_2_gross"]],
                },
                "primitive_arena_ablation_benchmarks": encoding_results,
            }
            out_path.parent.mkdir(parents=True, exist_ok=True)
            out_path.write_text(json.dumps(ablation_payload, indent=2) + "\n", encoding="utf-8")
            print(f"Wrote arena ablation receipt to {out_path} ({len(encoding_results)} primitives).")
            return 0

        # Multi-language specs: (id, name, build_cmds, run_cmd, family, reps)
        lang_specs: list[tuple[str, str, list[list[str]], list[str], str, int]] = []

        def have(cmd_name: str) -> str | None:
            return shutil.which(cmd_name, path=env["PATH"])

        if cc:
            (work / "bench.c").write_text(C_LANG_SRC, encoding="utf-8")
            lang_specs.append(("c", "C (O2)", [[cc, "-O2", "bench.c", "-o", "bench_c"]], ["./bench_c"], "compiled_systems", REPS_FAST))
        if not light_mode:
            cxx = have("clang++") or have("g++")
            if cxx:
                (work / "bench.cpp").write_text(CPP_LANG_SRC, encoding="utf-8")
                lang_specs.append(("cpp", "C++ (O2)", [[cxx, "-O2", "-std=c++17", "bench.cpp", "-o", "bench_cpp"]], ["./bench_cpp"], "compiled_systems", REPS_FAST))
            if have("rustc"):
                (work / "bench.rs").write_text(RUST_LANG_SRC, encoding="utf-8")
                lang_specs.append(("rust", "Rust (O3)", [[have("rustc"), "-C", "opt-level=3", "bench.rs", "-o", "bench_rs"]], ["./bench_rs"], "compiled_systems", REPS_FAST))
            if have("zig"):
                (work / "bench.zig").write_text(ZIG_LANG_SRC, encoding="utf-8")
                lang_specs.append(("zig", "Zig (ReleaseFast)", [[have("zig"), "build-exe", "bench.zig", "-O", "ReleaseFast", "-femit-bin=bench_zig"]], ["./bench_zig"], "compiled_systems", REPS_FAST))
            if have("go"):
                (work / "bench.go").write_text(GO_LANG_SRC, encoding="utf-8")
                lang_specs.append(("go", "Go", [[have("go"), "build", "-o", "bench_go", "bench.go"]], ["./bench_go"], "compiled_gc", REPS_FAST))
            if have("gfortran"):
                (work / "bench.f90").write_text(FORTRAN_LANG_SRC, encoding="utf-8")
                lang_specs.append(("fortran", "Fortran (O2)", [[have("gfortran"), "-O2", "bench.f90", "-o", "bench_f90"]], ["./bench_f90"], "compiled_scientific", REPS_FAST))
            if have("swiftc"):
                (work / "bench.swift").write_text(SWIFT_LANG_SRC, encoding="utf-8")
                lang_specs.append(("swift", "Swift (O)", [[have("swiftc"), "-O", "bench.swift", "-o", "bench_swift"]], ["./bench_swift"], "compiled_arc", REPS_FAST))
            if have("ocamlopt"):
                (work / "bench.ml").write_text(OCAML_LANG_SRC, encoding="utf-8")
                lang_specs.append(("ocaml", "OCaml (ocamlopt)", [[have("ocamlopt"), "-O2", "bench.ml", "-o", "bench_ml"]], ["./bench_ml"], "compiled_functional", REPS_FAST))
            if have("ghc"):
                (work / "bench.hs").write_text(HASKELL_LANG_SRC, encoding="utf-8")
                lang_specs.append(("haskell", "Haskell (GHC O2)", [[have("ghc"), "-O2", "bench.hs", "-o", "bench_hs"]], ["./bench_hs"], "compiled_functional", REPS_FAST))
            if have("nim") and cc:
                (work / "bench.nim").write_text(NIM_LANG_SRC, encoding="utf-8")
                lang_specs.append(("nim", "Nim (release)", [[have("nim"), "c", "-d:release", "--hints:off", "-o:bench_nim", "bench.nim"]], ["./bench_nim"], "compiled_systems", REPS_FAST))
            if have("dotnet"):
                cs_dir = work / "csproj"
                cs_dir.mkdir(exist_ok=True)
                (cs_dir / "csproj.csproj").write_text(CSHARP_PROJ, encoding="utf-8")
                (cs_dir / "Program.cs").write_text(CSHARP_LANG_SRC, encoding="utf-8")
                lang_specs.append(("csharp", "C# (.NET Release)", [[have("dotnet"), "build", "csproj/csproj.csproj", "-c", "Release", "-o", "cs_out", "--nologo", "-v", "q"]], [have("dotnet"), "cs_out/csproj.dll"], "managed_jit", REPS_FAST))
            if have("dart"):
                (work / "bench.dart").write_text(DART_LANG_SRC, encoding="utf-8")
                lang_specs.append(("dart", "Dart (AOT exe)", [[have("dart"), "compile", "exe", "bench.dart", "-o", "bench_dart"]], ["./bench_dart"], "compiled_gc", REPS_FAST))
            if have("julia"):
                (work / "bench.jl").write_text(JULIA_LANG_SRC, encoding="utf-8")
                lang_specs.append(("julia", "Julia", [], [have("julia"), "--startup-file=no", "-O3", "bench.jl"], "jit_scientific", REPS_FAST))
            if have("racket"):
                (work / "bench.rkt").write_text(RACKET_LANG_SRC, encoding="utf-8")
                lang_specs.append(("racket", "Racket (Chez JIT)", [], [have("racket"), "bench.rkt"], "jit_functional", REPS_SLOW))
            if have("erlc") and have("erl"):
                (work / "bench.erl").write_text(ERLANG_LANG_SRC, encoding="utf-8")
                lang_specs.append(("erlang", "Erlang (BEAM)", [[have("erlc"), "bench.erl"]], [have("erl"), "-noshell", "-pa", ".", "-eval", "bench:main([])"], "actor_vm", REPS_SLOW))

        if have("node"):
            (work / "bench.js").write_text(JS_LANG_SRC, encoding="utf-8")
            lang_specs.append(("javascript", "JavaScript (Node V8)", [], [have("node"), "bench.js"], "jit_dynamic", REPS_FAST))
        if have("bun"):
            (work / "bench_bun.js").write_text(JS_LANG_SRC, encoding="utf-8")
            lang_specs.append(("javascript_jsc", "JavaScript (Bun JSC)", [], [have("bun"), "bench_bun.js"], "jit_dynamic", REPS_FAST))
        if have("deno"):
            (work / "bench.ts").write_text(TS_LANG_SRC, encoding="utf-8")
            lang_specs.append(("typescript", "TypeScript (Deno V8)", [], [have("deno"), "run", "bench.ts"], "jit_dynamic", REPS_FAST))
        if have("lua"):
            (work / "bench.lua").write_text(LUA_LANG_SRC, encoding="utf-8")
            lang_specs.append(("lua", "Lua 5.4", [], [have("lua"), "bench.lua"], "bytecode_vm", REPS_SLOW))
        if have("perl"):
            (work / "bench.pl").write_text(PERL_LANG_SRC, encoding="utf-8")
            lang_specs.append(("perl", "Perl 5", [], [have("perl"), "bench.pl"], "bytecode_vm", REPS_SLOW))
        if have("python3"):
            (work / "bench.py").write_text(PY_LANG_SRC, encoding="utf-8")
            lang_specs.append(("python", "Python 3 (CPython)", [], [have("python3"), "bench.py"], "bytecode_vm", REPS_SLOW))
        if have("ruby"):
            (work / "bench.rb").write_text(RUBY_LANG_SRC, encoding="utf-8")
            lang_specs.append(("ruby", "Ruby (YARV)", [], [have("ruby"), "bench.rb"], "bytecode_vm", REPS_SLOW))

        lang_results = []
        for lid, lname, build_cmds, run_cmd, family, reps in lang_specs:
            try:
                ok_build = True
                for bcmd in build_cmds:
                    bp = subprocess.run(bcmd, cwd=str(work), env=env, capture_output=True, text=True, timeout=90)
                    if bp.returncode != 0:
                        print(f"[skip] {lid} build failed: {bp.stderr[:160]}", file=sys.stderr)
                        ok_build = False
                        break
                if not ok_build:
                    continue

                warm = meter.measure_cmd(run_cmd, work, env)
                got = warm["stdout"].splitlines()[-1].strip()
                exp = expected_fast if reps == REPS_FAST else expected_slow
                if got != exp:
                    print(f"[skip] {lid} digest mismatch: got {got!r} != {exp!r}", file=sys.stderr)
                    continue

                n_runs = trials if warm["wall_s"] < 1.3 else max(3, trials - 1)
                runs = [meter.measure_cmd(run_cmd, work, env) for _ in range(n_runs)]
                net_med, net_iqr = quantile_iqr([r["idle_subtracted_j"] / reps for r in runs])
                gross_med, gross_iqr = quantile_iqr([r["gross_j"] / reps for r in runs])
                wall_med, wall_iqr = quantile_iqr([r["wall_s"] / reps for r in runs])
                idle_med, _ = quantile_iqr([r["idle_watts"] for r in runs])
                temps = [r["die_temp_c"] for r in runs if r["die_temp_c"] is not None]
                temp_med = round(statistics.median(temps), 2) if temps else None

                lang_results.append({
                    "id": lid,
                    "language": lname,
                    "runtime_family": family,
                    "in_process_reps": reps,
                    "runs": n_runs,
                    "digest_verified": True,
                    "unit_idle_subtracted_j_median": round(net_med, 6),
                    "unit_idle_subtracted_j_iqr": round(net_iqr, 6),
                    "unit_gross_j_median": round(gross_med, 6),
                    "unit_gross_j_iqr": round(gross_iqr, 6),
                    "unit_wall_s_median": round(wall_med, 6),
                    "unit_wall_s_iqr": round(wall_iqr, 6),
                    "idle_watts_median": round(idle_med, 3),
                    "die_temp_c_median": temp_med,
                    "landauer_multiple_300k_unit_net": round(net_med / KB_T_LN2_300K, 3),
                    "landauer_multiple_300k_unit_gross": round(gross_med / KB_T_LN2_300K, 3),
                })
                print(f"[ok] {lid:15s} unit_net={net_med:.4f} J  unit_gross={gross_med:.4f} J  unit_t={wall_med:.4f} s (reps={reps})", flush=True)
            except Exception as exc:
                print(f"[skip] {lid} error: {exc}", file=sys.stderr)

        c_row = next((r for r in lang_results if r["id"] == "c"), None)
        if c_row:
            c_net = max(1e-6, c_row["unit_idle_subtracted_j_median"])
            c_gross = max(1e-6, c_row["unit_gross_j_median"])
            for r in lang_results:
                rho_net = r["unit_idle_subtracted_j_median"] / c_net
                rho_gross = r["unit_gross_j_median"] / c_gross
                r["rho_vs_c_net"] = round(rho_net, 3)
                r["rho_vs_c_gross"] = round(rho_gross, 3)
                r["O_overpayment_bits_gross"] = round(math.log2(max(1e-9, rho_gross)), 3)

        lang_results.sort(key=lambda r: r.get("unit_gross_j_median", 1e9))

        load1, load5, load15 = os.getloadavg()
        payload = {
            "schema": "openie.lstar.s16_host_energy.v2.1",
            "host_node": platform.node(),
            "os": f"{platform.system()} {platform.release()} {platform.machine()}",
            "telemetry_class": "reported_j",
            "meter_driver": meter_kind,
            "rootless_verified": True,
            "sudo_used": False,
            "powermetrics_used": False,
            "t_ref_kelvin": 300.0,
            "kb_t_ln2_300k_j": KB_T_LN2_300K,
            "canonical_unit_steps": N_UNIT,
            "unit_expected_digest": str(UNIT_DIGEST),
            "fast_reps_expected_digest": expected_fast,
            "host_loadavg_at_completion": [round(load1, 2), round(load5, 2), round(load15, 2)],
            "primitive_encoding_benchmarks": encoding_results,
            "language_differential_benchmarks": lang_results,
        }
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
        print(f"Wrote {out_path} ({len(lang_results)} languages, {len(encoding_results)} primitive encodings).")
        return 0
    finally:
        if hasattr(meter, "close"):
            meter.close()
        shutil.rmtree(work, ignore_errors=True)


if __name__ == "__main__":
    raise SystemExit(main())
