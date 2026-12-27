export type RouteVariant = 'desktop' | 'compact';

export type Slab = {
  cx: number;
  cy: number;
  hw: number;
  hh: number;
  depth: number;
};

export type RouteGeometry = {
  viewBox: string;
  slabs: readonly Slab[];
  labelDy: number;
  statusDy: number;
  numberOffset: number;
  grid: {
    x: number;
    y: number;
    width: number;
    height: number;
    patternW: number;
    patternH: number;
  };
};

export const routeGeometry: Record<RouteVariant, RouteGeometry> = {
  desktop: {
    viewBox: '0 0 760 480',
    slabs: [
      { cx: 132, cy: 360, hw: 56, hh: 28, depth: 17 },
      { cx: 255, cy: 324, hw: 56, hh: 28, depth: 17 },
      { cx: 378, cy: 288, hw: 56, hh: 28, depth: 17 },
      { cx: 501, cy: 252, hw: 56, hh: 28, depth: 17 },
      { cx: 624, cy: 216, hw: 56, hh: 28, depth: 17 },
    ],
    labelDy: 67,
    statusDy: 83,
    numberOffset: 4.5,
    grid: { x: 22, y: 142, width: 716, height: 320, patternW: 56, patternH: 28 },
  },
  compact: {
    viewBox: '0 0 360 250',
    slabs: [
      { cx: 48, cy: 186, hw: 25, hh: 12.5, depth: 8 },
      { cx: 112, cy: 169, hw: 25, hh: 12.5, depth: 8 },
      { cx: 176, cy: 152, hw: 25, hh: 12.5, depth: 8 },
      { cx: 240, cy: 135, hw: 25, hh: 12.5, depth: 8 },
      { cx: 304, cy: 118, hw: 25, hh: 12.5, depth: 8 },
    ],
    labelDy: 38,
    statusDy: 50,
    numberOffset: 3,
    grid: { x: 6, y: 74, width: 348, height: 168, patternW: 32, patternH: 16 },
  },
};

export type SlabFaces = {
  top: string;
  left: string;
  right: string;
  outline: string;
};

export function slabFaces({ cx, cy, hw, hh, depth }: Slab): SlabFaces {
  const top = `M ${cx} ${cy - hh} L ${cx + hw} ${cy} L ${cx} ${cy + hh} L ${cx - hw} ${cy} Z`;
  const left = `M ${cx - hw} ${cy} L ${cx} ${cy + hh} L ${cx} ${cy + hh + depth} L ${cx - hw} ${cy + depth} Z`;
  const right = `M ${cx} ${cy + hh} L ${cx + hw} ${cy} L ${cx + hw} ${cy + depth} L ${cx} ${cy + hh + depth} Z`;
  const outline = `M ${cx} ${cy - hh} L ${cx + hw} ${cy} L ${cx + hw} ${cy + depth} L ${cx} ${cy + hh + depth} L ${cx - hw} ${cy + depth} L ${cx - hw} ${cy} Z`;
  return { top, left, right, outline };
}
