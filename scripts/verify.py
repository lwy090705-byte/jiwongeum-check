"""지원금체크 — 실서버/로컬 검증 (390x844, 1280x800)

사용: python3 scripts/verify.py <BASE_URL> <OUT_DIR> <PREFIX>
"""

import json
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3100"
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else "/workspace/downloads/jiwongeum-check-2026-12-11")
PREFIX = sys.argv[3] if len(sys.argv) > 3 else "live"
OUT.mkdir(parents=True, exist_ok=True)

results = {"base": BASE, "checks": [], "screens": [], "pages": {}}


def check(name, ok, detail=""):
    results["checks"].append({"name": name, "ok": bool(ok), "detail": str(detail)[:500]})
    print(("PASS " if ok else "FAIL ") + name + (f" :: {detail}" if detail else ""))


def shot(page, name, full=True):
    path = OUT / f"{PREFIX}-{name}.png"
    page.screenshot(path=str(path), full_page=full)
    results["screens"].append(str(path))
    return path


with sync_playwright() as pw:
    browser = pw.chromium.launch()

    for label, (w, h) in [("mobile", (390, 844)), ("desktop", (1280, 800))]:
        ctx = browser.new_context(
            viewport={"width": w, "height": h}, device_scale_factor=2 if w < 500 else 1
        )
        page = ctx.new_page()
        errors = []
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))

        # 홈
        r = page.goto(BASE + "/", wait_until="networkidle")
        results["pages"][f"{label}-home"] = r.status if r else None
        check(f"{label} 홈 200", r and r.status == 200, r.status if r else "")
        title = page.title()
        check(f"{label} 홈 title", "지원금체크" in title, title)
        h1 = page.locator("h1").first.inner_text()
        check(f"{label} 홈 h1", "2027" in h1, h1.replace("\n", " "))
        shot(page, f"{label}-01-home")

        # 체커: 청년 1인 직장인
        page.locator("#checker").scroll_into_view_if_needed()
        shot(page, f"{label}-02-checker", full=False)
        page.get_by_role("button", name="만 19~34세").click()
        page.get_by_role("button", name="1인 가구").click()
        page.get_by_role("button", name="직장인").click()
        page.get_by_role("button", name="2,500~4,500만").click()
        page.wait_for_timeout(900)
        body = page.locator("#checker-result").inner_text()
        count_text = page.locator(".result-count").inner_text()
        n = int("".join(ch for ch in count_text.split("개")[0] if ch.isdigit()) or 0)
        check(f"{label} 청년 진단 결과 개수", n >= 5, count_text.replace("\n", " "))
        for expect in ["청년미래적금", "청년전용 버팀목", "근로장려금", "온통청년"]:
            check(f"{label} 청년 진단 포함: {expect}", expect in body)
        for absent in ["기초연금", "노인일자리", "생계급여"]:
            check(f"{label} 청년 진단 제외: {absent}", absent not in body)
        check(f"{label} 누구나 환급금 9개", "국세 미환급금 찾기" in body and "카드포인트" in body)
        shot(page, f"{label}-03-result", full=False)

        # 결과 카드 링크 동작
        page.locator("#checker-result a", has_text="자세히 보기").first.click()
        try:
            page.wait_for_url("**/items/**", timeout=8000)
        except Exception:
            pass
        check(f"{label} 결과→상세 이동", "/items/" in page.url, page.url)
        r = page.goto(BASE + "/", wait_until="networkidle")

        # 체커: 어르신
        page.locator("#checker").scroll_into_view_if_needed()
        page.get_by_role("button", name="만 65세 이상").click()
        page.get_by_role("button", name="1인 가구").click()
        page.get_by_role("button", name="구직자").click()
        page.get_by_role("button", name="1,000만 이하").click()
        page.wait_for_timeout(900)
        body2 = page.locator("#checker-result").inner_text()
        for expect in ["기초연금", "노인일자리", "생계급여", "에너지바우처"]:
            check(f"{label} 어르신 진단 포함: {expect}", expect in body2)
        for absent in ["청년미래적금", "청년월세", "청년내일저축"]:
            check(f"{label} 어르신 진단 제외: {absent}", absent not in body2)
        shot(page, f"{label}-04-result-senior", full=False)

        # 다시 진단
        page.get_by_role("button", name="조건 다시 선택").click()
        page.wait_for_timeout(300)
        check(f"{label} 다시 진단 동작", page.get_by_role("button", name="만 19~34세").is_visible())

        # 목록
        r = page.goto(BASE + "/items", wait_until="networkidle")
        results["pages"][f"{label}-items"] = r.status if r else None
        check(f"{label} 목록 200", r and r.status == 200)
        cards = page.locator("a[href^='/items/']").count()
        check(f"{label} 목록 카드 30개", cards == 30, cards)
        page.get_by_role("button", name="숨은 환급금").first.click()
        page.wait_for_timeout(200)
        cards2 = page.locator("a[href^='/items/']").count()
        check(f"{label} 카테고리 필터", cards2 == 11, cards2)
        page.get_by_role("button", name="전체 30").first.click()
        page.wait_for_timeout(200)
        page.get_by_placeholder("제도 이름").fill("월세")
        page.wait_for_timeout(300)
        cards3 = page.locator("a[href^='/items/']").count()
        check(f"{label} 검색 필터", cards3 == 2, cards3)
        shot(page, f"{label}-05-items")

        # 상세
        r = page.goto(BASE + "/items/youth-monthly-rent", wait_until="networkidle")
        results["pages"][f"{label}-item"] = r.status if r else None
        check(f"{label} 상세 200", r and r.status == 200)
        official = page.locator("a[href*='gov.kr']").count()
        check(f"{label} 상세 공식 링크", official >= 2, official)
        check(f"{label} 상세 FAQ", page.locator("details").count() >= 2)
        shot(page, f"{label}-06-item")

        # 가이드
        for path, key in [("/guide/refund", "refund"), ("/guide/2027-calendar", "calendar"), ("/faq", "faq")]:
            r = page.goto(BASE + path, wait_until="networkidle")
            results["pages"][f"{label}-{key}"] = r.status if r else None
            check(f"{label} {path} 200", r and r.status == 200)
        shot(page, f"{label}-07-refund")
        page.goto(BASE + "/guide/2027-calendar", wait_until="networkidle")
        shot(page, f"{label}-08-calendar")
        page.goto(BASE + "/faq", wait_until="networkidle")
        shot(page, f"{label}-09-faq")

        # 법적 페이지
        for path, key in [("/about", "about"), ("/privacy", "privacy"), ("/terms", "terms")]:
            r = page.goto(BASE + path, wait_until="networkidle")
            results["pages"][f"{label}-{key}"] = r.status if r else None
            check(f"{label} {path} 200", r and r.status == 200)
        shot(page, f"{label}-10-privacy")

        # 메타/SEO
        r = page.goto(BASE + "/", wait_until="networkidle")
        html = page.content()
        check(f"{label} adsense meta", "ca-pub-3800755907918334" in html)
        check(f"{label} og:image", "/og.png" in html)
        check(f"{label} canonical", "rel=\"canonical\"" in html or "rel=canonical" in html)
        ld = page.locator("script[type='application/ld+json']").count()
        check(f"{label} JSON-LD", ld >= 2, ld)
        json_ok = True
        for i in range(ld):
            try:
                json.loads(page.locator("script[type='application/ld+json']").nth(i).inner_text())
            except Exception as e:
                json_ok = False
        check(f"{label} JSON-LD 파싱", json_ok)

        # 가로 넘침
        for path in ["/", "/items", "/items/basic-pension", "/guide/refund", "/faq", "/privacy"]:
            page.goto(BASE + path, wait_until="networkidle")
            ov = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            check(f"{label} 가로넘침 {path}", ov <= 0, ov)

        check(f"{label} 콘솔 오류 0", len(errors) == 0, errors[:3])
        ctx.close()

    browser.close()

passed = sum(1 for c in results["checks"] if c["ok"])
total = len(results["checks"])
print(f"\n== {passed}/{total} checks passed ==")
(OUT / f"{PREFIX}-report.json").write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
sys.exit(0 if passed == total else 1)
