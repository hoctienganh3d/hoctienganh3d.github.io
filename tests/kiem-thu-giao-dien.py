# Kiểm thử giao diện tự động (Playwright Chromium headless) cho Học Tiếng Anh 3D
import sys, os
from playwright.sync_api import sync_playwright

target_html = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'index.html')
errs = []

def run_check(path_to_html):
    url = 'file:///' + path_to_html.replace('\\', '/')
    local_errs = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': 1366, 'height': 860})
        pg.on('console', lambda m: local_errs.append(('console', m.text)) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: local_errs.append(('pageerror', str(e))))

        # 1. Mở màn hình đăng nhập
        pg.goto(url)
        pg.wait_for_selector('#btnReg', timeout=5000)
        pg.fill('#rName', 'Nguyễn Minh Anh')
        pg.select_option('#rGrade', '8')
        pg.fill('#rPin', '1234')
        pg.click('#btnReg')

        # 2. Trang chủ
        pg.wait_for_selector('.hero', timeout=5000)
        hero_txt = pg.locator('.hero').inner_text()
        assert 'Nguyễn Minh Anh' in hero_txt, 'Thiếu tên học sinh ở Trang chủ'

        # 3. Kiểm tra Lớp 8 & Master-Detail Unit 8-2
        pg.goto(url + '#lop-8')
        assert pg.locator('.ccard').count() == 12, 'Lớp 8 phải có 12 Units'

        pg.goto(url + '#cd-8-2-kt')
        assert pg.locator('#lNav .lesson-btn').count() == 4, 'Unit phải có 4 bài học chi tiết'
        pg.locator('#lNav .lesson-btn').nth(1).click()
        assert 'So sánh hơn của Trạng từ' in pg.locator('#ktDetail').inner_text()

        # Thử làm 1 câu bài tập nhỏ (Bài 2 có câu MC đầu)
        if pg.locator('#miniList .opt').count():
            pg.locator('#miniList .opt').first.click()
            assert pg.locator('.m-fb .fb').count() >= 1, 'Không hiện phản hồi bài tập nhỏ'

        # 4. Kiểm tra Flashcard 3D & 3 Cấp độ luyện tập
        pg.goto(url + '#cd-8-2-fc')
        pg.wait_for_selector('#uFc')
        pg.click('#fcFlip' if pg.locator('#fcFlip').count() else '#uFlip')
        assert pg.locator('#uFc.flipped').count() == 1, 'Flashcard 3D không lật được'

        pg.goto(url + '#cd-8-2-lt')
        assert pg.locator('#lvBar .lv-btn').count() == 3, 'Thiếu 3 cấp độ luyện tập'

        # 5. Phòng IPA, Flashcard tổng & Dictation
        pg.goto(url + '#ipa')
        assert pg.locator('.ipa-tile').count() == 44, 'Phòng IPA phải đủ 44 âm'
        pg.goto(url + '#flashcard')
        pg.wait_for_selector('#fcCard')
        pg.goto(url + '#dictation')
        pg.wait_for_selector('#dictInp')

        # 6. Kho 14 đề thi
        pg.goto(url + '#kho-de')
        assert pg.locator('.re-card').count() == 14, 'Kho đề phải đủ 14 đề'
        for cat, expected in [('thi-that', 4), ('thi-thu', 5), ('chuyen-hsg', 5)]:
            pg.locator(f'#reCats button[data-c="{cat}"]').click()
            cnt = pg.locator('.re-card').count()
            assert cnt == expected, f'Danh mục {cat} phải có {expected} đề, thấy {cnt}'

        pg.goto(url + '#kho-de-en-hn-2025')
        pg.locator('.h-btn').first.click()
        pg.locator('.s-btn').first.click()
        pg.goto(url + '#kho-de-en-hn-2025-quiz')
        pg.wait_for_selector('.exam-main')

        # 7. Các mục tiêu còn lại & Lịch sử học
        for h in ['#goc-8', '#kiem-tra', '#thi-10', '#hsg', '#tien-do']:
            pg.goto(url + h)
            pg.wait_for_timeout(100)
            assert pg.locator('main').count() == 1, f'Lỗi render trang {h}'

        b.close()
    return local_errs

errs1 = run_check(target_html)
print('Checked:', target_html, 'Errors:', len(errs1), errs1)
dist_html = os.path.abspath('dist/hoc-tieng-anh-v1.0.0.html')
errs2 = run_check(dist_html) if os.path.exists(dist_html) else []
print('Checked:', dist_html, 'Errors:', len(errs2), errs2)

if errs1 or errs2:
    sys.exit(1)
print('ALL PLAYWRIGHT UI CHECKS PASSED (0 ERRORS)')