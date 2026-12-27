"""Build the offline Scriptable map: python tools/widget_map.py <TOWN_MOI_1140318.zip>
Development only: pyshp 3.2, shapely 2.2. No dependencies in the daily build.
Source: https://data.gov.tw/dataset/7441 (Government Open Data License 1.0).
Main non-overlapping township layer. The supplemental Sanhe overlap is excluded.
"""
import hashlib
import io
import json
from pathlib import Path
import sys
import zipfile

import shapefile
import shapely as sh
from shapely.geometry import shape

src = Path(sys.argv[1]).read_bytes()
assert hashlib.sha256(src).hexdigest() == 'c5dc6c0f9a8cc1aad6758a0a6fb81b203718b37f42c5aa8e684262ca24a7d9dd'
z = zipfile.ZipFile(io.BytesIO(src))
reader = shapefile.Reader(**{e: io.BytesIO(z.read('TOWN_MOI_1140318.'+e)) for e in ('shp','shx','dbf')})
keys = [r.TOWNCODE for r in reader.records()]
raw = [shape(f.__geo_interface__) for f in reader.shapes()]
assert len(set(keys)) == 368 and sh.coverage_is_valid(raw)
# Simplify shared edges together, with extra detail for Changhua County.
simple = sh.coverage_simplify(raw, 0.000045)
# Keep county edges identical while simplifying internal edges outside Changhua.
other = [i for i,k in enumerate(keys) if not k.startswith('10007')]
simple[other] = sh.coverage_simplify(simple[other], 0.00034, simplify_boundary=False)
assert sh.coverage_is_valid(simple)
def ring(coords):
    # Delta varints, in 1e-6 degrees. Zero-length closing edge is implicit.
    last = [0, 0]
    out = []
    for xy in coords[:-1]:
        for i, n in enumerate(xy):
            v = round(n*1e6)
            d = v-last[i]
            last[i] = v
            d = 2*d if d >= 0 else -2*d-1
            while d >= 32:
                out.append(chr(95+(d & 31)))
                d >>= 5
            out.append(chr(63+d))
    return ''.join(out)

polys = []
samples = {}
for k, g, original in zip(keys, simple, raw):
    pieces = list(sh.get_parts(g))
    ref = max(pieces, key=lambda p:p.area).representative_point()
    assert original.contains(ref)
    samples[k] = [round(ref.y,6),round(ref.x,6)]
    for p in pieces:
        polys.append([k,*[round(x*1e6) for x in p.bounds],
                      [ring(r.coords) for r in [p.exterior,*p.interiors]]])
for path, data in [('towns-1140318.json',dict(version=1140318,source='內政部國土測繪中心 鄉鎮市區界線 (TWD97經緯度)，114年3月18日，依政府資料開放授權條款第1版簡化編碼 https://data.gov.tw/dataset/7441 https://data.gov.tw/license',polys=polys)),('tests/widget-points.json',samples)]:
    Path(path).write_bytes((json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n').encode())
print(len(polys),sh.get_num_coordinates(simple).sum(),Path('towns-1140318.json').stat().st_size)
