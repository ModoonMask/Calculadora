const previousDisplay = document.getElementById("previous");
const currentDisplay = document.getElementById("current");
const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const actionButtons = document.querySelectorAll("[data-action]");

let currentOperand = "0";
let previousOperand = "";
let operation = null;

function updateDisplay() {
  currentDisplay.textContent = currentOperand;
  previousDisplay.textContent = operation
    ? `${previousOperand} ${formatOperator(operation)}`
    : previousOperand;
}

function appendNumber(number) {
  if (number === "." && currentOperand.includes(".")) return;

  if (currentOperand === "0" && number !== ".") {
    currentOperand = number;
  } else {
    currentOperand += number;
  }
}

function chooseOperator(operator) {
  if (currentOperand === "") return;

  if (previousOperand !== "") {
    calculate();
  }

  operation = operator;
  previousOperand = currentOperand;
  currentOperand = "0";
}

function calculate() {
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);

  if (isNaN(prev) || isNaN(current)) return;

  let result;

  switch (operation) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      if (current === 0) {
        currentOperand = "Erro";
        previousOperand = "";
        operation = null;
        updateDisplay();
        return;
      }
      result = prev / current;
      break;
    default:
      return;
  }

  currentOperand = parseFloat(result.toFixed(10)).toString();
  operation = null;
  previousOperand = "";
}

function clearAll() {
  currentOperand = "0";
  previousOperand = "";
  operation = null;
}

function deleteLast() {
  if (currentOperand === "Erro") {
    clearAll();
    return;
  }

  if (currentOperand.length === 1) {
    currentOperand = "0";
  } else {
    currentOperand = currentOperand.slice(0, -1);
  }
}

function percent() {
  const current = parseFloat(currentOperand);
  if (isNaN(current)) return;
  currentOperand = (current / 100).toString();
}

function formatOperator(operator) {
  switch (operator) {
    case "/": return "÷";
    case "*": return "×";
    case "-": return "−";
    case "+": return "+";
    default: return operator;
  }
}

numberButtons.forEach(button => {
  button.addEventListener("click", () => {
    appendNumber(button.dataset.number);
    updateDisplay();
  });
});

operatorButtons.forEach(button => {
  button.addEventListener("click", () => {
    chooseOperator(button.dataset.operator);
    updateDisplay();
  });
});

actionButtons.forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;

    if (action === "clear") clearAll();
    if (action === "delete") deleteLast();
    if (action === "percent") percent();
    if (action === "calculate") calculate();

    updateDisplay();
  });
});

document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || e.key === ".") {
    appendNumber(e.key);
    updateDisplay();
  }

  if (["+", "-", "*", "/"].includes(e.key)) {
    chooseOperator(e.key);
    updateDisplay();
  }

  if (e.key === "Enter" || e.key === "=") {
    calculate();
    updateDisplay();
  }

  if (e.key === "Backspace") {
    deleteLast();
    updateDisplay();
  }

  if (e.key === "Escape") {
    clearAll();
    updateDisplay();
  }

  if (e.key === "%") {
    percent();
    updateDisplay();
  }
});

updateDisplay();