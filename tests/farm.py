# levels to 99, mastery, cape, rare drops, pets, long tasks, an old save, and bosses not growing with what you farmed
import sys,os;sys.path.insert(0,os.path.expanduser('~/w'))
from gt import G
g=G(1000,640);g.start('open','hero');g.ev("()=>{window.__r=__g.R.render}")
pre="const g=__g,G=g.G;const play=n=>{for(let i=0;i<n;i++){if(g.mode==='level'){document.querySelector('#choices button').click();}else if(g.mode!=='play')g.back();G.hp=G.s.maxhp;G.evT=99;G.lootQ=0;g.step(1/30)}};"
print('old save, level 84, 60 picks',g.ev("()=>{"+pre+"""g.R.render=()=>{};const p=g.RM.pack();delete p.log;p.lvl=84;p.pend=0;p.ups={strength:5,attack:5};g.RM.dress(p);return [G.lvl,G.pend,G.log_]}"""))
print('picks',g.ev("()=>{"+pre+"play(400);return [G.lvl,G.pend,Object.keys(G.ups).length,Object.entries(G.ups).filter(q=>q[0][1]==='_'),Object.values(G.ups).reduce((a,b)=>a+b,0)]}"))
print('to 99',g.ev("()=>{"+pre+"let xp=0;while(G.lvl<99){g.gain(50);xp+=50;}window.__xp=xp;const c=G.eq.cape;play(120);return [window.__xp,G.lvl,G.pend,c,G.own.filter(k=>/cape99/.test(k)),Object.entries(G.ups).filter(q=>q[0][1]==='_'),G.gold,G.s.farm,G.s.dmg/G.s.cd,document.querySelector('#banner').textContent]}"))
print('mastery screen',g.ev("()=>{const g=__g,G=g.G;G.ups.m_ward=0;G.pend=1;g.step(1/60);return [g.mode,document.querySelector('#level').innerText]}"));g.g.screenshot(path='/tmp/fa1.png')
print('rare + pets',g.ev("()=>{"+pre+"""g.back();const r=Math.random;Math.random=()=>0.0001;const E=k=>{const e=g.spawn(k,G.x+2,G.z+2);if(e)g.kill(e)};let err=null;try{for(const k of ['goblin','imp','skeleton'])E(k);}catch(e){err=e.stack}Math.random=r;const h=G.s.maxhp;G.log_.p=['cowlossus','jad','graardor'];G.log_.pet='cowlossus';G.log_.long=7;G.pend=0;play(5);return [G.log_,err,h]}"""))
g.g.wait_for_timeout(2500);print(g.ev("()=>{"+pre+"play(3);G.yaw+=0;G.E.length=0;return 1}"))
g.g.evaluate("()=>{__g.R.render=window.__r}");g.shot('/tmp/fa2.png')
g.ev("()=>{document.querySelector('#pause').hidden=false;document.querySelector('#plog').click()}");g.g.screenshot(path='/tmp/fa3.png');g.ev("()=>{document.querySelector('#clogx').click();document.querySelector('#pause').hidden=true}")
print('long task',g.ev("()=>{"+pre+"g.R.render=()=>{};G.tasks=4;G.task=null;G.taskT=0;G.t=Math.max(G.t,100);let k=0;while(!G.task&&k++<300)play(5);const t={...G.task},gold=G.gold;if(G.task){G.task.got=G.task.n-1;const e=g.spawn(G.task.k,G.x+3,G.z);g.kill(e);}return [t,G.log_.long,G.gold-gold,[...document.querySelectorAll('#toasts div')].map(d=>d.textContent)]}"))
print('save',g.ev("()=>{const g=__g;g.RM.save();const p=JSON.stringify(g.RM.pack());g.RM.dress(JSON.parse(p));return [p===JSON.stringify(g.RM.pack()),p.slice(-260)]}"),g.er[:4]);g.b.close()
