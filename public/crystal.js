// Orthographic view of a regular octahedron along [111]. On each visible
// plane, depth is affine in x and y. Tilt stays below the first edge-on view.
export const radius = 318;
const h = radius * Math.SQRT1_2;
const w = radius * Math.sqrt(3) / 2;
const top = [0, -radius], bottom = [0, radius];
const nw = [-w, -radius / 2], ne = [w, -radius / 2];
const sw = [-w, radius / 2], se = [w, radius / 2];
export const facets = [
  [top, se, sw], [nw, top, sw], [ne, se, top], [bottom, sw, se]
];

// Each matrix takes the untilted drawing to its position on the stage.
export function stage(degrees) {
  const angle = degrees * Math.PI / 180;
  const cos = Math.cos(angle), shift = h * Math.sin(angle);
  return facets.map(([[x, y]], i) => {
    if (i === 0) return [cos, 0, 0, 1, shift, 0];
    // A side face runs from depth h on the shared edge to -h at its tip.
    const slope = 4 * shift / (radius * radius);
    return [cos - x * slope, 0, -y * slope, 1, 3 * shift, 0];
  });
}

// Map a screen point back to the crystal so a groove stays on its own face.
export function surfaceAt(view, screenX, y) {
  for (const [face, triangle] of facets.entries()) {
    const [scale, , shear, , dx] = view[face];
    const x = (screenX - shear * y - dx) / scale;
    const inside = triangle.every(([ax, ay], i) => {
      const [bx, by] = triangle[(i + 1) % 3];
      return (bx - ax) * (y - ay) >= (by - ay) * (x - ax) - 1e-7;
    });
    if (inside) return { x, y, face };
  }
  return null;
}

// Four letters follow the NA / N / O layout in the paper.
export function inscription(text) {
  const letters = Array.from(text);
  const positions = [
    [[0, 0, 150]],
    [[-180, -118, 102], [48, 48, 128]],
    [[-180, -118, 102], [34, 46, 108], [0, 219, 80]],
    [[-224, -118, 70], [-151, -143, 70], [34, 46, 108], [0, 219, 80]]
  ][letters.length - 1];
  const marks = positions.map(([x, y, size], i) => ({ letter: letters[i], x, y, size }));
  const level = stage(0);
  const faces = marks.map(({ x, y }) => surfaceAt(level, x, y).face);
  return { marks, faces };
}
