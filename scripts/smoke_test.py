"""Optional local browser smoke test (pip install playwright; playwright install chromium)."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
import os
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=ROOT))
Thread(target=server.serve_forever,daemon=True).start()
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,executable_path=os.getenv("BROWSER_EXECUTABLE") or None)
        page=browser.new_page(viewport={"width":1440,"height":1000})
        errors=[];page.on("pageerror",lambda e: errors.append(str(e)))
        page.route("https://api.github.com/**",lambda r:r.abort())
        page.goto(f"http://127.0.0.1:{server.server_port}")
        page.wait_for_selector(".project-card")
        assert page.locator(".project-card").count()>0
        assert page.locator(".node.skill").count()>0
        page.locator(".project-open").first.click()
        assert page.locator("dialog").is_visible()
        page.locator(".dialog-close").click()
        page.locator("#search").fill("TAXI")
        assert page.locator(".project-card").count()==1
        page.locator("#search").fill("")
        page.locator(".node.skill").first.click()
        assert page.locator(".node.selected").count()==1
        page.locator("#zoom-in").click()
        assert "scale(1.25)" in page.locator("#scene").get_attribute("transform")
        page.locator("#graphCore").click()
        assert page.locator(".node.skill").count()<=8
        page.locator("#en").click()
        assert page.locator("html").get_attribute("lang")=="en"
        page.locator("#theme").click()
        assert page.locator("html").get_attribute("data-theme")=="light"
        page.set_viewport_size({"width":390,"height":844})
        assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        assert not errors,errors
        browser.close()
        print("Browser smoke checks passed")
finally:server.shutdown()
