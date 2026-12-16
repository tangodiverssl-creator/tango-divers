# Tangalle local geographical data

## Source and rights

The Phase 05B map uses a bounded OpenStreetMap vector extract retrieved on 12 December 2026 through the read-only Overpass API (`https://overpass-api.de/api/interpreter`). The source responses recorded an OSM base timestamp between `2026-12-12T08:10:43Z` and `2026-12-12T08:13:44Z`. The final metadata records the latest response timestamp. Source: [OpenStreetMap copyright](https://www.openstreetmap.org/copyright); licence: [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). OpenStreetMap allows commercial use with attribution and licence obligations. The processed GeoJSON is a derivative database distributed under ODbL; its files and [local licence notice](../public/map-data/tangalle/LICENSE.txt) are directly downloadable. The rendered map and the database are different outputs; no OSM map tiles were acquired or included.

Geofabrik's [Sri Lanka extract](https://download.geofabrik.de/asia/sri-lanka/index.html) was evaluated, but its approximately 138 MB national PBF exceeded the local scope. Small bounded Overpass queries were used instead. The OSMF [API policy](https://operations.osmfoundation.org/policies/api/) identifies Overpass as the read-only service; there is no runtime request to it. OSM data is community-maintained and can contain positional or attribution errors. Legal review of the proposed redistribution and attribution remains a release decision; this document does not claim final legal compliance.

## Bounds, processing and files

Extraction bounds, WGS84: west `80.74`, south `5.98`, east `80.92`, north `6.095`. The four place nodes found in source data are Tangalle, Medaketiya, Marakolliya and Rekawa. Goyambokka was sought but was absent from the selected `place` node result, so it is not labelled. These are geographical context, not dive-site locations.

`scripts/prepare-tangalle-map.py` processes the ignored raw replies in `tmp/phase05b/source/`. It clips source coastline ways to the bounds, polygonizes them with the extraction boundary, requires exactly two valid polygons, and selects the land polygon containing the source Tangalle town node. It then simplifies the land topology-preservingly at `0.000045°`. Selected primary, secondary and tertiary roads plus named residential/unclassified roads are clipped and simplified at `0.000055°`. The resulting GeoJSON uses `[longitude, latitude]`. It does not manually trace a coast or treat an open line as a land polygon. An OSM coastline source update must rerun the geometry and offshore checks before replacing these files.

| File | Bytes | Gzip level 9 bytes |
| --- | ---: | ---: |
| `land.geojson` | 12,176 | 4,141 |
| `roads.geojson` | 33,094 | 8,293 |
| `places.geojson` | 586 | 241 |
| `metadata.json` | 1,666 | 641 |
| `LICENSE.txt` | 542 | 355 |

Combined public payload: **48,064 bytes uncompressed; 13,671 bytes if separately gzip-compressed at level 9**. Actual HTTP transfer size depends on Vercel compression. Raw source replies remain ignored QA inputs and are not deployment inputs. Python Shapely 2 was installed under ignored `tmp/phase05b/python-libs` for offline preparation; it is not a website dependency. To rebuild from the captured replies:

```powershell
$env:PYTHONPATH = 'tmp/phase05b/python-libs'
python scripts/prepare-tangalle-map.py
```

To refresh, review the [Overpass usage guidance](https://wiki.openstreetmap.org/wiki/Overpass_API), then run `python scripts/fetch-tangalle-map.py` manually. It saves five bounded replies as `coast-west.json`, `coast-east.json`, `roads-west.json`, `roads-east.json`, and `places.json` in `tmp/phase05b/source/`; the exact QL is in that script. Run the preparation script afterwards. The preparation fails if source replies or coastline topology are incomplete. Do not schedule repeated or bulk requests. Keep source files outside `public/` and Git. The processed derivative files are the only geographic data shipped to visitors.

## Demonstration markers and publication

The six coordinates in `metadata.json` are derived by finding the sourced coast at six longitudes, offsetting south, and testing outside a buffered land polygon. They are **illustrative interface positions**, not claimed dive sites or navigation guidance. `src/content/dive-sites.mts` retains `coordinateStatus: "unverified"` and no client-approved coordinates. The release validator checks map files, metadata, source/attribution, marker separation from land, and a SHA-256 fingerprint of all data and relevant configuration. The dataset approval is draft. Changing any local map file invalidates a future approval. Demonstration site and unverified-coordinate blockers remain independent.

The browser requests only these local GeoJSON/JSON files when the explorer mounts. The OSM and ODbL links are ordinary visitor-initiated links, not embeds or tile requests. No map API key, geolocation, map cookie or local storage is used. Standard hosting logs can still record visitor requests for local map files. Physical coastline and road accuracy, client-approved sites, and final legal review remain launch checks.
