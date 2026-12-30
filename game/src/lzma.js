// Small LZMA decoder. The output buffer doubles as the dictionary, because the full size is known up front.
export function unlzma(src,size){const out=new Uint8Array(size);let d=src[0];const lc=d%9;d=(d/9)|0;const lp=d%5,pb=(d/5)|0,lpm=(1<<lp)-1,pbm=(1<<pb)-1;
 const mk=n=>new Uint16Array(n).fill(1024);const lit=mk(0x300<<(lc+lp)),isM=mk(192),isR=mk(12),r0=mk(12),r1=mk(12),r2=mk(12),r0L=mk(192),slot=mk(256),spec=mk(128),align=mk(16);const lenC=()=>({c:mk(2),lo:mk(128),mi:mk(128),hi:mk(256)}),mL=lenC(),rL=lenC();
 let ip=14,range=0xffffffff,code=0;for(let i=0;i<4;i++)code=((code<<8)|src[ip++])>>>0;
 const bit=(p,i)=>{const v=p[i],b=(range>>>11)*v;let r;if(code<b){range=b;p[i]=v+((2048-v)>>5);r=0;}else{range=(range-b)>>>0;code=(code-b)>>>0;p[i]=v-(v>>5);r=1;}if(range<16777216){range=(range<<8)>>>0;code=((code<<8)|src[ip++])>>>0;}return r;};
 const tree=(p,o,n)=>{let m=1;for(let i=0;i<n;i++)m=(m<<1)|bit(p,o+m);return m-(1<<n);};const rev=(p,o,n)=>{let m=1,s=0;for(let i=0;i<n;i++){const b=bit(p,o+m);m=(m<<1)|b;s|=b<<i;}return s;};
 const len=(L,ps)=>!bit(L.c,0)?tree(L.lo,ps<<3,3):!bit(L.c,1)?8+tree(L.mi,ps<<3,3):16+tree(L.hi,0,8);
 let st=0,a=0,b=0,c=0,e=0,op=0;while(op<size){const ps=op&pbm;if(!bit(isM,(st<<4)+ps)){const pr=op?out[op-1]:0,o=0x300*(((op&lpm)<<lc)+(pr>>(8-lc)));let s=1;if(st>=7){let m=out[op-a-1];do{const mb=(m>>7)&1;m=(m<<1)&255;const q=bit(lit,o+((1+mb)<<8)+s);s=(s<<1)|q;if(mb!==q)break;}while(s<256);}while(s<256)s=(s<<1)|bit(lit,o+s);out[op++]=s;st=st<4?0:st<10?st-3:st-6;continue;}
  let n;if(bit(isR,st)){if(!bit(r0,st)){if(!bit(r0L,(st<<4)+ps)){st=st<7?9:11;out[op]=out[op-a-1];op++;continue;}}else{let t;if(!bit(r1,st))t=b;else{if(!bit(r2,st))t=c;else{t=e;e=c;}c=b;}b=a;a=t;}n=len(rL,ps);st=st<7?8:11;}
  else{e=c;c=b;b=a;n=len(mL,ps);st=st<7?7:10;const s=tree(slot,(n<4?n:3)<<6,6);if(s<4)a=s;else{const k=(s>>1)-1;a=((2|(s&1))<<k)>>>0;if(s<14)a+=rev(spec,a-s,k);else{let r=0;for(let i=k-4;i>0;i--){range>>>=1;let t=0;if(code>=range){code=(code-range)>>>0;t=1;}r=(r<<1)|t;if(range<16777216){range=(range<<8)>>>0;code=((code<<8)|src[ip++])>>>0;}}a=(a+r*16+rev(align,0,4))>>>0;if(a===0xffffffff)break;}}}
  n+=2;if(a>=op)throw new Error("damaged map data");if(n>size-op)n=size-op;for(let i=0,f=op-a-1;i<n;i++)out[op++]=out[f+i];}
 return out;}
