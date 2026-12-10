# AI 101 midterm evidence

**Student:** Chase Voelker
**Project:** Alvernia CS Study Hub
**Audience:** First-year computer science students at Alvernia University preparing for exams.

[Live app](https://cvoelker32.github.io/alvernia-cs-study-hub/) · [Repository](https://github.com/cvoelker32/alvernia-cs-study-hub) · [Live tests](TEST_LOG.md)

## Two working features

1. **Practice quizzes.** Students choose programming, networking, or discrete math, then get immediate explanations and a review of missed questions after completing a 12-question quiz.
2. **Local progress tracker.** Completed attempts show up in My progress with an attempt count and the best and latest scores by subject. In the live retake test, both scores remained after reload.

## Problem solved

The original results page omitted the Python snippet for a missed code-reading question. A student could see “What does this code print?” and the correct answer, but could not see the code that produced it. The results code now carries the original snippet into the review and renders it as escaped, formatted code. The live retest deliberately missed the same question and verified that the full loop and its correct output were visible.

### Before · published quiz results

![An 11 out of 12 quiz result that shows the missed question without the Python loop](evidence/04-live-before-code-review.png)

### After · published quiz results

![The same 11 out of 12 result with the original Python loop added to the missed-question review](evidence/05-live-after-code-review.png)

### Narrow screen · published progress page

[View the browser screenshot at 390 CSS pixels](evidence/06-live-narrow-progress.png). The original [baseline dashboard](evidence/01-before-dashboard.png) and [tracker dashboard](evidence/02-after-dashboard.png) remain available as separate evidence for the tracker pull request.

## Prompt examples

> Create a professional, interactive study website for first-year computer science students who need help preparing for exams.

> Document one real problem, its fix, and the retest.

[Read the complete prompts and AI disclosure](AI_USE.md).

## Rubric coverage

| Original midterm area | Points available | Where to find the evidence |
| --- | ---: | --- |
| Audience and scope | 15 | The intended students and exam-prep need are documented above and in the README. |
| Working prototype | 25 | The baseline commit, three published quizzes, answer explanations, and saved progress are available. |
| Issue and review process | 20 | Issue #1 defines acceptance criteria. PR #2 preserves the feature branch, test results, and screenshots. |
| Testing and evaluation | 20 | The original test log and the new live log show observed results, the original defect, and its retest. |
| Explanation and AI disclosure | 20 | The README, demo script, and AI disclosure explain the project and document authorship. |

| Midterm App Submission requirement | Where to find the evidence |
| --- | --- |
| Root entry files and a working published app | Root `index.html`, `style.css`, and `app.js`. GitHub Pages URL above. |
| Normal, empty, repeated, keyboard, and narrow-screen tests | Live test table in `TEST_LOG.md`. |
| One real problem, repair, and retest | Live before-and-after screenshots above and the steps in `TEST_LOG.md`. |
| README, AI disclosure, and evidence | `README.md`, `AI_USE.md`, and this file. |
| Backup and Canvas links | `Voelker_AI101_Midterm.zip` is the separate backup. The live app and repository links appear at the top of this page. |
