// This file runs the quiz. The questions are in questions.js.

const subjectList = document.getElementById("subject-list");
const quiz = document.getElementById("quiz");
const progress = document.getElementById("progress");
const questionText = document.getElementById("question");
const optionList = document.getElementById("options");
const message = document.getElementById("message");
const nextButton = document.getElementById("next");
const backButton = document.getElementById("back");

let subject = "";
let questionNumber = 0;
let score = 0;

// Show one button for each subject
function showSubjects() {
  quiz.hidden = true;
  subjectList.hidden = false;
  subjectList.innerHTML = "";

  for (const name in questions) {
    const button = document.createElement("button");
    const best = localStorage.getItem(name);

    button.textContent = name;
    if (best !== null) {
      button.textContent += " (best: " + best + " of 5)";
    }
    button.addEventListener("click", function () {
      startQuiz(name);
    });
    subjectList.append(button);
  }
}

// Start again from the first question
function startQuiz(name) {
  subject = name;
  questionNumber = 0;
  score = 0;
  subjectList.hidden = true;
  quiz.hidden = false;
  showQuestion();
}

// Show the current question and its options
function showQuestion() {
  const current = questions[subject][questionNumber];

  progress.textContent = subject + ": question " + (questionNumber + 1) + " of 5";
  questionText.textContent = current.question;
  optionList.innerHTML = "";
  message.textContent = "";
  nextButton.hidden = true;

  for (const option of current.options) {
    const button = document.createElement("button");
    button.textContent = option;
    button.addEventListener("click", function () {
      checkAnswer(button);
    });
    optionList.append(button);
  }
}

// Mark the answer right or wrong
function checkAnswer(clickedButton) {
  const current = questions[subject][questionNumber];

  if (clickedButton.textContent === current.answer) {
    score++;
    message.textContent = "Correct! " + current.why;
  } else {
    clickedButton.className = "wrong";
    message.textContent = "Not quite. " + current.why;
  }

  // Lock every button and show the right answer in green
  for (const button of optionList.children) {
    button.disabled = true;
    if (button.textContent === current.answer) {
      button.className = "right";
    }
  }

  nextButton.textContent = "Next question";
  nextButton.hidden = false;
  nextButton.focus();
}

// Show the final score and save it if it is the best one
function showScore() {
  const best = Number(localStorage.getItem(subject));
  localStorage.setItem(subject, Math.max(score, best));

  progress.textContent = subject;
  questionText.textContent = "You scored " + score + " out of 5";
  optionList.innerHTML = "";
  message.textContent = "";
  nextButton.textContent = "Try again";
}

// Go to the next question, the score, or start again
nextButton.addEventListener("click", function () {
  questionNumber++;

  if (questionNumber < 5) {
    showQuestion();
  } else if (questionNumber === 5) {
    showScore();
  } else {
    startQuiz(subject);
  }
});

backButton.addEventListener("click", showSubjects);

showSubjects();
