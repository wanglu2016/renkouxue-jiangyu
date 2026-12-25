"""在 GitHub Actions 里取 GitHub 以外的原始数据，存到 raw 分支的 out/。
长程人口：Our World in Data（HYDE、Gapminder、联合国合编）；瑞典逐岁人口与死亡：瑞典统计局；
跨省流动：第七次全国人口普查年鉴。"""
import json, os, re, sys, time, urllib.request, urllib.parse
os.makedirs('out', exist_ok=True)
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) renkouxue-jiangyu data fetch (github.com/wanglu2016)'}
log = []
def get(url, name=None, data=None, tries=3, timeout=90):
    h = dict(UA)
    if data is not None: h['Content-Type'] = 'application/json'; data = json.dumps(data).encode()
    for i in range(tries):
        try:
            b = urllib.request.urlopen(urllib.request.Request(url, data=data, headers=h), timeout=timeout).read()
            if name: open('out/' + name, 'wb').write(b)
            log.append(f'ok {len(b)} {url}'); print(log[-1]); return b
        except Exception as e:
            log.append(f'ERR {e} {url}'); print(log[-1]); time.sleep(4)
get('https://ourworldindata.org/grapher/population.csv?v=1&csvType=full&useColumnShortNames=true', 'owid-population.csv')
get('https://ourworldindata.org/grapher/population.metadata.json?v=1&csvType=full&useColumnShortNames=true', 'owid-population.json')
S = 'https://api.scb.se/OV0104/v1/doris/en/ssd/START/BE/BE0101/'
for path, nm in [('BE0101A/BefolkningR1860N', 'se-pop'), ('BE0101I/DodaFodelsearK', 'se-dead')]:
    m = get(S + path, nm + '-meta.json')
    if not m: continue
    meta = json.loads(m)
    q = [{'code': v['code'], 'selection': {'filter': 'item', 'values': v['values']}} for v in meta['variables']]
    n = 1
    for v in meta['variables']: n *= len(v['values'])
    print(nm, [(v['code'], len(v['values'])) for v in meta['variables']], n)
    if n < 145000: get(S + path, nm + '.csv', {'query': q, 'response': {'format': 'csv'}})
get(S + 'BE0101A', 'se-list-A.json'); get(S + 'BE0101I', 'se-list-I.json')
for base in ['https://www.stats.gov.cn/sj/pcsj/rkpc/7rp/zk/', 'http://www.stats.gov.cn/sj/pcsj/rkpc/7rp/zk/']:
    ok = False
    for f in ['indexch.htm', 'left.htm', 'leftch.htm', 'lefte.htm', 'html/left.htm']:
        b = get(base + f, 'nbs-' + f.replace('/', '_'), tries=1, timeout=40); ok = ok or bool(b)
    if ok: break
open('out/log.txt', 'w').write('\n'.join(log))
