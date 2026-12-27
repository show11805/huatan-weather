"""Ensure daily data never leaks into long-lived app assets."""
import re
import tempfile
import unittest
from pathlib import Path

from export_pages import export


class TestDailyAssets(unittest.TestCase):
    def test_export_and_cross_day(self):
        original = Path('out/report.html').read_text(encoding='utf-8')
        with tempfile.TemporaryDirectory() as folder:
            tmp = Path(folder)
            for i in range(2):
                html = re.sub(r'data-day="[^"]+"', f'data-day="2026-12-{21+i}"', original, count=1)
                html = re.sub(r'data-next10="[^"]+"', f'data-next10="06:4{i}"', html, count=1)
                source = tmp / 'report.html'
                source.write_text(html, encoding='utf-8')
                target = tmp / str(i)
                export(target, source)
                body = (target / 'index.html').read_text(encoding='utf-8')
                self.assertIn(f'data-day="2026-12-{21+i}"', body)
                self.assertIn(f'data-next10="06:4{i}"', body)
                self.assertIn('id="closeSettings10"', body)
                self.assertIn('首頁先看', body)
                self.assertNotIn('postcards-', body)
                assets = {p.name: p.read_bytes() for p in target.iterdir() if p.name != 'index.html'}
                boundary = assets.pop('towns-1140318.json')
                self.assertEqual(boundary, Path('towns-1140318.json').read_bytes())
                self.assertNotIn(b'towns-1140318.json', assets['sw.js'])
                self.assertIn(b'1140318', assets.pop('widget-map.json'))
                self.assertNotIn(b'widget-map.json', assets['sw.js'])
                self.assertEqual(len(assets), 9)
                main = next(v for k,v in assets.items() if k.startswith('main-'))
                for kind in ('green','town','water','festival'):
                    name = next(k for k in assets if k.startswith('island-'+kind+'-'))
                    self.assertNotIn(name, body)
                    self.assertIn(name.encode(), main)
                    self.assertIn(b'export default function', assets[name])
                self.assertIn('sw.js', assets)
                for name in assets:
                    if name != 'sw.js':
                        self.assertIn(name.encode(), assets['sw.js'])
                if i:
                    self.assertEqual(previous, assets)
                previous = assets
