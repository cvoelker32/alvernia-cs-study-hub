# Alvernia CS Study Hub

**Chase Voelker · Computer Science · Alvernia University AI 101**

- [Live website](https://cvoelker32.github.io/alvernia-cs-study-hub/)
- [GitHub repository](https://github.com/cvoelker32/alvernia-cs-study-hub)
- [Live test log](TEST_LOG.md) · [Screenshots and evidence](EVIDENCE.md) · [AI disclosure and exact prompts](AI_USE.md)

## Audience and purpose

First-year Alvernia computer science students need a quick way to check what they understand before an exam. The Study Hub gives them short practice quizzes, explains each answer, and helps them decide what to review next.

## Features

- Three 12-question quizzes in Python 3 programming, networking, and discrete mathematics.
- Immediate feedback and explanations, a final score, and a missed-question review that includes any code needed to understand the question.
- Retakes and a local progress tracker with attempt count, best and latest scores by subject, and the 12 most recent attempts.
- A responsive layout with touch and keyboard controls.

## Try it

1. Open the [live website](https://cvoelker32.github.io/alvernia-cs-study-hub/) and select a practice topic.
2. Select an answer, then click **Check answer**. Read the explanation before advancing.
3. Click **See results** after question 12 to save one attempt. Click **Retake quiz** to try again or **My progress** to review saved scores.

To run locally, extract the ZIP and open the root `index.html`, or run `python -m http.server 8000` in the project folder and visit `http://localhost:8000`. The entry files `index.html`, `style.css`, and `app.js` are at the repository root. The question bank and progress helper remain in `assets/`. Keep the folder structure intact. The site requires no account, API key, build step, or paid service.

## Limitations

Questions appear in a fixed order and are general introductory practice. Leaving or reloading an unfinished quiz clears its in-progress answers. Scores are stored in this browser and site address using `localStorage`. Clearing browser data removes them, and they do not sync between devices. When a write is blocked, scores remain available until reload. A successful save replaces an unreadable history. Simultaneous writes from different tabs are not synchronized.

## Revision history and verification

- [Baseline prototype commit](https://github.com/cvoelker32/alvernia-cs-study-hub/commit/5276d67f3fb251000104569bbefbe6a7b368e604)
- [Tracker issue with acceptance criteria](https://github.com/cvoelker32/alvernia-cs-study-hub/issues/1) and [pull request](https://github.com/cvoelker32/alvernia-cs-study-hub/pull/2)
- [Original test log](Test_Log.csv), [live test log](TEST_LOG.md), [before-and-after evidence](EVIDENCE.md), and [five-minute demo script](Demo_Script.md)

The live test suite runs against the GitHub Pages URL. Install Python 3.10+ and run `python -m pip install playwright`, then `python -m playwright install chromium`. Run `python tests/live_midterm_checks.py after /path/to/test-screenshots` to rerun the live checks and save fresh screenshots outside the committed evidence folder. The `before` mode records the original defect on the pre-fix deployment and is not expected to pass once the fix is live.

## Sources

- Python Software Foundation, [More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html) and [Built-in Functions](https://docs.python.org/3/library/functions.html).
- RFC Editor, [TCP (RFC 9293)](https://www.rfc-editor.org/rfc/rfc9293.html), [DHCP (RFC 2131)](https://www.rfc-editor.org/rfc/rfc2131.html), and [HTTPS URIs (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-https-uris).
- Oscar Levin, [Discrete Mathematics: An Open Introduction](https://discrete.openmathbooks.org/dmoi4.html).
- GitHub Docs, [Configuring a publishing source for your GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
