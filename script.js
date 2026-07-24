// ======================================
// SCIENTIFIC CALCULATOR
// Part 1
// ======================================

// ================================
// DOM ELEMENTS
// ================================

const display = document.getElementById("display");
const expression = document.getElementById("expression");

const historyList = document.getElementById("historyList");
const clearHistory = document.getElementById("clearHistory");

const themeBtn = document.getElementById("themeBtn");
const copyBtn = document.getElementById("copyBtn");
const historyBtn = document.getElementById("historyBtn");

const degBtn = document.getElementById("degBtn");
const radBtn = document.getElementById("radBtn");

const buttons = document.querySelectorAll(".buttons button");

const memoryButtons =
document.querySelectorAll(".memory button");

// ================================
// VARIABLES
// ================================

let currentInput = "";

let previousAnswer = 0;

let memory = 0;

let history = [];

let degreeMode = true;

let isResult = false;

// ================================
// DISPLAY
// ================================

function updateDisplay(){

    if(currentInput===""){

        display.value="0";

    }

    else{

        display.value=currentInput;

    }

}

// ================================
// APPEND VALUE
// ================================

function appendValue(value){

    if(isResult){

        currentInput="";

        isResult=false;

    }

    currentInput+=value;

    updateDisplay();

}

// ================================
// CLEAR
// ================================

function clearCalculator(){

    currentInput="";

    expression.textContent="";

    updateDisplay();

}

// ================================
// BACKSPACE
// ================================

function backspace(){

    currentInput=currentInput.slice(0,-1);

    updateDisplay();

}

// ================================
// COPY
// ================================

copyBtn.addEventListener("click",()=>{

    navigator.clipboard.writeText(display.value);

});

// ================================
// THEME
// ================================

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

});

// ================================
// DEG/RAD
// ================================

degBtn.addEventListener("click",()=>{

    degreeMode=true;

    degBtn.classList.add("active");

    radBtn.classList.remove("active");

});

radBtn.addEventListener("click",()=>{

    degreeMode=false;

    radBtn.classList.add("active");

    degBtn.classList.remove("active");

});

// ================================
// BUTTON EVENTS
// ================================

buttons.forEach(btn=>{

    btn.addEventListener("click",()=>{

        const value = btn.innerText.trim();

        handleButton(value);

    });

});

// ================================
// HANDLE BUTTON
// ================================

function handleButton(value){

    switch(value){

        case "AC":

            clearCalculator();

            break;

        case "⌫":

            backspace();

            break;

        case "=":

            calculate();

            break;

        case "π":

            appendValue(Math.PI);

            break;

        case "e":

            appendValue(Math.E);

            break;

        case "ANS":

            appendValue(previousAnswer);

            break;

        case "÷":

            appendValue("/");

            break;

        case "×":

            appendValue("*");

            break;

        case "^":

            appendValue("**");

            break;

        case "mod":

            appendValue("%");

            break;

        case "Rand":

            currentInput=Math.random().toString();

            updateDisplay();

            break;

        default:

            handleScientific(value);

    }

}

// ================================
// SCIENTIFIC FUNCTIONS
// (Continued in Part 2)
// ================================

function handleScientific(value){

    // Part 2

}

// ================================
// CALCULATE
// (Continued in Part 3)
// ================================

function calculate(){

    // Part 3

}

// ======================================
// SCIENTIFIC FUNCTIONS
// ======================================

function factorial(n){

    if(n < 0) return "Error";

    if(n === 0 || n === 1) return 1;

    let result = 1;

    for(let i=2;i<=n;i++){

        result *= i;

    }

    return result;

}

function toRadians(x){

    return degreeMode ? x * Math.PI / 180 : x;

}

function toDegrees(x){

    return degreeMode ? x * 180 / Math.PI : x;

}

