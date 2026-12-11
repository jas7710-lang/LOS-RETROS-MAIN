function start(){ac();if(paused)return;if(phase==='ready'||phase==='done'){wP=wE=0;rd=1;reset()}}
C.addEventListener('pointerdown',start);
const map={a:'l',arrowleft:'l',d:'r',arrowright:'r',w:'u',arrowup:'u',j:'p',k:'k',l:'f',i:'o',u:'x',c:'h',s:'b',arrowdown:'b'};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='enter'||k===' '){start();e.preventDefault()}if(map[k]){K[map[k]]=1;e.preventDefault()}});
addEventListener('keyup',e=>{const k=map[e.key.toLowerCase()];if(k)K[k]=0});
document.querySelectorAll('button[data-k]').forEach(b=>{
 const k=b.dataset.k,on=e=>{e.preventDefault();start();K[k]=1;b.classList.add('on')},off=()=>{K[k]=0;b.classList.remove('on')};
 b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,off));
 b.addEventListener('contextmenu',e=>e.preventDefault());
});
const menu=document.getElementById('menu'),mb=document.getElementById('mb');
function setMenu(o){paused=o;menu.hidden=!o;story.hidden=true;{const h=document.getElementById('mh'),r=phase==='ready';h.textContent=r?'TAKKEN':'Paused';h.className=r?'tk':''}if(o)for(const k in K)K[k]=0}
function sync(){document.querySelectorAll('[data-d]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===diff))}
mb.addEventListener('pointerdown',e=>{e.preventDefault();setMenu(menu.hidden)});
document.getElementById('resume').onclick=()=>setMenu(false);
document.getElementById('snd').onclick=e=>{snd=!snd;e.target.textContent='Sound: '+(snd?'On':'Off');e.target.setAttribute('aria-pressed',snd)};
document.getElementById('restart').onclick=()=>{wP=wE=0;rd=1;reset();setMenu(false)};
document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{diff=b.dataset.d;sync()});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(menu.hidden)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase==='fight')setMenu(true)});
sync();
const story=document.getElementById('story');
function showStory(h,t,b,x){paused=true;menu.hidden=true;story.innerHTML='<h2>'+h+'</h2><p>'+t+'</p>'+(x||'')+'<div class="seg">'+b.map((q,i)=>'<button class="pill" data-b="'+i+'">'+q[0]+'</button>').join('')+'</div>';story.hidden=false;story._b=b}
function nextWave(){const k=P.hp,e=P.en,s=P.sh;camp.wv=(camp.wv|0)+1;reset();P.hp=Math.min(100,k+25);P.en=e;P.sh=Math.min(100+5*camp.s.vit,s+25)}
function beginStage(){camp.wv=0;story.hidden=true;paused=false;mode='camp';ARENA=ARENAS[STG[camp.st].c];wP=wE=0;rd=1;reset()}
function showIntro(){const s=STG[camp.st],nc=camp.st===0||STG[camp.st-1].c!==s.c;showStory(nc?CH[s.c]:'Level '+(camp.st+1)+': '+s.n,s.i+(s.boss?' <b>BOSS</b>':''),[['Fight',beginStage],['Character',showChar]])}
function showMissions(){
 const rows=WORLDS.map((w,wi)=>'<div><b>'+CH[wi]+'</b><div class="seg">'+STG.map((s,i)=>s.c===wi?'<button class="pill" data-m="'+i+'"'+(i>camp.best?' disabled':'')+'>'+(i>camp.best?'Locked':(i+1)+(s.boss?' BOSS':''))+'</button>':'').join('')+'</div></div>').join('');
 showStory('Missions','Cleared '+Math.min(camp.best,STG.length)+'/'+STG.length+'. Missions unlock in order, and you can replay any cleared mission.',[['Character',showChar],['Back',()=>{story.hidden=true;setMenu(true)}]],rows)}
