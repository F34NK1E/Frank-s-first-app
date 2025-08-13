const display = document.getElementById('display');
let isDark = false;

function appendValue(value) {
  display.value += value;
}

function calculateResult() {
  try {
    display.value = eval(display.value) || "";
  } catch {
    display.value = "Error";
  }
}

function calculatePercentage() {
  try {
    display.value = (eval(display.value) / 100) || "";
  } catch {
    display.value = "Error";
  }
}

function clearDisplay() {
  display.value = "";
}

function toggleTheme() {
  document.body.classList.toggle('dark');
  isDark = !isDark;
}

// Keyboard support
document.addEventListener('keydown', function(e) {
  if (!isNaN(e.key) || ['+', '-', '*', '/', '.'].includes(e.key)) {
    appendValue(e.key);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    calculateResult();
  } else if (e.key === 'Backspace') {
    display.value = display.value.slice(0, -1);
  } else if (e.key === '%') {
    calculatePercentage();
  }
});
