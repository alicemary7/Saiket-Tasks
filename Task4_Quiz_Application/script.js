const quizData = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language", "Hyper Tool Markup Language"],
        correct: 0
    },
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        correct: 3
    },
    {
        question: "What does CSS stand for?",
        options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
        correct: 1
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;

const questionEl = document.getElementById('question');
const optionsListEl = document.getElementById('options-list');
const nextBtn = document.getElementById('next-btn');
const quizEl = document.getElementById('quiz');
const resultsEl = document.getElementById('results');
const scoreEl = document.getElementById('score');

function loadQuestion() {
    selectedOptionIndex = null;
    nextBtn.disabled = true;
    const currentQuizData = quizData[currentQuestionIndex];
    questionEl.innerText = currentQuizData.question;
    optionsListEl.innerHTML = '';

    currentQuizData.options.forEach((option, index) => {
        const li = document.createElement('li');
        li.innerText = option;
        li.addEventListener('click', () => selectOption(index, li));
        optionsListEl.appendChild(li);
    });
}

function selectOption(index, liElement) {
    selectedOptionIndex = index;
    const allOptions = optionsListEl.querySelectorAll('li');
    allOptions.forEach(li => li.classList.remove('selected'));
    liElement.classList.add('selected');
    nextBtn.disabled = false;
}

nextBtn.addEventListener('click', () => {
    if (selectedOptionIndex !== null) {
        if (selectedOptionIndex === quizData[currentQuestionIndex].correct) {
            score++;
        }
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }
});

function showResults() {
    quizEl.classList.add('hidden');
    nextBtn.classList.add('hidden');
    resultsEl.classList.remove('hidden');
    scoreEl.innerText = score;
}

loadQuestion();
