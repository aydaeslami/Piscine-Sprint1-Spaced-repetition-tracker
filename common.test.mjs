import { getUserIds, addDays, addMonths, addYears } from "./common.mjs";
import assert from "node:assert";
import test from "node:test";

test("User count is correct", () => {
  assert.equal(getUserIds().length, 5);
});

test("Add days function works correctly", () => {
  const today = new Date();
  const nextWeek = addDays(today, 7);
  assert.equal(nextWeek.getDate(), today.getDate() + 7);
});

test("addDays adds days correctly in the same month", () => {
  const date = new Date(2025, 0, 10);
  const result = addDays(date, 5);
  assert.equal(result.getDate(), 15);
  assert.equal(result.getMonth(), 0);
});

//new year (day)
test("addDays handles new year rollover", () => {
  const date = new Date(2025, 11, 31);
  const result = addDays(date, 1);
  assert.equal(result.getDate(), 1);
  assert.equal(result.getMonth(), 0);
  assert.equal(result.getFullYear(), 2026);
});

//month end
test("addMonths handles new year rollover", () => {
  const date = new Date(2025, 11, 15);
  const result = addMonths(date, 1);

  assert.equal(result.getDate(), 15);
  assert.equal(result.getMonth(), 0);
  assert.equal(result.getFullYear(), 2026);
});

//year
test("addYears adds 1 year correctly", () => {
  const date = new Date(2024, 0, 10);
  const result = addYears(date, 1);

  assert.equal(result.getFullYear(), 2025);
  assert.equal(result.getMonth(), 0);
  assert.equal(result.getDate(), 10);
});
