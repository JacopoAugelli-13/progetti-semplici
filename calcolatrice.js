const buttons = document.querySelectorAll(".button")

let display = document.getElementsByClassName("display")[0]

let firstOperandElement = document.getElementsByClassName("first-operand");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {

        let type = button.dataset.type
        if (type === "value") {
            handleValue(button.dataset.key)
        }
        else if (type === "action") {
            handleAction(button.dataset.key)
        }

    })
})

function handleValue(value) {
    if (display.textContent.length >= 10) {
        return;
    }
    if (value === "," && display.textContent.includes(",")) {
        return;
    }
    display.textContent = display.textContent + value
}

let operation = undefined

let firstOperand = undefined

let secondOperand = undefined

function handleAction(action) {
    switch (action) {
        case "delete":
            display.textContent = display.textContent.substring(0, display.textContent.length - 1)
            break;
        case "clear":
            display.textContent = "";
            break;
        case "addiction":
        case "division":
        case "multiplication":
        case "subtraction":
            if (operation === undefined && display.textContent.length >= 1) {
                operation = action;
                firstOperand = display.textContent;
                display.textContent = "";
            }
            break;
        case "equal":
            secondOperand = display.textContent;
            selectOperation()

    }
}
function selectOperation() {

    let parstFirstOperand = parseInt(firstOperand);

    let parstSecondOperand = parseInt(secondOperand);

    let result = undefined;

    switch (operation) {
        case "addiction":
            result = parstFirstOperand + parstSecondOperand;
            break;
        case "subtraction":
            result = parstFirstOperand - parstSecondOperand;
            break;
        case "multiplication":
            result = parstFirstOperand * parstSecondOperand;
            break;
        case "division":
            result = parstFirstOperand / parstSecondOperand;
            break;
        default:
            break;


    }
    display.textContent = result;

}
    function reset () {
        result = undefined;
        firstOperand = undefined;
        secondOperand = undefined;
        displayTextElement.innerText = "";
        firstOperandElement.innerText = "";
        displayElement.classList.remove("result-display");
        displayTextElement.classList.remove("result-text");
    }