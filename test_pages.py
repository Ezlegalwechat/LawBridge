from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).parent
assets = {'/': 'index.html', **{'/static/'+n:'static/'+n for n in ('site.js','experience.js','workspace.js','style.css','lawbridge.jpg')}}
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
    tab.fill('[data-path=followup] input[name=q]','rent deposit')
    tab.click('[data-path=followup] button')
    tab.get_by_text('Tenancy disputes',exact=True).wait_for()
    tab.click('dialog [data-do=bookmark]')
    tab.click('dialog [data-do=prep]')
    tab.click('dialog [data-do=summary]')
    assert 'Tenancy' in tab.input_value('dialog textarea')
    tab.keyboard.press('Escape')
    tab.click('[data-do=walk][data-value="1"]')
    tab.locator('[data-do=source]').first.click()
    tab.wait_for_selector('dialog[open]')
    tab.keyboard.press('Escape')
    for width in (320,375,768,1360):
        tab.set_viewport_size(dict(width=width,height=840))
        for page in ['guides/saved','templates','lawyers','cases','pro','pro/inbox','pro/files',
                     'pro/tasks','pro/calendar','pro/drafts','pro/team','pro/plan','pro/timeline','home']:
            tab.goto('https://pages.test/#'+page)
            tab.wait_for_function('r=>route===r.split("/")[0] && mid===r.split("/")[1]',arg=page)
            if page=='pro/calendar':
                tab.locator('[data-do=agenda]').first.click()
                tab.wait_for_selector('dialog[open]')
                tab.keyboard.press('Escape')
            assert tab.locator('main h1').count()
            assert not tab.locator('[type=password]').count()
            assert tab.evaluate('document.documentElement.scrollWidth')<=width,(width,page)
        tab.click('[data-do=night]')
        tab.click('[data-do=larger]')
        tab.click('[data-do=lang]')
    assert not errors,errors
    print('Static preview passed on desktop and mobile')
    browser.close()
