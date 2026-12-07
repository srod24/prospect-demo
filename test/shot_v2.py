import sys, asyncio
from playwright.async_api import async_playwright
base, out = sys.argv[1], sys.argv[2]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = await b.new_context(viewport={"width":390,"height":844}, device_scale_factor=3, is_mobile=True, has_touch=True,
            user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
        pg = await ctx.new_page(); errs=[]
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(base, wait_until="networkidle")
        await pg.wait_for_timeout(800)
        await pg.screenshot(path=out+"/PEST-V2-1-hero-above-fold.png")
        await pg.tap("#qa button.q >> text=Do you guarantee"); await pg.wait_for_timeout(1000)
        await pg.screenshot(path=out+"/PEST-V2-2-hero-chat-open.png")
        await pg.tap("#chat-close"); await pg.wait_for_timeout(300)
        await pg.evaluate("document.documentElement.style.scrollBehavior='auto';document.getElementById('plans').scrollIntoView()"); await pg.wait_for_timeout(1000)
        await pg.screenshot(path=out+"/PEST-V2-3-scrolled-plans-cta.png")
        await pg.evaluate("document.getElementById('quote').scrollIntoView()"); await pg.wait_for_timeout(800)
        await pg.fill("#q-name","Maria"); await pg.fill("#q-phone","239-555-0123"); await pg.select_option("#q-svc", index=3)
        await pg.screenshot(path=out+"/PEST-V2-4-quote-form.png")
        await pg.tap("#q-btn"); await pg.wait_for_timeout(800)
        print("done shown", await pg.is_visible("#qdone"), "scrollWidth", await pg.evaluate("document.documentElement.scrollWidth"), "errors", errs)
        await b.close()
asyncio.run(main())
