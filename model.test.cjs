const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate("1000,820,510,420,360").completion, 36));
test("largest drop", () => assert.equal(calculate("1000,820,510,420,360").drop, 310));
test("ties use earliest interval", () => assert.equal(calculate("10,9,8,7,6").start, 0));
test("complete loss is valid", () => assert.equal(calculate("1,0,0,0,0").completion, 0));
test("invalid inputs", () => {
  for (const t of ["0,0,0,0,0", "20,12,15,12,9", "1,0,0,0,"]) assert.throws(() => calculate(t));
});
