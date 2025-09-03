const questions = [
    {
        question: "What is the capital of France?",
        answers: ["Paris", "London", "Berlin", "Rome"],
        correct: "Paris"
    },
    {
        question: "2 + 2 equals?",
        answers: ["3", "4", "5", "6"],
        correct: "4"
    },
    {
        question: "The earth is round?",
        answers: ["True", "False"],
        correct: "True"
    },
    {
        question: "Fill in the blank: The largest ocean is the ____ Ocean.",
        answers: ["Atlantic", "Pacific", "Indian", "Arctic"],
        correct: "Pacific"
    }
];

let currentQuestion = 0;
let score = 0;
let timer = 30;
let timerInterval;
const highScore = localStorage.getItem("highScore") || 0;

document.getElementById("high-score").innerText = `High Score: ${highScore}`;

function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

function startTimer() {
    timer = 30;
    document.getElementById("timer").innerText = `Time: ${timer}`;
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timer--;
        document.getElementById("timer").innerText = `Time: ${timer}`;
        if (timer <= 0) {
            clearInterval(timerInterval);
            nextQuestion();
        }
    }, 1000);
}

function showQuestion() {
    startTimer();
    const q = questions[currentQuestion];
    document.getElementById("question").innerText = q.question;
    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";
    shuffleArray(q.answers).forEach(answer => {
        const btn = document.createElement("button");
        btn.innerText = answer;
        btn.addEventListener("click", () => checkAnswer(answer, btn));
        answersDiv.appendChild(btn);
    });
    updateProgress();
    document.getElementById("feedback").innerText = "";
}

function checkAnswer(answer, btn) {
    clearInterval(timerInterval);
    const correct = questions[currentQuestion].correct;
    if (answer === correct) {
        score++;
        btn.classList.add("correct");
        document.getElementById("feedback").innerText = "Correct!";
    } else {
        btn.classList.add("wrong");
        document.getElementById("feedback").innerText = `Wrong! Correct answer: ${correct}`;
    }
    document.getElementById("score").innerText = `Score: ${score}`;
    if (score > highScore) {
        localStorage.setItem("highScore", score);
        document.getElementById("high-score").innerText = `High Score: ${score}`;
    }
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion >= questions.length) {
        alert(`Quiz finished! Your score: ${score}/${questions.length}`);
        currentQuestion = 0;
        score = 0;
    }
    showQuestion();
}

function prevQuestion() {
    currentQuestion--;
    if (currentQuestion < 0) currentQuestion = 0;
    showQuestion();
}

function updateProgress() {
    const progressPercent = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById("progress").style.width = progressPercent + "%";
}

document.getElementById("next-btn").addEventListener("click", nextQuestion);
document.getElementById("prev-btn").addEventListener("click", prevQuestion);
document.getElementById("dark-mode-btn").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

// Initialize first question
showQuestion();