"""Snapshot public GitHub release asset counts. No user token or site logs."""
import json
from datetime import datetime, timezone
from itertools import count
from urllib.request import Request, urlopen

API = "https://api.github.com/repos/becpae-tech/injection-molding-calculators/releases"


def get_page(page):
    request = Request(f"{API}?per_page=100&page={page}", headers={
        "Accept": "application/vnd.github+json",
        "User-Agent": "sujiao-mold-release-counter",
    })
    with urlopen(request, timeout=30) as response:
        return json.load(response)


def snapshot(fetch=get_page):
    totals = []
    seen = set()
    for page in count(1):
        rows = fetch(page)
        if not isinstance(rows, list):
            raise ValueError("GitHub did not return a list of releases")
        for row in rows:
            if row["draft"] or row["id"] in seen:
                continue
            seen.add(row["id"])
            assets = [{key: asset[key] for key in ("id", "name", "download_count")}
                      for asset in row["assets"]]
            totals.append(dict(tag=row["tag_name"], assets=assets,
                               downloads=sum(a["download_count"] for a in assets)))
        if len(rows) < 100:
            break
    return dict(observed_utc=datetime.now(timezone.utc).isoformat(), source=API,
                metric="Cumulative asset downloads including tests and repeat requests",
                downloads=sum(row["downloads"] for row in totals), releases=totals)


if __name__ == "__main__":
    print(json.dumps(snapshot(), indent=2))
