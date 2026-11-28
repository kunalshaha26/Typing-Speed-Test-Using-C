
const quotes = [
    "Success comes to those who work hard and never give up on their dreams.",
    "Practice makes a person perfect and consistency creates great results.",
    "Technology is changing the world and creating new opportunities every day.",
    "Believe in yourself and keep moving forward towards your goals."
];

const quoteElement = document.getElementById("quote");
const input = document.getElementById("input");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const result = document.getElementById("result");

let currentQuote = "";
let timeLeft = 60;
let timer = null;
let startTime = null;
let testStarted = false;
let testFinished = false;

function loadQuote() {
    currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteElement.textContent = currentQuote;
}

function resetTest() {
    clearInterval(timer);
    timer = null;

    timeLeft = 60;
    startTime = null;
    testStarted = false;
    testFinished = false;

    input.value = "";
    input.disabled = true;

    timeDisplay.textContent = 60;
    wpmDisplay.textContent = 0;
    accuracyDisplay.textContent = 100;
    result.textContent = "";

    loadQuote();
}

function startTest() {
    resetTest();
    input.disabled = false;
    input.focus();
    result.textContent = "Start typing to begin the timer!";
}

function updateStats() {
    const typedText = input.value;
    let correct = 0;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === currentQuote[i]) {
            correct++;
        }
    }

    const accuracy = typedText.length > 0
        ? Math.round((correct / typedText.length) * 100)
        : 100;

    const elapsedMinutes = (Date.now() - startTime) / 60000;

    const wpm = elapsedMinutes > 0
        ? Math.round((correct / 5) / elapsedMinutes)
        : 0;

    accuracyDisplay.textContent = accuracy;
    wpmDisplay.textContent = wpm;

    if (typedText === currentQuote) {
        finishTest("Excellent! You completed the sentence!");
    }
}

function finishTest(message) {
    if (testFinished) return;

    testFinished = true;
    clearInterval(timer);
    timer = null;

    input.disabled = true;
    result.textContent = message;
}

input.addEventListener("input", () => {
    if (!testStarted && input.value.length > 0) {
        testStarted = true;
        startTime = Date.now();

        timer = setInterval(() => {
            timeLeft--;
            timeDisplay.textContent = timeLeft;

            if (timeLeft <= 0) {
                finishTest("Time's up! Your test is complete.");
            }

            updateStats();
        }, 1000);
    }

    if (testStarted && !testFinished) {
        updateStats();
    }
});

document.getElementById("start").addEventListener("click", startTest);

document.getElementById("reset").addEventListener("click", resetTest);

resetTest();
