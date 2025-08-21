window.onload = function () {
  let fontSize = 100;

  function increaseFont() {
    fontSize += 10;
    document.body.style.fontSize = fontSize + '%';
  }

  function decreaseFont() {
    fontSize = Math.max(80, fontSize - 10);
    document.body.style.fontSize = fontSize + '%';
  }

  document.getElementById('contrast-btn').addEventListener('click', () => {
    document.body.classList.toggle("high-contrast");
  });

  function checkAnswer(button, selected, correct) {
    const result = button.parentElement.querySelector('.quiz-result');
    if (selected === correct) {
      result.textContent = "✅ Resposta correta!";
      result.style.color = "green";
    } else {
      result.textContent = "❌ Resposta incorreta. Tente novamente.";
      result.style.color = "red";
    }
  }

  AOS.init({
    duration: 1000,
    easing: 'ease-in-out',
    once: true
  });

  // Expondo funções globalmente
  window.increaseFont = increaseFont;
  window.decreaseFont = decreaseFont;
  window.checkAnswer = checkAnswer;
};
