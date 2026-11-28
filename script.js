
const quotes = [
    "Success comes to those who work hard and never give up on their dreams.",
    "Practice makes a person perfect and consistency creates great results.",
    "Technology is changing the world and creating new opportunities every day.",
    "Believe in yourself and keep moving forward towards your goals."
];

const quote = document.getElementById("quote");
const input = document.getElementById("input");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const result = document.getElementById("result");

let time = 60;
let timer = null;
let started = false;
let currentQuote = "";

function loadQuote() {
    currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quote.textContent = currentQuote;
}

function updateStats() {
    const typed = input.value;
    const elapsed = 60 - time;

    let correct = 0;

    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === currentQuote[i]) correct++;
    }

    const accuracy = typed.length
        ? Math.round((correct / typed.length) * 100)
        : 100;

    const wpm = elapsed > 0
        ? Math.round((typed.length / 5) / (elapsed / 60))
        : 0;

    wpmDisplay.textContent = wpm;
    accuracyDisplay.textContent = accuracy;
}

function finishTest() {
    clearInterval(timer);
    timer = null;
    input.disabled = true;

    const wpm = Number(wpmDisplay.textContent);
    const accuracy = Number(accuracyDisplay.textContent);

    result.textContent =
        `Test completed! Your speed: ${wpm} WPM | Accuracy: ${accuracy}%`;
}

function startTest() {
    clearInterval(timer);

    time = 60;
    started = false;
    input.value = "";
    input.disabled = false;
    input.focus();

    timeDisplay.textContent = time;
    wpmDisplay.textContent = 0;
    accuracyDisplay.textContent = 100;
    result.textContent = "";

    loadQuote();

    timer = setInterval(() => {
        time--;
        timeDisplay.textContent = time;
        updateStats();

        if (time <= 0) finishTest();
    }, 1000);
}

input.addEventListener("input", () => {
    if (time === 60 && !started) started = true;

    updateStats();

    if (input.value === currentQuote) {
        finishTest();
    }
});

document.getElementById("start").addEventListener("click", startTest);

document.getElementById("reset").addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    time = 60;
    started = false;
    input.value = "";
    input.disabled = true;
    timeDisplay.textContent = 60;
    wpmDisplay.textContent = 0;
    accuracyDisplay.textContent = 100;
    result.textContent = "";
    loadQuote();
});

loadQuote();
