import os
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
url=sys.argv[1] if len(sys.argv)>1 else Path('index.html').resolve().as_uri()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for w in (1280,390):
        page=b.new_page(viewport=dict(width=w,height=850))
        errors=[]
        page.on('pageerror',lambda e:errors.append(e))
        page.goto(url)
        page.set_default_timeout(3000)
        page.wait_for_selector('h1')
        if w==1280:page.screenshot(path='/tmp/heur.png')
        titles=set()
        for i in range(9):
            page.wait_for_function("n=>document.querySelector('.tag').textContent.startsWith(n)",arg=str(i+1).zfill(2))
            titles.add(page.title())
            page.locator('#slider').press('End')
            assert page.locator('#val').text_content()==page.locator('#slider').get_attribute('max')
            for el in page.locator('summary').all():el.click()
            assert page.locator('pre').inner_text().strip()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            page.locator('#next').click()
        assert len(titles)==9
        if w<780:page.locator('#mobile').click()
        page.locator('#sort').select_option(index=2)
        assert page.locator('#list a').count()==4
        page.locator('#q').fill('asdfsdf')
        page.locator('#reset').click()
        for f in ('RH','BSD','Shtukas'):
            page.get_by_text(f,exact=True).first.click()
            assert page.locator('#list a').count()==3
        page.locator('#q').fill('measure_biUnion')
        page.locator('#list a').click()
        page.wait_for_url('**#shifts')
        page.locator('#rate').wait_for()
        visual = page.locator('#visual')
        assert '≤ 10%' in visual.inner_text()
        page.locator('#rate').select_option('2')
        assert '≤ 100%' in visual.inner_text()
        slider = page.locator('#slider')
        slider.press('Home')
        slider.press('ArrowRight')
        slider.press('ArrowRight')
        page.locator('#rate').select_option('3')
        assert '≤ 33.34%' in visual.inner_text()
        assert not errors,errors
        print(w,'OK')
