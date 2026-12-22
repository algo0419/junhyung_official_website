(() => {
  const lines = [...document.querySelectorAll(".draft span")];
  const type = document.getElementById("type");
  const undo = document.getElementById("undo");
  const filed = document.querySelector(".filed");
  let position = 0;
  function update() {
    const done = position === lines.length - 1;
    lines.forEach((line, i) => { line.hidden = i > position; });
    type.textContent = done ? "Start over" : "Type a sentence";
    undo.disabled = !position;
    filed.hidden = !done;
  }
  function advance() {
    position = (position + 1) % lines.length;
    update();
  }
  type.addEventListener("click", advance);
  undo.addEventListener("click", () => { position--; update(); });
  document.addEventListener("keydown", event => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.repeat || event.isComposing) return;
    if (event.key === "Backspace") {
      event.preventDefault();
      undo.click();
    } else if (/^[a-z]$/i.test(event.key) && filed.hidden) {
      advance();
    }
  });
  update();
  document.querySelector(".keys").hidden = false;
})();
