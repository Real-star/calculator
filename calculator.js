let display = document.getElementById("display");
let firstNumber = "";
let operatorValue = "";


function number(num) {
    if(display.innerText == "0") {
        display.innerText = num; 
    } else {
    display.innerText += num; 
  }
}



function operator(op) {
    firstNumber = display.innerText;
    operatorValue = op;
    display.innerText = "";
}


function calculate() {
    let secondNumber = display.innerText;
    let answer;

    if (operatorValue == "+") {
        answer = Number(firstNumber) + Number(secondNumber);
    }

    if (operatorValue == "-") {
        answer = Number(firstNumber) - Number(secondNumber);
    }

    if (operatorValue == "*") {
        answer = Number(firstNumber) * Number(secondNumber);
    }

    if (operatorValue == "/") {
        answer = Number(firstNumber) / Number(secondNumber);
    }

    display.innerText = answer;
}


function clearDisplay() {
    display.innerText = "0";
    firstNumber = "";
    operatorValue = "";
}


function backspace() {
    display.innerText =
        display.innerText.slice(0, -1);
}


function percent() {
    display.innerText =
        Number(display.innerText) / 100;
}


function negative() {
    display.innerText =
        Number(display.innerText) * -1;
}