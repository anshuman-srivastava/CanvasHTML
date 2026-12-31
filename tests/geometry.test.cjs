const assert = require("node:assert/strict");
const { test } = require("node:test");
const { canvasPoint } = require("../geometry.js");

test("maps pointer positions into the canvas when it is scaled and offset", () => {
  assert.deepEqual(canvasPoint(190, 140, { left: 10, top: 20, width: 360, height: 240 }, 720, 480), { x: 360, y: 240 });
});

test("clamps captured pointer positions at canvas edges", () => {
  assert.deepEqual(canvasPoint(-50, 500, { left: 10, top: 20, width: 360, height: 240 }, 720, 480), { x: 0, y: 480 });
});
