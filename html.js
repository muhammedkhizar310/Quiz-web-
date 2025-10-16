// 🌤️ Sky animation setup
const sky = document.getElementById("sky");
const toggleBtn = document.getElementById("toggleMode");
let isNight = false;
let stars = [];

const sun = document.createElement("div");
sun.style.width = "80px";
sun.style.height = "80px";
sun.style.borderRadius = "50%";
sun.style.background = "yellow";
sun.style.position = "absolute";
sun.style.top = "80px";
sun.style.left = "50%";
sun.style.transform = "translateX(-50%)";
sun.style.boxShadow = "0 0 40px yellow";
sky.appendChild(sun);

const moon = document.createElement("div");
moon.style.width = "70px";
moon.style.height = "70px";
moon.style.borderRadius = "50%";
moon.style.background = "#ddd";
moon.style.position = "absolute";
moon.style.top = "80px";
moon.style.left = "50%";
moon.style.transform = "translateX(-50%)";
moon.style.display = "none";
moon.style.boxShadow = "0 0 25px white";
sky.appendChild(moon);

function createStars() {
  for (let i = 0; i < 60; i++) {
    let star = document.createElement("div");
    star.style.width = "3px";
    star.style.height = "3px";
    star.style.background = "white";
    star.style.borderRadius = "50%";
    star.style.position = "absolute";
    star.style.top = Math.random() * window.innerHeight + "px";
    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.opacity = Math.random();
    sky.appendChild(star);
    stars.push(star);
  }
}
setInterval(() => stars.forEach(s => s.style.opacity = Math.random()), 1000);

toggleBtn.addEventListener("click", () => {
  isNight = !isNight;
  if (isNight) {
    sky.style.background = "linear-gradient(to bottom, #0a0a2a, #000)";
    sun.style.display = "none";
    moon.style.display = "block";
    createStars();
    toggleBtn.innerText = "Light Mode";
  } else {
    sky.style.background = "linear-gradient(to bottom, #87ceeb, #f7e9b5)";
    sun.style.display = "block";
    moon.style.display = "none";
    stars.forEach(s => s.remove());
    stars = [];
    toggleBtn.innerText = "Dark Mode";
  }
});

// 🧠 HTML Questions
const questions = [
  { question: "What does HTML stand for?", optionA: "Hyper Trainer Marking Language", optionB: "Hyper Text Markup Language", optionC: "Hyper Text Marketing Language", optionD: "High Text Markup Leveler", correctOption: "optionB" },
  { question: "Which HTML tag is used to define an internal style sheet?", optionA: "<script>", optionB: "<style>", optionC: "<css>", optionD: "<design>", correctOption: "optionB" },
  { question: "Choose the correct HTML tag for the largest heading:", optionA: "<h6>", optionB: "<heading>", optionC: "<h1>", optionD: "<head>", correctOption: "optionC" },
  { question: "What is the correct HTML element for inserting a line break?", optionA: "<lb>", optionB: "<break>", optionC: "<br>", optionD: "<b>", correctOption: "optionC" },
  { question: "Which tag is used to define a hyperlink in HTML?", optionA: "<a>", optionB: "<link>", optionC: "<href>", optionD: "<url>", correctOption: "optionA" },
  { question: "How can you make a numbered list?", optionA: "<ul>", optionB: "<ol>", optionC: "<dl>", optionD: "<list>", correctOption: "optionB" },
  { question: "Which attribute specifies an image source?", optionA: "href", optionB: "src", optionC: "link", optionD: "source", correctOption: "optionB" },
  { question: "Which tag is used for a table row?", optionA: "<td>", optionB: "<th>", optionC: "<tr>", optionD: "<row>", correctOption: "optionC" },
  { question: "HTML comments start with?", optionA: "//", optionB: "/*", optionC: "<!--", optionD: "**", correctOption: "optionC" },
  { question: "Which element contains metadata?", optionA: "<meta>", optionB: "<head>", optionC: "<header>", optionD: "<title>", correctOption: "optionB" },
  { question: "Which HTML tag is used for an unordered list?", optionA: "<ul>", optionB: "<ol>", optionC: "<li>", optionD: "<list>", correctOption: "optionA" },
  { question: "Which tag defines the document’s title?", optionA: "<head>", optionB: "<meta>", optionC: "<title>", optionD: "<body>", correctOption: "optionC" },
  { question: "What does the <hr> tag do?", optionA: "Adds a heading", optionB: "Creates a line break", optionC: "Displays a horizontal line", optionD: "Inserts an image", correctOption: "optionC" },
  { question: "Which HTML attribute defines inline styles?", optionA: "font", optionB: "class", optionC: "style", optionD: "id", correctOption: "optionC" },
  { question: "Which doctype is correct for HTML5?", optionA: "<!DOCTYPE html>", optionB: "<!HTML5>", optionC: "<!doctype>", optionD: "<DOCTYPE HTML>", correctOption: "optionA" }
];

