"use strict";

(function exposePlannerUtils(root) {
  function parseTime(value) {
    const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(value));
    if (!match) throw new Error("Saisissez une heure valide au format HH:MM.");
    return Number(match[1]) * 60 + Number(match[2]);
  }

  function formatTime(totalMinutes) {
    const day = Math.floor(totalMinutes / 1440);
    const minuteOfDay = totalMinutes % 1440;
    const time = `${String(Math.floor(minuteOfDay / 60)).padStart(2, "0")}:${String(minuteOfDay % 60).padStart(2, "0")}`;
    return day ? `${time} (+${day} j)` : time;
  }

  function formatDuration(totalMinutes) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    if (hours === 0) return `${minutes} min`;
    return minutes ? `${hours} h ${String(minutes).padStart(2, "0")} min` : `${hours} h`;
  }

  function csvCell(value) {
    let text = String(value ?? "");
    if (/^[\t\r\n ]*[=+\-@]/.test(text)) text = `'${text}`;
    return `"${text.replaceAll('"', '""')}"`;
  }

  const api = Object.freeze({ parseTime, formatTime, formatDuration, csvCell });
  root.RadioPlanUtils = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(globalThis);
