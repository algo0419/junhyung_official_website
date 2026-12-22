import test from "node:test";
import assert from "node:assert/strict";
import { printPhoto, tint, redCount, closeup } from "../public/pixels.js";

test("the print alternates yellow and magenta even across a row break", () => {
  const rgb = [255, 0, 0, 255];
  const photo = new Uint8ClampedArray([...rgb, ...rgb, ...rgb, ...rgb]);
  const yellow = [214, 214, 0, 255];
  const magenta = [214, 0, 214, 255];
  const printed = printPhoto(photo, 2);
  assert.deepEqual([...printed], [...yellow, ...magenta, ...magenta, ...yellow]);
  assert.equal(redCount(printed), 0);
  assert.equal(redCount(photo), 4);
});

test("neither rendering has a red-leading pixel until one is added", () => {
  const data = [];
  for (let red = 0; red <= 255; red++) {
    for (const green of [0, 127, 254, 255]) {
      for (const blue of [0, 127, 254, 255]) data.push(red, green, blue, 255);
    }
  }
  const source = new Uint8ClampedArray(data);
  for (const view of [printPhoto(source, 64), tint(source)]) {
    assert.equal(redCount(view), 0);
    view.set([255, 0, 0, 255], view.length - 4);
    assert.equal(redCount(view), 1);
  }
  assert.deepEqual([...source], data);
});

test("the loupe keeps every target in the picture, including edge and corner picks", () => {
  for (const x of [0, 1, 215, 430, 431]) {
    for (const y of [0, 1, 144, 286, 287]) {
      for (const from of [{ x: 216, y: 144 }, { x: 0, y: 0 }, { x: 431, y: 287 }]) {
        const view = closeup({ x, y }, from, 432, 288);
        assert.ok(view.x >= 0 && view.x + view.width <= 432);
        assert.ok(view.y >= 0 && view.y + view.height <= 288);
        assert.ok(view.x <= x && x < view.x + view.width);
        assert.ok(view.y <= y && y < view.y + view.height);
      }
    }
  }
});
