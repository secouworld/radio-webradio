"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const {
  csvCell,
  formatDuration,
  formatTime,
  parseTime,
} = require("../examples/conducteur-emission/planner.js");

test("parses a valid 24-hour time and rejects malformed values", () => {
  assert.equal(parseTime("23:55"), 1435);
  assert.throws(() => parseTime("24:00"), /heure valide/);
  assert.throws(() => parseTime("9:05"), /heure valide/);
});

test("formats a schedule crossing midnight with a day marker", () => {
  assert.equal(formatTime(parseTime("23:55") + 10), "00:05 (+1 j)");
  assert.equal(formatTime(parseTime("09:00") + 30), "09:30");
});

test("formats cumulative durations", () => {
  assert.equal(formatDuration(0), "0 min");
  assert.equal(formatDuration(45), "45 min");
  assert.equal(formatDuration(60), "1 h");
  assert.equal(formatDuration(125), "2 h 05 min");
});

test("escapes CSV fields and spreadsheet formula prefixes", () => {
  assert.equal(csvCell('Chronique, "été"'), '"Chronique, ""été"""');
  assert.equal(csvCell("=HYPERLINK(\"x\")"), '"\'=HYPERLINK(""x"")"');
});
