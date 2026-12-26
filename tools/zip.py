"""打离线包：解压后双击 index.html 就能用。"""
import zipfile, os, glob
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); os.makedirs('download',exist_ok=True)
N='renkouxue-jiangyu'; F=glob.glob('*.html')+['README.md','LICENSE','data/zhongjia.csv','data/kuasheng.csv']+[f for f in glob.glob('assets/**/*',recursive=True) if os.path.isfile(f) and 'preview' not in f]
with zipfile.ZipFile(f'download/{N}-site.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
    for f in sorted(F): z.write(f,f'{N}/{f}')
    z.writestr(f'{N}/使用说明.txt','解压以后，双击 index.html，用浏览器打开就行，不用联网。\n建议用近几年的 Chrome、Edge、Safari 或 Firefox。\n')
print(len(F),os.path.getsize(f'download/{N}-site.zip')/1e6,'MB')
