from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).parent
assets = {'/': 'index.html', **{'/static/'+n:'static/'+n for n in ('site.js','style.css','lawbridge.jpg')}}
with sync_playwright() as p:
    browser=p.chromium.launch(channel='msedge')
    tab=browser.new_page()
    tab.set_default_timeout(3500)
    errors=[]
    tab.on('pageerror',lambda e: errors.append(str(e)))
    def serve(route):
        path=route.request.url.split('pages.test')[-1].split('?')[0]
        if path not in assets:
            errors.append(path)
            return route.abort()
        route.fulfill(path=root/assets[path])
    tab.route('**/*',serve)
    tab.goto('https://pages.test/')
    tab.wait_for_selector('.hero')
    tab.locator('[data-do=ask]').first.click()
    tab.wait_for_selector('dialog a')
    tab.keyboard.press('Escape')
    for width in (375,1360):
        tab.set_viewport_size(dict(width=width,height=840))
        for page in ['guides','templates','lawyers','cases','pro','home']:
            tab.goto('https://pages.test/#'+page)
            tab.wait_for_function('r=>route===r',arg=page)
            assert tab.locator('main h1').count()
            assert not tab.locator('[type=password]').count()
            assert tab.evaluate('document.documentElement.scrollWidth')<=width
        tab.click('[data-do=lang]')
    assert not errors,errors
    print('Static preview passed on desktop and mobile')
    browser.close()
