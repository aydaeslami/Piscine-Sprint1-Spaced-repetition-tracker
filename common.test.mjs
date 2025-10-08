import { getUserIds, addDays, addMonths, addYears, calculateRevisionDates } from "./common.mjs";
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
test('Dates were calculated correctly', () => {
  const result = calculateRevisionDates("2025-10-08");
  const expected = [
    "2025-10-15",
    "2025-11-08",
    "2026-01-08",
    "2026-04-08",
    "2026-10-08",
  ];
  assert.deepEqual(result, expected);
});