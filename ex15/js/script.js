const expressionEl = document.querySelector(".expression");
const resultEl = document.querySelector(".result");
const keypad = document.querySelector(".calculator-keypad");

let expression = "";
let justCalculated = false;

const OPERATORS = ["+", "−", "×", "÷"];

function calculateExpression(input) {
    const openBrackets = (input.match(/\(/g) || []).length;
    const closeBrackets = (input.match(/\)/g) || []).length;

    input += ")".repeat(Math.max(0, openBrackets - closeBrackets));

    const tokens = input.match(/\d+\.?\d*|\.\d+|[+−×÷%()]/g);

    if (!tokens || tokens.join("") !== input) {
        throw new Error("Invalid expression");
    }

    let index = 0;

    function additionSubtraction() {
        let value = multiplicationDivision();

        while (tokens[index] === "+" || tokens[index] === "−") {
            const operator = tokens[index++];
            const right = multiplicationDivision();

            value = operator === "+"
                ? value + right
                : value - right;
        }

        return value;
    }

    function multiplicationDivision() {
        let value = unary();

        while (tokens[index] === "×" || tokens[index] === "÷") {
            const operator = tokens[index++];
            const right = unary();

            if (operator === "÷" && right === 0) {
                throw new Error("Division by zero");
            }

            value = operator === "×"
                ? value * right
                : value / right;
        }

        return value;
    }

    function unary() {
        if (tokens[index] === "−") {
            index++;
            return -unary();
        }

        if (tokens[index] === "+") {
            index++;
            return unary();
        }

        let value = primary();

        while (tokens[index] === "%") {
            index++;
            value /= 100;
        }

        return value;
    }

    function primary() {
        const token = tokens[index++];

        if (token === "(") {
            const value = additionSubtraction();

            if (tokens[index++] !== ")") {
                throw new Error("Missing bracket");
            }

            return value;
        }

        const number = parseFloat(token);

        if (isNaN(number)) {
            throw new Error("Invalid number");
        }

        return number;
    }

    const result = additionSubtraction();

    if (index !== tokens.length) {
        throw new Error("Invalid expression");
    }

    if (!Number.isFinite(result)) {
        throw new Error("Invalid result");
    }

    return Number(result.toFixed(10));
}

function updateDisplay() {
    expressionEl.textContent = expression;

    if (expression === "") {
        resultEl.textContent = "0";
        return;
    }

    try {
        resultEl.textContent = calculateExpression(expression);
    } catch {
    }
}

function appendValue(value) {
    const lastChar = expression.slice(-1);
    const isOperator = OPERATORS.includes(value);

    if (justCalculated) {
        if (!isOperator && value !== "%") {
            expression = "";
        }

        justCalculated = false;
    }

    if (isOperator && OPERATORS.includes(lastChar)) {
        expression = expression.slice(0, -1) + value;
    } else if (isOperator && expression === "") {
        if (value === "−") expression = value;
    } else if (value === ".") {
        const currentNumber = expression.match(/[\d.]*$/)[0];

        if (!currentNumber.includes(".")) {
            expression += currentNumber === "" ? "0." : ".";
        }
    } else {
        expression += value;
    }

    updateDisplay();
}

function appendBracket() {
    const openBrackets = (expression.match(/\(/g) || []).length;
    const closeBrackets = (expression.match(/\)/g) || []).length;
    const lastChar = expression.slice(-1);
    const endsWithValue = /[\d)%]/.test(lastChar);

    justCalculated = false;

    expression += openBrackets > closeBrackets && endsWithValue
        ? ")"
        : "(";

    updateDisplay();
}

function clearCalculator() {
    expression = "";
    justCalculated = false;
    updateDisplay();
}

function deleteLastCharacter() {
    expression = expression.slice(0, -1);
    justCalculated = false;
    updateDisplay();
}

function showResult() {
    if (expression === "") return;

    try {
        const result = String(calculateExpression(expression));

        expressionEl.textContent = expression + " =";
        resultEl.textContent = result;

        expression = result;
        justCalculated = true;
    } catch {
        resultEl.textContent = "Lỗi";
        justCalculated = false;
    }
}

keypad.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) return;

    const { value, action } = button.dataset;

    if (value !== undefined) {
        appendValue(value);
    } else if (action === "clear") {
        clearCalculator();
    } else if (action === "bracket") {
        appendBracket();
    } else if (action === "calculate") {
        showResult();
    }
});

document.addEventListener("keydown", (event) => {
    const key = event.key;
    const operatorMap = {
        "*": "×",
        "/": "÷",
        "-": "−"
    };

    if (/^[0-9.]$/.test(key) || key === "+" || key === "%") {
        appendValue(key);
    } else if (operatorMap[key]) {
        event.preventDefault();
        appendValue(operatorMap[key]);
    } else if (key === "(" || key === ")") {
        appendValue(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        showResult();
    } else if (key === "Backspace") {
        deleteLastCharacter();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        clearCalculator();
    }
});

updateDisplay();
