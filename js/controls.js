/* BEGIN Dren Veliu. */
const fields = [
  {
    name: "range", label: "Time period", initial: "day",
    options: [["hour", "Past hour"], ["day", "Past 24 hours"], ["week", "Past 7 days"], ["month", "Past 30 days"]]
  },
  {
    name: "minMagnitude", label: "Minimum magnitude", initial: "all",
    options: [["all", "All magnitudes"], ["1.0", "1.0+"], ["2.5", "2.5+"], ["4.5", "4.5+"]]
  },
  {
    name: "sortBy", label: "Sort by", initial: "time",
    options: [["magnitude", "Magnitude"], ["depth", "Depth"], ["time", "Time"]]
  },
  {
    name: "sortDirection", label: "Sort direction", initial: "desc",
    options: [["asc", "Ascending"], ["desc", "Descending"]]
  }
];

let retry;

const alertColors = { loading: "info", ready: "success", empty: "warning", error: "danger" };
let retry;

function renderField({ name, label, initial, options }) {
  const choices = options.map(([value, text]) =>
    `<option value="${value}" ${value === initial ? "selected" : ""}>${text}</option>`
  );
  return `<div class="col-12 col-sm-6 col-lg-3">
    <label class="form-label fw-semibold" for="control-${name}">${label}</label>
    <select class="form-select" id="control-${name}" name="${name}" aria-describedby="controls-feedback">
      ${choices.join("")}
    </select>
  </div>`;
}

export function initControls({ onChange, onRetry }) {
  retry = onRetry;
  const host = document.getElementById("controls-host");
  host.innerHTML = `<fieldset class="row g-3">
    <legend class="visually-hidden">Filter and sort earthquakes</legend>
    ${fields.map(renderField).join("")}
  </fieldset>
  <p id="controls-feedback" class="text-danger mb-0" role="alert"></p>`;
  const group = host.querySelector("fieldset");
  const feedback = document.getElementById("controls-feedback");

  function emitSettings() {
    const settings = {};
    const invalid = [];
    for (const { name, label, options } of fields) {
      const select = group.elements.namedItem(name);
      const valid = options.some(([value]) => value === select.value);
      select.classList.toggle("is-invalid", !valid);
      select.setAttribute("aria-invalid", String(!valid));
      if (!valid) invalid.push(label.toLowerCase());
      settings[name] = select.value;
    }
    feedback.textContent = invalid.length ? "Choose a listed option for " + invalid.join(", ") + "." : "";
    if (invalid.length) return;
    if (settings.minMagnitude !== "all") settings.minMagnitude = Number(settings.minMagnitude);
    onChange(settings);
  }

  group.addEventListener("change", emitSettings);
  emitSettings();
}

export function setStatus({ state, message }) {
  const region = document.getElementById("status-region");
  region.dataset.state = state;
  region.className = `alert alert-${alertColors[state]} d-flex flex-wrap align-items-center gap-2 my-3`;
  region.textContent = message;
  if (state === "error" && retry) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-sm btn-outline-danger";
    button.textContent = "Retry";
    button.addEventListener("click", () => {
      document.getElementById("control-range").focus();
      retry();
    });
    region.append(button);
  }
}
/* END Dren Veliu. */