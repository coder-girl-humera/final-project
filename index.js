const startBtn = document.querySelector("#start-btn");
const nextBtn = document.querySelector("#next-btn");
const questionEl = document.querySelector("#question");
const answersEl = document.querySelector("#answer-buttons");
const startScreen = document.querySelector("#start-screen");
const quizBox = document.querySelector("#quiz-box");
const resultBox = document.querySelector("#result-box");
const scoreEl = document.querySelector("#score");

let index = 0;
let score = 0;
const questions = [
  {
    q: "HTML stands for?",
    a: ["Hyper Text Markup Language", "High Text Machine Language", "None", "Hyper Tool"],
    correct: 0
  },
  {
    q: "Which language makes website interactive?",
    a: ["HTML", "CSS", "JavaScript", "C++"],
    correct: 2
  },
  {
    q: "CSS is used for?",
    a: ["Logic", "Design", "Database", "Server"],
    correct: 1
  },
  {
    q: "DOM ka full form kya hai?",
    a: ["Document Object Model", "Data Object Method", "Digital Ordinance Model", "None"],
    correct: 0
  },
  {
    q: "JavaScript ka use kya hai?",
    a: ["Styling", "Programming logic", "Database", "Hosting"],
    correct: 1
  },
  {
    q: "document.getElementById kya karta hai?",
    a: ["Element select karta hai", "Page reload", "Server connect", "CSS lagata hai"],
    correct: 0
  },
  {
    q: "Event kya hota hai?",
    a: ["Design", "User action", "Database", "File"],
    correct: 1
  },
  {
    q: "Button click par function chalane ke liye kya use hota hai?",
    a: ["onclick", "onstyle", "oncss", "onhtml"],
    correct: 0
  }
];

startBtn.onclick = () => {
  startScreen.classList.add("hide");
  quizBox.classList.remove("hide");
  showQuestion();
};

function showQuestion() {
  answersEl.innerHTML = "";
  nextBtn.classList.add("hide");

  let q = questions[index];
  questionEl.textContent = q.q;

  q.a.forEach((text, i) => {
    let btn = document.createElement("button");
    btn.textContent = text;
    btn.onclick = () => selectAnswer(btn, i === q.correct);
    answersEl.appendChild(btn);
  });
}

function selectAnswer(button, correct) {
  if (correct) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
  }

  [...answersEl.children].forEach(b => b.disabled = true);
  nextBtn.classList.remove("hide");
}

nextBtn.onclick = () => {
  index++;
  if (index < questions.length) {
    showQuestion();
  } else {
    quizBox.classList.add("hide");
    resultBox.classList.remove("hide");
    scoreEl.textContent = score + " / " + questions.length;
  }
};
