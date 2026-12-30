import json
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
F=json.load(open('work/fonts.json'))
for n,f in F.items():
    U=64;asc=f['asc'];fb=FontBuilder(16*U,isTTF=True);order=['.notdef'];cm={};gl={'.notdef':TTGlyphPen(None).glyph()};mt={'.notdef':(4*U,0)}
    for i,g in enumerate(f['g']):
        ch=bytes([i]).decode('cp1252',errors='ignore')
        if not ch or i<32:continue
        nm='g%d'%i;order.append(nm);cm[ord(ch)]=nm;pen=TTGlyphPen(None);W=g['w']
        for y in range(g['h']):
            x=0
            while x<W:
                if g['p'][y*W+x]=='1':
                    e=x
                    while e<W and g['p'][y*W+e]=='1':e+=1
                    X0,X1=(g['x']+x)*U,(g['x']+e)*U;Y1=(asc-(g['y']+y))*U;Y0=Y1-U
                    pen.moveTo((X0,Y0));pen.lineTo((X0,Y1));pen.lineTo((X1,Y1));pen.lineTo((X1,Y0));pen.closePath();x=e
                else:x+=1
        gl[nm]=pen.glyph();mt[nm]=(max(1,f['adv'][i])*U,0)
    fb.setupGlyphOrder(order);fb.setupCharacterMap(cm);fb.setupGlyf(gl)
    mt={k:(v[0],fb.font['glyf'][k].xMin if hasattr(fb.font['glyf'][k],'xMin') else 0) for k,v in mt.items()}
    fb.setupHorizontalMetrics(mt);fb.setupHorizontalHeader(ascent=asc*U,descent=-4*U);fb.setupNameTable({'familyName':'rs-'+n,'styleName':'Regular'});fb.setupOS2(sTypoAscender=asc*U,sTypoDescender=-4*U,usWinAscent=asc*U,usWinDescent=4*U);fb.setupPost();fb.font.flavor='woff2';fb.save(f'game/assets/{n}.woff2');print(n,asc,len(order))
