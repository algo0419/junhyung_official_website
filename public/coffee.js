// Let the browser's legacy color parser do the work on a real table cell.
const order = document.querySelector("#drink");
const cup = document.querySelector("#brew");
function pour() {
  cup.setAttribute("bgcolor", order.value);
  const rgb = getComputedStyle(cup).backgroundColor.match(/^rgb\((\d+), (\d+), (\d+)\)$/);
  document.querySelector("#color").value = rgb
    ? "#" + rgb.slice(1).map(n => Number(n).toString(16).padStart(2, "0")).join("").toUpperCase()
    : "Empty cup";
}
document.querySelector(".your-order").hidden = false;
order.addEventListener("input", pour);
pour();
