"""Rebuild the local Tangalle OSM derivative from bounded Overpass extracts.

Requires Shapely 2 for offline preparation only. Raw replies belong in ignored
tmp/phase05b/source; no public browser or production build contacts Overpass.
"""

import json
from pathlib import Path
from shapely.geometry import LineString, Point, box, mapping
from shapely.ops import polygonize, unary_union

SOURCE = Path("tmp/phase05b/source")
OUTPUT = Path("public/map-data/tangalle")
BOUNDS = (80.74, 5.98, 80.92, 6.095)  # west, south, east, north
TANGALLE_TOWN = Point(80.7949279, 6.0250847)  # OSM place node, not a dive site
SLUGS = ("shallow-coral-reef", "rocky-reef", "deep-ocean-site", "turtle-reef", "coral-garden", "ocean-pinnacle")
LONGITUDES = (80.755, 80.784, 80.814, 80.843, 80.872, 80.904)
OFFSHORE_OFFSETS = (0.009, 0.011, 0.020, 0.021, 0.025, 0.027)


def source(name):
    reply = json.loads((SOURCE / f"{name}.json").read_text(encoding="utf-8"))
    if "elements" not in reply or "timestamp_osm_base" not in reply.get("osm3s", {}):
        raise ValueError(f"Incomplete source response: {name}")
    return reply


def write_geojson(name, features):
    OUTPUT.mkdir(parents=True, exist_ok=True)
    target = OUTPUT / f"{name}.geojson"
    target.write_text(json.dumps({"type": "FeatureCollection", "features": features}, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
    return target.stat().st_size


region = box(*BOUNDS)
coast_replies = [source("coast-west"), source("coast-east")]
coast_ways = {way["id"]: way for reply in coast_replies for way in reply["elements"]}
coast_lines = [LineString([(vertex["lon"], vertex["lat"]) for vertex in way["geometry"]]).intersection(region) for way in coast_ways.values()]
pieces = list(polygonize(unary_union([region.boundary, *coast_lines])))
land_pieces = [polygon for polygon in pieces if polygon.contains(TANGALLE_TOWN)]
if len(pieces) != 2 or len(land_pieces) != 1 or not land_pieces[0].is_valid:
    raise ValueError("Clipped coastline did not produce exactly one valid town-containing land polygon and one sea polygon")
land = land_pieces[0].simplify(0.000045, preserve_topology=True)
if not land.is_valid or not land.contains(TANGALLE_TOWN):
    raise ValueError("Simplified land geometry is invalid")
land_size = write_geojson("land", [{"type": "Feature", "properties": {"source": "OpenStreetMap coastline"}, "geometry": mapping(land)}])

road_replies = [source("roads-west"), source("roads-east")]
roads_by_id = {road["id"]: road for reply in road_replies for road in reply["elements"]}
road_features = []
for road in roads_by_id.values():
    tags = road.get("tags", {})
    road_class = tags.get("highway")
    if road_class not in {"primary", "secondary", "tertiary"} and not (road_class in {"residential", "unclassified"} and tags.get("name")):
        continue
    geometry = LineString([(vertex["lon"], vertex["lat"]) for vertex in road["geometry"]]).intersection(region).simplify(0.000055, preserve_topology=True)
    if geometry.is_empty or geometry.length < 0.00025:
        continue
    road_features.append({"type": "Feature", "properties": {"osmId": road["id"], "class": road_class, "name": tags.get("name")}, "geometry": mapping(geometry)})
road_size = write_geojson("roads", road_features)

place_reply = source("places")
place_features = []
for place in place_reply["elements"]:
    name = place.get("tags", {}).get("name")
    if name not in {"Tangalle", "Goyambokka", "Medaketiya", "Marakolliya", "Rekawa"}:
        continue
    place_features.append({"type": "Feature", "properties": {"osmId": place["id"], "name": name}, "geometry": {"type": "Point", "coordinates": [place["lon"], place["lat"]]}})
place_size = write_geojson("places", place_features)

# Positions are interface demonstrations, derived from the mapped coast at
# each longitude and pushed offshore. They are not client-verified site data.
demonstration_markers = []
for slug, longitude, offset in zip(SLUGS, LONGITUDES, OFFSHORE_OFFSETS):
    meridian = LineString([(longitude, BOUNDS[1]), (longitude, BOUNDS[3])])
    intersection = land.boundary.intersection(meridian)
    points = list(intersection.geoms) if hasattr(intersection, "geoms") else [intersection]
    coastal_latitudes = [point.y for point in points if point.geom_type == "Point" and BOUNDS[1] < point.y < BOUNDS[3]]
    if not coastal_latitudes:
        raise ValueError(f"No coastline intersection for {slug}")
    latitude = min(coastal_latitudes) - offset
    marker = Point(longitude, latitude)
    if not region.contains(marker) or land.buffer(0.002).contains(marker):
        raise ValueError(f"Illustrative marker is not safely offshore: {slug}")
    demonstration_markers.append({"slug": slug, "latitude": round(latitude, 6), "longitude": longitude, "status": "illustrative-unverified"})

metadata = {
    "dataset": "OpenStreetMap bounded Tangalle vector extract",
    "sourceUrl": "https://overpass-api.de/api/interpreter",
    "sourceTimestampUtc": max(reply["osm3s"]["timestamp_osm_base"] for reply in [*coast_replies, *road_replies, place_reply]),
    "bounds": {"south": BOUNDS[1], "west": BOUNDS[0], "north": BOUNDS[3], "east": BOUNDS[2]},
    "license": "ODbL-1.0", "attribution": "© OpenStreetMap contributors",
    "processing": {"coastline": "clip source ways; polygonize with region boundary; choose polygon containing sourced Tangalle town node; topology-preserving simplify 0.000045 degrees", "roads": "clip; select primary/secondary/tertiary and named residential/unclassified; topology-preserving simplify 0.000055 degrees", "coordinates": "WGS84 GeoJSON [longitude, latitude]"},
    "demonstrationMarkers": demonstration_markers,
}
(OUTPUT / "metadata.json").write_text(json.dumps(metadata, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print({"land": land_size, "roads": road_size, "places": place_size, "metadata": (OUTPUT / "metadata.json").stat().st_size, "roads_count": len(road_features), "places_count": len(place_features), "markers": demonstration_markers})
