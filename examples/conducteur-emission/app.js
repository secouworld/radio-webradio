"use strict";

const form = document.querySelector("#segment-form");
const titleInput = document.querySelector("#segment-title");
const durationInput = document.querySelector("#segment-duration");
const startInput = document.querySelector("#start-time");
const tableBody = document.querySelector("#segments");
const totalOutput = document.querySelector("#total");
const status = document.querySelector("#status");
const emptyState = document.querySelector("#empty");
const exportButton = document.querySelector("#export");
const clearButton = document.querySelector("#clear");
let segments = [];

function getSchedule() {
  let cursor = RadioPlanUtils.parseTime(startInput.value);
  return segments.map((segment, index) => {
    const start = cursor;
    cursor += segment.duration;
    return {
      ...segment,
      order: index + 1,
      start: RadioPlanUtils.formatTime(start),
      end: RadioPlanUtils.formatTime(cursor),
    };
  });
}

function render() {
  const schedule = getSchedule();
  tableBody.replaceChildren(...schedule.map((segment, index) => {
    const row = document.createElement("tr");
    const values = [
      segment.order,
      segment.title,
      segment.start,
      segment.end,
      RadioPlanUtils.formatDuration(segment.duration),
    ];
    for (const value of values) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    }
    const actionCell = document.createElement("td");
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-button";
    removeButton.textContent = "Retirer";
    removeButton.setAttribute("aria-label", `Retirer ${segment.title}`);
    removeButton.addEventListener("click", () => {
      segments.splice(index, 1);
      status.textContent = "";
      render();
    });
    actionCell.append(removeButton);
    row.append(actionCell);
    return row;
  }));
  const total = segments.reduce((sum, segment) => sum + segment.duration, 0);
  totalOutput.textContent = RadioPlanUtils.formatDuration(total);
  emptyState.hidden = segments.length !== 0;
  exportButton.disabled = segments.length === 0;
  clearButton.disabled = segments.length === 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  const duration = Number(durationInput.value);
  if (!title) {
    status.textContent = "Donnez un titre à la séquence.";
    titleInput.focus();
    return;
  }
  if (!Number.isInteger(duration) || duration < 1 || duration > 240) {
    status.textContent = "La durée doit être un nombre entier de 1 à 240 minutes.";
    durationInput.focus();
    return;
  }
  segments.push({ title, duration });
  status.textContent = "";
  titleInput.value = "";
  render();
  titleInput.focus();
});

startInput.addEventListener("input", render);

clearButton.addEventListener("click", () => {
  segments = [];
  status.textContent = "";
  render();
});

exportButton.addEventListener("click", () => {
  if (segments.length === 0) return;
  const rows = [
    ["Ordre", "Séquence", "Début", "Fin", "Durée"],
    ...getSchedule().map((segment) => [
      segment.order,
      segment.title,
      segment.start,
      segment.end,
      RadioPlanUtils.formatDuration(segment.duration),
    ]),
  ];
  const csv = `\uFEFF${rows.map((row) => row.map(RadioPlanUtils.csvCell).join(",")).join("\r\n")}\r\n`;
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "conducteur-emission.csv";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

render();
