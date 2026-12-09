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

## Progress tracker

Click **See results** after question 12 to save one attempt. **My progress** shows attempt count and best and latest scores for each subject, plus the most recent 12 attempts. The dashboard shows how many topics you have practiced. Scores stay in this browser using `localStorage`. There is no login or data transmission.

The tracker is browser- and origin-specific. A score from localhost will not appear on GitHub Pages. Clearing site data removes saved scores. If browser storage rejects a save, you can still finish the quiz and see the score during the current page session. The app replaces an unreadable history when the next quiz successfully saves. The question bank is introductory and does not match a specific instructor's exam. Simultaneous saves from different tabs are not synchronized.

## GitHub and publishing

- [Baseline commit on main](https://github.com/cvoelker32/alvernia-cs-study-hub/commit/5276d67f3fb251000104569bbefbe6a7b368e604)
- [Progress tracker issue](https://github.com/cvoelker32/alvernia-cs-study-hub/issues/1)
- [Tracker feature branch](https://github.com/cvoelker32/alvernia-cs-study-hub/tree/feature/progress-tracker)

To publish a review copy on GitHub Pages, open the repository, select **Settings → Pages**, choose **Deploy from a branch**, and select **feature/progress-tracker** and **/(root)**. Save and use the URL displayed when deployment finishes. This lets someone preview the tracker while the pull request is open. After merging, change the source to **main** and **/(root)** for the final site. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Evidence and reproducible testing

- [Test log](Test_Log.csv) with expected and observed results from Chromium.
- [Before dashboard](evidence/01-before-dashboard.png), [after dashboard](evidence/02-after-dashboard.png), and [after progress](evidence/03-after-progress.png). The after screenshots contain attempts earned by the browser test suite.
- [Five-minute demonstration script](Demo_Script.md) and [AI use note](AI_Use_Note.md).

Browser testing requires Python 3.10+ and Playwright as development tools. Install with `python -m pip install playwright` and `python -m playwright install chromium`. To test the final site, run `python tests/browser_check.py`. This writes a tracker-only log and refreshes the two after screenshots. To run both versions and regenerate all evidence, check out or extract the baseline to a separate folder and run `python tests/browser_check.py --baseline ../baseline`. Use `--browser /path/to/chromium` if using system Chromium. The local loopback server uses a subdirectory URL to exercise the same asset layout as a GitHub Pages project site.

## Study references

- Python Software Foundation, [More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html) and [Built-in Functions](https://docs.python.org/3/library/functions.html).
- RFC Editor, [TCP (RFC 9293)](https://www.rfc-editor.org/rfc/rfc9293.html), [DHCP (RFC 2131)](https://www.rfc-editor.org/rfc/rfc2131.html), and [HTTP semantics and HTTPS URIs (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-https-uris).
- Oscar Levin, [Discrete Mathematics: An Open Introduction](https://discrete.openmathbooks.org/dmoi4.html).

## Midterm rubric review

| Area | Points available | Evidence |
| --- | ---: | --- |
| Audience and scope | 15 | First-year Alvernia CS students, short exam-prep sessions, and three clearly defined subjects. |
| Working prototype | 25 | Tested baseline and feature branch, 36 questions, explanations, scores, and local tracking. |
| Issue and review process | 20 | GitHub issue with acceptance criteria, separate feature branch, draft pull request, and browser screenshots. |
| Testing and evaluation | 20 | Reproducible Chromium tests with observations, including corrupt storage and a forced write failure. |
| Explanation and AI disclosure | 20 | README, five-minute script, and AI use note documenting prompts, authorship, and verification. |
