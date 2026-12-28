"""Optional local browser smoke test (pip install playwright; playwright install chromium)."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
import os
import json
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=ROOT))
Thread(target=server.serve_forever,daemon=True).start()
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,executable_path=os.getenv("BROWSER_EXECUTABLE") or None)
        page=browser.new_page(viewport={"width":1440,"height":1000},color_scheme="dark")
        errors=[];page.on("pageerror",lambda e: errors.append(str(e)))
        page.route("https://api.github.com/**",lambda r:r.abort())
        fixture=json.loads((ROOT/"data"/"projects.json").read_text(encoding="utf-8"))
        fixture["repositories"].append({"name":"future-widget-test","description":"Uncurated public desktop tool","fork":False,"archived":False,"topics":["desktop","python","pyside6"],"language":"Python","languages":[{"name":"Python","bytes":1}],"stars":0,"pushedAt":"2026-01-01"})
        names={r["name"] for r in fixture["repositories"]}
        if "md2docx-math" not in names:
            fixture["repositories"].append({"name":"md2docx-math","description":"Contribution fixture","fork":True,"archived":False,"topics":["machine-learning","pyside6"],"language":"Python","languages":[{"name":"Python","bytes":1}],"stars":0,"pushedAt":"2026-01-01"})
        fixture["repositories"].append({"name":"unrelated-fork-test","description":"Excluded fork","fork":True,"archived":False,"topics":["portfolio-showcase"],"language":"Python","languages":[],"stars":0,"pushedAt":"2026-01-01"})
        page.route("**/data/projects.json",lambda route:route.fulfill(json=fixture))
        page.goto(f"http://127.0.0.1:{server.server_port}")
        page.wait_for_selector(".project-card")
        page.wait_for_selector(".boot.done",state="attached")
        assert page.locator(".project-card").count()>0
        assert page.locator(".project-card .project-reason").count()==page.locator(".project-card").count()
        assert page.locator(".project-card .project-foot span").count()==0
        assert "28" not in page.locator("#sync-state").inner_text()
        assert page.locator(".node.skill").count()>0
        assert page.locator(".node.hub").count()>0
        cards=page.locator(".project-card").evaluate_all("els=>els.map(e=>({label:e.querySelector('h3').textContent,preview:!!e.querySelector('img')}))")
        assert not any(not cards[i]["preview"] and cards[i+1]["preview"] for i in range(len(cards)-1))
        assert not any(x["label"].startswith("lab") or x["label"] in {"Snake","Kittygram","Yatube API"} for x in cards)
        assert any(x["label"]=="Snake RL Lab" and x["preview"] for x in cards)
        assert any(x["label"]=="future-widget-test" for x in cards)
        assert any(x["label"]=="MathBridge" and x["preview"] for x in cards)
        assert not any(x["label"]=="unrelated-fork-test" for x in cards)
        page.locator(".project-open").first.click()
        assert page.locator("dialog").is_visible()
        assert page.locator("dialog .project-reason").is_visible()
        page.locator(".dialog-close").click()
        page.locator("#search").fill("TAXI")
        assert page.locator(".project-card").count()==1
        page.locator("#search").fill("")
        # Dynamic README hierarchy, interactive folders, dialog, filters and new repositories.
        page.locator("#view-tree").click()
        assert page.locator("#project-tree").is_visible()
        assert not page.locator("#project-grid").is_visible()
        assert page.locator("#project-tree .tree-project[data-repo='future-widget-test']").count()==1
        assert page.locator("#project-tree .tree-project[data-repo='unrelated-fork-test']").count()==0
        assert page.locator("#project-tree .tree-summary").count()>0
        page.locator("#project-tree .tree-actions button").nth(1).click()
        assert not page.locator("#project-tree details[open]").count()
        page.locator("#project-tree .tree-actions button").first.click()
        page.locator("#project-tree .tree-project[data-repo='TAXI-db']").click()
        assert page.locator("dialog").is_visible()
        page.locator(".dialog-close").click()
        page.locator("#search").fill("TAXI")
        assert page.locator("#project-tree .tree-project").count()==1
        page.locator("#search").fill("")
        page.locator("#view-cards").click()
        assert page.locator("#project-grid").is_visible()
        page.locator(".node.skill circle.outer").first.click()
        assert page.locator(".node.selected").count()==1
        page.locator("#zoom-in").click()
        assert "scale(1.25)" in page.locator("#scene").get_attribute("transform")
        page.locator("#graphCore").click()
        assert page.locator("#skill-cards").is_visible()
        assert not page.locator(".graph-area").is_visible()
        page.locator("#graphAll").click()
        page.locator("#en").click()
        assert page.locator("html").get_attribute("lang")=="en"
        assert page.locator(".project-reason strong").first.inner_text()=="WHY EXPLORE"
        page.locator("#theme").click()
        assert page.locator("html").get_attribute("data-theme")=="light"
        page.locator("#hero-replay").click()
        assert page.locator("#hero-handle").get_attribute("class")=="scrambling"
        page.wait_for_function("!document.querySelector('#hero-handle').classList.contains('scrambling')")
        assert "DarkSwordman999" in page.locator("#hero-handle").inner_text()
        page.locator("#term-input").fill("projects")
        page.locator("#term-input").press("Enter")
        assert "credit-scoring-dss" in page.locator("#term-results").inner_text()
        page.locator("#term-input").fill("tree")
        page.locator("#term-input").press("Enter")
        assert page.locator("#term-results .tree-project[data-repo='credit-scoring-dss']").count()==1
        assert page.locator("#term-results .tree-project[data-repo='future-widget-test']").count()==1
        live_rows=[{"name":r["name"],"description":r.get("description",""),"owner":{"login":"DarkSwordman999"},"private":False,
                    "fork":r.get("fork",False),"archived":r.get("archived",False),"topics":r.get("topics",[]),
                    "language":r.get("language",""),"html_url":"https://github.com/DarkSwordman999/"+r["name"],
                    "pushed_at":r.get("pushedAt","2026-01-01"),"stargazers_count":r.get("stars",0),"default_branch":r.get("defaultBranch","main")} for r in fixture["repositories"]]
        live_rows.append({"name":"live-tree-new","description":"fresh live project","owner":{"login":"DarkSwordman999"},"private":False,"fork":False,"archived":False,"topics":["backend"],"language":"Python","html_url":"https://github.com/DarkSwordman999/live-tree-new","pushed_at":"2026-12-29","stargazers_count":0,"default_branch":"main"})
        page.route("https://api.github.com/users/DarkSwordman999/repos**",lambda route:route.fulfill(json=live_rows))
        page.locator("#refresh").click()
        page.wait_for_selector("#term-results .tree-project[data-repo='live-tree-new']",state="attached")
        page.locator("#view-tree").click()
        assert page.locator("#project-tree .tree-project[data-repo='live-tree-new']").count()==1
        page.set_viewport_size({"width":390,"height":844})
        assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        assert not errors,errors
        browser.close()
        print("Browser smoke checks passed")
finally:server.shutdown()