function handleScientific(value){

    switch(value){

        // =====================
        // NORMAL BUTTONS
        // =====================

        case "+":

        case "-":

        case ".":

        case "(":

        case ")":

        case "%":

            appendValue(value);

            break;

        // =====================
        // NUMBERS
        // =====================

        case "0":

        case "1":

        case "2":

        case "3":

        case "4":

        case "5":

        case "6":

        case "7":

        case "8":

        case "9":

            appendValue(value);

            break;

        // =====================
        // SIN
        // =====================

        case "sin":

            currentInput = Math.sin(
                toRadians(Number(currentInput))
            ).toString();

            updateDisplay();

            break;

        // =====================
        // COS
        // =====================

        case "cos":

            currentInput = Math.cos(
                toRadians(Number(currentInput))
            ).toString();

            updateDisplay();

            break;

        // =====================
        // TAN
        // =====================

        case "tan":

            currentInput = Math.tan(
                toRadians(Number(currentInput))
            ).toString();

            updateDisplay();

            break;

        // =====================
        // ASIN
        // =====================

        case "asin":

            currentInput = toDegrees(
                Math.asin(Number(currentInput))
            ).toString();

            updateDisplay();

            break;

        // =====================
        // ACOS
        // =====================

        case "acos":

            currentInput = toDegrees(
                Math.acos(Number(currentInput))
            ).toString();

            updateDisplay();

            break;

        // =====================
        // ATAN
        // =====================

        case "atan":

            currentInput = toDegrees(
                Math.atan(Number(currentInput))
            ).toString();

            updateDisplay();

            break;

        // =====================
        // LOG BASE 10
        // =====================

        case "log":

            currentInput = Math.log10(
                Number(currentInput)
            ).toString();

            updateDisplay();

            break;

        // =====================
        // NATURAL LOG
        // =====================

        case "ln":

            currentInput = Math.log(
                Number(currentInput)
            ).toString();

            updateDisplay();

            break;

        // =====================
        // SQUARE ROOT
        // =====================

        case "√":

            currentInput = Math.sqrt(
                Number(currentInput)
            ).toString();

            updateDisplay();

            break;

        // =====================
        // CUBE ROOT
        // =====================

        case "∛":

            currentInput = Math.cbrt(
                Number(currentInput)
            ).toString();

            updateDisplay();

            break;

        // =====================
        // SQUARE
        // =====================

        case "x²":

            currentInput = Math.pow(
                Number(currentInput),
                2
            ).toString();

            updateDisplay();

            break;

        // =====================
        // CUBE
        // =====================

        case "x³":

            currentInput = Math.pow(
                Number(currentInput),
                3
            ).toString();

            updateDisplay();

            break;

        // =====================
        // 10^X
        // =====================

        case "10ˣ":

            currentInput = Math.pow(
                10,
                Number(currentInput)
            ).toString();

            updateDisplay();

            break;

        // =====================
        // e^x
        // =====================

        case "eˣ":

            currentInput = Math.exp(
                Number(currentInput)
            ).toString();

            updateDisplay();

            break;

        // =====================
        // ABSOLUTE
        // =====================

        case "|x|":

            currentInput = Math.abs(
                Number(currentInput)
            ).toString();

            updateDisplay();

            break;

        // =====================
        // RECIPROCAL
        // =====================

        case "1/x":

            currentInput = (
                1 /
                Number(currentInput)
            ).toString();

            updateDisplay();

            break;

        // =====================
        // +/- SIGN
        // =====================

        case "±":

            currentInput = (
                Number(currentInput) * -1
            ).toString();

            updateDisplay();

            break;

        // =====================
        // FACTORIAL
        // =====================

        case "n!":

            currentInput = factorial(
                Number(currentInput)
            ).toString();

            updateDisplay();

            break;

        // =====================
        // xʸ
        // =====================

        case "xʸ":

            appendValue("**");

            break;

        // =====================
        // CONVERSION BUTTONS
        // =====================

        case "BIN":

            currentInput = parseInt(currentInput || "0",10).toString(2);

            updateDisplay();

            break;

        case "OCT":

            currentInput = parseInt(currentInput || "0",10).toString(8);

            updateDisplay();

            break;

        case "DEC":

            currentInput = parseInt(currentInput || "0",10).toString(10);

            updateDisplay();

            break;

        case "HEX":

            currentInput = parseInt(currentInput || "0",10).toString(16).toUpperCase();

            updateDisplay();

            break;

        default:

            appendValue(value);

    }

}

// ======================================
// CALCULATE
// ======================================

function calculate() {

    if (currentInput.trim() === "") return;

    try {

        expression.textContent = currentInput;

        let exp = currentInput;

        // Replace symbols
        exp = exp.replace(/÷/g, "/");
        exp = exp.replace(/×/g, "*");
        exp = exp.replace(/\^/g, "**");
        exp = exp.replace(/mod/g, "%");

        // Evaluate
        let result = Function('"use strict"; return (' + exp + ')')();

        // Infinity check
        if (!isFinite(result)) {

            display.value = "Math Error";

            currentInput = "";

            return;

        }

        // Round long decimals
        result = Number(parseFloat(result).toFixed(12));

        previousAnswer = result;

        currentInput = result.toString();

        display.value = currentInput;

        isResult = true;

        addToHistory(expression.textContent, currentInput);

    }

    catch (error) {

        display.value = "Error";

        currentInput = "";

    }

}

