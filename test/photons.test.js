import test from "node:test";
import assert from "node:assert/strict";
import { catContrast, photonsAtB, syrupAngle } from "../public/photons.js";

test("a lossless 50/50 splitter suppresses coincidences only for matched photons", () => {
  const count = mode => {
    const bins = [0, 0, 0];
    for (let i = 0; i < 100; i++) bins[photonsAtB(mode, i / 100)]++;
    return bins;
  };
  assert.deepEqual(count("parallel"), [50, 0, 50]);
  assert.deepEqual(count("perpendicular"), [25, 50, 25]);
});

test("the darkroom phase reverses contrast, and blocking the idler erases it", () => {
  assert.equal(catContrast(0, false), 1);
  assert.equal(catContrast(90, false), 0);
  assert.equal(catContrast(180, false), -1);
  for (let degrees = 0; degrees <= 180; degrees += 5) {
    assert.equal(catContrast(degrees, true), 0);
    const sum = catContrast(degrees, false) + catContrast(180 - degrees, false);
    assert.ok(Math.abs(sum) < 1e-12);
  }
});

test("the two syrup orders with tape in the middle give opposite diagonals", () => {
  assert.equal(syrupAngle(["maple"]), -22.5);
  assert.equal(syrupAngle(["maple", "tape"]), 22.5);
  assert.equal(syrupAngle(["maple", "tape", "agave"]), 45);
  assert.equal(syrupAngle(["agave", "tape", "maple"]), -45);
  for (const syrups of [["maple", "agave"], ["agave", "maple"]]) {
    assert.equal(syrupAngle(["tape", ...syrups]), 0);
    assert.equal(syrupAngle([...syrups, "tape"]), 0);
  }
});

test("a second pass through the same ideal Hadamard restores the input", () => {
  const recipe = ["maple", "tape", "agave"];
  for (const input of [-45, -22.5, 0, 22.5, 45, 90]) {
    const angle = syrupAngle(recipe, input);
    assert.equal(angle, 45 - input);
    assert.equal(syrupAngle(recipe, angle), input);
  }
});
