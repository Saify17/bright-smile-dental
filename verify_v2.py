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
        await page.wait_for_timeout(1200)
        print("TITLE:", await page.title())
        print("H1:", await page.locator("h1").inner_text())
        await page.screenshot(path=f"{OUT}/01-hero.png")

        cards = await page.locator("#services article").count()
        print("SERVICE CARDS:", cards)
        prices = await page.locator("#services article").all_inner_texts()
        for t in prices:
            first = " | ".join(t.split("\n")[:3])
            print("  CARD:", first[:110])

        # Scroll through the page to trigger reveals, screenshot each section
        for sel, name in [
            ("#services", "02-services"),
            ("#insurance", "04-insurance"),
            ("#dentists", "05-team"),
            ("#reviews", "06-reviews"),
        ]:
            await page.locator(sel).scroll_into_view_if_needed()
            await page.wait_for_timeout(900)
            await page.screenshot(path=f"{OUT}/{name}.png")
        # About section (no id) — screenshot after scrolling to it
        await page.evaluate("window.scrollTo(0, document.querySelector('#services').offsetTop + 900)")
        await page.wait_for_timeout(900)
        await page.screenshot(path=f"{OUT}/03-about.png")
        # Gallery + lightbox
        gallery = page.locator("section:has(h2:text-is('Bright, quiet rooms'))")
        await gallery.scroll_into_view_if_needed()
        await page.wait_for_timeout(900)
        await page.screenshot(path=f"{OUT}/07-gallery.png")
        await page.locator("section:has(h2:text-is('Bright, quiet rooms')) button").first.click()
        await page.wait_for_timeout(600)
        lb = await page.locator(".fixed.inset-0.z-50 img").count()
        print("LIGHTBOX OPEN:", lb == 1)
        await page.screenshot(path=f"{OUT}/07b-lightbox.png")
        await page.keyboard.press("Escape")
        await page.wait_for_timeout(400)

        # Booking flow: pick Crowns, date, time, fill form, submit
        await page.locator("#book").scroll_into_view_if_needed()
        await page.wait_for_timeout(600)
        await page.get_by_role("button", name="Porcelain Crowns").first.click()
        await page.wait_for_timeout(400)
        # pick first enabled date button in step 2
        date_btns = page.locator("#book button:not([disabled])")
        # time slots: click first enabled slot in the time grid
        slots = page.locator("#book .grid button:not([disabled])")
        n_slots = await slots.count()
        print("TIME SLOTS AVAILABLE:", n_slots)
        await slots.first.click()
        await page.fill("#bk-name", "Test Patient")
        await page.fill("#bk-phone", "(512) 555-0199")
        await page.fill("#bk-email", "test@example.com")
        await page.get_by_role("button", name="Confirm Porcelain Crowns").click()
        await page.wait_for_timeout(900)
        conf = await page.locator("text=You are booked in!").count()
        print("CONFIRMATION SHOWN:", conf == 1)
        ref = await page.locator(".font-mono.font-bold").first.inner_text()
        print("BOOKING REF:", ref)
        await page.screenshot(path=f"{OUT}/08-confirmation.png")

        # Admin panel via footer, then read-only view
        await page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        await page.wait_for_timeout(600)
        await page.get_by_role("button", name="Staff admin").click()
        await page.wait_for_timeout(800)
        print("ADMIN TITLE:", await page.locator("h1").first.inner_text() if await page.locator("h1").count() else "NO H1")
        await page.screenshot(path=f"{OUT}/09-admin.png")
        # open read-only view
        ro_btn = page.get_by_role("button", name="Read-only")
        if await ro_btn.count():
            await ro_btn.first.click()
            await page.wait_for_timeout(800)
            print("READONLY TITLE:", await page.locator("h1").first.inner_text())
            body = await page.locator("body").inner_text()
            print("READONLY SHOWS REF:", ref in body)
            print("READONLY HAS NO DELETE:", "Delete" not in body and "Cancel" not in body or "cancelled" in body.lower())
            await page.screenshot(path=f"{OUT}/10-readonly.png")
        else:
            print("READONLY BUTTON NOT FOUND")

        # Mobile
        mob = await browser.new_page(viewport={"width": 390, "height": 844})
        mob.on("console", lambda m: errors.append("MOBILE: " + m.text) if m.type == "error" else None)
        mob.on("pageerror", lambda e: errors.append("MOBILE: " + str(e)))
        await mob.goto(URL, wait_until="networkidle", timeout=60000)
        await mob.wait_for_timeout(1200)
        await mob.screenshot(path=f"{OUT}/11-mobile-hero.png")
        await mob.locator("#book").scroll_into_view_if_needed()
        await mob.wait_for_timeout(800)
        await mob.screenshot(path=f"{OUT}/12-mobile-booking.png")
        await mob.locator("#services").scroll_into_view_if_needed()
        await mob.wait_for_timeout(800)
        await mob.screenshot(path=f"{OUT}/13-mobile-services.png")

        print("CONSOLE ERRORS:", errors if errors else "none")
        print("FAILED REQUESTS:", failed if failed else "none")
        await browser.close()

asyncio.run(main())
