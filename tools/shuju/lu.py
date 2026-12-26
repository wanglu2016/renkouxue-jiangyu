"""路径：RAW 放取来的原始数据，BUILD 放中间结果，都可以用环境变量改。"""
import os
HERE=os.path.dirname(os.path.abspath(__file__)); REPO=os.path.dirname(os.path.dirname(HERE))
RAW=os.environ.get('RAW',os.path.join(REPO,'raw')).rstrip('/')+'/'; BUILD=os.environ.get('BUILD',os.path.join(REPO,'build')).rstrip('/')+'/'; ASSETS=REPO+'/assets/'
os.makedirs(BUILD,exist_ok=True); os.makedirs(ASSETS+'g',exist_ok=True); os.chdir(BUILD)
import sys; sys.path.insert(0,HERE)
