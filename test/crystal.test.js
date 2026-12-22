import test from "node:test";
import assert from "node:assert/strict";
import { facets, inscription, stage, surfaceAt } from "../public/crystal.js";

const projectedX = ([u, , v, , dx], x, y) => u * x + v * y + dx;

test("a tilted view still puts each stroke on its original face", () => {
  for (let angle = -20; angle <= 20; angle++) {
    const view = stage(angle);
    for (const [face, [a, b, c]] of facets.entries()) {
      const x = (a[0] + b[0] + 2 * c[0]) / 4;
      const y = (a[1] + b[1] + 2 * c[1]) / 4;
      const hit = surfaceAt(view, projectedX(view[face], x, y), y);
      assert.equal(hit.face, face);
      assert.ok(Math.abs(hit.x - x) < 1e-8);
      assert.equal(hit.y, y);
    }
    assert.equal(surfaceAt(view, 460, 0), null);
    assert.equal(surfaceAt(view, 0, -340), null);
  }
});

test("all three ridges stay joined throughout a tilt", () => {
  for (let angle = -20; angle <= 20; angle++) {
    const view = stage(angle);
    for (let i = 1; i <= 3; i++) {
      for (const [x, y] of facets[i].slice(1)) {
        const gap = projectedX(view[0], x, y) - projectedX(view[i], x, y);
        assert.ok(Math.abs(gap) < 1e-8);
      }
    }
  }
});

test("NA, N and O land on three different diamond faces", () => {
  assert.deepEqual(inscription("NANO").faces, [1, 1, 0, 3]);
  assert.deepEqual(inscription("조준형").faces, [1, 0, 3]);
});
