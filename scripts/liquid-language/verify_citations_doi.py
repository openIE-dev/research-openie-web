#!/usr/bin/env python3
"""
Live DOI & URL Registry Verifier for Study #36 (Liquid Language / Fluid Binary).

Queries Crossref REST API (https://api.crossref.org/works/<doi>) and falls back
to doi.org Handle API (https://doi.org/api/handles/<doi>) for every cited primary
source, failing non-zero if ANY source lacks a verified DOI or resolves non-200.

Outputs canonical sorted JSON to:
  public/data/liquid-language/citation-registry-verified.json
"""

from __future__ import annotations

import hashlib
import json
import pathlib
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT_PATH = ROOT / "public" / "data" / "liquid-language" / "citation-registry-verified.json"

SOURCES = [
    {"ref_num": 1, "id": "shannon_1948", "authors": "C. E. Shannon", "title": "A Mathematical Theory of Communication", "venue": "Bell System Technical Journal, vol. 27, no. 3, pp. 379-423", "year": 1948, "region": "USA", "doi": "10.1002/j.1538-7305.1948.tb01338.x"},
    {"ref_num": 2, "id": "landauer_1961", "authors": "R. Landauer", "title": "Irreversibility and Heat Generation in the Computing Process", "venue": "IBM Journal of Research and Development, vol. 5, no. 3, pp. 183-191", "year": 1961, "region": "USA", "doi": "10.1147/rd.53.0183"},
    {"ref_num": 3, "id": "bennett_1973", "authors": "C. H. Bennett", "title": "Logical Reversibility of Computation", "venue": "IBM Journal of Research and Development, vol. 17, no. 6, pp. 525-532", "year": 1973, "region": "USA", "doi": "10.1147/rd.176.0525"},
    {"ref_num": 4, "id": "kolmogorov_1968", "authors": "A. N. Kolmogorov", "title": "Three Approaches to the Quantitative Definition of Information", "venue": "International Journal of Computer Mathematics, vol. 2, no. 1-4, pp. 157-168", "year": 1968, "region": "Russia", "doi": "10.1080/00207166808803030"},
    {"ref_num": 5, "id": "coupe_2019", "authors": "C. Coupé, Y. M. Oh, D. Dediu, and F. Pellegrino", "title": "Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche", "venue": "Science Advances, vol. 5, no. 9, eaaw2594", "year": 2019, "region": "France / Global 17-Language Sample", "doi": "10.1126/sciadv.aaw2594"},
    {"ref_num": 6, "id": "sennrich_2016", "authors": "R. Sennrich, B. Haddow, and A. Birch", "title": "Neural Machine Translation of Rare Words with Subword Units", "venue": "Proceedings of ACL 2016, pp. 1715-1725", "year": 2016, "region": "UK / Switzerland", "doi": "10.18653/v1/P16-1162"},
    {"ref_num": 7, "id": "ethayarajh_2019", "authors": "K. Ethayarajh", "title": "How Contextual are Contextualized Word Representations? Comparing the Geometry of BERT, ELMo, and GPT-2 Embeddings", "venue": "Proceedings of EMNLP-IJCNLP 2019, pp. 55-65", "year": 2019, "region": "Canada / USA", "doi": "10.18653/v1/D19-1006"},
    {"ref_num": 8, "id": "zhong_2017", "authors": "Y. Zhong", "title": "A theory of semantic information", "venue": "China Communications, vol. 14, no. 1, pp. 1-17", "year": 2017, "region": "China", "doi": "10.1109/CC.2017.7839754"},
    {"ref_num": 9, "id": "li_2009", "authors": "D. Li, C. Liu, and W. Gan", "title": "A new cognitive model: Cloud model", "venue": "International Journal of Intelligent Systems, vol. 24, no. 3, pp. 357-375", "year": 2009, "region": "China", "doi": "10.1002/int.20340"},
    {"ref_num": 10, "id": "atmanspacher_1990", "authors": "H. Atmanspacher and H. Scheingraber", "title": "Pragmatic information and dynamical instabilities in a multimode continuous-wave dye laser", "venue": "Canadian Journal of Physics, vol. 68, no. 7-8, pp. 728-737", "year": 1990, "region": "Germany", "doi": "10.1139/p90-105"},
    {"ref_num": 11, "id": "kielpinski_2023", "authors": "K. Kiełpiński", "title": "Pseudoinformation and false information in Qualitative Information Theory (Marian Mazur's cybernetic framework)", "venue": "Cybersecurity and Law, vol. 10, no. 2", "year": 2023, "region": "Poland", "doi": "10.35467/cal/169305"},
    {"ref_num": 12, "id": "floridi_2004", "authors": "L. Floridi", "title": "Outline of a Theory of Strongly Semantic Information", "venue": "Minds and Machines, vol. 14, no. 2, pp. 197-222", "year": 2004, "region": "Italy / UK", "doi": "10.1023/B:MIND.0000021684.50925.c9"},
    {"ref_num": 13, "id": "girard_1987", "authors": "J.-Y. Girard", "title": "Linear logic", "venue": "Theoretical Computer Science, vol. 50, no. 1, pp. 1-101", "year": 1987, "region": "France", "doi": "10.1016/0304-3975(87)90045-4"},
    {"ref_num": 14, "id": "tsuda_2001", "authors": "I. Tsuda", "title": "Toward an interpretation of dynamic neural activity in terms of chaotic dynamical systems", "venue": "Behavioral and Brain Sciences, vol. 24, no. 5, pp. 793-810", "year": 2001, "region": "Japan", "doi": "10.1017/S0140525X01000097"},
    {"ref_num": 15, "id": "kiparsky_2009", "authors": "P. Kiparsky", "title": "On the Architecture of Pāṇini's Grammar", "venue": "Sanskrit Computational Linguistics, Lecture Notes in Computer Science, Springer, pp. 33-94", "year": 2009, "region": "India / USA (Sanskrit Vyākaraṇa)", "doi": "10.1007/978-3-642-00155-0_2"},
    {"ref_num": 16, "id": "priest_2008", "authors": "G. Priest", "title": "Jaina Logic: A Contemporary Perspective", "venue": "History and Philosophy of Logic, vol. 29, no. 3, pp. 263-278", "year": 2008, "region": "India / Australia", "doi": "10.1080/01445340701690233"},
    {"ref_num": 17, "id": "kiraz_2000", "authors": "G. A. Kiraz", "title": "Multitiered Nonlinear Morphology Using Multitape Finite Automata: A Case Study on Syriac and Arabic", "venue": "Computational Linguistics, vol. 26, no. 1, pp. 77-105", "year": 2000, "region": "Middle East / Semitic Morphology", "doi": "10.1162/089120100561647"},
    {"ref_num": 18, "id": "taylor_1980", "authors": "I. Taylor", "title": "The Korean Writing System: An Alphabet? A Syllabary? A Logography?", "venue": "Processing of Visible Language, Springer, pp. 67-82", "year": 1980, "region": "Korea", "doi": "10.1007/978-1-4684-1068-6_5"},
    {"ref_num": 19, "id": "brentari_1998", "authors": "D. Brentari", "title": "A Prosodic Model of Sign Language Phonology", "venue": "MIT Press", "year": 1998, "region": "Signed Visuospatial Modality", "doi": "10.7551/mitpress/5644.001.0001"},
    {"ref_num": 20, "id": "seifart_2018", "authors": "F. Seifart, J. Meyer, S. Grawunder, and L. Dentel", "title": "Reducing language to rhythm: Amazonian Bora drummed language exploits speech rhythm for long-distance communication", "venue": "Royal Society Open Science, vol. 5, 170354", "year": 2018, "region": "Amazonia (Bora Manguaré)", "doi": "10.1098/rsos.170354"},
    {"ref_num": 21, "id": "stern_1957", "authors": "T. Stern", "title": "Drum and Whistle Languages: An Analysis of Speech Surrogates", "venue": "American Anthropologist, vol. 59, no. 3, pp. 487-506", "year": 1957, "region": "West Africa / Global Surrogates", "doi": "10.1525/aa.1957.59.3.02a00070"},
    {"ref_num": 22, "id": "rialland_2005", "authors": "A. Rialland", "title": "Phonological and phonetic aspects of whistled languages", "venue": "Phonology, vol. 22, no. 2, pp. 237-271", "year": 2005, "region": "Global Whistled Languages", "doi": "10.1017/S0952675705000552"},
    {"ref_num": 23, "id": "carreiras_2005", "authors": "M. Carreiras, J. López, F. Rivero, and D. Corina", "title": "Neural processing of a whistled language", "venue": "Nature, vol. 433, pp. 31-32", "year": 2005, "region": "Canary Islands (Silbo Gomero)", "doi": "10.1038/433031a"},
    {"ref_num": 24, "id": "hyland_2017", "authors": "S. Hyland", "title": "Writing with Twisted Cords: The Inscriptive Capacity of Andean Khipus", "venue": "Current Anthropology, vol. 58, no. 3, pp. 412-419", "year": 2017, "region": "Andes (Peru)", "doi": "10.1086/691682"},
    {"ref_num": 25, "id": "barnes_1984", "authors": "J. Barnes", "title": "Evidentials in the Tuyuca Verb", "venue": "International Journal of American Linguistics, vol. 50, no. 3, pp. 255-271", "year": 1984, "region": "Colombia / Brazil (Tuyuca)", "doi": "10.1086/465835"},
    {"ref_num": 26, "id": "levinson_2003", "authors": "S. C. Levinson", "title": "Space in Language and Cognition: Explorations in Cognitive Diversity", "venue": "Cambridge University Press", "year": 2003, "region": "Cross-Linguistic Spatial Typology", "doi": "10.1017/CBO9780511613609"},
    {"ref_num": 27, "id": "dacosta_1974", "authors": "N. C. A. da Costa", "title": "On the theory of inconsistent formal systems", "venue": "Notre Dame Journal of Formal Logic, vol. 15, no. 4, pp. 497-510", "year": 1974, "region": "Brazil", "doi": "10.1305/ndjfl/1093891487"},
    {"ref_num": 28, "id": "abe_2015", "authors": "J. M. Abe, S. Akama, and K. Nakamatsu", "title": "Introduction to Annotated Logics: Foundations for Paracomplete and Paraconsistent Reasoning", "venue": "Springer", "year": 2015, "region": "Brazil / Japan", "doi": "10.1007/978-3-319-17912-4"},
    {"ref_num": 29, "id": "kanerva_1996", "authors": "P. Kanerva", "title": "Binary spatter-coding of ordered k-tuples", "venue": "Artificial Neural Networks (ICANN 96), LNCS vol. 1112, pp. 869-873", "year": 1996, "region": "Finland / USA", "doi": "10.1007/3-540-61510-5_146"},
    {"ref_num": 30, "id": "gaines_1969", "authors": "B. R. Gaines", "title": "Stochastic Computing Systems", "venue": "Advances in Information Systems Science, vol. 2, pp. 37-172", "year": 1969, "region": "UK / Canada", "doi": "10.1007/978-1-4899-5841-9_2"},
    {"ref_num": 31, "id": "escardo_2007", "authors": "M. H. Escardó", "title": "Infinite sets that admit fast exhaustive search", "venue": "Proceedings of the 22nd IEEE Symposium on Logic in Computer Science (LICS 2007), pp. 443-452", "year": 2007, "region": "Argentina / UK", "doi": "10.1109/LICS.2007.25"},
    {"ref_num": 32, "id": "maass_2002", "authors": "W. Maass, T. Natschläger, and H. Markram", "title": "Real-Time Computing Without Stable States: A New Framework for Neural Computation Based on Perturbations", "venue": "Neural Computation, vol. 14, no. 11, pp. 2531-2560", "year": 2002, "region": "Austria / Switzerland", "doi": "10.1162/089976602760407955"},
    {"ref_num": 33, "id": "goto_1959", "authors": "E. Goto", "title": "The Parametron, a Digital Computing Element which Utilizes Parametric Oscillation", "venue": "Proceedings of the IRE, vol. 47, no. 8, pp. 1304-1316", "year": 1959, "region": "Japan", "doi": "10.1109/JRPROC.1959.287195"},
    {"ref_num": 34, "id": "fant_brandt_1996", "authors": "K. M. Fant and S. A. Brandt", "title": "NULL Convention Logic: A Complete and Consistent Logic for Asynchronous Digital Circuit Synthesis", "venue": "Proceedings of IEEE ASAP 1996, pp. 261-273", "year": 1996, "region": "USA (Clockless Dual-Rail Silicon)", "doi": "10.1109/ASAP.1996.542821"},
    {"ref_num": 35, "id": "takeuchi_2015", "authors": "N. Takeuchi, Y. Yamanashi, and N. Yoshikawa", "title": "Energy efficiency of adiabatic superconductor logic", "venue": "Superconductor Science and Technology, vol. 28, no. 1, 015003", "year": 2015, "region": "Japan (Adiabatic Flux Silicon)", "doi": "10.1088/0953-2048/28/1/015003"},
    {"ref_num": 36, "id": "camsari_2017", "authors": "K. Y. Camsari, R. Faria, B. M. Sutton, and S. Datta", "title": "Stochastic p-Bits for Invertible Logic", "venue": "Physical Review X, vol. 7, no. 3, 031014", "year": 2017, "region": "USA (Probabilistic Silicon)", "doi": "10.1103/PhysRevX.7.031014"},
    {"ref_num": 37, "id": "borders_2019", "authors": "W. A. Borders, A. Z. Pervaiz, S. Fukami, K. Y. Camsari, H. Ohno, and S. Datta", "title": "Integer factorization using stochastic magnetic tunnel junctions", "venue": "Nature, vol. 573, pp. 390-393", "year": 2019, "region": "Japan / USA (MTJ Hardware)", "doi": "10.1038/s41586-019-1557-9"},
]


