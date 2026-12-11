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
        options: ["Christopher Nolan", "Quentin Tarantino", "David Fincher", "Danny Boyle"],
        answer:2,
    }
];

const quizCard = document.getElementById("quizCard");
const questionCounter = document.getElementById("questionCounts");
const questionText = document.getElementById("questionBody");
const answerGrid = document.getElementById("answerGrid");
const quizPopup = document.getElementById("quizPopup");
const popupHeading = document.getElementById("popupTitle");
const popupSub = document.getElementById("popupSub");
const popupButton = document.getElementById("popupBTN");
const pauseButton = document.getElementById("pauseBTN");

let currentQuestion = 0;
let score = 0;
let nextTimer = null;
let waitingForNext = false;
let gameOver = false;

const results = [
    {min:1.0, name: "Tyler Durden", line:"you wrote the rules and you know them by heart"},
    {min: 0.8, name: "The Narrator", line: "you paid attention but you still need some sleep"},
    {min:0.6, name: "Marla Singer", line: "you turn up everywhere and you know more than you let on"},
    {min:0.4, name:"Bob", line:"a good heart, a decent memory, and a hug is probably on offer"},
    {min:0.2, name: "a space monkey", line: "youve been following along, but you are unaware of the plan"},
    {min: 0,  name:"the narrator's boss", line: "did you even watch it?  or are you just larping"}
];

function getResult(){
    const ratio = score / questions.length;
    return results.find(function(r){
        return ratio >= r.min;
    });
}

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
    clearTimeout(nextTimer);
    nextTimer = setTimeout(nextQuestion, 1100);
}


function nextQuestion(){
    waitingForNext = false;
    currentQuestion++;

    if(currentQuestion < questions.length){
        loadQuestion();
    } else{
        gameOver = true;
        const r = getResult();
        showPopup("You are "+ r.name, "Play again", score + " / " + questions.length + " - " + r.line);
    }
}

function showPopup(title, buttonText, sub){
    popupHeading.textContent = title;
    popupSub.textContent = sub || "";
    popupSub.hidden = !sub;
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

function restartGame(){
    clearTimeout(nextTimer);
    quizPopup.hidden = true;
    currentQuestion = 0;
    score = 0;
    gameOver = false;
    waitingForNext = false;
    setPaused(false);
    loadQuestion();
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

    if (gameOver){
        restartGame();
    } else{
        resumingGame();
    }
});

function resizeGame() {
    const scale = Math.min(window.innerWidth / 870, window.innerHeight/480);
    quizCard.style.transform = "scale(" + scale + ")";
}

window.addEventListener("resize", resizeGame);

resizeGame();
loadQuestion();