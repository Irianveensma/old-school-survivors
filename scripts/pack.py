# compact copies of the GLBs for the viewer: rounded keys, byte colours, no normals (flat shading), gzip + base64
import json,struct,gzip,base64,io,numpy as np
from PIL import Image
E='work/export/';I=json.load(open(E+'index.json'));D={'<':0};out={};tot=0
def conv(b):
    n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);B=b[28+n:];V=j['bufferViews'];A=j['accessors'];new=[];views=[];acc=[];m={};off=0
    def get(i):
        a=A[i];c={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']];t={5126:'<f4',5121:'u1'}[a['componentType']];o=V[a['bufferView']]['byteOffset'];return np.frombuffer(B,t,a['count']*c,o).reshape(-1,c)
    def put(i,kind):
        nonlocal off
        if (i,kind) in m:return m[i,kind]
        x=get(i);a=dict(A[i]);
        if kind=='rot':x=np.round(x*32767).astype('<i2');a.update(componentType=5122,normalized=True)
        elif kind=='col':x=np.clip(np.round(x*255),0,255).astype('u1');a.update(componentType=5121,normalized=True)
        elif kind in('tr','sc'):x=(np.round(x*(2048 if kind=='tr' else 512))/(2048 if kind=='tr' else 512)).astype('<f4')
        elif kind=='time':x=(np.round(x*600)/600).astype('<f4');a.update(min=[float(x.min())],max=[float(x.max())])
        r=x.tobytes();r+=b'\0'*(-len(r)%4);views.append(dict(buffer=0,byteOffset=off,byteLength=len(r)));new.append(r);off+=len(r);a['bufferView']=len(views)-1;acc.append(a);m[i,kind]=len(acc)-1;return len(acc)-1
    for p in j['meshes'][0]['primitives']:
        a=p['attributes'];p['attributes']={k:put(v,'col' if k=='COLOR_0' else 'x') for k,v in a.items() if k!='NORMAL'}
    for s in j.get('skins',[]):s['inverseBindMatrices']=put(s['inverseBindMatrices'],'x')
    for an in j.get('animations',[]):
        path={c['sampler']:c['target']['path'] for c in an['channels']}
        for k,s in enumerate(an['samplers']):s['input']=put(s['input'],'time');s['output']=put(s['output'],{'translation':'tr','rotation':'rot','scale':'sc'}[path[k]])
    j['bufferViews']=views;j['accessors']=acc;j['buffers']=[dict(byteLength=off)];J=json.dumps(j,separators=(',',':')).encode();J+=b' '*(-len(J)%4);Z=b''.join(new)
    return struct.pack('<4sIIII',b'glTF',2,28+len(J)+len(Z),len(J),0x4e4f534a)+J+struct.pack('<II',len(Z),0x004e4942)+Z
L=[];parts=[]
for k,x in enumerate(I):
    g=base64.b64encode(gzip.compress(conv(open(E+x['file'],'rb').read()),9)).decode();tot+=len(g);parts.append(f'<script type="text/plain" id="m{k}">{g}</script>')
    t=''
    if x['cat']!='player':
        im=Image.open(E+'thumbs/'+x['file'].replace('/','__').replace('.glb','.png')).convert('RGB').resize((84,84),Image.LANCZOS);o=io.BytesIO();im.save(o,'WEBP',quality=72);t=base64.b64encode(o.getvalue()).decode()
    L.append(dict(c=x['cat'],n=x['name'],i=x['id'],s=x.get('slots',[]),a=x['anims'],b=x['bones'],r=x['tris'],t=t,f=x.get('frameTimes',{})))
open('work/v_models.html','w').write('\n'.join(parts));open('work/v_index.json','w').write(json.dumps(L,separators=(',',':'),ensure_ascii=False));print(tot/1e6,'MB')
