(() => {
  const dial = document.getElementById("tune");
  const signal = document.getElementById("signal");
  const display = document.getElementById("offset");
  function tune() {
    const distance = Number(dial.value);
    signal.setAttribute("transform", "translate(" + 3 * distance + " 0)");
    display.textContent = distance === 0 ? "0 GHz • Matched!" : (distance > 0 ? "+" : "−") + Math.abs(distance) + " GHz";
    document.getElementById("matched").hidden = distance !== 0;
    dial.setAttribute("aria-valuetext", display.textContent);
  }
  dial.addEventListener("input", tune);
  tune();
})();
