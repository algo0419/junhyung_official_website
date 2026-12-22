import { inscription, stage, surfaceAt } from "./crystal.js";
import { cx, cy, microscope } from "./microscope.js";
import { tiltGif } from "./tilt-gif.js";

const $ = id => document.getElementById(id);
const canvas = $("scope");
const screen = canvas.getContext("2d");
const scope = microscope();
const history = [];
let demo = true;
let beam;
let frame;
let souvenir;

function render() {
  const angle = Number($("tilt").value);
  $("angle").value = (angle > 0 ? "+" : "") + angle + "°";
  scope.render(screen, angle);
}

function hideGif() {
  if (!souvenir) return;
  $("souvenir").hidden = true;
  $("preview").remove();
  $("download").removeAttribute("href");
  URL.revokeObjectURL(souvenir);
  souvenir = null;
}

function update() {
  frame = null;
  hideGif();
  // Replacing the typeset inscription leaves the freehand marks in place.
  const latest = history.findLast(entry => !entry.path);
  const marks = demo ? inscription("NANO").marks : [...(latest?.marks || [])];
  const faces = new Set(latest?.faces);
  for (const stroke of history) {
    if (!stroke.path) continue;
    marks.push(stroke);
    for (const face of stroke.faces) faces.add(face);
  }
  scope.expose(marks);
  render();
  $("undo").disabled = !history.length;
  $("wiggle").hidden = faces.size < 3;
  $("count").textContent = demo ? "Demo" : faces.size + (faces.size === 1 ? " face" : " faces");
  let message = "Try writing across an edge.";
  if (demo) message = "NANO is a sample. Your first mark starts a fresh diamond.";
  else if (faces.size >= 3) message = "You got " + faces.size + " faces on one grain! Your souvenir is ready.";
  else if (faces.size === 2) message = faces.has(3) ? "One more face. Try the upper corners." : "One more face. Try the little triangle at the bottom.";
  if (!$("water").checked) message = "Dry scan. The beam leaves no groove. Switch the water vapor back on.";
  if ($("feedback").textContent !== message) $("feedback").textContent = message;
}

function trace(event) {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * canvas.width / rect.width - cx;
  const y = (event.clientY - rect.top) * canvas.height / rect.height - cy;
  const { last, stroke, view } = beam;
  const steps = last ? Math.ceil(Math.hypot(x - last.x, y - last.y) / 4) : 1;
  // Subdivide fast strokes so a drag across a ridge follows both faces.
  for (let i = 1; i <= steps; i++) {
    const px = last ? last.x + (x - last.x) * i / steps : x;
    const py = last ? last.y + (y - last.y) * i / steps : y;
    const hit = surfaceAt(view, px, py);
    if (!hit) {
      beam.drawing = false;
      continue;
    }
    if (!stroke.faces.size) {
      demo = false;
      history.push(stroke);
    }
    stroke.faces.add(hit.face);
    // Give a stationary tap a round cap even when the browser drops zero-length segments.
    if (!beam.drawing) stroke.path.moveTo(hit.x - 0.25, hit.y);
    stroke.path.lineTo(hit.x, hit.y);
    beam.drawing = true;
  }
  beam.last = { x, y };
  if (stroke.faces.size && !frame) frame = requestAnimationFrame(update);
}

canvas.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0 || beam || !$("water").checked) return;
  canvas.setPointerCapture(event.pointerId);
  beam = {
    id: event.pointerId, view: stage(Number($("tilt").value)),
    stroke: { path: new Path2D(), faces: new Set() }
  };
  trace(event);
});
canvas.addEventListener("pointermove", event => {
  if (event.pointerId === beam?.id) trace(event);
});
canvas.addEventListener("pointerup", event => {
  if (event.pointerId === beam?.id) trace(event);
});
canvas.addEventListener("lostpointercapture", event => {
  if (event.pointerId !== beam?.id) return;
  if (!beam.stroke.faces.size) $("feedback").textContent = "That’s the mount. Aim for the crystal in the middle.";
  beam = null;
});

$("tilt").addEventListener("input", render);
$("level").addEventListener("click", () => {
  $("tilt").value = 0;
  render();
});
$("water").addEventListener("change", update);
$("letters").addEventListener("submit", event => {
  event.preventDefault();
  const text = $("word").value.trim().replace(/\s/g, "").slice(0, 4);
  if (!text || !$("water").checked) return;
  history.push(inscription(text));
  demo = false;
  update();
});
$("undo").addEventListener("click", () => {
  history.pop();
  update();
});
$("clear").addEventListener("click", () => {
  history.length = 0;
  $("word").value = "";
  demo = false;
  update();
});
$("save").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "diamond-graffiti.png";
  link.href = canvas.toDataURL();
  link.click();
});
$("wiggle").addEventListener("click", () => {
  hideGif();
  souvenir = URL.createObjectURL(tiltGif(scope.render));
  const preview = new Image(288, 216);
  preview.id = "preview";
  preview.alt = "Your inscription rocking from side to side";
  preview.src = $("download").href = souvenir;
  $("souvenir").prepend(preview);
  $("souvenir").hidden = false;
  $("download").focus();
});
$("stop").addEventListener("click", () => {
  hideGif();
  $("wiggle").focus();
});

update();
$("station").hidden = false;
