#!/usr/bin/env python3
"""中歐旅遊島（新介面）：把 eu-island.html 與各檔合併成單一 HTML（給 Claude artifact 發布用）。
用法：python3 build_eu.py   → 輸出 eu-island-cdn.html（three.js 走 cdnjs、單機模式）"""
import re, pathlib
D = pathlib.Path(__file__).resolve().parent
CDN = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
html = (D / 'eu-island.html').read_text(encoding='utf-8')
def css(m):
    if m.group(1).startswith('http'): return m.group(0)
    return '<style>\n' + (D / m.group(1)).read_text(encoding='utf-8').rstrip('\n') + '\n</style>'
def js(m):
    n = m.group(1)
    if n.startswith('http'): return m.group(0)
    if n == 'config.js': return '<script>window.CFG={AUTH:false};</script>'
    if n == 'three.min.js': return '<script src="%s"></script>\n<script>window.THREE||document.write(\'<scr\'+\'ipt src="https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js"></scr\'+\'ipt>\')</script>' % CDN
    body = (D / n).read_text(encoding='utf-8').rstrip('\n')
    assert '</script' not in body.lower(), n
    return '<script>\n' + body + '\n</script>'
html = re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>', css, html)
html = re.sub(r'<script src="([^"]+)"></script>', js, html)
(D / 'eu-island-cdn.html').write_text(html, encoding='utf-8')
print('wrote eu-island-cdn.html', len(html.encode('utf-8')) // 1024, 'KB')
