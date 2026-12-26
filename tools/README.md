# 重新生成数据

需要 Python 3.10+（`numpy pandas scipy shapely opencv-python-headless pyreadr fonttools brotli`）和 Node 18+。

原始数据放在一个目录里（环境变量 `RAW`，默认 `raw/`），中间结果放在另一个（`BUILD`，默认 `build/`）：

```
raw/wpp2024/   git clone https://github.com/PPgp/wpp2024
raw/ims/       git clone https://github.com/datasets/international-migrant-stock
raw/ne/        git clone https://github.com/nvkelso/natural-earth-vector（只要 geojson/ 下四个 10m 文件）
raw/act/       git clone -b raw https://github.com/wanglu2016/renkouxue-jiangyu   ← 由“取数”这个 Action 存下来的
```

`tools/qushu/qu.py` 在 GitHub Actions 上跑，去取长程人口（Our World in Data）、瑞典逐岁人口（瑞典统计局）和普查年鉴的表，存进 `raw` 分支。

| 做什么 | 命令，按次序 |
|---|---|
| 读联合国数据 | `python3 tools/shuju/du_wpp.py` |
| 底图、各国历年人数 | `python3 tools/shuju/geo.py`、`python3 tools/shuju/pop.py` |
| 三十个年代的变形地图、小人站位 | `python3 tools/shuju/carto.py`（约四分钟）、`python3 tools/shuju/pk_ditu.py` |
| 各国大数、年龄构成 | `python3 tools/shuju/pk_guo.py`、`python3 tools/shuju/pk_qujian.py` |
| 逐国逐岁 | `python3 tools/shuju/pk_g.py`、`python3 tools/shuju/pk_ruidian.py` |
| 跨省表识别、去来 | `python3 tools/shuju/shibie.py`、`python3 tools/shuju/pk_qulai.py` |
| 众家 | `python3 tools/zhongjia.py`，只改条目就只跑这一行 |
| 读图 | `python3 tools/dutu.py build raw`、`node tools/guanxing.mjs` |
| 核对推演 | `node tools/hedui.mjs` |
| 字体 | `python3 tools/fonts.py LXGWMarkerGothic-Regular.ttf <NotoSansSC 的 OTF 目录>`，用了新的汉字要重跑 |
| 离线包 | `python3 tools/zip.py` |

`assets/d-*.js` 和 `assets/g/*.js` 是压缩过的二进制，用 `assets/site.js` 里的 `unbao` 解开；Node 里可以用 `tools/hedui.mjs` 导出的 `un`。
