import { add, subtract, multiply, divide } from "./math.js";

let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");
let result = document.getElementById("result");

function calculate(operation) {
    let a = Number(num1.value);
    let b = Number(num2.value);

    if (num1.value === "" || num2.value === "") {
        result.textContent = "Please enter both numbers!";
        return;
    }

    try {
        let answer = operation(a, b);
        result.textContent = "Result: " + answer;
    } catch (error) {
        result.textContent = error.message;
    }
}

document.getElementById("add").addEventListener("click", () => calculate(add));

document.getElementById("subtract").addEventListener("click", () => calculate(subtract));

document.getElementById("multiply").addEventListener("click", () => calculate(multiply));

document.getElementById("divide").addEventListener("click", () => calculate(divide));