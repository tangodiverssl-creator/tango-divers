"""One-time bounded OSM vector acquisition for offline map preparation.

Run manually for a reviewed refresh. Do not schedule or use at website runtime.
"""

import json
import urllib.parse
import urllib.request
from pathlib import Path

ENDPOINT = "https://overpass-api.de/api/interpreter"
DESTINATION = Path("tmp/phase05b/source")
DESTINATION.mkdir(parents=True, exist_ok=True)
BOUNDS = {"west": "5.98,80.74,6.095,80.83", "east": "5.98,80.83,6.095,80.92"}
QUERIES = {
    **{f"coast-{half}": f'[out:json][timeout:45];way["natural"="coastline"]({bounds});out geom;' for half, bounds in BOUNDS.items()},
    **{f"roads-{half}": f'[out:json][timeout:45];way["highway"~"^(primary|secondary|tertiary|residential|unclassified)$"]({bounds});out geom;' for half, bounds in BOUNDS.items()},
    "places": '[out:json][timeout:25];node["place"~"^(town|village|suburb|neighbourhood)$"]["name"~"Tangalle|Goyambokka|Medaketiya|Marakolliya|Rekawa",i](5.95,80.72,6.13,80.96);out body;',
}

for name, query in QUERIES.items():
    request = urllib.request.Request(ENDPOINT, data=urllib.parse.urlencode({"data": query}).encode(), headers={"User-Agent": "TangoDiversMapPreparation/1.0 (contact: chamindumax770@gmail.com)"})
    with urllib.request.urlopen(request, timeout=90) as response:
        if response.headers.get_content_type() != "application/json":
            raise ValueError(f"Unexpected Overpass response for {name}")
        data = json.load(response)
    if "elements" not in data or "timestamp_osm_base" not in data.get("osm3s", {}):
        raise ValueError(f"Incomplete Overpass response for {name}")
    (DESTINATION / f"{name}.json").write_text(json.dumps(data), encoding="utf-8")
    print(name, len(data["elements"]), "features", flush=True)
