#!/usr/bin/env python3
"""Helper conversion and verification script for zh-Hant, ko, and ru translations.

Exclusive scope:
  - src/content/translations/zh-Hant/*.md (35 full studies via OpenCC s2twp + TW/HK CS polish)
  - src/content/translations/ko/*.md      (4 flagship full + 31 abstract)
  - src/content/translations/ru/*.md      (4 flagship full + 31 abstract)
"""
import argparse
import base64
import json
import os
import re
import subprocess
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
FLAGSHIPS = {
    "ideal-language-derivation",
    "three-body-solution",
    "universal-coding-basis",
    "liquid-language",
}


def load_checklist_slugs():
    path = os.path.join(ROOT, "scripts/i18n/CHECKLIST.md")
    slugs = []
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            if (
                line.startswith("| ")
                and not line.startswith("| paper |")
                and not line.startswith("|---")
            ):
                slugs.append(line.split("|")[1].strip())
    assert len(slugs) == 35, f"Expected 35 checklist slugs, got {len(slugs)}"
    return slugs


REMOTE_OPENCC_DRIVER = r'''
import json, re, sys
from opencc import OpenCC

cc = OpenCC("s2twp")
CJK_RE = re.compile(r"[\u4e00-\u9fff]+")
KANA_RE = re.compile(r"[\u3040-\u30ff]")

# Surgical Taiwan/HK academic CS/math phrase refinements for known OpenCC s2twp quirks
POST_FIXES = [
    ("全域性性", "全域性"),
    ("區域性性", "局部性"),
    ("區域性", "局部"),
    ("推匯出", "推導出"),
    ("誘匯出", "誘導出"),
    ("引匯出", "引導出"),
    ("指匯出", "指導出"),
    ("籤核", "簽核"),
    ("籤署", "簽署"),
    ("籤發", "簽發"),
    ("籤章", "簽章"),
    ("驗籤", "驗簽"),
    ("加籤", "加簽"),
    ("透過率", "通過率"),
    ("透過門檻", "通過門檻"),
    ("透過檢查", "通過檢查"),
    ("透過測試", "通過測試"),
    ("透過驗證", "通過驗證"),
    ("透過審計", "通過審計"),
    ("透過審查", "通過審查"),
    ("未透過", "未通過"),
    ("不透過", "不通過"),
    ("全部透過", "全部通過"),
    ("二進位制", "二進位"),
    ("隨機存取儲存器", "隨機存取記憶體"),
    ("唯讀儲存器", "唯讀記憶體"),
]

def tw_convert(text):
    res = cc.convert(text)
    for bad, good in POST_FIXES:
        res = res.replace(bad, good)
    return res

def convert_cjk_runs(text):
    return CJK_RE.sub(lambda m: tw_convert(m.group(0)), text)

def convert_html_tag(tag):
    def repl_attr(m):
        attr, quote, val = m.group(1), m.group(2), m.group(3)
        if CJK_RE.search(val) and not KANA_RE.search(val):
            val = tw_convert(val)
        return f"{attr}={quote}{val}{quote}"
    return re.sub(r'\b(aria-label|alt|title)=(["\'])(.*?)\2', repl_attr, tag)

def convert_markdown_segment(seg):
    tokens = []
    def stash(val):
        idx = len(tokens)
        tokens.append(val)
        return f"\x00TK{idx}END\x00"

    # 1. Fenced code blocks (``` or ~~~) -> 100% preserved verbatim
    seg = re.sub(
        r"^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$",
        lambda m: stash(m.group(0)),
        seg,
        flags=re.M,
    )

    # 2. Display LaTeX $$...$$ -> 100% preserved (except \text{CJK} if any)
    def handle_display_math(m):
        s = m.group(0)
        if CJK_RE.search(s) and not KANA_RE.search(s):
            s = re.sub(r"(\\text\{)([^{}]*)(\})", lambda tm: tm.group(1) + convert_cjk_runs(tm.group(2)) + tm.group(3), s)
        return stash(s)
    seg = re.sub(r"\$\$[\s\S]*?\$\$", handle_display_math, seg)

    # 3. Inline code spans `...` -> ASCII code 100% untouched; CJK prose badges convert CJK runs only
    def handle_inline_code(m):
        s = m.group(0)
        if CJK_RE.search(s) and not KANA_RE.search(s):
            s = convert_cjk_runs(s)
        return stash(s)
    seg = re.sub(r"`+[^`\n]+`+", handle_inline_code, seg)

    # 4. Escaped dollar signs \$ -> 100% preserved before inline math scan
    seg = re.sub(r"\\\$", lambda m: stash(m.group(0)), seg)

    # 5. Inline LaTeX $...$ -> 100% preserved (except \text{CJK} if any)
    def handle_inline_math(m):
        s = m.group(0)
        if CJK_RE.search(s) and not KANA_RE.search(s):
            s = re.sub(r"(\\text\{)([^{}]*)(\})", lambda tm: tm.group(1) + convert_cjk_runs(tm.group(2)) + tm.group(3), s)
        return stash(s)
    seg = re.sub(r"(?<!\$)\$(?!\$)([^\$\n]+?)(?<!\$)\$(?!\$)", handle_inline_math, seg)

    # 6. HTML tags <...> -> preserve tag & attributes (only aria-label/alt/title CJK converted)
    seg = re.sub(r"<[a-zA-Z!/][^>\n]*>", lambda m: stash(convert_html_tag(m.group(0))), seg)

    # 7. Markdown link/image targets ](target) -> preserve (target) verbatim
    seg = re.sub(r"(\]\()([^)\n]+)(\))", lambda m: "](" + stash(m.group(2)) + ")", seg)

    # 8. Bare URLs
    seg = re.sub(r"https?://[^\s)\]>\"']+", lambda m: stash(m.group(0)), seg)

    # 9. Convert remaining Chinese prose with OpenCC s2twp + TW/HK CS polish
    out_lines = []
    for line in seg.split("\n"):
        if KANA_RE.search(line):
            out_lines.append(line)
        else:
            out_lines.append(tw_convert(line))
    res = "\n".join(out_lines)

    for i in range(len(tokens) - 1, -1, -1):
        res = res.replace(f"\x00TK{i}END\x00", tokens[i])
    return res

def convert_document(raw):
    m = re.match(r"^---\n(.*?)\n---\n", raw, re.S)
    assert m, "Missing YAML frontmatter"
    fm_raw = m.group(1)
    body = raw[m.end():]

    fm_lines = []
    for line in fm_raw.split("\n"):
        if line.startswith("title:") or line.startswith("deck:"):
            key, val = line.split(":", 1)
            val_str = json.loads(val.strip()) if val.strip().startswith('"') else val.strip()
            conv_val = tw_convert(val_str)
            fm_lines.append(f"{key}: {json.dumps(conv_val, ensure_ascii=False)}")
        elif line.startswith("lang:"):
            if '"' in line:
                fm_lines.append('lang: "zh-Hant"')
            else:
                fm_lines.append("lang: zh-Hant")
        else:
            fm_lines.append(line)
    new_fm = "---\n" + "\n".join(fm_lines) + "\n---\n"

    ref_m = re.search(r"^(## [^\n]*(?:参考文献|参考资料)[^\n]*)$", body, re.M)
    if not ref_m:
        new_body = convert_markdown_segment(body)
    else:
        before_ref = body[:ref_m.start()]
        ref_heading = ref_m.group(1)
        after_heading = body[ref_m.end():]
        next_h2 = re.search(r"^(?:<div id=\"[^\"]+\"[^\n]*\n\s*)*## ", after_heading, re.M)
        if next_h2:
            ref_block = after_heading[:next_h2.start()]
            tail_block = after_heading[next_h2.start():]
        else:
            ref_block = after_heading
            tail_block = ""

        ref_lines_out = []
        in_refs_ol = False
        for rline in ref_block.split("\n"):
            s = rline.strip()
            if "<ol" in s and "data-refs" in s:
                in_refs_ol = True
                ref_lines_out.append(rline)
                continue
            if "</ol>" in s and in_refs_ol:
                in_refs_ol = False
                ref_lines_out.append(rline)
                continue
            is_bib_entry = (
                in_refs_ol
                or bool(re.match(r"^(\[[^\]]+\]|\d+\.|-\s+\[[^\]]+\]|-\s+\[\d+\]|<li\b)", s))
                or ("http://" in s or "https://" in s or "doi:" in s or "doi.org" in s or "arXiv:" in s)
                or bool(KANA_RE.search(s))
            )
            if is_bib_entry or not s:
                ref_lines_out.append(rline)
            else:
                ref_lines_out.append(convert_markdown_segment(rline))

        new_body = (
            convert_markdown_segment(before_ref)
            + convert_markdown_segment(ref_heading)
            + "\n".join(ref_lines_out)
            + (convert_markdown_segment(tail_block) if tail_block else "")
        )

    return new_fm + new_body

payload = json.loads(sys.stdin.read())
out = {}
for slug, content in payload.items():
    out[slug] = convert_document(content)
sys.stdout.write(json.dumps(out, ensure_ascii=False))
'''


