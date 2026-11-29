const quizQuestions = [
  { question: "What is 2 + 2?", answer: "4" },
  { question: "What color is the sky on a clear day?", answer: "blue" },
  { question: "How many days are in a week?", answer: "7" },
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which HTML tag is used for a paragraph?", answer: "p" }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    let userAnswer = prompt(quizQuestions[i].question);

    if (userAnswer !== null && userAnswer.toLowerCase().trim() === quizQuestions[i].answer) {
      score++;
      alert("Correct!");
    } else {
      alert("Wrong! Correct answer is: " + quizQuestions[i].answer);
    }
  }

  alert("Your final score is " + score + " out of " + quizQuestions.length);
}

runQuiz();