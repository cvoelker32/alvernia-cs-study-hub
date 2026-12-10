# Live website test log

**Project:** Alvernia CS Study Hub · **Student:** Chase Voelker
**Test target:** [Published GitHub Pages website](https://cvoelker32.github.io/alvernia-cs-study-hub/)
**Browser and date:** Chromium 158.0.8127.0 via Playwright on December 9, 2026, Eastern Time. The original issue was reproduced at 7:38 p.m. and the post-fix suite ran at 7:40 p.m. Tests used fresh browser contexts. Quiz answers produced the history entries through normal UI actions.

## Required live tests

| ID | Test and steps | Expected | Observed | Result |
| --- | --- | --- | --- | --- |
| L01 | Normal input. Open Intro to Programming and select `14` for question 1, then check the answer. | Checking becomes available and shows correct feedback and an explanation. | Selecting `14` enabled the button. The app displayed “Correct. The answer is 14.” and explained that multiplication runs before addition. | Pass |
| L02 | Empty input. Open question 1 with no answer selected. Focus an unselected answer and press Enter. | The app does not score or advance without an answer. | Check answer stayed disabled. The app remained on question 1 of 12 with 0 answered and no feedback. | Pass |
| L03 | Repeated use. Complete Programming at 11/12, use Retake quiz, finish at 10/12, open My progress, and reload. | Retake starts at zero. Both scores persist and the best stays higher than the latest. | Retake showed 0 answered. After reload, the tracker showed 2 attempts, best 11/12 (92%), latest 10/12 (83%), and two history entries. | Pass |
| L04 | Keyboard accessibility. Open the quiz. Use Tab and Arrow Down to select `14`, then Tab and Enter to check and advance. | The quiz is operable without a pointer, and focus goes to feedback and the next question. | Tab reached the radios. Arrow Down selected `14`. Feedback gained focus after checking. Tab and Enter advanced to question 2 and focused its heading. | Pass |
| L05 | Narrow screen. Use a 390 × 844 CSS-pixel touch viewport. Open Networking from the dashboard, answer question 1, and open My progress. | Dashboard and progress fit without horizontal scrolling. Touch controls work. | Both views measured 390 CSS pixels wide without overflow. Tapping Physical yielded correct feedback, and My progress opened by touch. | Pass |

The live dashboard loaded successfully and showed all three topics. Root `index.html`, `style.css`, and `app.js` each returned HTTP 200 and matched the updated source byte for byte. The desktop flow reported zero uncaught page-script errors.

## Reproduced problem and retest

| Stage | Action | Live observation |
| --- | --- | --- |
| Before | Complete the Programming quiz with only question 4 (“What does this code print?”) wrong. | Score was 11/12. The review showed the prompt and correct output, but the code block count was zero. [Before screenshot](evidence/04-live-before-code-review.png) |
| Fix | Keep the original code snippet when collecting missed questions. Render it in an escaped, formatted code block on the results page. | The fix was deployed to the same GitHub Pages URL before retesting. |
| Retest | Repeat the same answers after deployment. | Score was still 11/12. The review displayed all four original lines of the Python loop and “Correct answer: 6.” [After screenshot](evidence/05-live-after-code-review.png) |

[Live browser test script](tests/live_midterm_checks.py) · [Earlier baseline and tracker test results](Test_Log.csv)
