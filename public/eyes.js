import { clamp, closeup, printPhoto, redCount, tint } from "./pixels.js";

const byId = id => document.getElementById(id);
const photo = byId("photo");
const canvas = photo.querySelector("canvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });
const { width, height } = canvas;
const full = { x: 0, y: 0, width, height };
const action = byId("action");
const reading = byId("reading");
const pin = byId("pin");
const lens = byId("lens").getContext("2d");
const versions = byId("versions");
const instruction = byId("instruction");
const format = n => n.toLocaleString("en-US");
const point = { x: width / 2, y: height / 2 };
let view = full;
let stage = "taste";
let picks = 0;
let target;
let pixels;

const image = byId("negative");
await image.decode();
ctx.drawImage(image, 0, 0, width, height);
const source = ctx.getImageData(0, 0, width, height).data;
const print = printPhoto(source, width);
const versionsByName = { print, cyan: tint(source), full: source };

// Always read from the original-resolution buffer, never the enlarged display.
function show(data, area = full) {
  pixels = data;
  view = area;
  ctx.putImageData(new ImageData(pixels, width, height), 0, 0);
  if (view !== full) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(canvas, view.x, view.y, view.width, view.height, 0, 0, width, height);
  }
  photo.classList.toggle("enlarged", view !== full);
  byId("film").textContent = view === full ? "432 × 288 · AI photo" : "36× loupe";
  pin.hidden = true;
}

function mark() {
  pin.style.left = (point.x - view.x + 0.5) / view.width * 100 + "%";
  pin.style.top = (point.y - view.y + 0.5) / view.height * 100 + "%";
  pin.hidden = false;
}

function receipt() {
  const start = 4 * (point.y * width + point.x);
  const rgb = [...pixels.slice(start, start + 3)];
  const hex = "#" + rgb.map(n => n.toString(16).padStart(2, "0")).join("").toUpperCase();
  byId("values").textContent = rgb.map((n, i) => "RGB"[i] + n).join(" ");
  byId("hex").textContent = hex;
  byId("chip").style.background = hex;
  // Crop the actual source grid so the dots are visible even on a phone.
  lens.clearRect(0, 0, 77, 77);
  lens.canvas.classList.add("active");
  lens.imageSmoothingEnabled = false;
  const scale = width / view.width;
  const x = (point.x - view.x - 3) * scale;
  const y = (point.y - view.y - 3) * scale;
  lens.drawImage(canvas, x, y, 7 * scale, 7 * scale, 0, 0, 77, 77);
  lens.strokeStyle = "#fff";
  lens.strokeRect(32.5, 32.5, 12, 12);
  lens.strokeStyle = "#111";
  lens.strokeRect(31.5, 31.5, 14, 14);
  mark();
}

function scan() {
  stage = "proof";
  byId("proof").hidden = false;
  versions.hidden = false;
  const selected = versions.querySelector("input:checked").value;
  show(versionsByName[selected]);
  receipt();
  const n = redCount(pixels);
  reading.textContent = format(width * height) + " checked.\n" + format(n) + " red pixels.";
  instruction.textContent = selected === "print" ? "No red pixels. Try another berry or compare the three versions."
    : selected === "cyan" ? "No red pixels here either. How do the berries look now?"
    : "This is the original. Try picking the same berry again.";
  action.textContent = "Hide ONE for real";
}

function hideOne(index = Math.floor(Math.random() * width * height)) {
  stage = "hunt";
  picks = 0;
  byId("proof").hidden = true;
  versions.hidden = true;
  byId("prize").hidden = true;
  byId("address").hidden = true;
  byId("share").textContent = "Copy challenge link";
  const next = print.slice();
  target = { x: index % width, y: Math.floor(index / width) };
  next.set([255, 0, 0], index * 4);
  show(next);
  point.x = width / 2;
  point.y = height / 2;
  byId("values").textContent = "R — G — B —";
  byId("hex").textContent = "#??????";
  byId("chip").style.background = "";
  lens.clearRect(0, 0, 77, 77);
  lens.canvas.classList.remove("active");
  instruction.textContent = "One pixel really is red now. Pick a spot and follow the arrows.";
  reading.textContent = "Get close and the loupe opens.";
  action.textContent = "Hint (+3 picks)";
  photo.focus({ preventScroll: true });
}

