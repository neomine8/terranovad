// ===== Mini quiz écologique (5 questions) =====
// Pour modifier ou ajouter une question, éditez simplement ce tableau.
const quizQuestions = [
  {
    question: 'Quel geste aide à réduire les déchets ?',
    options: [
      { text: 'Utiliser un sac réutilisable', correct: true },
      { text: 'Prendre un sac plastique à chaque achat', correct: false },
      { text: 'Jeter les déchets dans la nature', correct: false }
    ],
    explanation: 'Un sac réutilisable permet de limiter les sacs jetables.'
  },
  {
    question: 'Que faut-il faire avec une bouteille en plastique ?',
    options: [
      { text: 'La laisser dans la rue', correct: false },
      { text: 'La mettre dans le bac de tri adapté', correct: true },
      { text: 'La jeter dans une rivière', correct: false }
    ],
    explanation: 'Le tri facilite la collecte et le recyclage des matières.'
  },
  {
    question: 'Quel geste aide à économiser l’eau ?',
    options: [
      { text: 'Laisser couler le robinet', correct: false },
      { text: 'Prendre de longues douches', correct: false },
      { text: 'Fermer le robinet quand on ne l’utilise pas', correct: true }
    ],
    explanation: 'Fermer le robinet évite de gaspiller l’eau inutilement.'
  },
  {
    question: 'Que faire en quittant une pièce vide ?',
    options: [
      { text: 'Laisser la lumière allumée', correct: false },
      { text: 'Éteindre la lumière', correct: true },
      { text: 'Allumer aussi la télévision', correct: false }
    ],
    explanation: 'Éteindre la lumière économise de l’énergie et réduit les émissions polluantes.'
  },
  {
    question: 'Quel moyen de transport pollue le moins pour un court trajet ?',
    options: [
      { text: 'Y aller à pied ou à vélo', correct: true },
      { text: 'Prendre la voiture seul(e)', correct: false },
      { text: 'Prendre un taxi', correct: false }
    ],
    explanation: 'Marcher ou pédaler n’émet aucun gaz polluant et c’est bon pour la santé.'
  }
];

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
const quizQuestion = document.getElementById('quiz-question');
const quizOptions = document.getElementById('quiz-options');
const quizFeedback = document.getElementById('quiz-feedback');
const quizNext = document.getElementById('quiz-next');
const quizProgress = document.getElementById('quiz-progress');
const progressFill = document.getElementById('progress-fill');
const quizContent = document.getElementById('quiz-content');
const quizResult = document.getElementById('quiz-result');

function renderQuestion() {
  const current = quizQuestions[quizIndex];
  quizAnswered = false;
  quizQuestion.textContent = current.question;
  quizProgress.textContent = `${quizIndex + 1} / ${quizQuestions.length}`;
  progressFill.style.width = `${((quizIndex + 1) / quizQuestions.length) * 100}%`;
  quizFeedback.textContent = '';
  quizNext.disabled = true;
  quizNext.textContent = quizIndex === quizQuestions.length - 1 ? 'Voir mon résultat →' : 'Question suivante →';
  quizOptions.innerHTML = '';
  current.options.forEach((option) => {
    const button = document.createElement('button');
    button.className = 'quiz-option';
    button.type = 'button';
    button.textContent = option.text;
    button.addEventListener('click', () => chooseAnswer(button, option.correct, current.explanation));
    quizOptions.appendChild(button);
  });
}

function chooseAnswer(button, isCorrect, explanation) {
  if (quizAnswered) return;
  quizAnswered = true;
  if (isCorrect) quizScore += 1;
  [...quizOptions.children].forEach((optionButton, index) => {
    optionButton.disabled = true;
    const option = quizQuestions[quizIndex].options[index];
    if (option.correct) optionButton.classList.add('correct');
    else if (optionButton === button) optionButton.classList.add('incorrect');
  });
  quizFeedback.textContent = `${isCorrect ? 'Bonne réponse ! ' : 'Pas tout à fait. '}${explanation}`;
  quizNext.disabled = false;
}

function quizMessage(score, total) {
  if (score === total) return 'Bravo ! Vous connaissez déjà de bons gestes écologiques.';
  if (score >= total - 2) return 'Très bien ! Continuez à apprendre et à agir.';
  return 'Chaque geste s’apprend. Continuez à découvrir les bons réflexes !';
}

if (quizNext) {
  quizNext.addEventListener('click', () => {
    if (!quizAnswered) return;
    if (quizIndex < quizQuestions.length - 1) {
      quizIndex += 1;
      renderQuestion();
      return;
    }
    quizContent.hidden = true;
    quizResult.hidden = false;
    const total = quizQuestions.length;
    quizResult.innerHTML = `<h3>Votre score : ${quizScore} / ${total}</h3><p>${quizMessage(quizScore, total)}</p><button class="btn btn-dark" id="quiz-restart" type="button">Recommencer ↻</button>`;
    document.getElementById('quiz-restart').addEventListener('click', () => {
      quizIndex = 0;
      quizScore = 0;
      quizResult.hidden = true;
      quizContent.hidden = false;
      renderQuestion();
    });
  });
  renderQuestion();
}
