import { facets, radius, stage } from "./crystal.js";

const width = 960, height = 720;
export const cx = width / 2, cy = 348;

function layer() {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const pen = canvas.getContext("2d");
  pen.translate(cx, cy);
  return pen;
}

function polygon(vertices) {
  const path = new Path2D();
  for (const [x, y] of vertices) path.lineTo(x, y);
  path.closePath();
  return path;
}

function gray(value) {
  return "rgb(" + value + " " + value + " " + value + ")";
}

// Synthesize a grain once. Pits and growth steps turn with the crystal,
// while the surrounding grains and the scale bar stay in the microscope.
function specimen() {
  let seed = 5022;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const ground = layer(), stone = layer();

  function grain(ctx, amount) {
    const image = ctx.getImageData(0, 0, width, height);
    const pixels = image.data;
    for (let i = 0; i < pixels.length; i += 4) {
      const v = pixels[i] + amount * (random() + random() - 1);
      pixels[i] = pixels[i + 1] = pixels[i + 2] = v;
    }
    ctx.putImageData(image, 0, 0);
  }

  function fleck(ctx, x, y, size, shade) {
    const points = [];
    for (let n = 0; n < 7; n++) {
      const angle = n * Math.PI * 2 / 7, r = size * (.55 + random());
      points.push([x + r * Math.cos(angle), y + r * Math.sin(angle)]);
    }
    const chip = polygon(points);
    const fill = ctx.createLinearGradient(x - size, y - size, x, y + size);
    fill.addColorStop(0, gray(shade + 27));
    fill.addColorStop(1, gray(shade - 18));
    ctx.fillStyle = fill;
    ctx.fill(chip);
  }

  ground.fillStyle = "#242424";
  ground.fillRect(-cx, -cy, width, height);
  ground.filter = "blur(4px)";
  for (let i = 0; i < 105; i++) {
    fleck(ground, random() * width - cx, random() * height - cy, 20 + random() * 105, 17 + random() * 42);
  }
  ground.filter = "none";
  for (let i = 0; i < 1800; i++) {
    const a = random() * Math.PI * 2, r = radius * (.83 + random() ** 3 * .98);
    fleck(ground, Math.cos(a) * r, Math.sin(a) * r, 1 + random() ** 5 * 18, 17 + random() * 68);
  }
  grain(ground, 26);

  for (const [index, face] of facets.entries()) {
    const region = polygon(face);
    stone.save();
    stone.clip(region);
    const x = index === 0 ? 0 : face[0][0], y = index === 0 ? 0 : face[0][1];
    const fill = stone.createRadialGradient(x / 1.75, y / 1.75, 0, x / 1.75, y / 1.75, 330);
    const tone = [82, 122, 63, 110][index];
    fill.addColorStop(0, gray(tone));
    fill.addColorStop(1, gray(tone + 46));
    stone.fillStyle = fill;
    stone.fill(region);

    // Triangular terraces and a few shallow growth pits, all in facet space.
    for (let i = 0; i < 25; i++) {
      const scale = .6 + random() * .5;
      const terrace = polygon(face.map(([u, v]) => [x / 2 + scale * (u - x / 2) + random() * 12, y / 2 + scale * (v - y / 2) + random() * 9]));
      stone.strokeStyle = i % 2 ? "#ffffff12" : "#00000016";
      stone.lineWidth = random() * 4;
      stone.stroke(terrace);
    }
    for (let i = 0; i < 70; i++) {
      const u = (random() - .5) * 620, v = (random() - .5) * 620;
      const size = 1 + random() ** 5 * 16;
      const pit = polygon([[u - size, v - size / 2], [u + size, v - size / 2], [u, v + size]]);
      stone.fillStyle = "#00000032";
      stone.fill(pit);
      stone.strokeStyle = "#ffffff66";
      stone.lineWidth = 1;
      stone.stroke(pit);
    }
    stone.lineJoin = "round";
    for (const [line, color] of [[25, "#ffffff10"], [10, "#ffffff20"], [3, "#ffffff66"]]) {
      stone.lineWidth = line;
      stone.strokeStyle = color;
      stone.stroke(region);
    }
    stone.restore();
  }
  grain(stone, 31);
  return { ground, stone };
}

export function microscope() {
  const { ground, stone } = specimen();
  const grooves = layer(), surface = layer();
  function expose(paths) {
    grooves.clearRect(-cx, -cy, width, height);
    grooves.lineCap = grooves.lineJoin = "round";
    grooves.fillStyle = grooves.strokeStyle = "#101010";
    grooves.textAlign = "center";
    grooves.textBaseline = "middle";
    for (const mark of paths) {
      if (mark.path) {
        grooves.lineWidth = 13;
        grooves.stroke(mark.path);
      } else {
        grooves.font = "bold " + mark.size + "px Arial, sans-serif";
        grooves.fillText(mark.letter, mark.x, mark.y, mark.size);
      }
    }
    grooves.save();
    grooves.globalCompositeOperation = "source-atop";
    grooves.globalAlpha = .19;
    grooves.drawImage(stone.canvas, -cx, -cy);
    grooves.restore();
    surface.clearRect(-cx, -cy, width, height);
    surface.drawImage(stone.canvas, -cx, -cy);
    surface.save();
    surface.shadowBlur = 5;
    surface.shadowOffsetY = 2;
    surface.shadowColor = "white";
    surface.drawImage(grooves.canvas, -cx, -cy);
    surface.restore();
  }

  function render(ctx, angle) {
    ctx.save();
    ctx.scale(ctx.canvas.width / width, ctx.canvas.height / height);
    ctx.translate(cx, cy);
    ctx.drawImage(ground.canvas, -cx, -cy);
    const view = stage(angle);
    for (const [index, face] of facets.entries()) {
      ctx.save();
      ctx.transform(...view[index]);
      const path = polygon(face);
      ctx.clip(path);
      ctx.drawImage(surface.canvas, -cx, -cy);
      const light = [0, -1, 1, 0][index] * angle;
      ctx.globalAlpha = Math.abs(light) / 150;
      ctx.fillStyle = light > 0 ? "white" : "black";
      ctx.fill(path);
      ctx.restore();
    }
    ctx.fillStyle = "white";
    ctx.shadowColor = "black";
    ctx.shadowBlur = 4;
    ctx.font = "bold 27px monospace";
    ctx.fillText("SEM SIM", -cx + 20, height - cy - 22);
    ctx.textAlign = "center";
    ctx.fillText("1 µm", cx - 80, height - cy - 40);
    ctx.fillRect(cx - 130, height - cy - 27, 100, 6);
    ctx.restore();
  }
  return { expose, render };
}
