// This file controls the registration form on the home page.

const form = document.getElementById("register-form");
const lookingFor = document.getElementById("looking-for");
const choiceBox = document.getElementById("choice-box");
const choice = document.getElementById("choice");
const review = document.getElementById("review");
const reviewText = document.getElementById("review-text");
const download = document.getElementById("download");
const closeButton = document.getElementById("close-review");

// The options for each answer to "I'm looking for"
const choices = {
  "+2 subject tuition": ["Physics", "Chemistry", "Maths", "Biology", "Accounting", "MAT", "Finance", "Economics"],
  "Entrance preparation": ["Engineering", "IT", "Management", "CA", "MBBS & Healthcare"],
  "Career counseling": ["Choosing a course", "Exploring careers", "Planning my next steps"]
};

// 1. Show the right options when the student picks what they need
function showChoices() {
  const list = choices[lookingFor.value];

  choice.innerHTML = "";
  if (!list) {
    choiceBox.hidden = true;
    return;
  }

  for (const item of list) {
    choice.add(new Option(item));
  }
  choiceBox.hidden = false;
}

lookingFor.addEventListener("change", showChoices);

// 2. Fill in the form when the student clicks a subject
const subjects = document.querySelectorAll(".subject-grid a");

for (const subject of subjects) {
  subject.addEventListener("click", function () {
    lookingFor.value = "+2 subject tuition";
    showChoices();
    choice.value = subject.textContent;
  });
}

// 3. Show the details in a pop-up when the form is submitted
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const data = new FormData(form);
  let text = "";

  for (const [name, value] of data) {
    if (value !== "") {
      text += name + ": " + value + "\n";
    }
  }

  reviewText.textContent = text;
  download.href = "data:text/plain;charset=utf-8," + encodeURIComponent(text);
  review.showModal();
});

closeButton.addEventListener("click", function () {
  review.close();
});

// Show the right options if the browser remembered an earlier answer
showChoices();
