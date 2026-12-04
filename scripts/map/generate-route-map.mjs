// Builds components/map/routeMapData.ts: a Mercator view of the Portland ME →
// Boston MA area. Land and state lines: us-atlas states-10m (U.S. Census
// Bureau); highways, route and towns: hand-placed approximate coordinates.
import { readFileSync, writeFileSync } from "node:fs";
import { feature, mesh } from "topojson-client";

// Run from the repository root: node scripts/map/generate-route-map.mjs components/map/routeMapData.ts
// (needs the us-atlas and topojson-client dev dependencies)
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const topo = JSON.parse(readFileSync(require.resolve("us-atlas/states-10m.json")));
const W = 1000, H = 850;
const C = { lon: -70.72, lat: 43.0 };
const LON_SPAN = 3.4;
const rad = (d) => (d * Math.PI) / 180;
const my = (lat) => Math.log(Math.tan(Math.PI / 4 + rad(lat) / 2));
const k = W / rad(LON_SPAN);
const P = ([lat, lon]) => [W / 2 + (rad(lon) - rad(C.lon)) * k, H / 2 - (my(lat) - my(C.lat)) * k];
const r1 = (v) => Math.round(v * 10) / 10;
const near = ([x, y]) => x > -300 && x < W + 300 && y > -300 && y < H + 300;

