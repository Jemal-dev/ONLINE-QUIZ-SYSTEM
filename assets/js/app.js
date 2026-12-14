const subjects = {
  DSA: { title: 'Data Structures & Algorithms', file: 'dsa.js' },
  ADB: { title: 'Advanced Database Systems', file: 'adb.js' },
  COA: { title: 'Computer Organization & Architecture', file: 'coa.js' }
};

const storage = {
  get(key, fallback = '') {
    try { return localStorage.getItem(key) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); }
    catch { /* Browser storage can be unavailable in private contexts. */ }
  }
};

const page = document.body.dataset.page;

if (page === 'home') {
  const form = document.querySelector('#startForm');
  const nameInput = document.querySelector('#studentName');
  const subjectInput = document.querySelector('#subject');
  const error = document.querySelector('#formError');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const subject = subjectInput.value;

    if (!name || !subjects[subject]) {
      error.textContent = !name ? 'Please enter your name to continue.' : 'Choose a subject to continue.';
      (!name ? nameInput : subjectInput).focus();
      return;
    }

    error.textContent = '';
    storage.set('studentName', name);
    storage.set('subject', subject);
    window.location.href = 'pages/quiz.html';
  });
}

if (page === 'quiz') {
  const subject = storage.get('subject');
  const name = storage.get('studentName');

  if (!subjects[subject] || !name) {
    window.location.replace('../index.html');
  } else {
    const dataScript = document.createElement('script');
    dataScript.src = `../assets/js/data/${subjects[subject].file}`;
    dataScript.onload = () => startQuiz(window.quizData?.[subject], subject, name);
    dataScript.onerror = () => {
      document.querySelector('#question').textContent = 'We could not load this quiz. Please return home and try again.';
    };
    document.head.append(dataScript);
  }
}

function startQuiz(questions, subject, name) {
  if (!questions?.length) {
    window.location.replace('../index.html');
    return;
  }

  const question = document.querySelector('#question');
  const answers = [...document.querySelectorAll('.answer')];
  const next = document.querySelector('#nextButton');
  const previous = document.querySelector('#previousButton');
  const progress = document.querySelector('#progressBar');
  const progressTrack = document.querySelector('#progressTrack');
  const progressText = document.querySelector('#questionNumber');
  const answeredCount = document.querySelector('#answeredCount');
  const timer = document.querySelector('#timer');
  const timerText = document.querySelector('#timerText');
  const durationSeconds = 15 * 60;
  const responses = Array(questions.length).fill(-1);
  let current = 0;
  let remainingSeconds = durationSeconds;
  let finished = false;

  document.querySelector('#studentDisplay').textContent = name;
  document.querySelector('#subjectDisplay').textContent = subjects[subject].title;

  function finishQuiz(timedOut = false) {
    if (finished) return;
    if (!timedOut && !window.confirm('Submit your quiz and view your results?')) return;

    finished = true;
    window.clearInterval(timerInterval);
    const score = questions.reduce((total, item, index) => total + (responses[index] === item.correctAnswer ? 1 : 0), 0);
    storage.set('score', score);
    storage.set('totalQuestions', questions.length);
    storage.set('responses', JSON.stringify(responses));
    window.location.href = 'result.html';
  }

  function render() {
    const item = questions[current];
    const selected = responses[current];
    progressText.textContent = `Question ${current + 1} of ${questions.length}`;
    answeredCount.textContent = `${responses.filter((choice) => choice !== -1).length} answered`;
    const percentage = ((current + 1) / questions.length) * 100;
    progress.style.width = `${percentage}%`;
    progressTrack.setAttribute('aria-valuenow', String(Math.round(percentage)));
    question.textContent = item.question;

    answers.forEach((button, index) => {
      button.textContent = item.answers[index];
      button.disabled = selected !== -1;
      button.className = 'answer';

      if (selected !== -1) {
        if (index === selected) button.classList.add('is-selected');
      }

      button.onclick = () => {
        if (responses[current] !== -1) return;
        responses[current] = index;
        render();
      };
    });

    previous.disabled = current === 0;
    next.disabled = selected === -1;
    next.textContent = current === questions.length - 1 ? 'Submit quiz' : 'Next question';
  }

  function updateTimer() {
    const minutes = Math.floor(remainingSeconds / 60).toString().padStart(2, '0');
    const seconds = (remainingSeconds % 60).toString().padStart(2, '0');
    timerText.textContent = `${minutes}:${seconds}`;
    timer.setAttribute('aria-label', `${minutes} minutes ${seconds} seconds remaining`);
    timer.classList.toggle('is-urgent', remainingSeconds <= 60);
    if (remainingSeconds <= 0) finishQuiz(true);
    remainingSeconds -= 1;
  }

  previous.addEventListener('click', () => {
    if (current > 0) { current -= 1; render(); }
  });
  next.addEventListener('click', () => {
    if (responses[current] === -1) return;
    if (current < questions.length - 1) { current += 1; render(); }
    else finishQuiz();
  });

  render();
  updateTimer();
  const timerInterval = window.setInterval(updateTimer, 1000);
}

