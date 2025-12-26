let display = document.getElementById("display");
let buttons = document.querySelectorAll(".Button");
let currentInput = "";

// Centralized handler so both clicks and keyboard use same logic
function processInput(value) {
  if (value === "C") {
    currentInput = "";
    display.value = "";
    return;
  }

  if (value === "=") {
    try {
      currentInput = eval(currentInput);
      display.value = currentInput;
    } catch {
      display.value = "Error";
    }
    return;
  }

  if (value === "⌫" || value === "BACKSPACE") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
    return;
  }

  if (value === "Log()" || value === "LOG") {
    if (currentInput) {
      display.value = `Log(${currentInput})`;
      currentInput = Math.log(parseFloat(currentInput)).toString();
    }
    return;
  }

  if (value === "Sqrt()" || value === "SQRT") {
    if (currentInput) {
      display.value = `Sqrt(${currentInput})`;
      currentInput = Math.sqrt(parseFloat(currentInput)).toString();
    }
    return;
  }

  // Default: append value
  currentInput += value;
  display.value = currentInput;
}
// Loop through each button
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;
    processInput(value);
  });
});

// Keyboard support
document.addEventListener("keydown", (event) => {
  const key = event.key;

  // Digits
  if (/^[0-9]$/.test(key)) {
    event.preventDefault();
    processInput(key);
    return;
  }

  // Basic operators and parentheses
  if (["+", "-", "*", "/", ".", "(", ")"].includes(key)) {
    event.preventDefault();
    processInput(key);
    return;
  }

  // Equals / evaluate
  if (key === "Enter" || key === "=") {
    event.preventDefault();
    processInput("=");
    return;
  }

  // Backspace
  if (key === "Backspace") {
    event.preventDefault();
    processInput("BACKSPACE");
    return;
  }

  // Clear
  if (key === "c" || key === "C" || key === "Escape") {
    event.preventDefault();
    processInput("C");
    return;
  }

  // Log
  if (key === "l" || key === "L") {
    event.preventDefault();
    processInput("LOG");
    return;
  }

  // Sqrt
  if (key === "s" || key === "S") {
    event.preventDefault();
    processInput("SQRT");
    return;
  }
});
