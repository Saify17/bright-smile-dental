import asyncio
from playwright.async_api import async_playwright

CHROME = "/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome"
OUT = "/home/hatch/workspace/projects/fiverr_portfolio/new_projects/dental-clinic/verify_v2"
URL = "http://localhost:4173/"

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            executable_path=CHROME,
            args=["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
        )
        page = await browser.new_page(viewport={"width": 1280, "height": 800})
        errors, failed = [], []
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("requestfailed", lambda r: failed.append(f"{r.url} {r.failure}"))
        page.on("response", lambda r: failed.append(f"{r.url} -> {r.status}") if r.status >= 400 else None)

        await page.goto(URL, wait_until="networkidle", timeout=60000)
        await page.wait_for_timeout(1000)

        # About section (scroll to its heading text)
        await page.get_by_text("A small clinic with a calm way").scroll_into_view_if_needed()
        await page.wait_for_timeout(1000)
        await page.screenshot(path=f"{OUT}/03-about.png")

        # Services bottom row
        await page.locator("#services article").nth(6).scroll_into_view_if_needed()
        await page.wait_for_timeout(900)
        await page.screenshot(path=f"{OUT}/02b-services-row2.png")

        # Team (anchor jump — tests scroll-mt)
        await page.goto(URL + "#dentists", wait_until="networkidle")
        await page.wait_for_timeout(1200)
        await page.screenshot(path=f"{OUT}/05-team.png")

        # Gallery row 3 image check
        await page.locator("section:has(h2:text-is('Bright, quiet rooms'))").scroll_into_view_if_needed()
        await page.wait_for_timeout(900)
        await page.screenshot(path=f"{OUT}/07-gallery.png")

        # Quick booking sanity: pick Root Canal, slot, submit
        await page.locator("#book").scroll_into_view_if_needed()
        await page.get_by_role("button", name="Root Canal Therapy").first.click()
        await page.wait_for_timeout(300)
        slots = page.locator("#book .grid button:not([disabled])")
        await slots.first.click()
        await page.fill("#bk-name", "Test Patient")
        await page.fill("#bk-phone", "(512) 555-0199")
        await page.fill("#bk-email", "test@example.com")
        await page.get_by_role("button", name="Confirm Root Canal Therapy").click()
        await page.wait_for_timeout(800)
        print("ROOT CANAL BOOKING CONFIRMED:", await page.locator("text=You are booked in!").count() == 1)
        price_line = await page.locator("text=Price:").first.inner_text()
        print("CONFIRMATION PRICE LINE:", price_line)

        print("CONSOLE ERRORS:", errors if errors else "none")
        print("FAILED REQUESTS:", failed if failed else "none")
        await browser.close()

asyncio.run(main())