// Chaikin corner cutting: softens the coarse coastline.
function chaikin(pts, closed, n = 2) {
  for (let it = 0; it < n; it++) {
    const out = [];
    const m = pts.length;
    for (let i = 0; i < (closed ? m : m - 1); i++) {
      const a = pts[i], b = pts[(i + 1) % m];
      out.push([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]], [0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]);
    }
    pts = closed ? out : [pts[0], ...out, pts[m - 1]];
  }
  return pts;
}
const poly = (pts, closed) => {
  let d = "", prev = null;
  pts.forEach((p, i) => {
    const [x, y] = p.map(r1);
    if (prev && prev[0] === x && prev[1] === y) return;
    d += (i === 0 ? "M" : "L") + x + " " + y;
    prev = [x, y];
  });
  return d + (closed ? "Z" : "");
};
// Catmull-Rom through the points, as cubic Béziers (smooth roads).
function curve(latlons) {
  const p = latlons.map(P);
  let d = `M${r1(p[0][0])} ${r1(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d;
}

// land + state lines
let land = "";
for (const f of feature(topo, topo.objects.states).features) {
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const pg of polys) {
    const ring = pg[0].map(([lon, lat]) => P([lat, lon]));
    if (ring.some(near)) land += poly(chaikin(ring, true, 1), true);
  }
}
let borders = "";
for (const line of mesh(topo, topo.objects.states, (a, b) => a !== b).coordinates) {
  const pts = line.map(([lon, lat]) => P([lat, lon]));
  if (pts.some(near)) borders += poly(chaikin(pts, false, 1), false);
}

// The driving route: I-295 S / I-95 S / US-1 S
const ROUTE = [
  [43.6591, -70.2568], [43.645, -70.287], [43.624, -70.323], [43.595, -70.356], [43.544, -70.411], [43.493, -70.472],
  [43.43, -70.545], [43.37, -70.59], [43.3, -70.63], [43.22, -70.655], [43.15, -70.68], [43.096, -70.74], [43.065, -70.785],
  [43.0, -70.825], [42.94, -70.86], [42.87, -70.88], [42.8, -70.91], [42.73, -70.96], [42.65, -70.98], [42.57, -70.98],
  [42.53, -71.0], [42.48, -71.015], [42.42, -71.02], [42.385, -71.05], [42.3601, -71.0589],
];
const I95 = [
  [44.2, -69.9], [44.02, -69.97], [43.91, -69.97], [43.86, -70.1], [43.74, -70.25], [43.69, -70.33], [43.62, -70.38],
  ...ROUTE.slice(4, 21),
  [42.51, -71.06], [42.5, -71.13], [42.49, -71.2], [42.42, -71.24], [42.36, -71.26], [42.3, -71.24], [42.23, -71.17],
  [42.16, -71.14], [42.05, -71.22], [41.9, -71.36],
];
const ROADS = [
  { name: "95", kind: "interstate", pts: I95, shield: [43.33, -70.62] },
  { name: "295", kind: "interstate", pts: [[43.74, -70.25], [43.68, -70.27], ...ROUTE.slice(0, 4)] },
  {
    name: "93", kind: "interstate", shield: [42.86, -71.3],
    pts: [[42.2, -71.1], [42.23, -71.03], [42.3, -71.06], [42.36, -71.06], [42.42, -71.1], [42.5, -71.13], [42.62, -71.16], [42.73, -71.19],
      [42.79, -71.22], [42.88, -71.33], [42.99, -71.45], [43.1, -71.47], [43.21, -71.53], [43.45, -71.6], [43.7, -71.63], [44.0, -71.66], [44.3, -71.68]],
  },
  {
    name: "495", kind: "interstate", shield: [42.17, -71.47],
    pts: [[42.84, -70.88], [42.85, -70.95], [42.8, -71.05], [42.74, -71.12], [42.69, -71.17], [42.64, -71.29], [42.6, -71.37], [42.56, -71.44],
      [42.51, -71.5], [42.42, -71.54], [42.34, -71.57], [42.23, -71.52], [42.12, -71.45], [42.05, -71.32], [41.95, -71.18]],
  },
  {
    name: "90", kind: "interstate", shield: [42.17, -72.12],
    pts: [[42.35, -71.06], [42.35, -71.14], [42.35, -71.21], [42.3, -71.38], [42.27, -71.55], [42.22, -71.7], [42.19, -71.85], [42.16, -72.05], [42.12, -72.6]],
  },
  { name: "89", kind: "interstate", shield: [43.25, -71.65], pts: [[43.2, -71.55], [43.3, -71.75], [43.4, -71.95], [43.55, -72.2], [43.7, -72.5]] },
  { name: "3", kind: "highway", pts: [[42.49, -71.2], [42.57, -71.3], [42.65, -71.38], [42.75, -71.47], [42.88, -71.48], [42.99, -71.45]] },
  { name: "101", kind: "highway", pts: [[43.03, -70.8], [42.99, -71.0], [42.97, -71.22], [42.97, -71.39], [42.99, -71.45]] },
  { name: "16", kind: "highway", pts: [[43.08, -70.78], [43.2, -70.88], [43.3, -70.98], [43.45, -71.05], [43.7, -71.12], [44.1, -71.15]] },
  { name: "1", kind: "highway", pts: [[43.66, -70.26], [43.6, -70.33], [43.5, -70.44], [43.36, -70.55], [43.24, -70.62], [43.1, -70.73], [42.95, -70.83], [42.81, -70.87], [42.68, -70.88], [42.56, -70.93], [42.5, -70.98]] },
];

const CITIES = [
  ["Manchester", 42.9956, -71.4548, 2], ["Worcester", 42.2626, -71.8023, 2], ["Concord", 43.2081, -71.5376, 3],
  ["Lowell", 42.6334, -71.3162, 3], ["Nashua", 42.7654, -71.4676, 3], ["Portsmouth", 43.0718, -70.7626, 3],
  ["Lewiston", 44.1004, -70.2148, 3], ["Brunswick", 43.9145, -69.9653, 4], ["Biddeford", 43.4926, -70.4534, 4],
  ["Dover", 43.1979, -70.8737, 4], ["Salem", 42.5195, -70.8967, 4], ["Gloucester", 42.6159, -70.662, 4],
  ["Lawrence", 42.707, -71.1631, 4], ["Framingham", 42.2793, -71.4162, 4], ["Quincy", 42.2529, -71.0023, 4],
  ["Kennebunk", 43.3842, -70.5442, 4], ["Haverhill", 42.7762, -71.0773, 4],
].map(([name, lat, lon, rank]) => ({ name, rank, at: P([lat, lon]).map(r1) }));

const LABELS = [
  { text: "MAINE", kind: "state", at: P([43.98, -70.75]) },
  { text: "NEW HAMPSHIRE", kind: "state", at: P([43.45, -71.15]) },
  { text: "MASSACHUSETTS", kind: "state", at: P([42.45, -71.72]) },
  { text: "Gulf of Maine", kind: "water", at: P([43.05, -69.75]) },
  { text: "Massachusetts Bay", kind: "water", at: P([42.38, -70.55]) },
].map((l) => ({ ...l, at: l.at.map(r1) }));

// screen units per mile at the map's middle latitude
const unitsPerMile = r1((k / Math.cos(rad(C.lat)) / 3958.8) * 100) / 100;

const data = {
  width: W, height: H, unitsPerMile,
  land, borders,
  roads: ROADS.map((r) => ({ name: r.name, kind: r.kind, d: curve(r.pts), shield: r.shield ? P(r.shield).map(r1) : null })),
  route: curve(ROUTE),
  origin: P(ROUTE[0]).map(r1),
  destination: P(ROUTE[ROUTE.length - 1]).map(r1),
  cities: CITIES.filter((c) => c.at[0] > 20 && c.at[0] < W - 20 && c.at[1] > 20 && c.at[1] < H - 20),
  labels: LABELS,
};
const ts = `// Generated by scripts/map/generate-route-map.mjs — do not edit by hand.
// Land and state lines: us-atlas states-10m (U.S. Census Bureau, public
// domain). Highways, route and towns: approximate hand-placed coordinates.
export const ROUTE_MAP = ${JSON.stringify(data)} as const;
`;
writeFileSync(process.argv[2], ts);
console.log("written", (ts.length / 1024).toFixed(1), "KB; units/mile", unitsPerMile, "; cities kept", data.cities.map((c) => c.name).join(", "));