def build_zhhant():
    slugs = load_checklist_slugs()
    src_dir = os.path.join(ROOT, "src/content/translations/zh-Hans")
    dst_dir = os.path.join(ROOT, "src/content/translations/zh-Hant")
    os.makedirs(dst_dir, exist_ok=True)

    payload = {}
    for slug in slugs:
        with open(os.path.join(src_dir, f"{slug}.md"), "r", encoding="utf-8") as f:
            payload[slug] = f.read()

    b64_code = base64.b64encode(REMOTE_OPENCC_DRIVER.encode("utf-8")).decode("ascii")
    remote_cmd = (
        "set -e; V=/tmp/opencc-zhhant-$$; trap 'rm -rf \"$V\"' EXIT; "
        "python3 -m venv \"$V\"; "
        "\"$V/bin/pip\" install --quiet --disable-pip-version-check opencc-python-reimplemented; "
        f"\"$V/bin/python3\" -c 'import base64; exec(base64.b64decode(\"{b64_code}\"))'"
    )
    proc = subprocess.run(
        ["ssh", "-o", "BatchMode=yes", "dcharlot@100.100.141.123", remote_cmd],
        input=json.dumps(payload, ensure_ascii=False),
        text=True,
        capture_output=True,
    )
    if proc.returncode != 0:
        print("REMOTE STDERR:", proc.stderr, file=sys.stderr)
        sys.exit(proc.returncode)
    converted = json.loads(proc.stdout)
    assert len(converted) == 35, f"Expected 35 converted docs, got {len(converted)}"

    for slug in slugs:
        dst_path = os.path.join(dst_dir, f"{slug}.md")
        with open(dst_path, "w", encoding="utf-8") as f:
            f.write(converted[slug])

    verify_zhhant(slugs)


