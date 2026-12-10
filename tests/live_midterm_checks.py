"""Run browser checks directly on the published Study Hub."""
import argparse
import json
import os
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import expect, sync_playwright

URL = "https://cvoelker32.github.io/alvernia-cs-study-hub/"
KEY = [1, 3, 0, 2, 0, 2, 3, 1, 3, 0, 2, 1]
CODE = "total = 0\nfor n in range(1, 4):\n    total += n\nprint(total)"


def start(page, path=""):
    response = page.goto(URL + path)
    assert response and response.ok, response
    assert page.url.startswith(URL)
    return response


def finish(page, wrong=(), start_index=0):
    for index in range(start_index, len(KEY)):
        answer = KEY[index]
        expect(page.get_by_text(f"Question {index + 1} of 12", exact=True)).to_be_visible()
        page.get_by_role("radio").nth((answer + 1) % 4 if index in wrong else answer).check()
        page.get_by_role("button", name="Check answer", exact=True).click()
        page.get_by_role("button", name="See results" if index == 11 else "Next question").click()
    expect(page.locator(".score")).to_have_text(f"{12 - len(wrong)} / 12")


def run(browser, mode, evidence):
    desktop = browser.new_page(viewport={"width": 1440, "height": 900})
    errors = []
    desktop.on("pageerror", lambda error: errors.append(str(error)))
    response = start(desktop)
    expect(desktop.get_by_role("heading", name="Study for your next CS exam.")).to_be_visible()
    expect(desktop.locator(".card-link")).to_have_count(3)
    desktop.get_by_role("link", name="Start quiz: Intro to Programming").click()
    results = {"site": URL, "date": datetime.now(ZoneInfo("America/New_York")).isoformat(timespec="seconds"),
               "browser": f"Chromium {browser.version}", "http": response.status,
               "cases": {}}
    if mode == "before":
        finish(desktop, wrong=(3,))
        review = desktop.locator(".review-list li")
        expect(review).to_have_count(1)
        expect(review).to_contain_text("What does this code print?")
        expect(review.locator("pre")).to_have_count(0)
        desktop.screenshot(path=evidence / "04-live-before-code-review.png", full_page=True)
        results["cases"]["original_defect"] = "11 / 12; missed review asked what the code printed but had zero code blocks."
        return results

    for asset in ("index.html", "style.css", "app.js"):
        response = desktop.request.get(URL + asset)
        assert response.ok and response.status == 200, (asset, response.status)
        if asset.endswith(".js"):
            assert "function finishQuiz" in response.text()
        if asset.endswith(".css"):
            assert ".review-list" in response.text()
    results["cases"]["published_files"] = "Root index.html, style.css, and app.js each returned HTTP 200 with expected contents."

    button = desktop.get_by_role("button", name="Check answer", exact=True)
    expect(button).to_be_disabled()
    desktop.get_by_role("radio").first.focus()
    desktop.keyboard.press("Enter")
    expect(desktop.get_by_text("0 answered", exact=True)).to_be_visible()
    expect(desktop.locator(".feedback")).to_have_count(0)
    expect(desktop.get_by_text("Question 1 of 12", exact=True)).to_be_visible()
    results["cases"]["empty"] = "With no answer selected, Check answer was disabled. Enter left question 1 at 0 answered with no feedback."

    desktop.get_by_role("radio", name="14", exact=True).check()
    expect(button).to_be_enabled()
    button.click()
    expect(desktop.locator(".feedback strong")).to_have_text("Correct. The answer is 14.")
    expect(desktop.locator(".feedback p")).to_contain_text("Multiplication runs before addition.")
    results["cases"]["normal"] = "Selecting 14 enabled Check answer and showed Correct. The answer is 14. with the multiplication explanation."
    desktop.get_by_role("button", name="Next question").click()

    finish(desktop, wrong=(3,), start_index=1)
    review = desktop.locator(".review-list li")
    expect(review).to_have_count(1)
    expect(review).to_contain_text("What does this code print?")
    assert review.locator("pre code").text_content() == CODE
    expect(review).to_contain_text("Correct answer: 6")
    desktop.screenshot(path=evidence / "05-live-after-code-review.png", full_page=True)
    results["cases"]["retest"] = "Same 11 / 12 attempt. The review included all four lines of the Python loop and Correct answer: 6."

    desktop.get_by_role("button", name="Retake quiz").click()
    expect(desktop.get_by_text("0 answered", exact=True)).to_be_visible()
    finish(desktop, wrong=(0, 3))
    desktop.get_by_role("link", name="View progress", exact=True).click()
    desktop.reload()
    card = desktop.locator(".progress-cards article").filter(has_text="Intro to Programming")
    expect(card.locator("dd")).to_have_text(["2", "11/12 · 92%", "10/12 · 83%"])
    expect(desktop.locator(".attempt-list li")).to_have_count(2)
    results["cases"]["repeated"] = "Retake reset to 0 answered. After two quizzes and reload, two attempts remained with best 11/12 and latest 10/12."
    assert not errors, errors

    keyboard = browser.new_page()
    start(keyboard, "#quiz/programming")
    for _ in range(25):
        keyboard.keyboard.press("Tab")
        if keyboard.locator("input[name=answer]:focus").count():
            break
    expect(keyboard.get_by_role("radio", name="20", exact=True)).to_be_focused()
    keyboard.keyboard.press("ArrowDown")
    expect(keyboard.get_by_role("radio", name="14", exact=True)).to_be_checked()
    keyboard.keyboard.press("Tab")
    expect(keyboard.get_by_role("button", name="Check answer", exact=True)).to_be_focused()
    keyboard.keyboard.press("Enter")
    expect(keyboard.locator(".feedback")).to_be_focused()
    keyboard.keyboard.press("Tab")
    keyboard.keyboard.press("Enter")
    expect(keyboard.locator("#question")).to_be_focused()
    expect(keyboard.get_by_text("Question 2 of 12", exact=True)).to_be_visible()
    results["cases"]["keyboard"] = "Tab and Arrow Down selected 14; Tab/Enter checked it. Focus moved to feedback, then to the question 2 heading."

    mobile = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    start(mobile)
    assert mobile.evaluate("document.documentElement.scrollWidth === innerWidth && innerWidth === 390")
    mobile.get_by_role("link", name="Start quiz: Networking").tap()
    mobile.get_by_role("radio", name="Physical", exact=True).tap()
    mobile.get_by_role("button", name="Check answer", exact=True).tap()
    expect(mobile.locator(".feedback strong")).to_have_text("Correct. The answer is Physical.")
    mobile.get_by_role("link", name="My progress", exact=True).tap()
    expect(mobile.get_by_role("heading", name="My progress", exact=True)).to_be_visible()
    assert mobile.evaluate("document.documentElement.scrollWidth === innerWidth && innerWidth === 390")
    mobile.screenshot(path=evidence / "06-live-narrow-progress.png", full_page=True)
    results["cases"]["narrow"] = "Dashboard and progress rendered at 390 CSS px with zero horizontal overflow. Touch input answered the Networking question and opened progress."
    return results


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=["before", "after"])
    parser.add_argument("evidence", type=Path)
    parser.add_argument("--browser", help="Optional explicit Chromium executable path")
    parser.add_argument("--use-env-proxy", action="store_true", help="Use HTTPS_PROXY in a managed test environment")
    args = parser.parse_args()
    args.evidence.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        proxy = {"server": os.environ["HTTPS_PROXY"]} if args.use_env_proxy else None
        browser = pw.chromium.launch(executable_path=args.browser, proxy=proxy)
        print(json.dumps(run(browser, args.mode, args.evidence), indent=2))
        browser.close()


if __name__ == "__main__":
    main()
