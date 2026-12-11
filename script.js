const questions=[
    {
        question: "What is the narrator's day job?",
        options: ["Car salesman", "Recall specialist", "Waiter", "Projectionist"],
        answer: 1,
    },
    {
        question: "What sleep problem troubles the narrator?",
        options: ["Sleepwalking", "Night terrors", "Insomnia", "Sleep apnea"],
        answer: 2,
    },
    {
        question: "Who else is faking it at the support groups?",
        options: ["Marla Singer", "Chloe", "Bob", "Angel Face"],
        answer: 0,
    },
    {
        question: "What does Tyler Durden make and sell?",
        options: ["Candles", "Perfume", "Furniture", "Soap"],
        answer: 3,
    },
    {
        question: "On which street is the run-down house?",
        options: ["Elm Street", "Paper Street", "Baker Street", "Main Street"],
        answer: 1,
    },
    {
        question: "What  is the first rule of Fight Club?",
        options: ["No shoes", "One fight a night", "Don't talk about it", "No shirts"],
        answer: 2,
    },
    {
        question: "What is Tyler's larger plan called?",
        options: ["Project Mayhem", "Project Chaos", "Operation Zero", "Plan Durden"],
        answer: 0,
    },
    {
        question: "Who plays Tyler Durden?",
        options: ["Edward Norton", "Jared Leto", "Matt Damon", "Brad Pitt"],
        answer: 3,
    },
    {
        question: "Which singer plays Bob?",
        options: ["Tom Waits", "Meat Loaf", "David Bowie", "Iggy Pop"],
        answer: 1,
    },
    {
        question: "Who directed Fight Club?",
        options: ["Christopher Nolan", "Quentin Tarantine", "David Fincher", "Danny Boyle"],
        answer:2,
    }
];

const quizCard = document.getElementById("quizCard");
const questionCounter = document.getElementById("questionCounts");
const questionText = document.getElementById("questionBody");
const answerGrid = document.getElementById("answerGrid");
const quizPopup = document.getElementById("quizPopup");
const popupHeading = document.getElementById("popupTitle");
const popupButton = document.getElementById("popupBTN");
const pauseButton = document.getElementById("pauseBTN");

let currentQuestion = 0;
let score = 0;
let nextTimer = null;
let waitingForNext = false;
let gameOver = false;

function loadQuestion(){
    const q = questions[currentQuestion];

    questionCounter.textContent = "Rule " + (currentQuestion + 1) + " of " + questions.length;

    questionText.textContent = q.question;
    answerGrid.innerHTML = "";

    for (let i=0; i< q.options.length; i++){
        const button = document.createElement("button");
        button.className = "options";
        button.textContent = q.options[i];
        button.addEventListener("click", function(){
            checkAnswer(i);
        });
        answerGrid.appendChild(button);
    }
}

function checkAnswer(selected){
    const correct = questions[currentQuestion].answer;
    const buttons = answerGrid.querySelectorAll("button");

    buttons.forEach(function (button){
        button.disabled = true;
    });

    buttons[correct].classList.add("isCorrect");

    if(selected === correct){
        score++;
    } else{
        buttons[selected].classList.add("isWrong");
    }


    waitingForNext = true;
    nextTimer = setTimeout(nextQuestion, 1100);
}


function nextQuestion(){
    waitingForNext = false;
    currentQuestion++;

    if(currentQuestion < questions.length){
        loadQuestion();
    } else{
        gameOver = true;
        showPopup("you got "+ score + " / " + questions.length, "Play again");
    }
}

function showPopup(title, buttonText){
    popupHeading.textContent = title;
    popupButton.textContent = buttonText;
    quizPopup.hidden = false;
}

function setPaused(state){
    pauseButton.classList.toggle("isPaused", state);
    pauseButton.setAttribute("aria-label", state ? "RESUME" : "PAUSE");
}

function resumingGame(){
    quizPopup.hidden = true;
    setPaused(false);

    if (waitingForNext){
        nextQuestion();
    }
}

pauseButton.addEventListener("click", function() {
    if (gameOver){
        return;
    }

    if (quizPopup.hidden){
        clearTimeout(nextTimer);
        setPaused(true);
        showPopup("PAUSED", "RESUME")
    } else {
        resumingGame();
    }
});

popupButton.addEventListener("click", function(){
    quizPopup.hidden = true;

    if (gameOver){
        currentQuestion = 0;
        score = 0;
        gameOver = 0;
        loadQuestion();
    } else if (waitingForNext){
        nextQuestion();
    }
});

function resizeGame() {
    const scale = Math.min(window.innerWidth / 870, window.innerHeight/480);
    quizCard.style.transform = "scale(" + scale + ")";
}

window.addEventListener("resize", resizeGame);

resizeGame();
loadQuestion();