def query_crossref(doi: str) -> tuple[bool, str, str]:
    url = "https://api.crossref.org/works/" + urllib.parse.quote(doi, safe="")
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "OpenIE-Verification/1.0 (mailto:research@openie.dev)"},
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            payload = json.loads(resp.read().decode("utf-8"))["message"]
            cr_title = (payload.get("title") or [""])[0]
            return True, f"crossref:200", cr_title
    except urllib.error.HTTPError as exc:
        return False, f"crossref:HTTP_{exc.code}", str(exc)
    except Exception as exc:
        return False, f"crossref:ERR", str(exc)


def query_handle(doi: str) -> tuple[bool, str]:
    url = "https://doi.org/api/handles/" + urllib.parse.quote(doi, safe="")
    req = urllib.request.Request(url, headers={"User-Agent": "OpenIE-Verification/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            if data.get("responseCode") == 1:
                return True, "handle:1"
            return False, f"handle:{data.get('responseCode')}"
    except Exception as exc:
        return False, f"handle:ERR:{exc}"


def main() -> int:
    if "--check-cached" in sys.argv:
        data = json.loads(OUT_PATH.read_text(encoding="utf-8"))
        assert data["all_dois_verified"] is True
        assert data["verified_count"] == len(data["citations"])
        print(f"CACHED_DOI_OK: {data['verified_count']}/{data['total_count']} DOIs verified")
        return 0

    verified = []
    failures = []
    for item in SOURCES:
        doi = item["doi"]
        ok_cr, cr_status, cr_title = query_crossref(doi)
        if not ok_cr:
            # Retry once after brief backoff
            time.sleep(0.5)
            ok_cr, cr_status, cr_title = query_crossref(doi)
        ok_hdl, hdl_status = query_handle(doi)
        if not (ok_cr and ok_hdl):
            failures.append((item["id"], doi, cr_status, hdl_status))
        url = f"https://doi.org/{doi}"
        verified.append({
            **item,
            "doi_url": url,
            "crossref_status": cr_status,
            "crossref_title": cr_title,
            "handle_status": hdl_status,
            "verified": bool(ok_cr and ok_hdl),
        })
        print(f"[{item['ref_num']:02d}] {item['id']:20s} | {cr_status:13s} | {hdl_status:8s} | {url}")
        time.sleep(0.15)

    out = {
        "schema": "openie.liquid_language.citation_registry.v1",
        "total_count": len(verified),
        "verified_count": sum(1 for v in verified if v["verified"]),
        "all_dois_verified": len(failures) == 0,
        "citations": verified,
    }
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(out, indent=2, ensure_ascii=False, sort_keys=True) + "\n", encoding="utf-8")
    digest = hashlib.sha256(OUT_PATH.read_bytes()).hexdigest()
    print(f"Verified {out['verified_count']}/{out['total_count']} DOIs -> {OUT_PATH} (sha256={digest[:16]}...)")
    if failures:
        print("FAILURES:", failures, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
