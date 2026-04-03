// Resume
function generateResume() {
  let name = document.getElementById("name").value;
  let skills = document.getElementById("skills").value;

  document.getElementById("output").innerHTML =
    "<h3>Resume</h3>" +
    "Name: " + name + "<br>" +
    "Skills: " + skills;
}


// Interview
let questions = [
  "Tell me about yourself",
  "What are your strengths?"
];

let index = 0;
let answers = [];

document.getElementById("question").innerText = questions[index];

function nextQuestion() {
  let ans = document.getElementById("answer").value;

  answers.push(ans);
  document.getElementById("answer").value = "";

  if (index < questions.length - 1) {
    index++;
    document.getElementById("question").innerText = questions[index];
  } else {
    showResult();
  }
}


// Feedback
function showResult() {
  let result = "";

  for (let i = 0; i < answers.length; i++) {
    if (answers[i].length < 20) {
      result += "Q" + (i+1) + ": Answer too short<br>";
    } else {
      result += "Q" + (i+1) + ": Good answer<br>";
    }
  }

  document.getElementById("feedback").innerHTML = result;
}