import { catContrast } from "./photons.js";

const phase = document.querySelector("#phase");
const shutter = document.querySelector("#shutter");
const film = document.querySelector(".film");

function develop() {
  const degrees = Number(phase.value);
  // The etched region adds π to the phase. The two outputs swap brightness.
  const contrast = catContrast(degrees, shutter.checked);
  film.style.setProperty("--a", (1 + contrast) / 2);
  film.style.setProperty("--b", (1 - contrast) / 2);
  film.setAttribute("aria-label", contrast === 0 ? "Both exposures are uniform. No cat."
    : contrast > 0 ? "Dark cat on the left, bright cat on the right."
    : "Bright cat on the left, dark cat on the right.");
  document.querySelector("#angle").value = degrees + "°";
  phase.setAttribute("aria-valuetext", degrees + " degrees. " + film.getAttribute("aria-label"));
  document.querySelector("#escaped").hidden = contrast !== 0;
}

phase.addEventListener("input", develop);
shutter.addEventListener("change", develop);
document.querySelector(".dials").hidden = false;
develop();
