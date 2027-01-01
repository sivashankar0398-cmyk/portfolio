"""Run after npm run build with Python Playwright and Chromium."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
import os
from playwright.sync_api import sync_playwright

dist = Path(__file__).resolve().parents[1] / 'dist'

class Pages(SimpleHTTPRequestHandler):
    def translate_path(self, url):
        path = urlsplit(url).path
        if not path.startswith('/portfolio/'):
            return str(dist / 'not-found')
        file = (dist / path[len('/portfolio/'):]).resolve()
        return str(file if file.is_relative_to(dist) else dist / 'not-found')

    def log_message(self, *args):
        pass

server = ThreadingHTTPServer(('127.0.0.1', 0), Pages)
Thread(target=server.serve_forever, daemon=True).start()
root = f'http://127.0.0.1:{server.server_port}/portfolio/'
errors = []
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.getenv('CHROME_PATH'))
    page = browser.new_page(reduced_motion='reduce',permissions=['clipboard-read','clipboard-write'])
    page.set_default_timeout(5000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda e: errors.append(e.text) if e.type=='error' else None)
    page.on('response', lambda r: errors.append(r.url) if r.status>=400 else None)
    page.goto(root)
    links = page.locator('.project').evaluate_all('a=>a.map(el=>el.href)')
    assert len(set(links)) == 4
    for width in [1440,820,390,320]:
        page.set_viewport_size({'width':width,'height':900})
        page.goto(root)
        page.keyboard.press('Tab')
        assert page.locator('.skip').evaluate("e=>e===document.activeElement")
        for button in page.locator('.layer button').all():
            button.press('Enter')
            assert page.locator('.note:visible').count()==1
            page.keyboard.press('Escape')
            assert not page.locator('.note:visible').count()
        for n in [1,2,0]:
            page.locator(f'[data-filter="{n}"]').click()
            assert page.locator('.project:visible').count()==(2 if n else 4)
        if width<=900:
            page.locator('#toggle').click()
            assert page.locator('nav').is_visible()
            page.keyboard.press('Escape')
            assert not page.locator('nav').is_visible()
            page.locator('#toggle').click()
        page.locator('nav a').nth(1).click()
        assert page.url==root+'#decisions'
        for item in page.locator('details').all():
            item.locator('summary').press('Enter')
            assert item.locator('p').is_visible()
        page.locator('#theme').click()
        theme=page.locator('html').get_attribute('data-theme')
        page.reload()
        assert page.locator('html').get_attribute('data-theme')==theme
        assert page.locator('.links a').first.get_attribute('href')=='mailto:sivashankar0398@gmail.com'
        assert page.locator('.links a').last.get_attribute('href')=='https://www.linkedin.com/in/sivashankar-s-107685353/'
        page.locator('#copy').click()
        page.wait_for_function("document.querySelector('#status').textContent==='Email copied.'")
        assert page.evaluate('navigator.clipboard.readText()')=='sivashankar0398@gmail.com'
        with page.expect_download() as d:
            page.locator('[download]').click()
        assert d.value.path().read_bytes()==(dist/'Sivashankar-S-Resume.pdf').read_bytes()
        for i,link in enumerate(links):
            assert link.startswith(root+'work/')
            assert page.goto(link).ok and page.reload().ok
            assert page.locator('h1').count()==1
            page.locator('.studyhead a').click()
            assert page.url.endswith('#demo')
            for j in [1,2,0]:
                page.locator('.choices button').nth(j).press('Enter')
                assert page.locator('.output:visible').get_attribute('id')==f'example{j}'
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), (width,i,j)
                if i==0:
                    panel=page.locator('.output:visible')
                    for answer in [0,1]:
                        panel.locator('[data-answer]').nth(answer).click()
                        correct=int(panel.locator('.review').get_attribute('data-correct'))
                        assert panel.locator('.review-result').inner_text().startswith('Correct.' if correct==answer else 'Take another look.')
            page.locator('.nextcase').click()
            assert page.url==links[(i+1)%4]
            page.locator('.back').click()
            assert page.url==root+'#work'
        print('Pass',width,flush=True)
    browser.close()
server.shutdown()
assert not errors, errors
