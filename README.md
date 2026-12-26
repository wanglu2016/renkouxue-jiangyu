# 人口学疆域图

别的学问研究人，人口学先数人。所以这套图全部用人来画：**一个小人是一百万人**，八十三亿人站成一张地图，从公元前一万年走到 2100 年。

**在线看：<https://wanglu2016.github.io/renkouxue-jiangyu/>**　　[从图上读出的十三件事](https://wanglu2016.github.io/renkouxue-jiangyu/dutu.html)

![疆域：今天的八十三亿人，孩子站前排，老人站后排](assets/preview.jpg)

陆地的大小就是人数。每个国家照合影的站法：孩子在前排，老人在后排。所以远看是一张年龄图，红的年轻，蓝的老；放大了，是一个个人。

![放大：印度最南端坐着一群娃娃](assets/preview-ren.jpg)

## 七个页面

| 页面 | 看什么 |
|---|---|
| [疆域](https://wanglu2016.github.io/renkouxue-jiangyu/) | 189 个国家和地区，八千三百个小人。拖动时间轴，陆地跟着人口涨落；也可以让所有人重新站队，站成金字塔，或者按地方站成柱子。 |
| [众家](https://wanglu2016.github.io/renkouxue-jiangyu/zhongjia.html) | 研究人口的 503 个想法，也当成一群人：生在哪年，活到几岁，有几个后代。东边是生，西边是死。另有十一条走线。 |
| [山河](https://wanglu2016.github.io/renkouxue-jiangyu/shanhe.html) | 每一年、每一岁有多少人，堆成一座山。灾荒是沟，婴儿潮是岭，每一代人沿着斜线走完一生。236 座山，十六座写了看点。 |
| [一生](https://wanglu2016.github.io/renkouxue-jiangyu/yisheng.html) | 一千个孩子同一天出生，一起往前走，谁在几岁离开。拿两个国家、两个年代、男人和女人比，从 1662 年的伦敦比到今天。 |
| [去来](https://wanglu2016.github.io/renkouxue-jiangyu/qulai.html) | 三亿移民，按一下让所有人回家。还有中国一亿两千五百万跨省的人：过年回家，年后返工。 |
| [推演](https://wanglu2016.github.io/renkouxue-jiangyu/tuiyan.html) | 自己定生育率、寿命、移民和退休年纪，把任何一个国家推到 2200 年，在浏览器里现算。 |
| [读图](https://wanglu2016.github.io/renkouxue-jiangyu/dutu.html) | 从前面几页的数据里算出来的十三件事，和这套图怎么做的。 |

顶上填进你哪年生，后面几页都会认得你。这个数只存在你自己的浏览器里。

![山河：中国的三道岭和一道沟](assets/preview-shanhe.jpg)

![去来：过年回家](assets/preview-qulai.jpg)

![众家：503 个想法，越老的拄拐杖](assets/preview-zhongjia.jpg)

![一生：尼日利亚和日本，各一千个人](assets/preview-yisheng.jpg)

![推演：明天起每家正好补上，中国的 2060 年](assets/preview-tuiyan.jpg)

![1950 年，满地是孩子](assets/preview-1950.jpg)

## 图上读出的几件事

- 1960 年《科学》上有篇论文说，人口会在 **2026 年 11 月 13 日**变成无穷大。论文发表后的头三十年，真实的人口涨得比它说的还快。
- 日本 1966 年是丙午，孩子少了四分之一。**2026 年又是丙午**，一到九月只少了千分之三。
- 就算明天起中国每家生 2.1 个，人口也要先涨到 14.5 亿，再落到 12.9 亿，晃上七十年才站稳。
- 从 2019 年起，尼日利亚一年生的孩子比整个欧洲还多。今年全世界的孩子，一半生在九个国家。
- 中国 1950 到 1990 年多活的二十四岁，四成四是五岁以前省下来的；日本 1990 年以后多活的六岁，六成三是六十五岁以后省下来的。
- 要是所有移民都回家，卡塔尔会少掉四分之三的人。要是所有跨省的人都回家，广东净少 2,793 万。

## 离线使用

下载 [renkouxue-jiangyu-site.zip](https://github.com/wanglu2016/renkouxue-jiangyu/raw/main/download/renkouxue-jiangyu-site.zip)，解压后双击 `index.html`，不用联网。

链接会记住你看到的地方，可以直接发给别人：`index.html#y=1950`（一年）、`index.html#m=ta&y=2063`（站成金字塔）、`zhongjia.html#i=malthus`（一个想法）、`zhongjia.html#w=2`（一条走线）、`shanhe.html#g=392&b=1966`（日本的一代人）、`yisheng.html#a=643,1994,m,p&b=643,1994,f,p`（1994 年俄罗斯的男与女）、`qulai.html#m=c&g=河南`（一个省）、`tuiyan.html#g=410&p=bu`（韩国，明天起每家补上）。

数据表可以直接下载：[各国 1950–2100 年大数](https://github.com/wanglu2016/renkouxue-jiangyu/raw/main/data/geguo.csv)、[公元前一万年到 1950 年各国人数](https://github.com/wanglu2016/renkouxue-jiangyu/raw/main/data/changcheng.csv)、[中国跨省流动 31×31](https://github.com/wanglu2016/renkouxue-jiangyu/raw/main/data/kuasheng.csv)、[503 个想法](https://github.com/wanglu2016/renkouxue-jiangyu/raw/main/data/zhongjia.csv)。

## 算得准吗

- **面积**：用流体法（Gastner、Seguy、More 2018）解等密度地图，三十个年代，误差最大的国家也不超过千分之三。
- **推演**：用联合国自己的生育率、死亡率和迁移，照本项目的算法从 2023 年推到 2100 年，175 个五十万人以上的国家和地区，总人口误差的中位数 0.12%，中国 0.04%；最差的是香港和澳门，差一成。核对程序是 [`tools/hedui.mjs`](tools/hedui.mjs)。
- **跨省流动**：年鉴的表是图片，由程序识别，961 格的男加女、行合计、列合计全部对得上。

## 用的时候请当心

- **2024 年以后是联合国的中方案推算，不是预言。** 中国 2025 年实际出生 792 万，比联合国估的 871 万少，实际的路多半更低。
- **1950 年以前是后人估的，** 越早越粗，差三成以上也不奇怪。那时候没有各国的年龄，小人是灰的。
- **“众家”是挑出来的，不是普查。** 由 AI（Claude）选定、写说明、连线，查证了其中一部分，没有逐条请专家核对，会有错，也一定有偏心：美国和英文世界占了一大半。要引用请查原著。“山河”的看点和各页叙述也是 AI 写的。
- **移民数的是住在别处的人，** 不是一年里动身的人。多数国家按出生地算，海湾各国按国籍算。
- **地图变形以后不能用来认边界。** 底图是 Natural Earth 的中国视角版本。香港、澳门、台湾在联合国的表里单列。各省那张是示意图，没有画出南海诸岛。
- 需要支持 WebGL2 的浏览器，近几年的 Chrome、Edge、Safari、Firefox 都可以。

发现错误请开 [issue](https://github.com/wanglu2016/renkouxue-jiangyu/issues)，或直接改 `data/zhongjia/` 里的底本。

## 数据来源与许可

| 内容 | 来源 | 许可 |
|---|---|---|
| 1950–2100 年人口、死亡、生育、迁移 | 联合国经社部人口司《[世界人口展望 2024](https://population.un.org/wpp/)》，经 [PPgp/wpp2024](https://github.com/PPgp/wpp2024) 取得 | CC BY 3.0 IGO |
| 移民 | 联合国经社部人口司《[国际移民存量 2024](https://www.un.org/development/desa/pd/content/international-migrant-stock)》，经 [datasets/international-migrant-stock](https://github.com/datasets/international-migrant-stock) 取得 | CC BY 3.0 IGO |
| 1950 年以前的人口 | [Our World in Data](https://ourworldindata.org/population-sources) 合编：HYDE 3.3、Gapminder v7 | CC BY 4.0 |
| 1950 年以前的中国 | 葛剑雄主编《中国人口史》各卷和相关研究的约数 | 数字引用 |
| 中国跨省流动 | 国家统计局《[中国人口普查年鉴 2020](https://www.stats.gov.cn/sj/pcsj/rkpc/7rp/zk/indexch.htm)》表 7-3 | 数字引用 |
| 瑞典 1860–2024 年逐岁人口 | [瑞典统计局](https://www.scb.se/) | CC0 |
| 底图 | [Natural Earth](https://www.naturalearthdata.com) | 公有领域 |
| 格朗特、哈雷的生命表 | 1662 年、1693 年原著 | 公有领域 |
| 字体 | [霞鹜漫黑](https://github.com/lxgw/LxgwMarkerGothic)、[思源黑体](https://github.com/notofonts/noto-cjk)，按用字裁剪 | SIL OFL 1.1 |
| 503 个想法、看点、说明、小人 | 本项目 | 文字 CC BY 4.0，代码 MIT |

小人的画法受二十世纪二三十年代维也纳图形统计的启发，人形全部重新画过，写在 [`assets/ren.js`](assets/ren.js) 里。

## 目录

```
index.html  zhongjia.html  shanhe.html  yisheng.html  qulai.html  tuiyan.html  dutu.html
assets/     脚本、样式、数据、字体；ren.js 是小人和人群，suan.js 是推算；g/ 是逐国逐岁的数据，点到哪国读哪国
data/       底本与可下载的表；data/zhongjia/ 是 503 个想法，一处地盘一个文件
tools/      生成数据的全部脚本，见 tools/README.md
download/   离线版
```

本地运行：双击 `index.html`，或 `python3 -m http.server` 后打开 <http://localhost:8000>。

同一系列：[人类知识](https://github.com/wanglu2016/zhishi-jiangyu)、[哲学](https://github.com/wanglu2016/zhexue-jiangyu)、[历史学](https://github.com/wanglu2016/lishixue-jiangyu)、[社会学](https://github.com/wanglu2016/shehuixue-jiangyu)、[人类学](https://github.com/wanglu2016/renleixue-jiangyu)、[心理学](https://github.com/wanglu2016/xinlixue-jiangyu)、[经济学](https://github.com/wanglu2016/jingjixue-jiangyu)、[法学](https://github.com/wanglu2016/faxue-jiangyu)、[政治学](https://github.com/wanglu2016/zhengzhixue-jiangyu)、[宗教学](https://github.com/wanglu2016/zongjiaoxue-jiangyu)、[文学](https://github.com/wanglu2016/wenxue-jiangyu)、[佛教](https://github.com/wanglu2016/fojiao-jiangyu)、[数学](https://github.com/wanglu2016/shuxue-jiangyu)、[医学](https://github.com/wanglu2016/yixue-jiangyu)、[生物学](https://github.com/wanglu2016/shengwuxue-jiangyu)、[神经科学](https://github.com/wanglu2016/shenjingkexue-jiangyu)、[材料学](https://github.com/wanglu2016/cailiaoxue-jiangyu)、[A股](https://github.com/wanglu2016/agu-jiangyu)。
