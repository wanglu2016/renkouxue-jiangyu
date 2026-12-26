"""按网页实际用字裁剪字体。用法：python3 tools/fonts.py <LXGWMarkerGothic-Regular.ttf> <NotoSansSC 所在目录>"""
import sys, glob, re, subprocess, os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
mk,ns=sys.argv[1:3]; ch=set(map(chr,range(32,127)))|set('，。、；：？！“”‘’（）《》〈〉【】—…·～％‰×÷±≈≤≥→←↑↓°○●№①②③④⑤⑥⑦⑧⑨⑩½¼²³−–')
for f in glob.glob('*.html')+[x for x in glob.glob('assets/*.js')]:
    s=open(f,encoding='utf8').read(); s=re.sub(r'="[A-Za-z0-9+/=]{400,}"','',s); ch|=set(s)
ch={c for c in ch if ord(c)>=32}
os.makedirs('assets/fonts',exist_ok=True); open('/tmp/zi.txt','w').write(''.join(sorted(ch))); print(len(ch),'字')
for src,out in [(mk,'manhei'),(ns+'/NotoSansSC-Regular.otf','sans-400'),(ns+'/NotoSansSC-Bold.otf','sans-700')]:
    subprocess.run(['pyftsubset',src,'--text-file=/tmp/zi.txt','--flavor=woff2',"--layout-features=*",f'--output-file=assets/fonts/{out}.woff2'],check=True); print(out,os.path.getsize(f'assets/fonts/{out}.woff2'))
