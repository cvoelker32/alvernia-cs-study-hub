"""Run with Python Playwright and Chromium. The server binds only to loopback."""
import argparse
import csv
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = ROOT / "evidence"
KEY = "alvernia-cs-study-hub.progress.v1"
ANSWERS = {
    "programming": [1, 3, 0, 2, 0, 2, 3, 1, 3, 0, 2, 1],
    "networking": [3, 0, 2, 1, 0, 3, 1, 2, 3, 0, 1, 2],
    "discrete": [1, 3, 0, 2, 3, 1, 2, 0, 3, 2, 0, 1],
}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, roots, **kwargs):
        self.roots = roots
        super().__init__(*args, **kwargs)

    def translate_path(self, path):
        request = unquote(urlsplit(path).path)
        prefix, _, remainder = request.lstrip("/").partition("/")
        root = self.roots.get(prefix)
        if root is None:
            return str(ROOT / "__invalid_path__")
        resolved = (root / remainder).resolve()
        return str(resolved if resolved.is_relative_to(root) else ROOT / "__invalid_path__")

    def log_message(self, *_args):
        pass


def finish(page, subject, incorrect=()):
    for index, answer in enumerate(ANSWERS[subject]):
        expect(page.locator(".quiz-status").get_by_text(f"Question {index + 1} of 12")).to_be_visible()
        check = page.get_by_role("button", name="Check answer")
        expect(check).to_be_disabled()
        page.get_by_role("radio").nth((answer + 1) % 4 if index in incorrect else answer).check()
        check.click()
        feedback = page.locator(".feedback")
        expect(feedback.locator("strong")).to_contain_text("Incorrect." if index in incorrect else "Correct.")
        assert len(feedback.locator("p").inner_text()) > 20
        assert all(not radio.is_enabled() for radio in page.get_by_role("radio").all())
        page.get_by_role("button", name="See results" if index == 11 else "Next question").click()
    expect(page.locator(".score")).to_have_text(f"{12 - len(incorrect)} / 12")