function magnify() {
  show(pixels, closeup(target, point, width, height));
  point.x = view.x + 6;
  point.y = view.y + 4;
  instruction.textContent = "Now pick the one red square.";
  reading.textContent = "Magnified 36×.\nYou’re close!";
  action.textContent = "Zoom out";
}

function hunt() {
  const dx = target.x - point.x;
  const dy = target.y - point.y;
  const distance = Math.hypot(dx, dy);
  if (distance === 0) {
    stage = "won";
    show(pixels);
    receipt();
    instruction.textContent = "Found it! The next latte is on the cat.";
    reading.textContent = "1 red pixel.\n" + picks + (picks === 1 ? " pick." : " picks.");
    action.textContent = "Hide another";
    byId("prize").hidden = false;
  } else if (view === full && distance <= 14) {
    magnify();
  } else {
    const direction = ["→", "↘", "↓", "↙", "←", "↖", "↑", "↗"];
    const arrow = direction[(Math.round(Math.atan2(dy, dx) * 4 / Math.PI) + 8) % 8];
    reading.textContent = "Pick " + picks + " · " + arrow + " " + Math.round(distance) + " px away";
  }
}

photo.addEventListener("keydown", event => {
  const arrows = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
  const move = arrows[event.key];
  if (!move || stage === "won") return;
  event.preventDefault();
  const step = event.shiftKey && view === full ? 10 : 1;
  point.x = clamp(point.x + move[0] * step, view.x, view.x + view.width - 1);
  point.y = clamp(point.y + move[1] * step, view.y, view.y + view.height - 1);
  mark();
});

photo.addEventListener("click", event => {
  if (stage === "won") return;
  if (event.detail) {
    const box = canvas.getBoundingClientRect();
    point.x = view.x + clamp(Math.floor((event.clientX - box.left) / box.width * view.width), 0, view.width - 1);
    point.y = view.y + clamp(Math.floor((event.clientY - box.top) / box.height * view.height), 0, view.height - 1);
  }
  receipt();
  if (stage === "proof") return;
  picks++;
  if (stage === "hunt") hunt();
  else if (picks >= 3) scan();
  else reading.textContent = picks === 1 ? "No red here.\nTwo tries left." : "Still no red.\nLast try!";
});

action.addEventListener("click", () => {
  if (stage === "taste") scan();
  else if (stage !== "hunt") hideOne();
  else if (view === full) {
    picks += 3;
    magnify();
  } else {
    show(pixels);
    action.textContent = "Hint (+3 picks)";
    instruction.textContent = "Follow the arrows to the red pixel.";
    reading.textContent = "Back to full size.";
  }
});

versions.addEventListener("change", scan);

// A challenge link contains only the pixel index, kept in the URL fragment.
byId("share").addEventListener("click", async () => {
  const link = new URL(location.href);
  link.hash = "hunt-" + (target.y * width + target.x).toString(36);
  try {
    await navigator.clipboard.writeText(link.href);
    byId("share").textContent = "Link copied!";
  } catch {
    const address = byId("address");
    address.hidden = false;
    address.value = link.href;
    address.select();
  }
});

byId("red").disabled = false;
byId("red").addEventListener("click", () => {
  byId("red").style.color = "inherit";
  byId("aside").hidden = false;
});

byId("fallback").hidden = true;
byId("counter").hidden = false;
function openChallenge() {
  const match = location.hash.match(/^#hunt-([a-z0-9]{1,4})$/);
  if (!match) return;
  const index = parseInt(match[1], 36);
  if (index < width * height) hideOne(index);
}
show(print);
openChallenge();
window.addEventListener("hashchange", openChallenge);
