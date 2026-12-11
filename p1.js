const C=document.getElementById('c'),X=C.getContext('2d'),G=300,R=Math.PI/180,L=(a,b,t)=>a+(b-a)*t;
const CL={A:'#ff6a3d',B:'#3dd6ff'};
const A={p:{dur:8,hf:3,reach:66,dmg:6},k:{dur:12,hf:5,reach:84,dmg:9},f:{dur:24,hf:8},x:{dur:150,hf:110},o:{dur:22,hits:[[4,7,76,3],[11,7,76,3],[18,11,90,9]]}};
const COST={p:3,k:5,o:10,f:32,x:70};
const SK2={1:{dur:38,hf:17,laser:1},2:{dur:62,dash:1,ds:28,chase:1,hits:[[6,3,110,2,61],[11,3,110,2,56],[16,3,110,2,51],[21,3,110,2,46],[26,3,110,2,41],[31,3,110,2,36],[36,3,110,2,31,1],[43,3,110,2,24],[49,3,110,2,18],[55,3,110,16,0]]},3:{dur:56,sc:[20,26,32,38,44]}};
const UL={1:{dur:90,yt:1},2:{dur:150,jx:1},3:{dur:150,vo:1}};
const VAR={p:[{dur:12,hits:[[3,6,68,3],[8,6,68,3]]},{dur:12,dash:1,hits:[[5,8,92,12]]},{dur:16,up:1,dash:1,hits:[[7,12,92,6]]}],k:[{dur:15,hits:[[8,9,84,9]]},{dur:16,jump:1,hits:[[8,11,92,9]]},{dur:16,hits:[[9,11,100,9]]},{dur:22,jump:1,hits:[[15,20,100,22]]}]};
const K={l:0,r:0,u:0,p:0,k:0,f:0,b:0,o:0,h:0,x:0};
const mk=(x,d,c)=>({x,y:0,vy:0,hp:100,d,st:'idle',t:0,dur:1,cd:0,blk:0,kb:0,kt:0,c,m:'',en:50,sh:100,buf:'',chi:0,pv:{},cv:{p:-1,k:-1},ct:{p:0,k:0},v:0});
let AC=null,NB=null,snd=true;
function ac(){
 if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate;NB=AC.createBuffer(1,n,n);const d=NB.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}catch(e){AC=null}}
 if(AC&&AC.state==='suspended')AC.resume();
 return AC;
}
function env(g,t,a,d,v){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function noise(t,dur,type,f0,f1,v,q){
 const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();
 s.buffer=NB;s.loop=true;fl.type=type;fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(f1,t+dur);fl.Q.value=q||1;
 env(g,t,.01,dur,v);s.connect(fl);fl.connect(g);g.connect(AC.destination);s.start(t,Math.random()*.5);s.stop(t+dur+.05);
}
function tone(t,dur,type,f0,f1,v){
 const o=AC.createOscillator(),g=AC.createGain();
 o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
 env(g,t,.008,dur,v);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);
}
function sfx(k,vol=1,fq=300){
 if(!snd||!ac())return;const t=AC.currentTime;
 if(k==='p'){noise(t,.12,'bandpass',1800,500,.5*vol,1);tone(t,.12,'sine',180,60,.7*vol)}
 else if(k==='k'){noise(t,.2,'bandpass',1200,250,.7*vol,.8);tone(t,.2,'triangle',140,45,.9*vol)}
 else if(k==='f'){noise(t,.7,'lowpass',2500,300,.6*vol);for(let i=0;i<9;i++)noise(t+Math.random()*.6,.05,'highpass',3000+Math.random()*3000,1500,.25*vol);tone(t,.5,'sawtooth',90,50,.25*vol)}
 else if(k==='b'){tone(t,.1,'square',700,350,.25*vol);noise(t,.08,'highpass',4000,2000,.3*vol)}
 else if(k==='x'){tone(t,.35,'sine',110,35,vol);noise(t,.3,'lowpass',1500,150,.7*vol)}
 else if(k==='c'){tone(t,.4,'triangle',800,2200,.3*vol);tone(t,.25,'sine',1200,2600,.2*vol);noise(t,.15,'highpass',5000,2500,.3*vol)}
 else if(k==='pr'){tone(t,.25,'sine',1400,1900,.35*vol);tone(t,.25,'triangle',2100,2600,.2*vol)}
 else if(k==='u'){tone(t,.8,'sawtooth',60,400,.4*vol);noise(t,.9,'lowpass',400,3000,.7*vol)}
 else if(k==='h'){tone(t,.28,'sine',fq,fq*1.8,.18*vol);tone(t,.28,'triangle',fq*1.5,fq*2.7,.08*vol)}
}
const CH_OLD=['Chapter 1: The Alley','Chapter 2: The Rooftops','Chapter 3: The Elite','Chapter 4: The Final Challenge'];
const Ew=(n,ch,d,sty,col,x)=>Object.assign({n,ch,d,sty,col,dm:1,rd:0},x);
const WORLDS=[
{n:'BEGINNING',a:['#10281a','#2f6a3a','#07140c'],m:[
{n:'First Steps',w:[Ew('Rook',0,'Easy','brawler','#3dd6ff',{dm:.9})],i:'The Crimson Circle stole the Chi Scroll from your dojo, and the trail begins in the Whispering Forest. A lone thug guards the path.'},
{n:'Forest Path',w:[Ew('Vex',0,'Easy','kicker','#b0ff3d')],i:'Vex fights with fast kicks. Keep your distance and block when he winds up.'},
{n:'Bandit Camp',w:[Ew('Fen',0,'Easy','brawler','#ff9d3d'),Ew('Moss',0,'Normal','zoner','#7dffb0')],rw:'Yano character (Triple Gold Beam skill)',i:'Two bandits hold the camp. Moss fires from range, so close the gap fast.'},
{n:'Twin Blades',w:[Ew('Briar',2,'Normal','guard','#3dffa0'),Ew('Thorn',2,'Normal','rusher','#a8ff3d')],rw:'Ultimate attack',i:'Briar blocks everything, so break her guard with punches. Thorn rushes in right after.'},
{n:'Forest Guardian',boss:1,bp:5,w:[Ew('Forest Guardian',1,'Normal','brawler','#4aff6a',{dm:1.1,rd:.2,sh:40,ab:['rage']})],rw:'Jade character and 5 bonus stat points',i:'The ancient Forest Guardian blocks the way out. He hits like a mountain and grows furious when hurt.'}]},
{n:'SHADOW LANDS',a:['#140a24','#3a1a4a','#07030f'],m:[
{n:'Dusk Road',w:[Ew('Shade',0,'Hard','rusher','#c9a8ff',{ag:1.1})],i:'The Shadow Lands swallow the light. Enemies here move faster and never stop attacking.'},
{n:'Whispering Marsh',w:[Ew('Wraith',2,'Hard','kicker','#8a6aff',{ag:1.1,ab:['regen']})],i:'An elite wraith. Its shield slowly regenerates, so keep up the pressure.'},
{n:'Elite Ambush',w:[Ew('Stalker',2,'Hard','trickster','#a040ff',{ag:1.15,ab:['tp']}),Ew('Gloom',3,'Hard','zoner','#ff3d7a',{ag:1.1})],i:'The Stalker teleports behind you, and Gloom waits with flying scrolls.'},
{n:'Gate of Night',w:[Ew('Cinder',0,'Hard','brawler','#ff6a3d',{ag:1.15,ab:['rage']}),Ew('Veil',1,'Hard','guard','#6a6aff',{ag:1.1,rd:.1,ab:['regen']})],i:'Two elites guard the gate. Cinder rages when hurt, and Veil heals behind a wall of blocks.'},
{n:'Shadow Warrior',boss:1,bp:8,w:[Ew('Shadow Warrior',3,'Hard','trickster','#ff2a2a',{ag:1.2,dm:1.15,rd:.25,sh:60,ab:['tp','rage']})],rw:'Void character and 8 bonus stat points',i:'The Shadow Warrior hovers above the gate. He teleports, stops time, and fights with no mercy.'}]},
{n:'ANCIENT TEMPLE',a:['#2a2010','#8a6a2a','#120c04'],m:[
{n:'Temple Steps',w:[Ew('Sentinel',0,'Hard','guard','#d9b24a',{rd:.1})],i:'Ancient warriors guard the temple. Sentinels give no openings, so wait for them to attack, then counter.'},
{n:'Hall of Echoes',w:[Ew('Adept',0,'Hard','zoner','#ffd93d'),Ew('Mystic',2,'Hard','trickster','#7dffe0',{ab:['tp']})],i:'Mystics bend space and appear behind you. Adepts rain fire from afar.'},
{n:'Sanctum',w:[Ew('Elder',1,'Insane','kicker','#e0c070',{ab:['regen']}),Ew('Warden',0,'Insane','brawler','#ff9d3d',{ab:['rage']})],i:'The Elder heals through your damage, and the Warden turns savage when wounded.'},
{n:'Trial of Three',w:[Ew('Sentinel',0,'Insane','guard','#d9b24a',{rd:.1}),Ew('Adept',0,'Insane','zoner','#ffd93d'),Ew('Mystic',2,'Insane','trickster','#7dffe0',{ab:['tp']})],i:'Three trials, one after another. Manage your energy and health carefully.'},
{n:'Ancient Monk',boss:1,bp:12,w:[Ew('Ancient Monk',2,'Insane','guard','#ffe08a',{dm:1.2,rd:.3,sh:80,ab:['tp','regen','rage']})],rw:'Campaign complete and 12 bonus stat points',i:'The Ancient Monk guards the Chi Scroll. He blocks, teleports, heals, and strikes with a thousand years of skill.'}]}
];
const STG=WORLDS.flatMap((w,c)=>w.m.map(m=>Object.assign({c},m)));
const CH=WORLDS.map((w,i)=>'World '+(i+1)+': '+w.n);
const ARENAS=WORLDS.map(w=>w.a);
const W=()=>{const s=STG[camp.st];return s.w[camp.wv|0]||s.w[0]};
const SK=[['Ashura','#ff6a3d',0],['Yano','#ffd93d',3],['Jade','#3dff8a',5],['Void','#c9a8ff',10]];
const KU={dur:16,hf:7,ku:1};
const SKD=['Ashura, The Wandering Flame. Skill: Twin Red Flames, two fireballs fired at once. Ultimate: Azure Inferno, a giant blue fireball.','Yano, a 1700s miner who struck an ancient Gold in VunëërBjirk: Gol D Straktuhr, Void\'s half-brother and a timeline-eraser, now lives in his body. Skill: Triple Gold Beam, three beams of 10%. Ultimate: Straktuhr awakens for the rest of the match, and a golden boulder strikes every 3 seconds for 15%.','Jade, a stateless fallen prodigy: the village\'s first female Elite Ninja at 12, betrayed when her best friend was killed, now a wandering, ruthless anti-hero hunting the man who rose to lead her old village. Taijutsu master with teleportation. Skill: dashes 2 m, then a flurry. Ultimate: Shadow Step.','Thousand Age Scroll: the scroll strikes 5 times and never misses.'];
const END='The Ancient Monk bows, and the Chi Scroll returns to your hands. The Crimson Circle is broken, your master is safe, and the long road is finally over. Campaign complete!';
let mode='free',ARENA=ARENAS[0],fl=[],beams=[],al=1,hs=0,Y={P:0,E:0};
const camp={st:0,wv:0,xp:0,lv:1,pts:0,coins:0,s:{pow:0,vit:0,def:0,agi:0,eng:0},sk:0,best:0};
try{Object.assign(camp,JSON.parse(localStorage.getItem('sbCamp')||'{}'))}catch(e){}camp.s=Object.assign({pow:0,vit:0,def:0,agi:0,eng:0},camp.s);camp.wv=0;if(camp.st>=STG.length)camp.st=0;
const sv=()=>{try{localStorage.setItem('sbCamp',JSON.stringify(camp))}catch(e){}};
const need=l=>40+l*20,ultOn=()=>mode==='free'||camp.best>=4;
function ft(s,x,c){fl.push({s,x,y:G-120,t:20,c})}
function bl(a,b,k){if(!a)return b;if(typeof b==='number')return a+(b-a)*k;return b.map?b.map((v,i)=>bl(a[i],v,k)):Object.fromEntries(Object.entries(b).map(([n,v])=>[n,bl(a[n],v,k)]))}
function setup(){
 const c=mode==='camp',s=c?W():null;
 P.pw=c?1+.04*camp.s.pow:1;P.rd=c?Math.min(.5,.02*camp.s.def):0;P.ce=c?1+.05*camp.s.eng:1;P.ag=c?1+.03*camp.s.agi:1;P.sh=100+(c?5*camp.s.vit:0);
 E.pw=DIFF[c?s.d:diff].dmg*(c?s.dm:1);E.rd=c?s.rd:0;E.ce=1;E.ag=c?s.ag||1:1;E.ab=c?s.ab:null;E.sh=100+(c?s.sh||0:0);
 Y.P=0;Y.E=0;P.gt=Y.P;E.gt=Y.E;P.bn=E.bn=3;P.gb=E.gb=0;if(camp.sk>=SK.length)camp.sk=0;P.ch=camp.sk;E.ch=c?s.ch:Math.floor(Math.random()*4);P.c=SK[camp.sk][1];E.c=c?s.col:CL.B;E.nm=c?s.n:'CPU';
 const u=document.getElementById('ub');if(u)u.classList.toggle('lk',!ultOn());const cb=document.getElementById('cb');if(cb)cb.textContent=P.ch===2?'Kunai':'Combo';
}
const DIFF={Easy:{lo:10,hi:18,blk:.1,idle:.5,dmg:.8},Normal:{lo:6,hi:14,blk:.35,idle:.25,dmg:1},Hard:{lo:4,hi:9,blk:.6,idle:.12,dmg:1.1},Insane:{lo:2,hi:5,blk:.85,idle:.04,dmg:1.25}};
let diff='Normal',paused=false,P,E,pr=[],spark=null,shake=0,phase='ready',pt=0,rd=1,wP=0,wE=0,act='w',aiT=0,tk=0;
function reset(){P=mk(150,1,CL.A);E=mk(490,-1,CL.B);pr=[];pt=0;phase='fight';act='w';aiT=10;setup()}
