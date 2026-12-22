(() => {
  const canvas = document.querySelector("canvas");
  const pen = canvas.getContext("2d");
  const sheet = document.querySelector(".cut-sheet");
  const { width, height } = canvas;
  const save = document.getElementById("keep");
  let stroke;
  let wave = 0;
  pen.strokeStyle = "#153faa";
  pen.lineWidth = 5;
  pen.lineCap = pen.lineJoin = "round";

  function draw(event) {
    if (stroke !== event.pointerId) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * width / rect.width;
    const y = (event.clientY - rect.top) * height / rect.height;
    pen.lineTo(x, y);
    pen.stroke();
    pen.beginPath();
    pen.moveTo(x, y);
  }
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    stroke = event.pointerId;
    canvas.setPointerCapture(stroke);
    pen.beginPath();
    draw(event);
  });
  canvas.addEventListener("pointermove", draw);
  canvas.addEventListener("lostpointercapture", event => {
    if (event.pointerId === stroke) stroke = undefined;
  });
  document.getElementById("wave").addEventListener("click", () => {
    const top = 449 + (wave % 8) * 37;
    pen.beginPath();
    for (let x = 0; x <= width; x += 3) {
      pen.lineTo(x, top + Math.sin(x / 34 + wave) * 16 + Math.cos(x / 50) * 8 + Math.random() * 4);
    }
    pen.stroke();
    wave++;
  });
  document.getElementById("wipe").addEventListener("click", () => {
    pen.clearRect(0, 0, width, height);
    wave = 0;
  });

  // The boat sits in the bottom right cell of the same sheet used in the menu.
  save.disabled = true;
  sheet.decode().then(() => { save.disabled = false; }).catch(() => { save.hidden = true; });
  save.addEventListener("click", () => {
    const card = document.createElement("canvas");
    card.width = width;
    card.height = height;
    const ctx = card.getContext("2d");
    ctx.fillStyle = "#fff7d9";
    ctx.fillRect(0, 0, width, height);
    const size = sheet.naturalWidth / 3;
    ctx.drawImage(sheet, size * 2, size * 2, size, size, 384, 0, 512, 512);
    ctx.drawImage(canvas, 0, 0);
    const link = document.createElement("a");
    link.href = card.toDataURL("image/png");
    link.download = "berlin-postcard.png";
    link.click();
  });
  document.querySelector(".pencils").hidden = false;
})();
