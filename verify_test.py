import asyncio
from playwright.async_api import async_playwright

CHROME = "/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome"
OUT = "/home/hatch/workspace/projects/fiverr_portfolio/new_projects/dental-clinic/verify"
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
        await page.wait_for_timeout(1500)
        print("TITLE:", await page.title())
        print("HERO:", await page.locator("h1").inner_text())
        await page.screenshot(path=f"{OUT}/01-hero.png")

        # Services count
        cards = await page.locator("#services article").count()
        print("SERVICE CARDS:", cards)

        # Booking flow: pick Whitening, pick a date, pick a time
        await page.get_by_role("button", name="Teeth Whitening · from $299").first.click()
        await page.wait_for_timeout(300)
        # pick the 3rd available day button (skip Sundays)
        day_btns = page.locator("#book button:not([disabled])")
        # choose a date chip: find enabled day buttons in the date strip
        date_strip = page.locator("div.flex.gap-2.overflow-x-auto button:not([disabled])")
        n_days = await date_strip.count()
        print("ENABLED DAY BUTTONS:", n_days)
        await date_strip.nth(2).click()
        await page.wait_for_timeout(300)
        # pick first enabled time slot
        time_btns = page.locator("button:not([disabled])", has_text="AM")
        # safer: time grid buttons inside the booking card
        grid = page.locator("#book .grid button:not([disabled])")
        n_slots = await grid.count()
        print("ENABLED TIME SLOTS:", n_slots)
        await grid.first.click()
        await page.wait_for_timeout(200)
        await page.screenshot(path=f"{OUT}/02-booking-filled.png")

        # Fill the form
        await page.fill("#bk-name", "Test Patient")
        await page.fill("#bk-phone", "(512) 555-0199")
        await page.fill("#bk-email", "test@example.com")
        await page.get_by_role("button", name="Confirm Teeth Whitening").click()
        await page.wait_for_timeout(800)
        conf = await page.locator("text=You are booked in!").count()
        print("CONFIRMATION SHOWN:", conf)
        ref = await page.locator("span.font-mono").first.inner_text() if conf else "NONE"
        print("BOOKING REF:", ref)
        await page.screenshot(path=f"{OUT}/03-confirmation.png")

        # Admin panel: should list the booking
        await page.get_by_role("button", name="Staff admin").click()
        await page.wait_for_timeout(500)
        rows = await page.locator("table tbody tr").count()
        print("ADMIN ROWS:", rows)
        await page.screenshot(path=f"{OUT}/04-admin.png")
        # Cancel it (cleanup so the demo is clean for deploy)
        cancel = page.get_by_role("button", name="Cancel")
        if await cancel.count():
            await cancel.first.click()
            await page.wait_for_timeout(400)
            print("CANCELLED OK")
        await page.get_by_role("button", name="Back to the website").click()
        await page.wait_for_timeout(400)

        # Sections present
        for sec in ["#services", "#insurance", "#dentists", "#reviews", "#visit", "#faq"]:
            print(sec, "present:", await page.locator(sec).count())
        # Scroll through sections for screenshots
        await page.locator("#services").scroll_into_view_if_needed()
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUT}/05-services.png")
        await page.locator("#dentists").scroll_into_view_if_needed()
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUT}/06-team.png")
        await page.locator("#visit").scroll_into_view_if_needed()
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUT}/07-visit.png")

        # Mobile pass
        mob = await browser.new_page(viewport={"width": 390, "height": 844})
        mob.on("pageerror", lambda e: errors.append("mobile: " + str(e)))
        mob.on("console", lambda m: errors.append("mobile: " + m.text) if m.type == "error" else None)
        await mob.goto(URL, wait_until="networkidle", timeout=60000)
        await mob.wait_for_timeout(1200)
        await mob.screenshot(path=f"{OUT}/08-mobile-hero.png")
        await mob.locator("#book").scroll_into_view_if_needed()
        await mob.wait_for_timeout(600)
        await mob.screenshot(path=f"{OUT}/09-mobile-booking.png")
        # mobile bar visible?
        bar = await mob.locator("text=Book online").last.is_visible()
        print("MOBILE BAR VISIBLE:", bar)

        print("CONSOLE ERRORS:", errors if errors else "none")
        print("FAILED REQUESTS:", failed if failed else "none")
        await browser.close()

asyncio.run(main())
