document.addEventListener('DOMContentLoaded', () => {
  const quizForm = document.getElementById("quiz-form");
  const result = document.getElementById("result");
  const pages = document.querySelectorAll('.question-page');
  const nextButtons = document.querySelectorAll('.next-btn');

  let currentPage = 0;

  // Show next question on Next button click
  nextButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      pages[currentPage].style.display = "none";
      currentPage++;
      pages[currentPage].style.display = "block";
    });
  });

  const correctAnswers = {
    q1: "Delhi",
    q2: "Paris",
    q3: "Islamabad",
    q4: "Dhaka",
    q5: "Lucknow"
  };

  quizForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let score = 0;
    let total = Object.keys(correctAnswers).length;

    for (let key in correctAnswers) {
      const selected = document.querySelector(`input[name="${key}"]:checked`);
      if (selected && selected.value === correctAnswers[key]) {
        score++;
      }
    }

    quizForm.style.display = "none";
    result.textContent = `Your score: ${score} out of ${total}`;
  });
});
