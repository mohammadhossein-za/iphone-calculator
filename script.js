"use strict";

(() => {
  const display = document.getElementById("display");
  const expression = document.getElementById("expression");
  const keypad = document.querySelector(".keypad");
  const operatorButtons = [...document.querySelectorAll("[data-operator]")];

  let current = "0";
  let storedValue = null;
  let pendingOperator = null;
  let waitingForOperand = false;
  let justEvaluated = false;

  const symbols = { "+": "+", "−": "−", "×": "×", "÷": "÷" };

  function formatNumber(value) {
    if (!Number.isFinite(value)) return "Error";
    if (Object.is(value, -0)) value = 0;
    const abs = Math.abs(value);
    if ((abs !== 0 && abs < 1e-7) || abs >= 1e12) {
      return value.toExponential(6).replace(/\.0+e/, "e").replace(/(\.\d*?)0+e/, "$1e");
    }
    const rounded = Number(value.toPrecision(11));
    return rounded.toLocaleString("en-US", {
      maximumFractionDigits: 10,
      useGrouping: true
    });
  }

  function rawValue() {
    return Number(current.replace(/,/g, ""));
  }

  function render() {
    display.textContent = formatNumber(rawValue());
    operatorButtons.forEach(button => {
      button.classList.toggle("is-selected", button.dataset.operator === pendingOperator && waitingForOperand);
    });
    const clearButton = document.querySelector('[data-action="clear"]');
    clearButton.textContent = current === "0" && storedValue === null ? "AC" : "C";
  }

  function clearAll() {
    current = "0";
    storedValue = null;
    pendingOperator = null;
    waitingForOperand = false;
    justEvaluated = false;
    expression.textContent = "";
    render();
  }

  function inputDigit(digit) {
    if (current === "Error" || waitingForOperand || justEvaluated) {
      current = digit;
      waitingForOperand = false;
      justEvaluated = false;
      if (storedValue === null) expression.textContent = "";
    } else {
      const plain = current.replace(/,/g, "");
      if (plain.replace("-", "").length >= 12) return;
      current = plain === "0" ? digit : plain + digit;
    }
    render();
  }

  function inputDecimal() {
    if (current === "Error" || waitingForOperand || justEvaluated) {
      current = "0.";
      waitingForOperand = false;
      justEvaluated = false;
      if (storedValue === null) expression.textContent = "";
    } else if (!current.includes(".")) {
      current += ".";
    }
    render();
  }

  function calculate(a, b, operator) {
    switch (operator) {
      case "+": return a + b;
      case "−": return a - b;
      case "×": return a * b;
      case "÷": return b === 0 ? NaN : a / b;
      default: return b;
    }
  }

  function chooseOperator(operator) {
    const inputValue = rawValue();
    if (!Number.isFinite(inputValue)) {
      clearAll();
      return;
    }

    if (pendingOperator && !waitingForOperand) {
      const result = calculate(storedValue, inputValue, pendingOperator);
      if (!Number.isFinite(result)) {
        current = "Error";
        storedValue = null;
        pendingOperator = null;
        expression.textContent = "Cannot divide by zero";
        render();
        return;
      }
      current = String(Number(result.toPrecision(12)));
      storedValue = Number(current);
    } else {
      storedValue = inputValue;
    }

    pendingOperator = operator;
    waitingForOperand = true;
    justEvaluated = false;
    expression.textContent = formatNumber(storedValue) + " " + symbols[operator];
    render();
  }

  function equals() {
    if (!pendingOperator || waitingForOperand) return;
    const secondValue = rawValue();
    const firstValue = storedValue;
    const operator = pendingOperator;
    const result = calculate(firstValue, secondValue, operator);

    if (!Number.isFinite(result)) {
      current = "Error";
      expression.textContent = "Cannot divide by zero";
    } else {
      expression.textContent = formatNumber(firstValue) + " " + symbols[operator] + " " + formatNumber(secondValue) + " =";
      current = String(Number(result.toPrecision(12)));
    }

    storedValue = null;
    pendingOperator = null;
    waitingForOperand = false;
    justEvaluated = true;
    render();
  }

  function changeSign() {
    if (current === "Error") return;
    if (rawValue() !== 0) current = String(-rawValue());
    render();
  }

  function percent() {
    if (current === "Error") return;
    current = String(rawValue() / 100);
    render();
  }

  function handleAction(action) {
    switch (action) {
      case "clear":
        if (current !== "0" || storedValue !== null) {
          if (current !== "0" && !waitingForOperand) current = "0";
          else clearAll();
          render();
        } else clearAll();
        break;
      case "decimal": inputDecimal(); break;
      case "sign": changeSign(); break;
      case "percent": percent(); break;
      case "equals": equals(); break;
    }
  }

  keypad.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.number !== undefined) inputDigit(button.dataset.number);
    else if (button.dataset.operator) chooseOperator(button.dataset.operator);
    else if (button.dataset.action) handleAction(button.dataset.action);
  });

  document.addEventListener("keydown", event => {
    if (/^[0-9]$/.test(event.key)) {
      inputDigit(event.key);
      event.preventDefault();
      return;
    }
    const keyMap = { "+": "+", "-": "−", "*": "×", "/": "÷" };
    if (keyMap[event.key]) {
      chooseOperator(keyMap[event.key]);
      event.preventDefault();
    } else if (event.key === "." || event.key === ",") {
      inputDecimal();
      event.preventDefault();
    } else if (event.key === "Enter" || event.key === "=") {
      equals();
      event.preventDefault();
    } else if (event.key === "Escape" || event.key === "Delete") {
      clearAll();
      event.preventDefault();
    } else if (event.key === "%") {
      percent();
      event.preventDefault();
    } else if (event.key === "Backspace") {
      if (!waitingForOperand && current !== "Error") {
        const plain = current.replace(/,/g, "");
        current = plain.length > 1 ? plain.slice(0, -1) : "0";
        render();
      }
      event.preventDefault();
    }
  });

  render();
})();