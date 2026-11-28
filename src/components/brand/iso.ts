/**
 * Geometry for the isometric tiles borrowed from the TryGone mark: a forest top
 * face with a clay left side and a sage right side.
 */
export function isoBlock(cx: number, cy: number, width: number, depth: number) {
  const w = width / 2;
  const h = width * 0.29;
  const p = (points: [number, number][]) => points.map(([x, y]) => `${+x.toFixed(2)},${+y.toFixed(2)}`).join(" ");
  return {
    top: p([[cx, cy - h], [cx + w, cy], [cx, cy + h], [cx - w, cy]]),
    left: p([[cx - w, cy], [cx, cy + h], [cx, cy + h + depth], [cx - w, cy + depth]]),
    right: p([[cx + w, cy], [cx, cy + h], [cx, cy + h + depth], [cx + w, cy + depth]]),
  };
}