def verify_frontmatter(txt, expected_lang, expected_slug, expected_complete):
    m = re.match(r"^---\n(.*?)\n---\n", txt, re.S)
    if not m:
        return "missing YAML frontmatter block"
    fm = {}
    for line in m.group(1).splitlines():
        if not line.strip():
            continue
        if ":" not in line:
            return f"malformed frontmatter line: {line}"
        k, v = line.split(":", 1)
        k = k.strip()
        v = v.strip()
        if v.startswith('"'):
            try:
                v = json.loads(v)
            except Exception as exc:
                return f"invalid JSON double-quoted string in {k}: {exc}"
        elif v.startswith("'") and v.endswith("'"):
            v = v[1:-1]
        fm[k] = v

    if set(fm.keys()) != {"title", "deck", "lang", "source", "complete"}:
        return f"unexpected frontmatter keys: {sorted(fm.keys())}"
    if not fm["title"] or not fm["deck"]:
        return "empty title or deck"
    if fm["lang"] != expected_lang:
        return f"lang={fm['lang']} != {expected_lang}"
    if fm["source"] != expected_slug:
        return f"source={fm['source']} != {expected_slug}"
    comp_str = "true" if expected_complete else "false"
    if str(fm["complete"]).lower() != comp_str:
        return f"complete={fm['complete']} != {comp_str}"
    body = txt[m.end():]
    if re.search(r"^# ", body, re.M):
        return "body contains H1 (# ) which duplicates PaperLayout H1"
    return None


