import { syrupAngle } from "./photons.js";

const byId = id => document.getElementById(id);
const ingredients = document.querySelectorAll("[data-ingredient]");
const slots = document.querySelectorAll("#recipe li");
const order = [];
let secondPass = false;

function message(angle) {
  if (secondPass) return "Back to horizontal! Two Hadamards in a row undo each other.";
  if (order.length === 3) {
    if (angle === 45) return "Order up! Half the light in each channel. Care for seconds?";
    if (angle === -45) return "50/50! The diagonal goes the other way. Swap the syrups.";
    return "The syrups canceled each other out. What could go between them?";
  }
  switch (order.at(-1)) {
    case "maple": return "Maple syrup rotates the polarization by −22.5°.";
    case "agave": return "Agave syrup rotates the polarization by +22.5°.";
    case "tape": return angle === 0 ? "Tape flips the sign of the angle. Zero is still zero." : "Tape flips the sign of the angle.";
    default: return "The cat’s laser is ready.";
  }
}

function render() {
  const firstPass = syrupAngle(order);
  const angle = secondPass ? syrupAngle(order, firstPass) : firstPass;
  for (const button of ingredients) {
    const step = order.indexOf(button.dataset.ingredient) + 1;
    button.disabled = step > 0;
    button.dataset.step = step;
  }
  slots.forEach((slot, i) => { slot.textContent = order[i] || "?"; });

  byId("angle").textContent = (angle > 0 ? "+" : angle < 0 ? "−" : "") + Math.abs(angle) + "°";
  byId("axis").setAttribute("transform", "rotate(" + -angle + " 64 64)");
  const h = Math.round(1000 * Math.cos(angle * Math.PI / 180) ** 2);
  byId("horizontal").style.width = byId("h").textContent = h / 10 + "%";
  byId("vertical").style.width = byId("v").textContent = (1000 - h) / 10 + "%";
  byId("result").textContent = message(angle);
  byId("return-laser").hidden = !secondPass;
  byId("reset").disabled = byId("undo").disabled = order.length === 0;
  byId("seconds").hidden = angle !== 45;
}

for (const button of ingredients) {
  button.addEventListener("click", () => {
    order.push(button.dataset.ingredient);
    render();
  });
}
byId("undo").addEventListener("click", () => {
  if (secondPass) secondPass = false;
  else order.pop();
  render();
});
byId("reset").addEventListener("click", () => {
  order.length = 0;
  secondPass = false;
  render();
});
byId("seconds").addEventListener("click", () => {
  secondPass = true;
  render();
});
render();
byId("bench").hidden = false;
