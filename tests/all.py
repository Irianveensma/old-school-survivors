# every place loads and runs for ten seconds with the player and monsters moving
import sys,os;sys.path.insert(0,os.path.expanduser('~/w'))
from gt import G
g=G(400,300)
for s in ['open','lumbridge','falador','wilderness','godwars','fightcave','final']:
    try:
        if s=='final':g.ev("()=>__g.testFinal(1,true)")
        else:g.start(s,'hero')
        print(s,g.ev("""()=>{const g=__g,G=g.G,R=g.R.render;g.R.render=()=>{};for(let i=0;i<300;i++){if(g.mode!=='play'){if(g.mode==='soup')break;g.back();}G.hp=G.s.maxhp;G.x+=Math.sin(i*.05)*.12;G.z+=Math.cos(i*.05)*.12;g.step(1/30)}g.R.render=R;g.step(.01);return [g.mode,G.stage,G.t.toFixed(1),'monsters',G.E.length]}"""),g.er[:2],flush=True)
    except Exception as e:print(s,'FAIL',str(e)[:250],flush=True)
g.b.close()
