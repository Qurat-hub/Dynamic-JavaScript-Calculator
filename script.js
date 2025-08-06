function appendToResult(value) {
  const resultField = document.getElementById('result');
  const lastChar = resultField.value.slice(-1);

  // Avoid duplicate operators
  if (isOperator(value) && isOperator(lastChar)) return;

  resultField.value += value;
}

function isOperator(char) {
  return ['+', '-', '*', '/'].includes(char);
}

function clearResult() {
  document.getElementById('result').value = '';
}

function calculate() {
  const resultField = document.getElementById('result');
  try {
    const expression = resultField.value;

    // Prevent evaluation if ends with operator
    if (isOperator(expression.slice(-1))) {
      resultField.value = 'Error';
      return;
    }

    // Safely evaluate
    const result = eval(expression);
    resultField.value = result;
  } catch (error) {
    resultField.value = 'Error';
  }
}
function calculateSquareRoot() {
  const resultField = document.getElementById('result');
  try {
    const value = parseFloat(resultField.value);
    if (value < 0) {
      resultField.value = 'Invalid';
    } else {
      resultField.value = Math.sqrt(value);
    }
  } catch {
    resultField.value = 'Error';
  }
}

function eraseOne() {
  const resultField = document.getElementById('result');
  resultField.value = resultField.value.slice(0, -1);
}



// Toggle dark/light mode
function togglmode() {
  document.documentElement.classList.toggle("dark");
  const mode = document.documentElement.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("mode", mode);
}
