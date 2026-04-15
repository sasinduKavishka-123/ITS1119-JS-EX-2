let numButtons = document.querySelectorAll(".numBtn");
let operationButtons = document.querySelectorAll(".operationBtn");

let display = document.getElementById("display");
let acBtn = document.querySelector(".allClearBtn");
let delBtn = document.querySelector(".deleteBtn");
let equalBtn = document.querySelector(".equalBtn");

let operation = '';
let num1 = '';
let num2 = '';

for (let i = 0; i < numButtons.length; i++) {
    numButtons[i].addEventListener('click', () => {

        if (display.innerText.length <= 14) {
            display.innerText += numButtons[i].innerText;
        }
    });
}

for (let j = 0; j < operationButtons.length; j++) {
    operationButtons[j].addEventListener('click', () => {
        num1 = +display.innerText;
        display.innerText = '';
        operation = operationButtons[j].innerText;
    });
}


equalBtn.addEventListener('click', () => {
    let tempTxt = 0;

    if(display.innerText === ''){
        num2 = '';
    }
    else{
        num2 = +display.innerText;
    }

    switch (operation) {
        case '+':
            tempTxt = num1 + num2;
            break;
        case '-':
            tempTxt = num1 - num2;
            break;
        case 'x':
            tempTxt = num1 * num2;
            break;
        case '/':
            tempTxt = num1 / num2;
            break;
        default:
            tempTxt = num2;
            break;
    }

    num1 = '';
    operation = '';

    console.log(tempTxt);

    if(Number.isNaN(tempTxt)){
        display.innerText = 'Syntax Error';
    }
    else if (tempTxt.toString().length < 14) {
        display.innerText = tempTxt;
    }
    else{
        display.innerText = tempTxt.toExponential(10);
    }
});

delBtn.addEventListener('click', () => {
    let tempText = display.innerText;
    display.innerText = '';

    for(let i=0; i<tempText.length-1; i++){
        display.innerText += tempText[i];
    }
});

acBtn.addEventListener('click', ()=>{
    operation = '';
    num1 = '';
    num2 = '';
    display.innerText = '';
});