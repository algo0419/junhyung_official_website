// Build a checkerboard like a halftone print. In a warm region each
// red-leading sample becomes either yellow (R=G) or magenta (R=B).
export function printPhoto(rgba, width) {
  const result = rgba.slice();
  for (let i = 0; i < result.length; i += 4) {
    const red = Math.round(rgba[i] * 0.84);
    result[i] = red;
    if (red <= Math.max(rgba[i + 1], rgba[i + 2])) continue;
    const pixel = i / 4;
    const yellow = (pixel % width + Math.floor(pixel / width)) % 2 === 0;
    const high = yellow ? 1 : 2;
    const low = yellow ? 2 : 1;
    result[i + high] = red;
    result[i + low] = Math.max(0, rgba[i + low] * 2 - red);
  }
  return result;
}

// Akiyoshi Kitaoka's two-color method, with a 25% red contribution.
// Keep the two cyan channels identical. The source photo stays intact.
export function tint(rgba) {
  const result = rgba.slice();
  for (let i = 0; i < result.length; i += 4) {
    const gray = rgba[i] * 0.25;
    const cyan = (rgba[i + 1] + rgba[i + 2]) / 2;
    result[i] = gray;
    result[i + 1] = result[i + 2] = gray + cyan * 0.75;
  }
  return result;
}

export function redCount(rgba) {
  let count = 0;
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i] > rgba[i + 1] && rgba[i] > rgba[i + 2]) count++;
  }
  return count;
}

export function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

// The loupe covers 12 × 8 actual source pixels, even along an edge.
export function closeup(target, near, width, height) {
  const x = clamp(near.x - 6, target.x - 10, target.x - 1);
  const y = clamp(near.y - 4, target.y - 6, target.y - 1);
  return { x: clamp(x, 0, width - 12), y: clamp(y, 0, height - 8), width: 12, height: 8 };
}
