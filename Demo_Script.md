# Five-minute demonstration

**Chase Voelker · Alvernia CS Study Hub · AI 101 midterm**

**Set up before presenting.** Open the site and keep the repository issue, pull request, test log, and both dashboard screenshots in separate tabs. For the presentation, use a fresh browser profile or private window. Prepare one completed programming attempt in a second tab if time is tight. Use your own quiz result during the live demo and identify any saved example scores as practice or test data.

## 0:00–0:40 · Introduce the audience

Show the dashboard. “I’m Chase Voelker, a computer science major. I designed the Study Hub for first-year Alvernia CS students who want to find out where they’re struggling before an exam. There are 36 questions, split evenly across programming, networking, and discrete math. Each answer comes with an explanation.”

## 0:40–1:45 · Show the quiz

Start **Intro to Programming**. Select **20** for the first question and click **Check answer**. “The first question tests operator precedence. If I add before I multiply, I get 20. The explanation shows why Python does the multiplication first and gets 14.” Advance once. Point out that question 2 displays code and that the heading and progress indicator show where you are in the quiz. Show the Networking and Discrete Mathematics cards briefly.

## 1:45–2:50 · Show what the tracker adds

Switch to the tab with a completed quiz, or use the saved browser-test screenshot as backup. Show the quiz score and missed-question review, then open **My progress**. Point out attempt count, best score, latest score, and recent attempts. Refresh the page. “The score stays in this browser because the app saves the completed attempt in localStorage. It stores the subject, score, question count, and completion time. Half-finished quizzes never add an attempt.”

## 2:50–3:40 · Walk through the GitHub review

Open the baseline screenshot, then the updated dashboard screenshot. Show the GitHub issue and highlight persistence, retakes, and failure handling in its acceptance criteria. Open the pull request and show its base and feature branch. “The baseline commit is linked in the README. The tracker was developed on its own branch so the code, screenshots, and tests could be reviewed together.”

## 3:40–4:30 · Explain the testing

Show `Test_Log.csv`. Point out the reload check and the retake that kept the original best score. “The browser test forced a storage write to fail. The quiz still scored correctly and kept the result on the page until reload. Another test injected broken saved data and checked that a new quiz could create a valid history.” Mention the phone-width touch and keyboard tests.

## 4:30–5:00 · Explain AI use and limits

Show `AI_Use_Note.md`. “I supplied the project scope and requirements and created the GitHub repository. I used ChatGPT with Codex to write the app, run browser tests, and prepare the evidence. Scores stay with the browser and site address, so there’s no cross-device sync. The tool is for quick exam practice and has no effect on course grades.”
