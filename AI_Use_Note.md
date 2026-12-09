# AI use note

**Student:** Chase Voelker · **Course:** AI 101 · **Project:** Alvernia CS Study Hub

## Tools and contributions

- **ChatGPT with Codex** generated the HTML, CSS, JavaScript, question bank, written submission materials, and GitHub issue and pull request content. It implemented the baseline and tracker separately.
- **Python Playwright and Chromium** exercised the real website and captured the browser screenshots. These are test tools. The displayed scores come from quizzes the tests completed through the UI.
- **Git and the connected GitHub tools** recorded the baseline, created the issue and feature branch, and opened the draft pull request. The local baseline and its GitHub counterpart have the same application files and different commit IDs.
- **Web search** located course-topic references and GitHub Pages documentation. The references are listed in the README.

## Actual prompts and follow-ups

Initial student prompt, reproduced verbatim:

> Act as an experienced web developer, UI designer, and software tester.
>
> Help me complete my Alvernia University AI 101 midterm project.
>
> Student: Chase Voelker
> Major: Computer Science
> Project name: Alvernia CS Study Hub
>
> Create a professional, interactive study website for first-year computer science students who need help preparing for exams.
>
> Core features:
>
> 1. Topic selection for introductory programming, networking, and discrete mathematics.
> 2. Interactive multiple-choice quizzes with answer explanations.
> 3. A progress tracker that saves scores locally.
>
> Design requirements:
>
> - Use Alvernia-inspired maroon and gold colors.
> - Create a modern, responsive interface.
> - Use HTML, CSS, and JavaScript.
> - Make it compatible with GitHub Pages.
> - Do not require paid APIs or services.
> - Include at least 30 accurate practice questions across the three subjects.
>
> Assignment requirements:
>
> - Identify the target audience and their specific need.
> - Build and test the initial working prototype.
> - Create a GitHub issue proposing the progress tracker as an improvement, with acceptance criteria.
> - Implement the improvement on a separate Git branch.
> - Prepare a pull request documenting the change and test results.
> - Capture actual before-and-after screenshots.
> - Perform at least five actual tests, including an edge case or failure.
> - Create Test_Log.csv documenting expected and actual results.
> - Write README.md with setup instructions, features, and limitations.
> - Create AI_Use_Note.md documenting the AI tools, actual prompts, AI contributions, student changes, and verification.
> - Prepare a five-minute demonstration script.
> - Package the complete source code into a downloadable ZIP.
>
> If GitHub access is available, ask me to confirm the repository before creating the issue, branch, or pull request. Otherwise, prepare the files and exact instructions for completing those steps.
>
> Do not fabricate screenshots, test results, GitHub activity, or student contributions.
>
> Work independently, build the actual functioning website, run tests, and fix problems. Review the final deliverables against the following rubric:
>
> Audience and scope: 15 points
> Working prototype: 25 points
> Issue and review process: 20 points
> Testing and evaluation: 20 points
> Explanation and AI disclosure: 20 points
>
> Aim to satisfy all 100 points.

Actual student follow-ups:

- “Im not sure how to publish but whatever you think is best”
- The student selected “Confirm new public repository” for `cvoelker32/alvernia-cs-study-hub`.
- The student provided `https://github.com/cvoelker32/alvernia-cs-study-hub`.

## Student contributions and changes

The student supplied the project name, audience, subjects, features, visual direction, requirements, and rubric. The student confirmed the repository and provided its URL after creating it. The AI implemented and tested the code. No student source-code edit, independent playtest, or completed presentation was observed during this session.

## Verification and corrections

- Ran the baseline and the tracker branch in Chromium over HTTP. Verified scored results, explanations, retakes, persistence after reload, recent attempts, touch, and keyboard operation. Simulated unreadable and blocked browser storage.
- Fixed a test-server configuration error before the full run. The browser screenshots revealed a missing arrow glyph in the tracker navigation. Replaced it with a CSS chart icon and reran the suite before packaging.
- Cross-checked Python examples with the Python interpreter and Python documentation, selected protocol facts with the RFC Editor, and the discrete-math answers by evaluating the logic and counting used in the questions.
- The test assertions and observations are in `tests/browser_check.py` and `Test_Log.csv`. Test coverage is Chromium-based. Student review and instructor scoring are separate from these results.