function startCamp(){mode='camp';showMissions()}
function done(){
 const s=STG[camp.st];
 if(wP<wE){showStory('Defeated','You fall to '+W().n+'. Spend stat points or retry.',[['Retry',beginStage],['Missions',showMissions],['Character',showChar]]);return}
 const xp=30+camp.st*10+(s.boss?60:0),co=20+camp.st*5+(s.boss?50:0),l0=camp.lv;
 camp.xp+=xp;camp.coins+=co;
 while(camp.lv<50&&camp.xp>=need(camp.lv)){camp.xp-=need(camp.lv);camp.lv++;camp.pts+=3}
 if(camp.st>=camp.best)camp.pts+=s.bp||0;camp.best=Math.max(camp.best,camp.st+1);camp.st++;sv();
 const t='+'+xp+' XP, +'+co+' coins. '+(camp.lv>l0?'<b>Level up!</b> Lv '+camp.lv+', +'+(camp.lv-l0)*3+' stat points. ':'')+(s.rw?'<b>Reward: '+s.rw+'.</b>':'');
 if(camp.st>=STG.length)showStory('Victory',END+'<br>'+t,[['Play again',()=>{camp.st=0;sv();startCamp()}],['Character',showChar]]);
 else showStory('Stage cleared','You cleared '+s.n+'.<br>'+t,[['Next mission',showIntro],['Missions',showMissions],['Character',showChar]]);
}
function showChar(){
 const c=camp,nm={pow:'Strength: +4% damage',vit:'Vitality: +5 starting shield',def:'Defense: -2% damage taken',agi:'Agility: +3% move speed',eng:'Energy: +5% chi rate'};
 const rows=['pow','vit','def','agi','eng'].map(k=>'<div>'+nm[k]+' <b>'+c.s[k]+'</b> <button class="pill" data-st="'+k+'"'+(c.pts?'':' disabled')+'>+</button></div>').join('');
 const sk=SK.map((k,i)=>'<button class="pill" data-sk="'+i+'" aria-pressed="'+(c.sk===i)+'"'+(c.best<k[2]?' disabled':'')+'>'+(c.best<k[2]?'Locked':k[0])+'</button>').join('');
 showStory('Level '+c.lv+(c.lv>=50?' (max)':''),'XP '+c.xp+'/'+need(c.lv)+', stat points <b>'+c.pts+'</b>, coins <b>'+c.coins+'</b>',[['Back',()=>{story.hidden=true;if(mode==='camp'&&phase==='done')showIntro();else setMenu(true)}]],rows+'<div class="seg">'+sk+'</div><p>'+SKD[c.sk]+'</p><button class="pill" data-rs="1"'+(c.coins>=100?'':' disabled')+'>Reset stats (100 coins)</button>');
}
story.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.b!==undefined)story._b[d.b][1]();
 else if(d.m!==undefined&&+d.m<=camp.best){camp.st=+d.m;mode='camp';showIntro()}
 else if(d.st&&camp.pts){camp.s[d.st]++;camp.pts--;sv();showChar()}
 else if(d.sk!==undefined){camp.sk=+d.sk;sv();showChar()}
 else if(d.rs&&camp.coins>=100){camp.pts+=Object.values(camp.s).reduce((a,b)=>a+b,0);camp.s={pow:0,vit:0,def:0,agi:0,eng:0};camp.coins-=100;sv();showChar()}});
document.getElementById('mcamp').onclick=startCamp;
document.getElementById('mchar').onclick=showChar;
const PATCH=[
{v:'1.9.05',n:['New campaign: 3 worlds with 5 missions each (15 levels): Beginning, Shadow Lands and Ancient Temple.','Missions unlock in order. The new Missions screen shows every world and your progress, and cleared missions can be replayed.','Some missions send several enemies one after another, and you recover a little health between fights.','Enemy fighting styles: brawler, kicker, zoner, rusher, guard and trickster, each with its own behavior.','Elite abilities: teleport, shield regeneration and rage. Shadow Lands enemies are faster.','Bosses: Forest Guardian (5), Shadow Warrior (10) and Ancient Monk (15), with bonus stat points as boss rewards.','Five stats to upgrade: Strength, Vitality, Defense, Agility and Energy. Progress is saved automatically.','The fourth kick of the kick chain now deals 20 damage.']},
{v:'1.9.04',n:['Yano: the transformation grants 12% damage reduction.','Void: stays completely still while attacking during his ultimate.','Void: takes 20% more damage during his transformation.','Jade: the Combo button is now Kunai, throwing 3 darts for 8% each.','Jade: now carries a sword on her back, wrapped in purple fire.','Jade ultimate, part 1 (2 seconds): she draws the sword, teleports behind the enemy and swings it twice.','Jade ultimate, part 2 (1 second): a kick sends the enemy into the air.','Jade ultimate, part 3 (2 seconds): she teleports above and slams them down onto their back, and they stand back up if they still have HP.','Ashura: his hands are now wrapped in raging flames, like his head.']},
{v:'1.9.03',n:['The game is now called TAKKEN, with a mysterious red and black title font on the start screen and the main menu.']},
{v:'1.9.02',n:['Patch notes now keep a history: every update is listed here, newest first.']},
{v:'1.9.01',n:['Void: hands rest at his sides and only move when he attacks.','Void: feet stay still while levitating.','Jade: hands stay still while walking.','Jade: ultimate finale, the enemy slams onto their back, lies there, then stands up.','Yano: hands stay still while flying and moving after the transformation.','Yano: feet stay still during the transformation.','Ashura: overall damage output increased from 100% to 110%.']}];
const showPatch=()=>showStory('Patch notes','Newest first',[['Back',()=>setMenu(true)]],PATCH.map(p=>'<p style="text-align:left"><b>Update '+p.v+'</b><br>• '+p.n.join('<br>• ')+'</p>').join(''));
document.getElementById('mpatch').onclick=showPatch;
window._old1901=()=>showStory('Update 1.9.01','Patch notes',[['Back',()=>setMenu(true)]],'<p style="text-align:left"><b>Void</b><br>• Hands now rest at his sides and only move when he attacks.<br>• Feet stay still while he levitates, for a godlike look.<br><b>Jade</b><br>• Hands stay still while walking, for intimidation.<br>• Ultimate finale: the enemy now slams onto their back, lies there, then stands back up.<br><b>Yano</b><br>• Hands stay still while flying and moving after the transformation.<br>• Feet stay still during the transformation.<br><b>Ashura</b><br>• Overall damage output increased from 100% to 110%.</p>');
document.getElementById('mfree').onclick=()=>{mode='free';ARENA=ARENAS[0];wP=wE=0;rd=1;reset();setMenu(false)};
P=mk(150,1,CL.A);E=mk(490,-1,CL.B);setup();setMenu(true);
let last=performance.now(),acc=0;
function loop(t){acc+=Math.min(200,t-last);last=t;while(acc>=1000/30){tick();acc-=1000/30}al=acc/(1000/30);draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
