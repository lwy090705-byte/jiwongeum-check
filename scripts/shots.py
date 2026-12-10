from playwright.sync_api import sync_playwright
from pathlib import Path

OUT = Path("/workspace/downloads/jiwongeum-check-2026-12-11")
OUT.mkdir(parents=True, exist_ok=True)
BASE = "http://localhost:3100"

with sync_playwright() as pw:
    b = pw.chromium.launch()
    for label, (w, h) in [("mobile", (390, 844)), ("desktop", (1280, 800))]:
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2 if w < 500 else 1)
        page = ctx.new_page()
        errs = []
        page.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errs.append(str(e)))
        page.goto(BASE + "/", wait_until="networkidle")
        page.screenshot(path=str(OUT / f"local-{label}-1-hero.png"))
        # scroll to checker
        page.locator("#checker").scroll_into_view_if_needed()
        page.screenshot(path=str(OUT / f"local-{label}-2-checker.png"))
        # run through steps
        page.get_by_role("button", name="만 19~34세").click()
        page.wait_for_timeout(300)
        page.get_by_role("button", name="1인 가구").click()
        page.wait_for_timeout(300)
        page.get_by_role("button", name="직장인").click()
        page.wait_for_timeout(300)
        page.get_by_role("button", name="2,500~4,500만").click()
        page.wait_for_timeout(600)
        page.screenshot(path=str(OUT / f"local-{label}-3-result.png"), full_page=False)
        # overflow check
        ov = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
        print(label, "overflow", ov, "errors", errs)
        page.goto(BASE + "/items", wait_until="networkidle")
        page.screenshot(path=str(OUT / f"local-{label}-4-items.png"))
        page.goto(BASE + "/items/youth-monthly-rent", wait_until="networkidle")
        page.screenshot(path=str(OUT / f"local-{label}-5-item.png"))
        page.goto(BASE + "/guide/refund", wait_until="networkidle")
        page.screenshot(path=str(OUT / f"local-{label}-6-refund.png"))
        page.goto(BASE + "/guide/2027-calendar", wait_until="networkidle")
        page.screenshot(path=str(OUT / f"local-{label}-7-calendar.png"))
        page.goto(BASE + "/faq", wait_until="networkidle")
        page.screenshot(path=str(OUT / f"local-{label}-8-faq.png"))
        print(label, "errors total", errs)
        ctx.close()
    b.close()
