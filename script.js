const display = document.getElementById('display');
const previousOperand = document.getElementById('previous-operand');

let currentExpression = '';
let isCalculated = false;

document.querySelectorAll('.btn-number').forEach(btn =>
    btn.addEventListener('click', () => appendNumber(btn.dataset.num))
);

document.querySelectorAll('.btn-operator').forEach(btn =>
    btn.addEventListener('click', () => appendOperator(btn.dataset.op))
);

document.getElementById('btn-equals').addEventListener('click', calculate);
document.getElementById('btn-clear').addEventListener('click', clearDisplay);
document.getElementById('btn-delete').addEventListener('click', deleteLast);

function updateDisplay() {
    display.innerText = currentExpression || '0';
}

function appendNumber(num) {
    if (isCalculated) {
        currentExpression = '';
        previousOperand.innerText = '';
        isCalculated = false;
    }
    currentExpression += num;
    updateDisplay();
}

function appendOperator(op) {
    if (currentExpression === '') return;
    const lastChar = currentExpression.slice(-1);
    if ("+-*/".includes(lastChar)) {
        currentExpression = currentExpression.slice(0, -1);
    }
    currentExpression += op;
    updateDisplay();
}

function calculate() {
    if (currentExpression === '') return;
    try {
        previousOperand.innerText = currentExpression;
        currentExpression = String(eval(currentExpression));
        isCalculated = true;
        updateDisplay();
    } catch {
        display.innerText = "Error";
        currentExpression = '';
    }
}

function clearDisplay() {
    currentExpression = '';
    previousOperand.innerText = '';
    isCalculated = false;
    updateDisplay();
}

function deleteLast() {
    currentExpression = currentExpression.slice(0, -1);
    updateDisplay();
}
