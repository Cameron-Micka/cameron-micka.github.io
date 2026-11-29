export type GeographicPoint = readonly [longitude: number, latitude: number];

export const journeyMapExtent = {
  x: -180,
  y: -118,
  width: 360,
  height: 202.5,
} as const;

const radians = Math.PI / 180;

export function projectJourneyPoint([lon, lat]: GeographicPoint) {
  // Miller cylindrical, in longitude-degree units with SVG's downward Y axis.
  return [
    lon,
    (-1.25 / radians) * Math.asinh(Math.tan(0.8 * lat * radians)),
  ] as const;
}
