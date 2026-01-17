/* QUIZ DATA */
const quiz = [
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: "CSS"
    },
    {
        question: "Which method is used to fetch API data?",
        options: ["get()", "fetch()", "call()", "request()"],
        answer: "fetch()"
    },
    {
        question: "Which keyword is used to declare a variable?",
        options: ["var", "let", "const", "All of these"],
        answer: "All of these"
    }
];

let index = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").textContent = quiz[index].question;
    let optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    quiz[index].options.forEach(option => {
        let btn = document.createElement("button");
        btn.textContent = option;
        btn.onclick = () => checkAnswer(option);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(answer) {
    if (answer === quiz[index].answer) {
        score++;
    }
}

function nextQuestion() {
    index++;
    if (index < quiz.length) {
        loadQuestion();
    } else {
        document.getElementById("question").textContent = "Quiz Completed 🎉";
        document.getElementById("options").innerHTML = "";
        document.getElementById("score").textContent = "Your Score: " + score;
    }
}

loadQuestion();

/* API FETCH – RANDOM JOKE */
function getJoke() {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(res => res.json())
        .then(data => {
            document.getElementById("joke").textContent =
                data.setup + " 😂 " + data.punchline;
        })
        .catch(() => {
            document.getElementById("joke").textContent = "Failed to load joke!";
        });
}
