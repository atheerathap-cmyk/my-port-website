function calculate() {
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    let operator = document.getElementById("operator").value;
    let result;

    switch (operator) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/": 
            result = b !== 0 ? a / b : "Error: Divide by zero";
            break;
        case "%": result = a % b; break;
        default: result = "Invalid operator";
    }

    document.getElementById("result").innerText = "Result: " + result;
}