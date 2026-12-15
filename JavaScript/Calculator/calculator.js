
const display = document.querySelector(".display");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let previousInput = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function formatNumber(number) {
  if (!Number.isFinite(number)) {
    return "Error";
  }

  return String(Number(number.toPrecision(12)));
}

function calculate(a, b, op) {
  switch (op) {
    case "+":
      return a + b;

    case "-":
      return a - b;

    case "*":
      return a * b;

    case "/":
      return b === 0 ? NaN : a / b;

    default:
      return b;
  }
}

function inputNumber(number) {
  if (currentInput === "Error" || shouldResetDisplay) {
    currentInput = number === "." ? "0." : number;
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  if (number === "." && currentInput.includes(".")) {
    return;
  }

  if (currentInput === "0" && number !== ".") {
    currentInput = number;
  } else {
    currentInput += number;
  }

  updateDisplay();
}

function chooseOperator(selectedOperator) {
  if (currentInput === "Error") return;

  if (operator && !shouldResetDisplay) {
    performCalculation();
  }

  previousInput = Number(currentInput);
  operator = selectedOperator;
  shouldResetDisplay = true;
}

function performCalculation() {
  if (operator === null || previousInput === null) return;

  const current = Number(currentInput);
  const result = calculate(previousInput, current, operator);

  currentInput = formatNumber(result);

  previousInput = null;
  operator = null;
  shouldResetDisplay = true;

  updateDisplay();
}

function clearCalculator() {
  currentInput = "0";
  previousInput = null;
  operator = null;
  shouldResetDisplay = false;

  updateDisplay();
}

function deleteNumber() {
  if (currentInput === "Error" || shouldResetDisplay) {
    currentInput = "0";
    shouldResetDisplay = false;
  } else {
    currentInput = currentInput.slice(0, -1);

    if (currentInput === "" || currentInput === "-") {
      currentInput = "0";
    }
  }

  updateDisplay();
}

function unaryOperation(action) {
  if (currentInput === "Error") return;

  const number = Number(currentInput);
  let result;

  switch (action) {
    case "%":
      result = number / 100;
      break;

    case "x²":
      result = number ** 2;
      break;

    case "√":
      result = number < 0 ? NaN : Math.sqrt(number);
      break;

    case "x³":
      result = number ** 3;
      break;

    case "³√":
      result = Math.cbrt(number);
      break;

    case "±":
      result = number * -1;
      break;

    case "n!":
      if (!Number.isInteger(number) || number < 0 || number > 170) {
        result = NaN;
        break;
      }

      result = 1;

      for (let i = 2; i <= number; i++) {
        result *= i;
      }
      break;

    default:
      return;
  }

  currentInput = formatNumber(result);
  shouldResetDisplay = true;

  updateDisplay();
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) return;

  const value = button.textContent.trim();

  if (/^\d+$/.test(value)) {
    inputNumber(value);
    return;
  }

  switch (value) {
    case ".":
      inputNumber(".");
      break;

    case "C":
      clearCalculator();
      break;

    case "⌫":
      deleteNumber();
      break;

    case "=":
      performCalculation();
      break;

    case "+":
    case "-":
    case "*":
    case "/":
      chooseOperator(value);
      break;

    case "🌚🌝":
      toggleTheme();
      break;

    case "%":
    case "x²":
    case "√":
    case "x³":
    case "³√":
    case "n!":
    case "±":
      unaryOperation(value);
      break;
  }
});

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/^\d$/.test(key)) {
    inputNumber(key);
  } else if (key === ".") {
    inputNumber(".");
  } else if (["+", "-", "*", "/"].includes(key)) {
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    performCalculation();
  } else if (key === "Backspace") {
    deleteNumber();
  } else if (key === "Escape") {
    clearCalculator();
  } else if (key === "%") {
    unaryOperation("%");
  }
});

updateDisplay();
