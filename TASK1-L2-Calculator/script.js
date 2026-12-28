const expressionEl = document.getElementById("expression");
const outputEl = document.getElementById("output");
const buttons = document.querySelectorAll(".btn");

const operatorSymbols = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
};

let currentInput = "0";
let previousValue = null;
let operator = null;
let justEvaluated = false;
let hasError = false;

function formatNumber(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "Error";
  return String(Number(num.toPrecision(12)));
}

function updateDisplay() {
  outputEl.classList.toggle("error", hasError);
  outputEl.textContent = currentInput;

  if (previousValue !== null && operator) {
    expressionEl.textContent = `${formatNumber(previousValue)} ${operatorSymbols[operator]}`;
  } else {
    expressionEl.textContent = "";
  }
}

function clearAll() {
  currentInput = "0";
  previousValue = null;
  operator = null;
  justEvaluated = false;
  hasError = false;
  updateDisplay();
}

function inputDigit(digit) {
  if (hasError) {
    clearAll();
  }

  if (justEvaluated) {
    currentInput = digit;
    justEvaluated = false;
  } else if (currentInput === "0") {
    currentInput = digit;
  } else {
    currentInput += digit;
  }

  updateDisplay();
}

function inputDecimal() {
  if (hasError) {
    clearAll();
  }

  if (justEvaluated) {
    currentInput = "0.";
    justEvaluated = false;
  } else if (!currentInput.includes(".")) {
    currentInput += ".";
  }

  updateDisplay();
}

function compute(a, b, op) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) return null;
      return a / b;
    default:
      return b;
  }
}

function chooseOperator(nextOperator) {
  if (hasError) return;

  const currentNumber = Number(currentInput);

  if (previousValue === null) {
    previousValue = currentNumber;
  } else if (!justEvaluated) {
    const result = compute(previousValue, currentNumber, operator);
    if (result === null) {
      currentInput = "Cannot divide by zero";
      previousValue = null;
      operator = null;
      hasError = true;
      updateDisplay();
      return;
    }
    previousValue = result;
    currentInput = formatNumber(result);
  }

  operator = nextOperator;
  justEvaluated = true;
  updateDisplay();
}

function evaluate() {
  if (hasError || operator === null || previousValue === null) return;

  const currentNumber = Number(currentInput);
  const result = compute(previousValue, currentNumber, operator);

  if (result === null) {
    currentInput = "Cannot divide by zero";
    previousValue = null;
    operator = null;
    hasError = true;
    updateDisplay();
    return;
  }

  expressionEl.textContent = `${formatNumber(previousValue)} ${operatorSymbols[operator]} ${formatNumber(currentNumber)} =`;
  currentInput = formatNumber(result);
  previousValue = null;
  operator = null;
  justEvaluated = true;
  hasError = false;
  outputEl.classList.remove("error");
  outputEl.textContent = currentInput;
}

function backspace() {
  if (hasError) {
    clearAll();
    return;
  }

  if (justEvaluated) {
    clearAll();
    return;
  }

  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }

  updateDisplay();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const { digit, operator: op, action } = button.dataset;

    if (digit !== undefined) {
      inputDigit(digit);
    } else if (op !== undefined) {
      chooseOperator(op);
    } else if (action === "decimal") {
      inputDecimal();
    } else if (action === "clear") {
      clearAll();
    } else if (action === "backspace") {
      backspace();
    } else if (action === "equals") {
      evaluate();
    }
  });
});

updateDisplay();