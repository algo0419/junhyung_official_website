// A small wave tank for the thumbnails. Simulate only while ripples are visible.
(() => {
  const size = 132;
  const clamp = x => Math.min(size - 1, Math.max(0, x));
  for (const img of document.querySelectorAll(".contact-sheet img")) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    canvas.setAttribute("aria-hidden", "true");
    const context = canvas.getContext("2d");
    if (!context) continue;
    const frame = context.createImageData(size, size);
    const pixels = new Uint32Array(frame.data.buffer);
    let now = new Float32Array(size * size);
    let old = new Float32Array(size * size);
    let original, until = 0, running = false;

    function paint(time) {
      if (time >= until || document.body.classList.contains("paused")) {
        canvas.remove();
        now.fill(0);
        old.fill(0);
        running = false;
        return;
      }
      for (let y = 1; y < size - 1; y++) {
        for (let x = 1; x < size - 1; x++) {
          const p = y * size + x;
          const a = now[p - 1], b = now[p + 1], c = now[p - size], d = now[p + size];
          old[p] = ((a + b + c + d) / 2 - old[p]) * .965;
          pixels[p] = original[clamp(Math.round(y + c - d)) * size + clamp(Math.round(x + a - b))];
        }
      }
      [old, now] = [now, old];
      context.putImageData(frame, 0, 0);
      requestAnimationFrame(paint);
    }

    img.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || !img.naturalWidth || document.body.classList.contains("paused")) return;
      if (!original) {
        context.drawImage(img, 0, 0, size, size);
        original = new Uint32Array(context.getImageData(0, 0, size, size).data.buffer);
      }
      const rect = img.getBoundingClientRect();
      const x = clamp(Math.floor((event.clientX - rect.left) / rect.width * size));
      const y = clamp(Math.floor((event.clientY - rect.top) / rect.height * size));
      if (!x || !y || x === size - 1 || y === size - 1) return;
      now[y * size + x] = 14;
      until = performance.now() + 1100;
      if (!running) {
        running = true;
        img.after(canvas);
        requestAnimationFrame(paint);
      }
    });
  }
})();
