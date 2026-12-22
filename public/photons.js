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
