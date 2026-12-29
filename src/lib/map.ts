import land from "../assets/map/tangalle-land.json";

// Area covered by the OpenStreetMap extract.
const bounds = { west: 80.74, east: 80.92, south: 5.98, north: 6.095 };

export const mapWidth = 1000;
const scale = mapWidth / (bounds.east - bounds.west);
// This close to the equator, a degree of longitude and latitude are nearly equal in length.
export const mapHeight = Math.round((bounds.north - bounds.south) * scale);

export function project(longitude: number, latitude: number) {
  return {
    x: Number(((longitude - bounds.west) * scale).toFixed(1)),
    y: Number(((bounds.north - latitude) * scale).toFixed(1)),
  };
}

export const landPath = land.features
  .flatMap(({ geometry }) => geometry.coordinates as [number, number][][])
  .map((ring) => {
    const points = ring.map(([longitude, latitude]) => {
      const { x, y } = project(longitude, latitude);
      return `${x} ${y}`;
    });
    return `M${points.join("L")}Z`;
  })
  .join("");
