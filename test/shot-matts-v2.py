import sys, asyncio
from playwright.async_api import async_playwright
base = sys.argv[1]; out = sys.argv[2]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = await b.new_context(viewport={"width":390,"height":844}, device_scale_factor=3, is_mobile=True, has_touch=True,
            user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
        pg = await ctx.new_page(); errs=[]
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(base, wait_until="networkidle")
        await pg.screenshot(path=out+"/MATTS-V2-iphone-1-hero-closed.png")
        await pg.tap("#askbtn"); await pg.wait_for_timeout(500)
        await pg.tap(".pc-chip >> text=Do you guarantee your window tint?"); await pg.wait_for_timeout(900)
        await pg.screenshot(path=out+"/MATTS-V2-iphone-2-hero-chat-open.png")
        await pg.tap(".pc-chip >> text=Yes, get my quote"); await pg.wait_for_timeout(600)
        await pg.fill("#pc-input", "Maria"); await pg.keyboard.press("Enter"); await pg.wait_for_timeout(600)
        await pg.fill("#pc-input", "239-555-0123"); await pg.keyboard.press("Enter"); await pg.wait_for_timeout(900)
        await pg.screenshot(path=out+"/MATTS-V2-iphone-3-lead-captured.png")
        await pg.tap("#chat-close"); await pg.wait_for_timeout(300)
        await pg.evaluate("document.documentElement.style.scrollBehavior='auto';document.getElementById('plans').scrollIntoView()"); await pg.wait_for_timeout(1000)
        await pg.screenshot(path=out+"/MATTS-V2-iphone-4-scrolled-price-menu.png")
        await pg.evaluate("window.scrollBy(0,1500)"); await pg.wait_for_timeout(800)
        await pg.evaluate("document.querySelector('.work').scrollIntoView()"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path=out+"/MATTS-V2-iphone-5-work-photos.png")
        # quote form
        await pg.tap("[data-pest='Window tint']"); await pg.wait_for_timeout(600)
        await pg.fill("#q-name","Joe"); await pg.fill("#q-phone","2395550199"); await pg.fill("#q-veh","2024 Tesla Model Y")
        await pg.tap("#q-btn"); await pg.wait_for_timeout(800)
        print("quote done visible:", await pg.is_visible("#qdone"), "svc preselected:", await pg.evaluate("document.getElementById('q-svc').value"))
        print("scrollWidth", await pg.evaluate("document.documentElement.scrollWidth"), "errors", errs)
        print("imgs loaded", await pg.evaluate("[...document.images].map(i=>i.naturalWidth)"))
        await b.close()
asyncio.run(main())