def verify_zhhant(slugs):
    src_dir = os.path.join(ROOT, "src/content/translations/zh-Hans")
    dst_dir = os.path.join(ROOT, "src/content/translations/zh-Hant")
    errors = []
    total_bytes = 0
    for slug in slugs:
        sp = os.path.join(src_dir, f"{slug}.md")
        dp = os.path.join(dst_dir, f"{slug}.md")
        if not os.path.exists(dp):
            errors.append(f"zh-Hant/{slug}.md: missing")
            continue
        s_txt = open(sp, "r", encoding="utf-8").read()
        d_txt = open(dp, "r", encoding="utf-8").read()
        s_bytes = len(s_txt.encode("utf-8"))
        d_bytes = len(d_txt.encode("utf-8"))
        total_bytes += d_bytes
        ratio = d_bytes / s_bytes

        fm_err = verify_frontmatter(d_txt, "zh-Hant", slug, True)
        if fm_err:
            errors.append(f"zh-Hant/{slug}.md: {fm_err}")
        if d_bytes < 3000 or ratio < 0.95:
            errors.append(f"zh-Hant/{slug}.md: size {d_bytes}B ({ratio:.3f} of {s_bytes}B)")

        en_p = os.path.join(ROOT, "src/content/papers", f"{slug}.md")
        if not os.path.exists(en_p):
            en_p = os.path.join(ROOT, "src/content/products", f"{slug}.md")
        en_txt = open(en_p, "r", encoding="utf-8").read()

        s_fenced = [m.group(0) for m in re.finditer(r"^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$", s_txt, re.M)]
        d_fenced = [m.group(0) for m in re.finditer(r"^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$", d_txt, re.M)]
        if s_fenced != d_fenced:
            errors.append(f"zh-Hant/{slug}.md: fenced code block mismatch")

        s_divs = re.findall(r'<div id="([^"]+)"', s_txt)
        d_divs = re.findall(r'<div id="([^"]+)"', d_txt)
        if not set(s_divs).issubset(set(d_divs)):
            errors.append(f"zh-Hant/{slug}.md: missing anchor divs from zh-Hans")

        s_h = [m.group(1) for m in re.finditer(r"^(#{2,4}) ", s_txt, re.M)]
        en_h = [m.group(1) for m in re.finditer(r"^(#{2,4}) ", en_txt, re.M)]
        d_h = [m.group(1) for m in re.finditer(r"^(#{2,4}) ", d_txt, re.M)]
        if d_h != s_h and d_h != en_h:
            errors.append(f"zh-Hant/{slug}.md: heading hierarchy mismatch ({len(d_h)} vs zh-Hans {len(s_h)} / EN {len(en_h)})")

        s_links = re.findall(r"\]\(([^)\n]+)\)", s_txt)
        en_links = re.findall(r"\]\(([^)\n]+)\)", en_txt)
        d_links = re.findall(r"\]\(([^)\n]+)\)", d_txt)
        if d_links != s_links and not set(s_links).issubset(set(d_links)):
            errors.append(f"zh-Hant/{slug}.md: link targets mismatch")

        if ('<ul id="terms"' in s_txt) != ('<ul id="terms"' in d_txt):
            errors.append(f"zh-Hant/{slug}.md: <ul id=\"terms\"> mismatch")

    if errors:
        for e in errors:
            print("ERROR:", e, file=sys.stderr)
        sys.exit(1)
    print(f"zh-Hant verification PASSED: {len(slugs)}/35 full files ({total_bytes:,} bytes), >=95% size, 100% parity.")


