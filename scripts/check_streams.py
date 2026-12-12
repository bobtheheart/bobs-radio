#!/usr/bin/env python3
"""Check that every station and recording in web/stations.js still works.

Usage: python3 scripts/check_streams.py
Exits with an error if anything is broken, so it can run in CI.
"""
import re
import sys
import time
import urllib.error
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
    # Wikimedia limits quick bursts of requests, so check its links slowly and retry.
    slow = "wikimedia.org" in url
    for attempt in range(5):
        req = urllib.request.Request(url, headers={"User-Agent": "BobsRadio-stream-check/1.0", "Range": "bytes=0-4095"})
        try:
            with urllib.request.urlopen(req, timeout=20) as res:
                kind = res.headers.get("Content-Type", "")
                res.read(4096)
                ok = res.status in (200, 206) and kind.startswith("audio/")
                result = (ok, f"{res.status} {kind}")
        except urllib.error.HTTPError as e:
            result = (False, f"HTTP {e.code}")
            if e.code == 429:
                time.sleep(20 * (attempt + 1))
                continue
        except Exception as e:  # noqa: BLE001
            result = (False, str(e))
        if slow:
            time.sleep(4)
        return result
    return result


fast = [u for u in urls if "wikimedia.org" not in u]
slow = [u for u in urls if "wikimedia.org" in u]
if slow:
    print(f"Checking {len(urls)} links ({len(slow)} Wikimedia links are checked slowly, about {len(slow) * 5 // 60 + 1} min)…", flush=True)
with ThreadPoolExecutor(max_workers=8) as pool:
    results = dict(zip(fast, pool.map(check, fast)))
results.update({u: check(u) for u in slow})
results = [results[u] for u in urls]

bad = 0
for url, (ok, info) in zip(urls, results):
    print(("OK  " if ok else "FAIL"), info.ljust(22), url)
    bad += not ok

print(f"\n{len(urls) - bad} of {len(urls)} links working.")
sys.exit(1 if bad else 0)
