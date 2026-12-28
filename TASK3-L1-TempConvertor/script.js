const ABSOLUTE_ZERO_C = -273.15;

const form = document.getElementById("converter-form");
const tempInput = document.getElementById("temp-input");
const clearBtn = document.getElementById("clear-btn");
const feedbackEl = document.getElementById("feedback-msg");

const outC = document.getElementById("out-c");
const outF = document.getElementById("out-f");
const outK = document.getElementById("out-k");

function getSelectedUnit() {
  const checked = form.querySelector('input[name="unit"]:checked');
  return checked ? checked.value : "C";
}

function toCelsius(value, unit) {
  switch (unit) {
    case "C":
      return value;
    case "F":
      return ((value - 32) * 5) / 9;
    case "K":
      return value - 273.15;
    default:
      return NaN;
  }
}

function formatNumber(num) {
  const rounded = Math.round(num * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}

function setError(message) {
  feedbackEl.textContent = message;
  feedbackEl.classList.toggle("is-error", Boolean(message));
}

function resetOutputs() {
  outC.textContent = "— °C";
  outF.textContent = "— °F";
  outK.textContent = "— K";
}

function parseStrictNumber(raw) {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: "Please enter a temperature value." };
  }
  // Reject trailing letters/units like "25C" or commas
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(trimmed)) {
    return { ok: false, error: "Please enter a valid numeric temperature." };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: "Temperature must be a finite number." };
  }
  return { ok: true, value };
}

function convertAndDisplay({ showEmptyError = false } = {}) {
  const raw = tempInput.value;

  if (!raw.trim() && !showEmptyError) {
    setError("");
    resetOutputs();
    return;
  }

  const parsed = parseStrictNumber(raw);
  if (!parsed.ok) {
    setError(parsed.error);
    resetOutputs();
    return;
  }

  const unit = getSelectedUnit();
  const celsius = toCelsius(parsed.value, unit);

  // Floating-point tolerance for exact absolute zero (e.g., 0 K or -273.15 °C)
  if (celsius < ABSOLUTE_ZERO_C - 1e-9) {
    setError(
      `Below absolute zero: minimum possible temperature is −273.15 °C (0 K / −459.67 °F).`
    );
    resetOutputs();
    return;
  }

  const clampedC = Math.max(celsius, ABSOLUTE_ZERO_C);
  const fahrenheit = (clampedC * 9) / 5 + 32;
  const kelvin = clampedC + 273.15;

  setError("");
  outC.textContent = `${formatNumber(clampedC)} °C`;
  outF.textContent = `${formatNumber(fahrenheit)} °F`;
  outK.textContent = `${formatNumber(Math.max(0, kelvin))} K`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  convertAndDisplay({ showEmptyError: true });
});

tempInput.addEventListener("input", () => {
  convertAndDisplay({ showEmptyError: false });
});

form.addEventListener("change", (event) => {
  if (event.target.name === "unit") {
    convertAndDisplay({ showEmptyError: false });
  }
});

clearBtn.addEventListener("click", () => {
  tempInput.value = "";
  setError("");
  resetOutputs();
  tempInput.focus();
});