def measure(browser, origin, has_baseline):
    rows = []

    def record(case_id, version, test, expected, actual):
        rows.append((case_id, version, test, expected, actual, "PASS"))

    def open_page(**options):
        page = browser.new_page(**options)
        page_errors = []
        page.on("pageerror", lambda error: page_errors.append(str(error)))
        return page, page_errors

    if has_baseline:
        baseline, errors = open_page(viewport={"width": 1440, "height": 1120})
        baseline.goto(f"{origin}/baseline/")
        expect(baseline.locator(".card-link")).to_have_count(3)
        expect(baseline.get_by_role("link", name="My progress")).to_have_count(0)
        baseline.screenshot(path=EVIDENCE / "01-before-dashboard.png", full_page=True)
        record("B01", "Baseline", "Open dashboard", "Three topic links and no tracker",
               f"{baseline.locator('.card-link').count()} topic links and no tracker")
        baseline.get_by_role("link", name="Start quiz: Intro to Programming").click()
        finish(baseline, "programming")
        saved = baseline.evaluate("localStorage.length")
        assert saved == 0 and not errors, errors
        record("B02", "Baseline", "Complete Python quiz", "12/12, no stored attempts or script errors",
               f"{baseline.locator('.score').inner_text()}, localStorage length {saved}, {len(errors)} script errors")
        baseline.context.close()

    page, errors = open_page(viewport={"width": 1440, "height": 1120})
    page.goto(f"{origin}/hub/")
    expect(page.locator(".card-link")).to_have_count(3)
    page.get_by_role("link", name="My progress").click()
    expect(page.get_by_text("0 completed attempts.", exact=False)).to_be_visible()
    expect(page.get_by_text("Your history is empty.", exact=False)).to_be_visible()
    expect(page.get_by_role("link", name="Browse practice topics")).to_be_visible()
    record("T01", "Tracker", "Open progress on a clean origin", "Empty state and topic link",
           "0 completed attempts, empty history, and Browse practice topics link")

    page.get_by_role("link", name="Start quiz: Intro to Programming").click()
    finish(page, "programming", incorrect=(0, 3))
    expect(page.get_by_role("heading", name="Review missed questions")).to_be_visible()
    expect(page.locator(".review-list li")).to_have_count(2)
    expect(page.locator(".review-list li").first).to_contain_text("Correct answer: 14")
    record("T02", "Tracker", "Complete Python quiz with two wrong answers", "10/12, explanations, and two review entries",
           "10 / 12, feedback checked after all 12 questions, and two review entries")
    page.get_by_role("link", name="View progress").click()
    page.reload()
    expect(page.get_by_text("1 completed attempt.", exact=False)).to_be_visible()
    expect(page.locator(".attempt-list li")).to_have_count(1)
    expect(page.locator(".attempt-list")).to_contain_text("10/12 · 83%")
    expect(page.locator(".attempt-list time")).to_have_count(1)
    record("T03", "Tracker", "Reload progress after first completed quiz", "Exactly one dated 10/12 attempt persists",
           "One dated Intro to Programming attempt, 10/12 · 83% after reload")

    page.get_by_role("link", name="Start quiz: Intro to Programming").click()
    finish(page, "programming", incorrect=(0, 1, 2, 3))
    page.get_by_role("link", name="View progress").click()
    python_card = page.locator(".progress-cards article").filter(has_text="Intro to Programming")
    expect(python_card.locator("dd")).to_have_text(["2", "10/12 · 83%", "8/12 · 67%"])
    record("T04", "Tracker", "Retake Python quiz with a lower score", "Two attempts, best 10/12 and latest 8/12",
           "Attempts 2, best 10/12 · 83%, latest 8/12 · 67%")

    page.get_by_role("link", name="Start quiz: Networking").click()
    finish(page, "networking", incorrect=(1,))
    page.get_by_role("link", name="View progress").click()
    page.get_by_role("link", name="Start quiz: Discrete Mathematics").click()
    finish(page, "discrete", incorrect=(0, 1, 2))
    page.get_by_role("link", name="View progress").click()
    expect(page.locator(".attempt-list li")).to_have_count(4)
    expect(page.locator(".attempt-list li").first).to_contain_text("Discrete Mathematics")
    cards = page.locator(".progress-cards article")
    expect(cards.nth(1).locator("dd")).to_have_text(["1", "11/12 · 92%", "11/12 · 92%"])
    expect(cards.nth(2).locator("dd")).to_have_text(["1", "9/12 · 75%", "9/12 · 75%"])
    record("T05", "Tracker", "Finish Networking and Discrete quizzes", "Separate scores and newest-first history",
           "Networking 11/12, Discrete 9/12, four history items with Discrete first")
    page.screenshot(path=EVIDENCE / "03-after-progress.png", full_page=True)

    page.get_by_role("link", name="Start quiz: Networking").click()
    page.get_by_role("radio").first.check()
    page.get_by_role("button", name="Check answer").click()
    page.get_by_role("link", name="Back to topics").click()
    page.get_by_role("link", name="My progress").click()
    expect(page.locator(".attempt-list li")).to_have_count(4)
    record("T06", "Tracker", "Leave after checking one answer", "No partial attempt recorded",
           "History still has four attempts")

    page.get_by_role("link", name="Study dashboard").click()
    expect(page.locator(".progress-summary")).to_contain_text("4 attempts · 3 of 3 topics practiced")
    page.screenshot(path=EVIDENCE / "02-after-dashboard.png", full_page=True)

    mobile, mobile_errors = open_page(
        viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True
    )
    mobile.goto(f"{origin}/hub/#quiz/networking")
    assert mobile.locator("body").evaluate("(el) => el.scrollWidth") == 390
    mobile.get_by_role("radio").nth(3).tap()
    mobile.get_by_role("button", name="Check answer").tap()
    expect(mobile.locator(".feedback strong")).to_contain_text("Correct.")
    mobile.get_by_role("link", name="My progress").tap()
    expect(mobile.get_by_role("heading", name="My progress")).to_be_visible()
    mobile_width = mobile.locator("body").evaluate("(el) => el.scrollWidth")
    assert mobile_width == 390 and not mobile_errors
    record("T07", "Tracker", "Answer by touch and open tracker at 390px", "Correct feedback and no horizontal overflow",
           f"Correct feedback, progress reachable, layout width {mobile_width}px")

    keyboard, keyboard_errors = open_page()
    keyboard.goto(f"{origin}/hub/#quiz/discrete")
    keyboard.get_by_role("radio").nth(1).focus()
    keyboard.keyboard.press("Space")
    keyboard.keyboard.press("Tab")
    keyboard.keyboard.press("Enter")
    expect(keyboard.locator(".feedback")).to_be_focused()
    keyboard.keyboard.press("Tab")
    keyboard.keyboard.press("Enter")
    expect(keyboard.locator("#question")).to_be_focused()
    expect(keyboard.get_by_text("Question 2 of 12")).to_be_visible()
    assert not keyboard_errors
    record("T08", "Tracker", "Use Space, Tab, and Enter after focusing answer", "Answer checks and focus advances",
           "Focus moved to feedback, then question 2 heading")

    broken, corrupt_errors = open_page()
    broken.goto(f"{origin}/hub/")
    broken.evaluate("(key) => localStorage.setItem(key, '{broken')", KEY)
    broken.get_by_role("link", name="My progress").click()
    expect(broken.get_by_role("status")).to_contain_text("Saved progress could not be read.")
    broken.get_by_role("link", name="Start quiz: Networking").click()
    finish(broken, "networking")
    broken.get_by_role("link", name="View progress").click()
    broken.reload()
    expect(broken.locator(".attempt-list li")).to_have_count(1)
    expect(broken.locator(".attempt-list")).to_contain_text("12/12 · 100%")
    assert not corrupt_errors
    record("T09", "Tracker", "Inject malformed localStorage and complete a quiz", "Warning, usable quiz, then valid replacement history",
           "Warning displayed; replacement 12/12 attempt persisted after reload")

    blocked, blocked_errors = open_page()
    blocked.add_init_script("""Object.defineProperty(Storage.prototype, 'setItem', {
      value() { throw new DOMException('Test blocked write', 'QuotaExceededError'); }
    });""")
    blocked.goto(f"{origin}/hub/#quiz/discrete")
    finish(blocked, "discrete")
    expect(blocked.get_by_role("status")).to_contain_text("Browser storage is unavailable.")
    blocked.get_by_role("link", name="View progress").click()
    expect(blocked.locator(".attempt-list")).to_contain_text("12/12 · 100%")
    blocked.reload()
    expect(blocked.get_by_text("0 completed attempts.", exact=False)).to_be_visible()
    assert not blocked_errors
    record("T10", "Tracker", "Force a localStorage write failure", "Score and warning visible, history lasts until reload",
           "12/12 visible in same-page history; 0 attempts after reload")

    page.goto(f"{origin}/hub/#unknown-route")
    expect(page.get_by_role("heading", name="Study for your next CS exam.")).to_be_visible()
    assert not errors, errors
    record("T11", "Tracker", "Open invalid hash and check browser errors", "Dashboard fallback, no uncaught errors",
           f"Dashboard rendered under /hub/; {len(errors)} uncaught script errors")
    return rows


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser", help="Optional explicit Chromium executable path")
    parser.add_argument("--baseline", type=Path, help="Optional folder containing the unpacked baseline commit")
    args = parser.parse_args()
    if args.baseline and not (args.baseline / "index.html").is_file():
        parser.error("--baseline must contain index.html")
    roots = {"hub": ROOT}
    if args.baseline:
        roots["baseline"] = args.baseline.resolve()
    EVIDENCE.mkdir(exist_ok=True)
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, roots=roots)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser = pw.chromium.launch(executable_path=args.browser, args=["--no-sandbox"])
                version = browser.version
                rows = measure(browser, f"http://127.0.0.1:{server.server_port}", bool(args.baseline))
                browser.close()
        finally:
            server.shutdown()
    log = ROOT / ("Test_Log.csv" if args.baseline else "tests/Test_Log_tracker_only.csv")
    with log.open("w", newline="", encoding="utf-8") as output:
        writer = csv.writer(output, lineterminator="\n")
        writer.writerow(("ID", "Version", "Test", "Expected", "Actual", "Result", "Browser"))
        writer.writerows((*row, f"Chromium {version}") for row in rows)
    print(f"{len(rows)} checks passed in Chromium {version}; wrote {log.name}")


if __name__ == "__main__":
    main()