if (page === 'result') {
  const score = Number(storage.get('score', '0'));
  const total = Number(storage.get('totalQuestions', '0'));
  const percentage = total ? Math.round((score / total) * 100) : 0;
  const subject = storage.get('subject');

  document.querySelector('#resultStudent').textContent = storage.get('studentName', 'Learner');
  document.querySelector('#resultSubject').textContent = subjects[subject]?.title ?? 'Quiz';
  document.querySelector('#resultScore').textContent = `${score} / ${total}`;
  document.querySelector('#resultPercentage').textContent = `${percentage}%`;
  document.querySelector('#resultMessage').textContent = percentage >= 50
    ? 'Great work! You passed this quiz.'
    : 'Keep practicing. You’ll do better next time.';

  if (subjects[subject]) {
    const reviewScript = document.createElement('script');
    reviewScript.src = `../assets/js/data/${subjects[subject].file}`;
    reviewScript.onload = () => renderAnswerReview(window.quizData?.[subject], storage.get('responses'));
    reviewScript.onerror = () => {
      document.querySelector('#answerReview').textContent = 'Answer review is unavailable right now.';
    };
    document.head.append(reviewScript);
  }

  document.querySelector('#tryAgainButton').addEventListener('click', () => {
    window.location.href = 'quiz.html';
  });
}

function renderAnswerReview(questions, savedResponses) {
  const review = document.querySelector('#answerReview');
  let responses;

  try { responses = JSON.parse(savedResponses); }
  catch { responses = []; }

  if (!Array.isArray(questions) || !Array.isArray(responses)) return;

  const fragment = document.createDocumentFragment();
  questions.forEach((item, index) => {
    const selected = responses[index];
    const correct = selected === item.correctAnswer;
    const card = document.createElement('article');
    card.className = `review-item ${correct ? 'review-correct' : 'review-incorrect'}`;

    const heading = document.createElement('h3');
    heading.textContent = `Question ${index + 1}. ${item.question}`;
    card.append(heading);

    const yourAnswer = document.createElement('p');
    yourAnswer.className = 'review-response';
    yourAnswer.textContent = `Your answer: ${selected >= 0 ? item.answers[selected] : 'Not answered'}`;
    card.append(yourAnswer);

    if (!correct) {
      const correctAnswer = document.createElement('p');
      correctAnswer.className = 'review-correct-answer';
      correctAnswer.textContent = `Correct answer: ${item.answers[item.correctAnswer]}`;
      card.append(correctAnswer);
    } else {
      const status = document.createElement('span');
      status.className = 'review-status';
      status.textContent = 'Correct';
      card.append(status);
    }

    fragment.append(card);
  });

  review.replaceChildren(fragment);
}
