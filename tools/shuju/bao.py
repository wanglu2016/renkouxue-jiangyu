"""打包：若干数组拼成一块，deflate 压缩，base64 写进 .js，双击打开也能读。"""
import numpy as np, zlib, base64, json
def deflate(b): c=zlib.compressobj(9,zlib.DEFLATED,-15); return c.compress(b)+c.flush()
def pack(path,name,arrs,meta=None):
    head={'meta':meta or {},'arr':[]}; body=b''
    for k,a in arrs.items():
        a=np.ascontiguousarray(a); t={'uint8':'u1','int8':'i1','uint16':'u2','int16':'i2','int32':'i4','uint32':'u4','float32':'f4'}[a.dtype.name]
        b=a.tobytes(); sp=a.itemsize>1 and a.dtype.kind!='f'
        if a.itemsize>1: b=np.frombuffer(b,np.uint8).reshape(-1,a.itemsize).T.tobytes()   # 高低字节分开放，好压
        head['arr'].append([k,t,list(a.shape)]); body+=b
    h=json.dumps(head,ensure_ascii=False,separators=(',',':')).encode(); z=deflate(len(h).to_bytes(4,'little')+h+body)
    open(path,'w').write(f'(window.BAO=window.BAO||{{}})[{json.dumps(name)}]="{base64.b64encode(z).decode()}";\n'); return len(z)
