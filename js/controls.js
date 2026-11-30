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

export function initControls({ onChange, onRetry }) {
  retry = onRetry;
  const host = document.getElementById("controls-host");
  const group = document.createElement("fieldset");
  group.className = "row g-3 earthquake-controls";
  const legend = document.createElement("legend");
  legend.className = "visually-hidden";
  legend.textContent = "Filter and sort earthquakes";
  group.append(legend);

  const feedback = document.createElement("p");
  feedback.id = "controls-feedback";
  feedback.className = "mb-0 text-danger";
  feedback.setAttribute("role", "alert");
  const selects = {};
  for (const field of fields) {
    const column = document.createElement("div");
    column.className = "col-12 col-sm-6 col-lg-3";
    const label = document.createElement("label");
    const select = document.createElement("select");
    select.id = "control-" + field.name;
    select.name = field.name;
    select.className = "form-select";
    label.htmlFor = select.id;
    label.className = "form-label";
    label.textContent = field.label;
    for (const [value, text] of field.options) {
      select.add(new Option(text, value));
    }
    select.value = field.initial;
    selects[field.name] = select;
    column.append(label, select);
    group.append(column);
  }

  function emitSettings() {
    const settings = {};
    const invalid = [];
    for (const { name, label, options } of fields) {
      const select = selects[name];
      if (options.some(([value]) => value === select.value)) {
        select.removeAttribute("aria-invalid");
        select.removeAttribute("aria-describedby");
      } else {
        select.setAttribute("aria-invalid", "true");
        select.setAttribute("aria-describedby", feedback.id);
        invalid.push(label.toLowerCase());
      }
      settings[name] = select.value;
    }
    feedback.textContent = invalid.length ? "Choose a listed option for " + invalid.join(", ") + "." : "";
    if (invalid.length) return;
    if (settings.minMagnitude !== "all") {
      settings.minMagnitude = Number(settings.minMagnitude);
    }
    onChange(settings);
  }

  group.addEventListener("change", emitSettings);
  host.replaceChildren(group, feedback);
  emitSettings();
}

export function setStatus({ state, message }) {
  const region = document.getElementById("status-region");
  region.dataset.state = state;
  region.setAttribute("role", "status");
  region.setAttribute("aria-live", "polite");
  region.setAttribute("aria-atomic", "true");
  const text = document.createElement("span");
  text.textContent = message;
  region.replaceChildren(text);
  if (state === "error" && typeof retry === "function") {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-sm btn-outline-dark";
    button.textContent = "Retry";
    button.addEventListener("click", () => {
      document.getElementById("control-range").focus();
      retry();
    });
    region.append(button);
  }
}
/* END Dren Veliu. */