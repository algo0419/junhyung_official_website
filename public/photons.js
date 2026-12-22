// Index is the count at port B. A balanced, lossless splitter receives
// one photon per port, with all modes matched except possibly polarization.
export function photonsAtB(mode, draw) {
  if (mode === "parallel") return draw < 0.5 ? 0 : 2;
  return draw < 0.25 ? 0 : draw < 0.75 ? 1 : 2;
}

// Relative phase in degrees, for a half-cycle object in the undetected path.
export function catContrast(degrees, blocked) {
  if (blocked || degrees === 90) return 0;
  return Math.cos(degrees * Math.PI / 180);
}

// Physical angle of linear polarization, in degrees (half the Bloch rotation).
// The taped plate is idealized as a half-wave plate with a horizontal axis.
export function syrupAngle(sequence, input = 0) {
  return sequence.reduce((angle, ingredient) => {
    if (ingredient === "maple") return angle - 22.5;
    if (ingredient === "agave") return angle + 22.5;
    if (ingredient === "tape") return angle === 0 ? 0 : -angle;
    throw new TypeError("Unknown ingredient");
  }, input);
}
