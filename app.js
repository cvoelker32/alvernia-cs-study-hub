"use strict";

const view = document.querySelector("#view");
const breadcrumb = document.querySelector("#breadcrumb");
const escapeText = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const letters = ["A", "B", "C", "D"];
let quiz;

function topicCards(heading = "h2") {
  return `<section class="topic-section" aria-labelledby="topics-heading">
    <div class="section-head">
      <div><${heading} id="topics-heading">Practice topics</${heading}><p>Pick a subject and work through 12 questions at your own pace.</p></div>
    </div>
    <div class="cards">${SUBJECTS.map((subject) => `<article class="card">
      <div class="card-head">
        <span class="topic-symbol ${subject.tone === "gold" ? "gold-tone" : subject.tone}" aria-hidden="true">${subject.symbol}</span>
        <span class="question-count">${subject.questions.length} questions</span>
      </div>
      <h3>${subject.name}</h3>
      <p>${subject.description}</p>
      <div class="tags">${subject.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      <a class="card-link" href="#quiz/${subject.id}" aria-label="Start quiz: ${subject.name}">Start quiz <span aria-hidden="true">→</span></a>
    </article>`).join("")}</div>
  </section>`;
}

function showHome() {
  view.innerHTML = `<section class="hero" aria-labelledby="welcome-heading">
    <div>
      <p class="eyebrow">Alvernia University · Computer Science</p>
      <h1 id="welcome-heading">Study for your<br><em>next CS exam.</em></h1>
      <p>Practice first-year programming, networking, and discrete math with quick quizzes and explanations after each answer.</p>
      <a class="button gold" href="#topics">Browse practice topics <span aria-hidden="true">→</span></a>
    </div>
    <div class="terminal" aria-hidden="true">
      <div class="terminal-top"><i></i><i></i><i></i><span>study_session.py</span></div>
      <pre class="terminal-code"><b>for</b> topic <b>in</b> study_plan:
    practice(topic)
    review_answers()
<span># Ready for exam day.</span></pre>
    </div>
  </section>${topicCards()}${progressSummary()}`;
}

function quizFrame(content) {
  view.innerHTML = `<div class="quiz-shell">
    <a class="back-link" href="#topics">← Back to topics</a>
    <header class="page-header"><p class="eyebrow">Practice quiz</p><h1 class="page-title" tabindex="-1">${quiz.subject.name}</h1></header>
    <section class="panel" aria-label="Quiz">${content}</section>
  </div>`;
}

function showQuestion(moveFocus = false) {
  const questions = quiz.subject.questions;
  const [prompt, options, answer, explanation, code] = questions[quiz.index];
  const selection = quiz.answers[quiz.index];
  const checked = selection !== undefined;
  const correct = selection === answer;
  quizFrame(`
    <div class="quiz-status"><span>Question ${quiz.index + 1} of ${questions.length}</span><span>${quiz.answers.length} answered</span></div>
    <progress max="${questions.length}" value="${quiz.answers.length}" aria-label="Questions answered"></progress>
    <h2 class="quiz-question" id="question" tabindex="-1">${escapeText(prompt)}</h2>
    ${code ? `<pre class="code-sample"><code>${escapeText(code)}</code></pre>` : ""}
    <form id="question-form">
      <fieldset class="answer-list" aria-labelledby="question" ${checked ? "disabled" : ""}>
        ${options.map((option, index) => {
          const style = checked && index === answer ? "correct" : checked && index === selection ? "incorrect" : "";
          return `<label class="answer-option ${style}">
            <input type="radio" name="answer" value="${index}" ${selection === index ? "checked" : ""}>
            <span class="answer-letter" aria-hidden="true">${letters[index]}</span><span>${escapeText(option)}</span>
          </label>`;
        }).join("")}
      </fieldset>
      ${checked ? `<div class="feedback" tabindex="-1"><strong>${correct ? "Correct" : "Incorrect"}. The answer is ${escapeText(options[answer])}.</strong>
        <p>${escapeText(explanation)}</p></div>` : ""}
      <div class="actions">
        ${checked ? `<button class="button" type="button" id="next">${quiz.index + 1 === questions.length ? "See results" : "Next question"} →</button>`
          : `<button class="button" id="check" disabled>Check answer</button>`}
      </div>
    </form>`);
  const form = view.querySelector("#question-form");
  if (checked) {
    view.querySelector("#next").addEventListener("click", () => {
      quiz.index += 1;
      if (quiz.index === questions.length) finishQuiz();
      else showQuestion(true);
    });
    view.querySelector(".feedback").focus();
    return;
  }
  const submit = view.querySelector("#check");
  form.addEventListener("change", () => { submit.disabled = false; });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const chosen = new FormData(form).get("answer");
    if (chosen === null) return;
    quiz.answers.push(Number(chosen));
    showQuestion();
  });
  if (moveFocus) view.querySelector("#question").focus();
}

function finishQuiz() {
  const { questions } = quiz.subject;
  const misses = questions.flatMap(([prompt, options, answer, explanation, code], index) =>
    quiz.answers[index] === answer ? [] : [{ prompt, picked: options[quiz.answers[index]], correct: options[answer], explanation, code }]);
  const total = questions.length;
  const score = total - misses.length;
  const persisted = saveAttempt(quiz.subject.id, score, total);
  quizFrame(`
    <h2 class="quiz-question" tabindex="-1">Quiz complete</h2>
    <p class="score">${score} / ${total}</p>
    <p class="intro">${Math.round(score / total * 100)}% correct</p>
    <p class="save-note" role="status">${persisted ? "Score saved in this browser." : STORAGE_WARNING}</p>
    ${misses.length ? `<h3>Review missed questions</h3><ol class="review-list">${misses.map(({ prompt, picked, correct, explanation, code }) =>
      `<li><strong>${escapeText(prompt)}</strong>
        ${code ? `<pre class="code-sample"><code>${escapeText(code)}</code></pre>` : ""}
        <p>Your answer: ${escapeText(picked)}<br>Correct answer: ${escapeText(correct)}</p><p>${escapeText(explanation)}</p></li>`).join("")}</ol>`
      : `<p>You answered every question correctly.</p>`}
    <div class="actions"><button class="button" type="button" id="restart">Retake quiz</button>
      <a class="button light" href="#progress">View progress</a>
      <a class="button light" href="#topics">Choose another topic</a></div>`);
  view.querySelector("#restart").addEventListener("click", () => startQuiz(quiz.subject, true));
  view.querySelector("h2").focus();
}

function startQuiz(subject, moveFocus = false) {
  quiz = { subject, index: 0, answers: [] };
  showQuestion(moveFocus);
}

function route(moveFocus = false) {
  const hash = location.hash.slice(1);
  if (hash === "content" && view.hasChildNodes()) return;
  const subject = SUBJECTS.find(({ id }) => hash === `quiz/${id}`);
  const active = subject || hash === "topics" ? "topics" : hash === "progress" ? "progress" : "home";
  for (const link of document.querySelectorAll("[data-route]")) {
    if (link.dataset.route === active) link.setAttribute("aria-current", subject ? "location" : "page");
    else link.removeAttribute("aria-current");
  }
  const pageNames = { home: "Dashboard", topics: "Practice topics", progress: "My progress" };
  breadcrumb.textContent = subject?.name ?? pageNames[active];
  if (subject) startQuiz(subject);
  else if (active === "topics") view.innerHTML = topicCards("h1");
  else if (active === "progress") showProgress();
  else showHome();
  if (moveFocus) {
    const heading = view.querySelector("h1, h2");
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", () => route(true));
route();