def verify_ko_ru(slugs):
    errors = []
    for lang in ("ko", "ru"):
        script_re = re.compile(r"[\uac00-\ud7a3]") if lang == "ko" else re.compile(r"[\u0400-\u04ff]")
        full_count = 0
        abs_count = 0
        total_bytes = 0
        for slug in slugs:
            p = os.path.join(ROOT, "src/content/translations", lang, f"{slug}.md")
            if not os.path.exists(p):
                errors.append(f"{lang}/{slug}.md: MISSING")
                continue
            txt = open(p, "r", encoding="utf-8").read()
            b = len(txt.encode("utf-8"))
            total_bytes += b
            is_flagship = slug in FLAGSHIPS
            fm_err = verify_frontmatter(txt, lang, slug, is_flagship)
            if fm_err:
                errors.append(f"{lang}/{slug}.md: {fm_err}")
                continue
            if not script_re.search(txt):
                errors.append(f"{lang}/{slug}.md: no target-script characters found")

            # Check no raw LaTeX added inside inline backticks (compared to English source)
            en_p = os.path.join(ROOT, "src/content/papers", f"{slug}.md")
            if not os.path.exists(en_p):
                en_p = os.path.join(ROOT, "src/content/products", f"{slug}.md")
            en_txt = open(en_p, "r", encoding="utf-8").read()
            en_codes = set(re.findall(r"`[^`\n]+`", re.sub(r"^(`{3,}|~{3,})[\s\S]*?^\1", "", en_txt, flags=re.M)))
            tr_nf = re.sub(r"^(`{3,}|~{3,})[\s\S]*?^\1", "", txt, flags=re.M)
            for c in re.findall(r"`[^`\n]+`", tr_nf):
                if c not in en_codes and re.search(r"\\(?:frac|sum|int|alpha|beta|gamma|varphi|Lambda|arg|min|text|mathcal)\b", c):
                    errors.append(f"{lang}/{slug}.md: raw LaTeX inside backticks: {c}")

            if is_flagship:
                full_count += 1
                if b <= 30000:
                    errors.append(f"{lang}/{slug}.md: flagship size {b}B <= 30,000B")
                if '<ul id="terms"' not in txt:
                    errors.append(f"{lang}/{slug}.md: missing <ul id=\"terms\">")
                if '<div id="references"' not in txt:
                    errors.append(f"{lang}/{slug}.md: missing <div id=\"references\">")
                en_h_count = len(re.findall(r"^#{2,4} ", en_txt, re.M))
                tr_h_count = len(re.findall(r"^#{2,4} ", txt, re.M))
                if en_h_count != tr_h_count:
                    errors.append(f"{lang}/{slug}.md: heading count {tr_h_count} != EN {en_h_count}")
            else:
                abs_count += 1
                if b < 800:
                    errors.append(f"{lang}/{slug}.md: abstract file suspiciously small ({b}B)")
                if '<div id="abstract"' not in txt and '<div id="0-overview"' not in txt and '<div id="0-abstract-and-epistemic-scope"' not in txt:
                    errors.append(f"{lang}/{slug}.md: missing abstract anchor div")
                if not re.search(r"^## ", txt, re.M):
                    errors.append(f"{lang}/{slug}.md: missing translated abstract H2 heading")
        print(f"{lang} summary: {full_count}/4 flagship full + {abs_count}/31 abstract = {full_count + abs_count}/35 ({total_bytes:,} bytes)")

    if errors:
        for e in errors:
            print("ERROR:", e, file=sys.stderr)
        sys.exit(1)
    print("ko & ru verification PASSED: 70/70 files valid!")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--zhhant", action="store_true")
    ap.add_argument("--verify-zhhant", action="store_true")
    ap.add_argument("--verify-all", action="store_true")
    args = ap.parse_args()
    slugs = load_checklist_slugs()
    if args.zhhant:
        build_zhhant()
    elif args.verify_zhhant:
        verify_zhhant(slugs)
    elif args.verify_all:
        verify_zhhant(slugs)
        verify_ko_ru(slugs)
