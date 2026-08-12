// ===============================
// TEZYOZ - ASOSIY SOZLAMALAR
// ===============================

let selectedLanguage = "uz";
let selectedSpeed = "medium";

let currentWord = "";
let usedWords = [];

let timeLeft = 60;
let timer = null;

let correctWords = 0;
let errors = 0;
let totalTypedCharacters = 0;
let correctCharacters = 0;


// ===============================
// SO‘ZLAR BAZASI
// ===============================

const words = {

    uz: [
        "maktab",
        "kitob",
        "daraxt",
        "shahar",
        "kompyuter",
        "klaviatura",
        "internet",
        "dastur",
        "telefon",
        "oyin",
        "dost",
        "kelajak",
        "muvaffaqiyat",
        "bilim",
        "mehnat",
        "tezlik",
        "qiziqarli",
        "dunyo",
        "inson",
        "hayot",
        "orzu",
        "maqsad",
        "galaba",
        "kuch",
        "tajriba"
    ],

    ru: [
        "школа",
        "книга",
        "дерево",
        "город",
        "компьютер",
        "клавиатура",
        "интернет",
        "программа",
        "телефон",
        "игра",
        "друг",
        "будущее",
        "успех",
        "знание",
        "работа",
        "скорость",
        "интерес",
        "мир",
        "человек",
        "жизнь",
        "мечта",
        "цель",
        "победа",
        "сила",
        "опыт"
    ],

    en: [
        "school",
        "book",
        "tree",
        "city",
        "computer",
        "keyboard",
        "internet",
        "program",
        "phone",
        "game",
        "friend",
        "future",
        "success",
        "knowledge",
        "work",
        "speed",
        "interesting",
        "world",
        "person",
        "life",
        "dream",
        "goal",
        "victory",
        "power",
        "experience"
    ]

};


// ===============================
// ELEMENTLAR
// ===============================

const menu = document.getElementById("menu");
const game = document.getElementById("game");
const result = document.getElementById("result");

const startButton = document.getElementById("start");

const typingInput = document.getElementById("typingInput");
const wordElement = document.getElementById("word");

const timeElement = document.getElementById("time");
const wpmElement = document.getElementById("wpm");
const errorsElement = document.getElementById("errors");

const progressBar = document.getElementById("progressBar");

const finalWpm = document.getElementById("finalWpm");
const accuracyElement = document.getElementById("accuracy");
const finalErrors = document.getElementById("finalErrors");

const backToMenu = document.getElementById("backToMenu");
const restartButton = document.getElementById("restart");
const resultMenu = document.getElementById("resultMenu");


// ===============================
// TIL TANLASH
// ===============================

const languageButtons = document.querySelectorAll(".language");

languageButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        languageButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedLanguage = button.dataset.lang;

    });

});


// ===============================
// TEZLIK TANLASH
// ===============================

const speedButtons = document.querySelectorAll(".speed");

speedButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        speedButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedSpeed = button.dataset.speed;

    });

});


// ===============================
// YANGI SO‘Z
// ===============================

function getNewWord() {

    let availableWords = words[selectedLanguage].filter(function(word) {
        return !usedWords.includes(word);
    });


    // Agar barcha so‘zlar ishlatilsa,
    // ro‘yxatni yangilaymiz.
    // Lekin oldingi so‘z aynan qaytib kelmasligi uchun
    // yangi o‘yin ichida ishlatilgan so‘zlarni saqlaymiz.

    if (availableWords.length === 0) {

        usedWords = [];

        availableWords = words[selectedLanguage].filter(function(word) {
            return word !== currentWord;
        });

    }


    let randomIndex = Math.floor(Math.random() * availableWords.length);

    currentWord = availableWords[randomIndex];

    usedWords.push(currentWord);

    wordElement.textContent = currentWord;

}


// ===============================
// O‘YINNI BOSHLASH
// ===============================

function startGame() {

    menu.style.display = "none";
    result.style.display = "none";
    game.style.display = "block";


    // Statistikani tozalash

    usedWords = [];

    currentWord = "";

    timeLeft = 60;

    correctWords = 0;

    errors = 0;

    totalTypedCharacters = 0;

    correctCharacters = 0;


    timeElement.textContent = timeLeft;
    wpmElement.textContent = "0";
    errorsElement.textContent = "0";

    progressBar.style.width = "100%";


    getNewWord();


    typingInput.value = "";

    typingInput.focus();


    // Eski timer bo‘lsa to‘xtatish

    clearInterval(timer);


    // TIMER

    timer = setInterval(function() {

        timeLeft--;

        timeElement.textContent = timeLeft;


        let percentage = (timeLeft / 60) * 100;

        progressBar.style.width = percentage + "%";


        if (timeLeft <= 0) {

            finishGame();

        }

    }, 1000);

}


// ===============================
// INPUT
// ===============================

typingInput.addEventListener("input", function() {

    let typedText = typingInput.value;


    // Xato harfni aniqlash

    if (!currentWord.startsWith(typedText)) {

        errors++;

        errorsElement.textContent = errors;

        typingInput.value = "";

        return;

    }


    // So‘z to‘liq yozildi

    if (typedText === currentWord) {

        correctWords++;

        correctCharacters += currentWord.length;

        totalTypedCharacters += currentWord.length;


        typingInput.value = "";


        getNewWord();


        updateWPM();

    }

});


// ===============================
// WPM
// ===============================

function updateWPM() {

    let elapsedTime = 60 - timeLeft;


    if (elapsedTime <= 0) {
        wpmElement.textContent = "0";
        return;
    }


    let minutes = elapsedTime / 60;

    let wpm = Math.round(correctWords / minutes);


    wpmElement.textContent = wpm;

}


// ===============================
// O‘YINNI TUGATISH
// ===============================

function finishGame() {

    clearInterval(timer);

    typingInput.blur();


    game.style.display = "none";

    result.style.display = "block";


    // WPM

    let elapsedTime = 60 - timeLeft;

    let wpm = 0;

    if (elapsedTime > 0) {

        wpm = Math.round(correctWords / (elapsedTime / 60));

    }


    // Aniqlik

    let accuracy = 100;

    let totalAttempts = correctWords + errors;

    if (totalAttempts > 0) {

        accuracy = Math.round(
            (correctWords / totalAttempts) * 100
        );

    }


    finalWpm.textContent = wpm;

    accuracyElement.textContent = accuracy + "%";

    finalErrors.textContent = errors;

}


// ===============================
// BOSHLASH TUGMASI
// ===============================

startButton.addEventListener("click", function() {

    startGame();

});


// ===============================
// MENYUGA QAYTISH
// ===============================

backToMenu.addEventListener("click", function() {

    clearInterval(timer);

    game.style.display = "none";

    menu.style.display = "block";

});


// ===============================
// QAYTA O‘YNASH
// ===============================

restartButton.addEventListener("click", function() {

    startGame();

});


// ===============================
// NATIJADAN MENYUGA
// ===============================

resultMenu.addEventListener("click", function() {

    result.style.display = "none";

    menu.style.display = "block";

});