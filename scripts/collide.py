# Make what stops you match what you see, for one stage: python3 scripts/collide.py godwars [picture.png]
# Every triangle between shin and head height is marked on a grid of quarter tiles. Things standing on free floor become round blocks ("trunks"),
# and blocked tiles shrink to the part that is really filled ("part": x, y and a box in quarters, or nothing at all: then the tile is free).
import json,gzip,sys,numpy as np
from collections import deque
A='game/assets/';n=sys.argv[1];f=A+n+'.json';h=json.load(open(f));b=gzip.open(A+n+'.bin.gz').read();W,D=h['W'],h['D'];x0,y0=h['crop']['x0'],h['crop']['y0'];Q=4
START={'godwars':(2882,5310)}[n]
# walkable things that rise above the ground (bridges and their steps), and doorways: left alone. x0,y0,x1,y1 in tiles of this map
LEAVE={'godwars':[(66,79,73,100),(56,19,61,31),(45,102,49,108),(33,81,37,86),(107,81,112,85),(21,43,26,47)]}[n]
h['trunks']=[t for t in h['trunks'] if len(t)<5]
sl=lambda k,t:np.frombuffer(b,t,h[k][1],h[k][0]).copy()
hh=sl('h','<i2').reshape(W,D,4)/128;fl=sl('f','u1').reshape(W,D);ed=sl('e','u1').reshape(W,D);B=np.frombuffer(b,'u1')
def un(o,cnt,st,by):
    m=cnt//st;v=np.zeros((st,m),np.int64)
    for q in range(by):
        for k in range(st):v[k]+=B[o+(k*by+q)*m:o+(k*by+q)*m+m].astype(np.int64)<<(8*q)
    return np.cumsum(np.where(v&1,-(v+1)//2,v//2),1).T
def H(x,y):
    x=np.clip(x,0,W-.001);y=np.clip(y,0,D-.001);i=x.astype(int);j=y.astype(int);u=x-i;v=y-j;q=hh[i,j];return (q[...,0]*(1-u)+q[...,1]*u)*(1-v)+(q[...,3]*(1-u)+q[...,2]*u)*v
occ=np.zeros((W*Q,D*Q),np.int32);top=np.zeros((W*Q,D*Q))
for c in h['chunks']:
    if c['k'][0] not in 'oa':continue
    P=un(c['p'],c['n']*3,3,3)/128.;I=un(c['i'],c['m'],1,3)[:,0].reshape(-1,3);P=np.stack([P[:,0]+c['x']-x0,P[:,1],-P[:,2]+c['y']-y0],1);T=P[I]
    e=np.maximum(np.linalg.norm(T[:,1]-T[:,0],axis=1),np.linalg.norm(T[:,2]-T[:,0],axis=1));k=np.clip(np.ceil(e/.12).astype(int),1,40)
    for s in np.unique(k):
        t=T[k==s];uv=np.array([(i/s,j/s) for i in range(s+1) for j in range(s+1-i)]);p=(t[:,None,0]+(t[:,None,1]-t[:,None,0])*uv[None,:,0:1]+(t[:,None,2]-t[:,None,0])*uv[None,:,1:2]).reshape(-1,3)
        d=p[:,1]-H(p[:,0],p[:,2]);m=(d>.3)&(d<4)&(p[:,0]>=0)&(p[:,0]<W)&(p[:,2]>=0)&(p[:,2]<D);p=p[m];d=d[m];a=(p[:,0]*Q).astype(int);z=(p[:,2]*Q).astype(int);np.add.at(occ,(a,z),d<1.5);np.maximum.at(top,(a,z),d)
O=occ>0;S=(fl&3)>0;seen=np.zeros((W,D),bool);q=deque([(START[0]-x0,START[1]-y0)]);seen[q[0]]=1
while q:
    x,y=q.popleft()
    for k,(a,c,r) in enumerate([(-1,0,4),(0,1,8),(1,0,1),(0,-1,2)]):
        X,Y=x+a,y+c
        if 0<=X<W and 0<=Y<D and not seen[X,Y] and not S[X,Y] and not ed[x,y]&(1<<k) and not ed[X,Y]&r:seen[X,Y]=1;q.append((X,Y))
gx,gy=np.meshgrid((np.arange(W*Q)+.5)/Q,(np.arange(D*Q)+.5)/Q,indexing='ij');R=O&np.repeat(np.repeat(seen,Q,0),Q,1)
for t in h['trunks']:R&=np.hypot(gx-t[0],gy-t[1])>t[2]+.15
for a,c,d,e in LEAVE:R&=~((gx>=a)&(gx<d)&(gy>=c)&(gy<e))
around=sum(np.roll(np.roll(seen,i,0),j,1).astype(int) for i in(-1,0,1) for j in(-1,0,1))
new=[];done=np.zeros_like(R)
for s in zip(*np.nonzero(R)):
    if done[s]:continue
    C=[];q=[s];done[s]=1
    while q:
        x,y=q.pop();C.append((x,y))
        for i in(-1,0,1):
            for j in(-1,0,1):
                p=(x+i,y+j)
                if 0<=p[0]<W*Q and 0<=p[1]<D*Q and R[p] and not done[p]:done[p]=1;q.append(p)
    C=np.array(C);t=max(top[x,y] for x,y in C)
    edge=any((S&(around<6))[min(W-1,max(0,(x+i)//Q)),min(D-1,max(0,(y+j)//Q))] for x,y in C for i,j in((-2,0),(2,0),(0,-2),(0,2)))
    if t<.45 or len(C)<4 and t<.6 or len(C)<2 and t<.8 or len(C)<5 and edge:continue# loose stones you step over, and bumps in a wall
    P=(C+.5)/Q;m=P.mean(0);w,v=np.linalg.eigh(np.cov(P.T)+np.eye(2)*.005) if len(P)>1 else (np.array([1,1]),np.eye(2));u=(P-m)@v[:,1];L=u.max()-u.min()+.25;Wd=max(.25,len(C)/Q/Q/L);k=max(1,round(L/max(Wd,.4)))
    for i in range(k):
        g=P[(u>=u.min()+(u.max()-u.min()+1e-6)*i/k)&(u<=u.min()+(u.max()-u.min()+1e-6)*(i+1)/k)]
        if len(g):cc=g.mean(0);ht=max(top[int(x*Q),int(y*Q)] for x,y in g);new.append([round(float(cc[0]),2),round(float(cc[1]),2),round(max(.16,float(np.sqrt(len(g)/Q/Q/np.pi))*.95),2),round(float(ht),1),1])
part=[]
for x,y in zip(*np.nonzero(((fl&3)==1)|((fl&3)==3)&(around>4)|((fl&3)==2)&(around>5))):
    c=O[x*Q:x*Q+Q,y*Q:y*Q+Q];i,j=np.nonzero(c)
    if not len(i):part.append([int(x),int(y)])
    elif i.min()>0 or j.min()>0 or i.max()<Q-1 or j.max()<Q-1:part.append([int(x),int(y),int(i.min()),int(j.min()),int(i.max())+1,int(j.max())+1])
h['trunks']+=new;h['part']=part;json.dump(h,open(f,'w'),separators=(',',':'))
print(n,'round blocks added',len(new),'| tall',sum(t[3]>1.1 for t in new),'| tiles freed',sum(len(p)==2 for p in part),'| tiles shrunk',sum(len(p)>2 for p in part))
if len(sys.argv)>2:
    from PIL import Image as I
    im=np.zeros((W*Q,D*Q,3),np.uint8);s4=lambda a:np.repeat(np.repeat(a,Q,0),Q,1);im[s4(seen)]=(60,60,60);im[s4(S)]=(35,35,90);im[O]=(90,130,90)
    for p in part:
        im[p[0]*Q:p[0]*Q+Q,p[1]*Q:p[1]*Q+Q][~O[p[0]*Q:p[0]*Q+Q,p[1]*Q:p[1]*Q+Q]]=(110,60,140)
    im[R]=(255,70,60)
    k=3;im=np.repeat(np.repeat(im,k,0),k,1);fx,fy=np.meshgrid((np.arange(W*Q*k)+.5)/Q/k,(np.arange(D*Q*k)+.5)/Q/k,indexing='ij')
    for t in h['trunks']:
        d=np.hypot(fx-t[0],fy-t[1]);im[np.abs(d-t[2])<.05]=(255,230,80)
    I.fromarray(im.transpose(1,0,2)[::-1]).save(sys.argv[2])