let shuffledQuestions = [];
function handleQuestions() {
  while (shuffledQuestions.length <= 14) {
    const random = questions[Math.floor(Math.random() * questions.length)];
    if (!shuffledQuestions.includes(random)) shuffledQuestions.push(random);
  }
}

let questionNumber = 1;
let playerScore = 0;
let wrongAttempt = 0;
let indexNumber = 0;

function NextQuestion(index) {
  handleQuestions();
  const q = shuffledQuestions[index];
  document.getElementById("question-number").innerText = questionNumber;
  document.getElementById("player-score").innerText = playerScore;
  document.getElementById("display-question").innerText = q.question;
  document.getElementById("option-one-label").innerText = q.optionA;
  document.getElementById("option-two-label").innerText = q.optionB;
  document.getElementById("option-three-label").innerText = q.optionC;
  document.getElementById("option-four-label").innerText = q.optionD;
}

function checkForAnswer() {
  const current = shuffledQuestions[indexNumber];
  const correctAnswer = current.correctOption;
  const options = document.getElementsByName("option");
  let correctOption = null;

  options.forEach((option) => {
    if (option.value === correctAnswer) correctOption = option.labels[0].id;
  });

  if (![...options].some(opt => opt.checked)) {
    document.getElementById("option-modal").style.display = "flex";
    return;
  }

  options.forEach((option) => {
    const labelId = option.labels[0].id;
    if (option.checked && option.value === correctAnswer) {
      document.getElementById(labelId).style.backgroundColor = "green";
      playerScore++;
    } else if (option.checked && option.value !== correctAnswer) {
      document.getElementById(labelId).style.backgroundColor = "red";
      document.getElementById(correctOption).style.backgroundColor = "green";
      wrongAttempt++;
    }
  });

  indexNumber++;
  setTimeout(() => questionNumber++, 1000);
}

function handleNextQuestion() {
  checkForAnswer();
  unCheckRadioButtons();
  setTimeout(() => {
    if (indexNumber <= 14) {
      NextQuestion(indexNumber);
    } else handleEndGame();
    resetOptionBackground();
  }, 1000);
}

function resetOptionBackground() {
  document.getElementsByName("option").forEach((option) => {
    document.getElementById(option.labels[0].id).style.backgroundColor = "";
  });
}

function unCheckRadioButtons() {
  document.getElementsByName("option").forEach((opt) => (opt.checked = false));
}

function handleEndGame() {
  let remark, color;
  if (playerScore <= 5) { remark = "Keep practicing!"; color = "red"; }
  else if (playerScore < 10) { remark = "Good job!"; color = "orange"; }
  else { remark = "Excellent!"; color = "green"; }

  const grade = (playerScore / 15) * 100;
  document.getElementById("remarks").innerText = remark;
  document.getElementById("remarks").style.color = color;
  document.getElementById("grade-percentage").innerText = grade.toFixed(2);
  document.getElementById("wrong-answers").innerText = wrongAttempt;
  document.getElementById("right-answers").innerText = playerScore;
  document.getElementById("score-modal").style.display = "flex";
}

function closeScoreModal() {
  questionNumber = 1; playerScore = 0; wrongAttempt = 0; indexNumber = 0; shuffledQuestions = [];
  NextQuestion(indexNumber);
  document.getElementById("score-modal").style.display = "none";
}
function closeOptionModal() {
  document.getElementById("option-modal").style.display = "none";
}