// ======================================
// HISTORY
// ======================================

function addToHistory(exp, result){

    history.unshift({

        expression:exp,

        result:result

    });

    if(history.length>50){

        history.pop();

    }

    saveHistory();

    renderHistory();

}

// ======================================
// RENDER HISTORY
// ======================================

function renderHistory(){

    historyList.innerHTML="";

    history.forEach(item=>{

        const div=document.createElement("div");

        div.className="history-item";

        div.innerHTML=`

            <div>${item.expression}</div>

            <strong>= ${item.result}</strong>

        `;

        div.addEventListener("click",()=>{

            currentInput=item.result;

            updateDisplay();

        });

        historyList.appendChild(div);

    });

}

// ======================================
// SAVE HISTORY
// ======================================

function saveHistory(){

    localStorage.setItem(

        "calculatorHistory",

        JSON.stringify(history)

    );

}

// ======================================
// LOAD HISTORY
// ======================================

function loadHistory(){

    const data=

    localStorage.getItem(

        "calculatorHistory"

    );

    if(data){

        history=JSON.parse(data);

        renderHistory();

    }

}

// ======================================
// CLEAR HISTORY
// ======================================

clearHistory.addEventListener("click",()=>{

    history=[];

    renderHistory();

    saveHistory();

});

// ======================================
// HISTORY PANEL
// ======================================

historyBtn.addEventListener("click",()=>{

    const panel=document.querySelector(

        ".history-panel"

    );

    panel.classList.toggle("hidden");

});

// ======================================
// INITIALIZE
// ======================================

loadHistory();

updateDisplay();



// ======================================
// MEMORY FUNCTIONS
// ======================================

const mc = document.getElementById("mc");
const mr = document.getElementById("mr");
const ms = document.getElementById("ms");
const mplus = document.getElementById("mplus");
const mminus = document.getElementById("mminus");

memory = Number(localStorage.getItem("memory")) || 0;

// MS
ms.addEventListener("click", () => {

    memory = Number(display.value);

    localStorage.setItem("memory", memory);

});

// MR
mr.addEventListener("click", () => {

    currentInput += memory.toString();

    updateDisplay();

});

// MC
mc.addEventListener("click", () => {

    memory = 0;

    localStorage.setItem("memory", memory);

});

// M+
mplus.addEventListener("click", () => {

    memory += Number(display.value);

    localStorage.setItem("memory", memory);

});

// M-
mminus.addEventListener("click", () => {

    memory -= Number(display.value);

    localStorage.setItem("memory", memory);

});


// ======================================
// COPY BUTTON
// ======================================

copyBtn.addEventListener("click", async () => {

    try{

        await navigator.clipboard.writeText(display.value);

        const oldIcon = copyBtn.innerHTML;

        copyBtn.innerHTML =
        '<i class="fa-solid fa-check"></i>';

        setTimeout(()=>{

            copyBtn.innerHTML = oldIcon;

        },1200);

    }

    catch(err){

        alert("Copy Failed");

    }

});


// ======================================
// THEME BUTTON
// ======================================

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    const icon =
    themeBtn.querySelector("i");

    if(document.body.classList.contains("light")){

        icon.className="fa-solid fa-sun";

    }

    else{

        icon.className="fa-solid fa-moon";

    }

});


// ======================================
// KEYBOARD SUPPORT
// ======================================

document.addEventListener("keydown",(e)=>{

    const key=e.key;

    if(!isNaN(key)){

        appendValue(key);

    }

    else if(key==="."){

        appendValue(".");

    }

    else if(key==="+"||

            key==="-"||

            key==="*"||

            key==="/"){

        appendValue(key);

    }

    else if(key==="Enter"){

        e.preventDefault();

        calculate();

    }

    else if(key==="Backspace"){

        backspace();

    }

    else if(key==="Escape"){

        clearCalculator();

    }

    else if(key==="("||

            key===")"){

        appendValue(key);

    }

});


// ======================================
// HISTORY ANIMATION
// ======================================

function animateHistory(){

    const items=document.querySelectorAll(".history-item");

    items.forEach((item,index)=>{

        item.style.opacity="0";

        item.style.transform="translateY(20px)";

        setTimeout(()=>{

            item.style.transition=".35s";

            item.style.opacity="1";

            item.style.transform="translateY(0)";

        },index*50);

    });

}


// ======================================
// UPDATE HISTORY
// ======================================

const oldRender=renderHistory;

renderHistory=function(){

    oldRender();

    animateHistory();

};


// ======================================
// START
// ======================================

updateDisplay();

loadHistory();