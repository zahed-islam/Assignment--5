// Part 1: DOM Manipulation

const heading = document.getElementById("heading");
const paragraph = document.getElementById("paragraph");
const button = document.getElementById("changeBtn");

button.addEventListener("click", function () {


    heading.textContent = "Hello JavaScript";

    paragraph.textContent = "DOM Manipulation is Easy!";

    heading.style.color = "blue";
});



// Part 2: setTimeout()

const showBtn = document.getElementById("showBtn");

const message = document.getElementById("message");

showBtn.addEventListener("click", function () {

    setTimeout(function () {
        message.textContent = "Hello! 2 seconds completed.";
    }, 2000);

});



// Part 3: setInterval()

const counterElement = document.getElementById("counter");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

// Counter variable
let counter = 0;

// Interval variable
let intervalId;

// Start button
startBtn.addEventListener("click", function () {

    // After 1 second code continue
    intervalId = setInterval(function () {

        counter++;

        counterElement.textContent = counter;

    }, 1000);
});


// Stop button
stopBtn.addEventListener("click", function () {

    clearInterval(intervalId);

});



// Part 4: Callback Function

function callbackFunction() {
    console.log("Welcome to JavaScript");
}

function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

greet("Amit", callbackFunction);