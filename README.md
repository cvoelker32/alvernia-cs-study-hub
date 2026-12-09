# Alvernia CS Study Hub

**Student:** Chase Voelker · **Major:** Computer Science · **Course:** AI 101

## Audience and need

First-year computer science students at Alvernia University need a quick way to see which introductory concepts they understand before an exam. The Study Hub gives them low-stakes, subject-specific questions and immediate explanations they can use to correct mistakes during short study sessions.

## Run locally

Open `index.html` in a modern browser to try the quiz. For a consistent browser origin, serve the folder via HTTP. From the project root, run `python -m http.server 8000` and visit `http://localhost:8000`. No API, account, build step, or runtime dependencies are required.

## Baseline features

- Three 12-question quizzes covering Python 3 programming, networking, and discrete mathematics.
- Immediate explanations, a score, a missed-question review, and a retake button.
- Responsive layouts, native keyboard-operable controls, and relative assets for GitHub Pages.

The questions are introductory practice and use a fixed order. Reloading or leaving a quiz clears in-progress answers.
