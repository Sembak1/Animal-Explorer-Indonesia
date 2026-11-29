#!/usr/bin/env python3
"""Cari dan unduh foto satwa dari Wikimedia Commons untuk Animal Explorer Indonesia.

Script ini:
- membaca window.ANIMALS dari data.js (termasuk helper JS setelah array);
- mencari dengan nama ilmiah, nama Indonesia, dan searchTerms;
- menilai kecocokan judul berkas dan deskripsi;
- mengunduh thumbnail yang valid;
- memperbarui img/image dan remoteImage di data.js;
- menyimpan sumber, fotografer, dan lisensi ke photo_credits.csv.
"""
import csv, html, json, re, sys, time, mimetypes
from pathlib import Path
from urllib.parse import urlencode, urlparse
from urllib.request import Request, urlopen
from urllib.error import URLError, HTTPError

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "assets" / "js" / "data.js"
IMAGE_DIR = ROOT / "assets" / "images"
API = "https://commons.wikimedia.org/w/api.php"
UA = "AnimalExplorerIndonesia/6.4 (educational wildlife learning project; contact: project maintainer)"

def read_animals():
    raw = DATA.read_text(encoding="utf-8")
    match = re.search(r"window\.ANIMALS\s*=\s*(\[.*?\])\s*;", raw, re.S)
    if not match:
        raise ValueError("Array window.ANIMALS tidak ditemukan di assets/js/data.js")
    return json.loads(match.group(1)), raw[match.start(1):match.end(1)]

def get_json(params):
    url = API + "?" + urlencode(params)
    req = Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    with urlopen(req, timeout=40) as response:
        return json.loads(response.read().decode("utf-8"))

def clean(value):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html.unescape(value or ""))).strip()

def norm(value):
    return re.sub(r"[^a-z0-9]+", " ", (value or "").lower()).strip()

def candidate_score(animal, title, description):
    scientific = norm(animal.get("scientific", ""))
    common = norm(animal.get("name", ""))
    title_n, desc_n = norm(title), norm(description)
    score = 0
    basis = []
    sci_tokens = [t for t in scientific.split() if len(t) > 2]
    if len(sci_tokens) >= 2:
        if " ".join(sci_tokens) in title_n:
            score += 100; basis.append("scientific_exact_title")
        elif all(t in title_n for t in sci_tokens[:2]):
            score += 65; basis.append("scientific_tokens_title")
        elif all(t in desc_n for t in sci_tokens[:2]):
            score += 35; basis.append("scientific_tokens_description")
    stopwords = {
        "satwa","hewan","burung","ikan","kupu","laut","air","pohon","hutan",
        "sumatra","jawa","bali","kalimantan","sulawesi","papua","maluku",
        "indonesia","nusa","tenggara","asia","besar","kecil","liar","seram"
    }
    common_tokens = [t for t in common.split() if len(t) > 2 and t not in stopwords]
    title_hits = sum(1 for t in common_tokens if t in title_n)
    desc_hits = sum(1 for t in common_tokens if t in desc_n)
    if len(common_tokens) >= 2 and all(t in title_n for t in common_tokens):
        score += 35; basis.append("common_name_exact_title")
    score += title_hits * 8 + desc_hits * 2
    if title_hits: basis.append("common_name_title")
    terms = animal.get("searchTerms") or []
    for term in terms:
        term_n = norm(term)
        if len(term_n) > 3 and term_n in title_n:
            score += 18; basis.append("search_term_title")
        elif len(term_n) > 3 and term_n in desc_n:
            score += 5; basis.append("search_term_description")
    return score, ",".join(dict.fromkeys(basis))

def search_files(animal):
    terms = []
    sci = (animal.get("scientific") or "").strip()
    common = (animal.get("name") or "").strip()
    if sci and not any(x in sci.lower() for x in ["spp.", "sp.", "unknown"]):
        terms.extend([f'"{sci}"', sci])
    terms.append(common)
    terms.extend(animal.get("searchTerms") or [])
    # Keep order, remove duplicate queries.
    seen_q = set()
    terms = [q for q in terms if q and not (q.lower() in seen_q or seen_q.add(q.lower()))]
    best = None
    for query in terms[:6]:
        try:
            payload = get_json({
                "action":"query", "format":"json", "formatversion":"2",
                "generator":"search", "gsrsearch":query, "gsrnamespace":"6", "gsrlimit":"25",
                "prop":"imageinfo", "iiprop":"url|mime|extmetadata", "iiurlwidth":"1100",
                "iiextmetadatafilter":"Artist|Credit|LicenseShortName|LicenseUrl|AttributionRequired|ImageDescription"
            })
        except Exception as exc:
            print(f"  Pencarian '{query}' gagal: {exc}")
            continue
        pages = payload.get("query", {}).get("pages", [])
        for page in pages:
            infos = page.get("imageinfo") or []
            if not infos: continue
            info = infos[0]
            mime = info.get("mime", "")
            thumb = info.get("thumburl") or info.get("url", "")
            original = info.get("url", "")
            if not thumb or not mime.startswith("image/") or mime in ("image/svg+xml", "image/gif"):
                continue
            ext = info.get("extmetadata") or {}
            desc = clean(ext.get("ImageDescription", {}).get("value", ""))
            score, basis = candidate_score(animal, page.get("title", ""), desc)
            candidate = {
                "score":score, "basis":basis, "title":page.get("title",""),
                "thumb":thumb, "original":original, "mime":mime,
                "page":info.get("descriptionurl",""), "metadata":ext,
                "description":desc, "query":query
            }
            if best is None or candidate["score"] > best["score"]:
                best = candidate
        # If exact scientific match is found, no need to keep broadening.
        if best and best["score"] >= 100:
            break
        time.sleep(0.12)
    # Conservative cutoff: avoid filling a species card with an unrelated animal.
    return best if best and best["score"] >= 8 else None

