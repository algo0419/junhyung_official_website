(() => {
  const key = "junhyung:photons";
  const count = document.querySelector("#count");
  const path = document.querySelector(".pathway");
  const dial = document.querySelector(".dial");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let total = 0;
  let clearLamp;
  function display() {
    count.textContent = String(total).padStart(7, "0");
  }
  function read() {
    try { total = Math.max(0, parseInt(localStorage.getItem(key), 10) || 0); } catch { /* File preview. */ }
    display();
  }
  read();
  document.querySelector("#counter").hidden = false;
  window.addEventListener("storage", event => { if (event.key === key) read(); });
  window.addEventListener("pageshow", event => { if (event.persisted) read(); });
  document.querySelector("[data-fire]").addEventListener("click", () => {
    total++;
    display();
    try { localStorage.setItem(key, String(total)); } catch { /* Keep counting in this room. */ }
    if (reduce.matches) return;
    const dot = document.createElement("i");
    dot.className = "flash";
    path.append(dot);
    setTimeout(() => {
      dot.remove();
      dial.classList.add("lit");
      clearTimeout(clearLamp);
      clearLamp = setTimeout(() => dial.classList.remove("lit"), 190);
    }, 480);
  });
})();
