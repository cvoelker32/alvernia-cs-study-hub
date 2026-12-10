"use strict";

const STORAGE_KEY = "alvernia-cs-study-hub.progress.v1";
const STORAGE_WARNING = "Browser storage is unavailable. Scores can still be viewed until this page is reloaded.";
const CORRUPT_WARNING = "Saved progress could not be read. Complete a quiz to start a new history.";
let sessionAttempts = [];
let storageWarning = "";

function validAttempt(attempt) {
  return attempt && SUBJECTS.some(({ id }) => id === attempt.subject) &&
    Number.isInteger(attempt.total) && attempt.total > 0 &&
    Number.isInteger(attempt.score) && attempt.score >= 0 && attempt.score <= attempt.total &&
    typeof attempt.completedAt === "string" && Number.isFinite(Date.parse(attempt.completedAt));
}

function loadAttempts() {
  let raw;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    storageWarning = STORAGE_WARNING;
    return sessionAttempts;
  }
  try {
    const saved = raw === null ? [] : JSON.parse(raw);
    if (!Array.isArray(saved) || !saved.every(validAttempt)) throw new Error("Invalid saved attempts");
    if (storageWarning !== STORAGE_WARNING || sessionAttempts.length === 0) {
      sessionAttempts = saved;
      storageWarning = "";
    }
  } catch {
    if (storageWarning !== STORAGE_WARNING) sessionAttempts = [];
    storageWarning ||= CORRUPT_WARNING;
  }
  return sessionAttempts;
}

function saveAttempt(subject, score, total) {
  sessionAttempts = [...loadAttempts(), { subject, score, total, completedAt: new Date().toISOString() }];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionAttempts));
    storageWarning = "";
    return true;
  } catch {
    storageWarning = STORAGE_WARNING;
    return false;
  }
}

function scorePercent({ score, total }) {
  return Math.round(score / total * 100);
}

function formatScore(attempt) {
  return `${attempt.score}/${attempt.total} · ${scorePercent(attempt)}%`;
}

function progressSummary() {
  const attempts = loadAttempts();
  const practiced = new Set(attempts.map(({ subject }) => subject)).size;
  return `<section class="progress-summary" aria-labelledby="summary-heading">
    <span class="summary-icon" aria-hidden="true"><i class="chart-icon"></i></span>
    <div>
      <h2 id="summary-heading">Your study progress</h2>
      <p>${attempts.length ? `${attempts.length} ${attempts.length === 1 ? "attempt" : "attempts"} · ${practiced} of ${SUBJECTS.length} topics practiced` : "Finish a quiz to see a score here."}</p>
      ${storageWarning ? `<p class="storage-note">${storageWarning}</p>` : ""}
    </div>
    <a class="button light" href="#progress">View progress <span aria-hidden="true">→</span></a>
  </section>`;
}

function showProgress() {
  const attempts = loadAttempts();
  const recent = [...attempts].reverse().slice(0, 12);
  const dates = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" });
  view.innerHTML = `<header class="page-header">
    <p class="eyebrow">Study history</p><h1 class="page-title">My progress</h1>
    <p class="intro">${attempts.length} completed ${attempts.length === 1 ? "attempt" : "attempts"}. Scores are kept in this browser.</p>
  </header>
  ${storageWarning ? `<p class="feedback" role="status">${storageWarning}</p>` : ""}
  <div class="cards progress-cards">${SUBJECTS.map((subject) => {
    const history = attempts.filter((attempt) => attempt.subject === subject.id);
    const best = history.reduce((current, next) =>
      !current || next.score / next.total >= current.score / current.total ? next : current, null);
    const latest = history.at(-1);
    return `<article class="card">
      <span class="topic-symbol ${subject.tone === "gold" ? "gold-tone" : subject.tone}" aria-hidden="true">${subject.symbol}</span>
      <h2>${subject.name}</h2>
      <dl class="metrics"><div><dt>Attempts</dt><dd>${history.length}</dd></div>
        <div><dt>Best</dt><dd>${best ? formatScore(best) : "—"}</dd></div>
        <div><dt>Latest</dt><dd>${latest ? formatScore(latest) : "—"}</dd></div></dl>
      <a class="card-link" href="#quiz/${subject.id}" aria-label="Start quiz: ${subject.name}">Start quiz <span aria-hidden="true">→</span></a>
    </article>`;
  }).join("")}</div>
  <section class="panel attempts" aria-labelledby="attempts-heading">
    <h2 id="attempts-heading">Recent attempts</h2>
    ${recent.length ? `<ul class="attempt-list">${recent.map((attempt) => `<li>
      <div><strong>${SUBJECTS.find(({ id }) => id === attempt.subject).name}</strong>
        <time datetime="${new Date(attempt.completedAt).toISOString()}">${dates.format(new Date(attempt.completedAt))}</time></div>
      <span>${formatScore(attempt)}</span>
    </li>`).join("")}</ul>` : '<p class="intro">Your history is empty. Choose a practice topic to get a first score.</p><div class="actions"><a class="button" href="#topics">Browse practice topics →</a></div>'}
  </section>`;
}