def download(url, destination):
    req = Request(url, headers={"User-Agent": UA})
    with urlopen(req, timeout=70) as response:
        blob = response.read()
        content_type = response.headers.get("Content-Type", "").split(";")[0].lower()
    if blob.startswith(b"\xff\xd8\xff"):
        ext = ".jpg"
    elif blob.startswith(b"\x89PNG\r\n\x1a\n"):
        ext = ".png"
    elif blob[:4] == b"RIFF" and blob[8:12] == b"WEBP":
        ext = ".webp"
    else:
        raise ValueError("File bukan gambar JPEG, PNG, atau WebP (" + content_type + ")")
    final = destination.with_suffix(ext)
    final.write_bytes(blob)
    return final, len(blob)

def metadata_text(ext, key):
    return clean((ext.get(key) or {}).get("value", ""))

def write_data(animals):
    raw = DATA.read_text(encoding="utf-8")
    match = re.search(r"(window\.ANIMALS\s*=\s*)(\[.*?\])(\s*;)", raw, re.S)
    if not match:
        raise ValueError("Tidak bisa memperbarui array window.ANIMALS")
    updated = match.group(1) + json.dumps(animals, ensure_ascii=False, indent=2) + match.group(3)
    DATA.write_text(raw[:match.start()] + updated + raw[match.end():], encoding="utf-8")

def main():
    IMAGE_DIR.mkdir(parents=True, exist_ok=True)
    animals, _ = read_animals()
    rows = []
    available = 0
    print(f"Animal Explorer: {len(animals)} data satwa. Memeriksa foto lokal dan mencari yang belum ada.\n")
    for index, animal in enumerate(animals, 1):
        animal_id = animal["id"]
        current = animal.get("img") or animal.get("image") or ""
        current_path = ROOT / current if current else None
        if current_path and current_path.exists() and current_path.stat().st_size > 4000:
            print(f"[{index}/{len(animals)}] {animal['name']}: foto lokal sudah tersedia")
            rows.append({"id":animal_id,"name":animal["name"],"status":"already_present","file":current})
            available += 1
            continue

        # If a photo with this ID exists under a different extension, reuse it.
        existing = next((f for f in IMAGE_DIR.glob(animal_id + ".*") if f.is_file() and f.stat().st_size > 4000), None)
        if existing:
            rel = existing.relative_to(ROOT).as_posix()
            animal["img"] = rel; animal["image"] = rel
            print(f"[{index}/{len(animals)}] {animal['name']}: menggunakan {existing.name}")
            rows.append({"id":animal_id,"name":animal["name"],"status":"already_present","file":rel})
            available += 1
            continue

        print(f"[{index}/{len(animals)}] Cari foto: {animal['name']} ({animal.get('scientific','')})", flush=True)
        result = search_files(animal)
        if not result:
            print("   Belum ditemukan kecocokan yang cukup. Perlu pencarian manual.")
            rows.append({"id":animal_id,"name":animal["name"],"status":"not_found","file":""})
            continue

        try:
            target = IMAGE_DIR / (animal_id + ".jpg")
            saved, byte_count = download(result["thumb"], target)
            rel = saved.relative_to(ROOT).as_posix()
            animal["img"] = rel; animal["image"] = rel
            animal["remoteImage"] = result["thumb"]
            ext = result["metadata"]
            row = {
                "id":animal_id, "name":animal["name"], "status":"downloaded",
                "file":rel, "commons_title":result["title"], "source_page":result["page"],
                "photographer":metadata_text(ext,"Artist") or metadata_text(ext,"Credit"),
                "license":metadata_text(ext,"LicenseShortName"),
                "license_url":metadata_text(ext,"LicenseUrl"),
                "match_score":result["score"], "match_basis":result["basis"],
                "search_query":result["query"], "bytes":byte_count
            }
            rows.append(row); available += 1
            print(f"   OK: {result['title']} [{row['license'] or 'lisensi perlu diperiksa'}]")
        except Exception as exc:
            print(f"   Gagal mengunduh: {exc}")
            rows.append({"id":animal_id,"name":animal["name"],"status":"download_error","file":"","error":str(exc)})
        time.sleep(0.2)

    write_data(animals)
    fields = sorted({key for row in rows for key in row})
    with (ROOT / "photo_credits.csv").open("w", newline="", encoding="utf-8-sig") as file:
        writer = csv.DictWriter(file, fieldnames=fields); writer.writeheader(); writer.writerows(rows)
    report = {"total":len(animals),"photos_available":available,"needs_manual_review":len(animals)-available,"items":rows}
    (ROOT / "photo_download_report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\nSelesai: {available}/{len(animals)} foto tersedia.")
    print("Periksa photo_credits.csv untuk sumber, fotografer, dan lisensi sebelum publikasi.")
    print("Foto yang tidak cocok atau tidak ditemukan harus ditinjau manual; jangan memakai foto spesies lain.")

if __name__ == "__main__":
    try: main()
    except KeyboardInterrupt:
        print("\nDibatalkan pengguna."); sys.exit(1)
