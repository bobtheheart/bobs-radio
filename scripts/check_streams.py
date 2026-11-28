#!/usr/bin/env python3
"""Check that every station and recording in web/stations.js still works.

Usage: python3 scripts/check_streams.py
Exits with an error if anything is broken, so it can run in CI.
"""
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

SRC = (Path(__file__).resolve().parent.parent / "web" / "stations.js").read_text()
BASE = re.search(r'const MUSOPEN = "([^"]+)"', SRC).group(1)

urls = re.findall(r'"(https://[^"]+)"', SRC)
urls = [u for u in urls if u != BASE]
urls += [BASE + p for p in re.findall(r'"([^":]+\.mp3)"\]', SRC)]
urls = sorted(set(urls))


def check(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (BobsRadio stream check)", "Range": "bytes=0-4095"})
    try:
        with urllib.request.urlopen(req, timeout=15) as res:
            kind = res.headers.get("Content-Type", "")
            res.read(4096)
            ok = res.status in (200, 206) and kind.startswith("audio/")
            return ok, f"{res.status} {kind}"
    except Exception as e:  # noqa: BLE001
        return False, str(e)


with ThreadPoolExecutor(max_workers=8) as pool:
    results = list(pool.map(check, urls))

bad = 0
for url, (ok, info) in zip(urls, results):
    print(("OK  " if ok else "FAIL"), info.ljust(22), url)
    bad += not ok

print(f"\n{len(urls) - bad} of {len(urls)} links working.")
sys.exit(1 if bad else 0)
