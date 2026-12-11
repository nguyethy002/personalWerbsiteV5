import type { ComponentType, CSSProperties } from "react";
import { Cinema, Library, Lighthouse, Peak, PostOffice, PrintFactory, TeaHouse, Workshop } from "./mapArt";

// Shared by the full map and the mini map in the side bar.
// Positions are percentages of the map: [x, y] on wide screens and on tall ones.
export type Pos = [number, number];
export type Place = { art: ComponentType; name: string; wide: Pos; tall: Pos; mini: Pos };

export const PLACES: Record<string, Place> = {
  "/": { art: TeaHouse, name: "The Tea House", wide: [15, 62], tall: [27, 19], mini: [34, 9] },
  "/dashboard": { art: Lighthouse, name: "The Lighthouse", wide: [26, 31], tall: [72, 27], mini: [66, 20] },
  "/project": { art: Workshop, name: "The Workshop", wide: [37, 62], tall: [29, 37], mini: [34, 31] },
  "/blog": { art: PostOffice, name: "The Post Office", wide: [48, 29], tall: [72, 46], mini: [66, 42] },
  "/books": { art: Library, name: "The Little Library", wide: [58, 62], tall: [28, 56], mini: [34, 53] },
  "/adventure": { art: Peak, name: "Explorer's Peak", wide: [69, 30], tall: [72, 65], mini: [66, 65] },
  "/prints": { art: PrintFactory, name: "The Print Factory", wide: [83, 42], tall: [29, 74], mini: [34, 76] },
  "/youtube": { art: Cinema, name: "The Cinema", wide: [76, 76], tall: [66, 84], mini: [66, 87] },
};

// Little extras on the map, each [wide, tall]
export const TREES: [Pos, Pos][] = [
  [[23, 46], [50, 26]],
  [[37, 44], [14, 47]],
  [[50, 46], [52, 44]],
  [[62, 44], [86, 56]],
  [[75, 48], [50, 67]],
  [[30, 80], [40, 89]],
  [[56, 80], [12, 66]],
  [[13, 40], [87, 36]],
];
export const WAVES: [Pos, Pos][] = [
  [[4, 22], [5, 35]],
  [[96, 36], [95, 22]],
  [[60, 96], [50, 96]],
  [[97, 86], [95, 82]],
  [[30, 6], [42, 6]],
];

export const pos = ([wx, wy]: Pos, [tx, ty]: Pos) =>
  ({ "--wx": `${wx}%`, "--wy": `${wy}%`, "--tx": `${tx}%`, "--ty": `${ty}%` }) as CSSProperties;

// Smooth curve through the points (Catmull-Rom as cubic Béziers), in map %
export const trail = (pts: Pos[]) => {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[Math.max(i - 1, 0)];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const [x3, y3] = pts[Math.min(i + 2, pts.length - 1)];
    d += ` C${x1 + (x2 - x0) / 6},${y1 + (y2 - y0) / 6} ${x2 - (x3 - x1) / 6},${y2 - (y3 - y1) / 6} ${x2},${y2}`;
  }
  return d;
};

// The island, drawn in the same 0–100 space as the places
export const ISLAND =
  "M12,26 C18,12 32,14 41,18 C51,10 66,12 74,18 C85,14 93,24 90,38 C95,50 91,62 91,72 C92,86 80,92 68,88 C56,94 44,90 34,91 C20,95 9,88 9,76 C5,64 9,52 7,42 C6,33 8,29 12,26 Z";

export const isCurrent = (to: string, path: string) => (to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`));

