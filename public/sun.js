import { photonsAtB } from "./photons.js";

const counter = document.querySelector("#counts");
const last = document.querySelector("#last");
const names = ["[2, 0]", "[1, 1]", "[0, 2]"];

function send(n) {
  const mode = counter.querySelector("input:checked").value;
  const cells = document.querySelectorAll("#" + mode + " td");
  const counts = [0, 0, 0];
  for (let i = 0; i < n; i++) counts[photonsAtB(mode, Math.random())]++;
  cells.forEach((cell, i) => {
    cell.textContent = Number(cell.textContent) + counts[i];
  });
  last.textContent = n === 1 ? "Last pair  " + names[counts.indexOf(1)]
    : counts[1] + " of the last 100 pairs split up.";
}
document.querySelector("#pair").addEventListener("click", () => send(1));
document.querySelector("#batch").addEventListener("click", () => send(100));
document.querySelector("#reset").addEventListener("click", () => {
  counter.querySelectorAll("td").forEach(cell => { cell.textContent = "0"; });
  last.textContent = "Waiting for the first pair…";
});
counter.hidden = false;
