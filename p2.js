function hurt(t,dmg,dir,kb=9,sk){
 if(t.hp<=0)return;
 const a=t===P?E:P,b0=t.blk&&t.d===-dir&&t.y===0,pi=b0&&!sk&&a.st==='atk'&&a.m==='p'&&Math.random()<.6,bk=b0&&!pi,par=bk&&!sk&&(t.bt|0)<=6&&Math.random()<.4,cr=!bk&&!sk&&Math.random()<.12;if(pi)ft('GUARD BREAK',t.x,'#fa5');
 dmg=Math.max(1,Math.round(dmg*(a.pw||1)*(1-(t.rd||0)-(t.ch===1&&t.gt?.12:0))*(cr?1.6:1)*(a.ch===0?1.1:1)*(t.ch===3&&t.tf>0?1.2:1)));
 let sh=dmg>=14?7:3,col='#fff3a0';
 if(par){dmg=0;a.st='hit';a.t=16;a.kb=-dir*8;a.blk=0;a.chi=0;a.buf='';sh=2;col='#7df';ft('PARRY!',t.x,'#7df');sfx('pr')}
 else if(bk){dmg=Math.ceil(dmg*.2);t.kb=dir*4;t.x+=dir*4;sh=2;sfx('b')}
 else{t.st='hit';t.t=cr?13:9;t.kb=dir*(cr?kb+6:kb);t.blk=0;t.chi=0;t.buf='';if(cr){sh=9;col='#ffd93d';ft('CRIT!',t.x,'#ffd93d');sfx('c')}else if(kb>9||dmg>=14)sfx('x')}
 const ab=Math.min(t.sh,dmg);t.sh-=ab;t.hp=Math.max(0,t.hp-(dmg-ab));spark={x:t.x,y:G-84-t.y,t:3,c:col,big:cr};shake=Math.max(shake,sh);hs=Math.max(hs,cr||dmg>=14?4:par?3:2);if(t.st==='hit'&&t.su>tk){t.st='stun';t.t=t.su-tk}
 if(!par&&!bk&&a.st==='atk'&&(a.m==='p'||a.m==='k')){a.en=Math.min(100,a.en+6);ft('+6',a.x,'#b68cff')}
 if(t.hp===0){t.st='ko';t.kt=0;t.y=0;t.vy=0;phase='over';pt=0;if(t===P)wE++;else wP++}
}
function startAtk(f,k){
 if(f.cd>0||f.en<COST[k]||(k==='x'&&f===P&&!ultOn())||(k==='x'&&f.ch===1&&f.gt))return false;
 f.en-=COST[k];f.st='atk';f.m=k;if(VAR[k]){f.v=f.ct[k]>0?(f.cv[k]+1)%VAR[k].length:0;f.cv[k]=f.v;f.dur=VAR[k][f.v].dur}else f.dur=(k==='f'&&SK2[f.ch]||k==='x'&&UL[f.ch]||k==='o'&&f.ch===2&&KU||A[k]).dur;f.t=f.dur;f.cd=k==='f'||k==='x'?40:2;f.chi=0;f.blk=0;return true;
}
function upd(f,i,o){
 if(f.tf>0)f.tf--;if(f.lt>0)f.lt--;f.cd=Math.max(0,f.cd-1);f.ct.p=Math.max(0,f.ct.p-1);f.ct.k=Math.max(0,f.ct.k-1);
 if(f.st==='ko'){f.kt++;return}
 f.d=o.x>f.x?1:o.x<f.x?-1:f.d;
 if(f.sv){f.x+=f.sv;f.sv*=.85;if(Math.abs(f.sv)<.5)f.sv=0}
 if(f.hv){f.y+=(f.hv-f.y)*.25;f.vy=0}
 if(f.y>0||f.vy){f.y+=f.vy;f.vy-=2.4;if(f.y<=0){if(f.vy<-6)f.lt=5;f.y=0;f.vy=0;f.rag=0;if(f.smash){f.smash=0;shake=Math.max(shake,12);hs=Math.max(hs,5);spark={x:f.x,y:G-20,t:3,c:'#6dffb0',big:1};beams.push({x:f.x,y:G-14,s:1,t:8,c:'#3dffa0'});ft('SMASH!',f.x,'#3dffa0');sfx('x');if(f.hp>0){f.st='dn';f.t=60;f.dk=0;f.sv=0;f.hv=0}}if(f.drop){f.drop=0;hurt(f,6,-f.d,2)}}}
 if(f.st==='hit'){f.t--;f.x+=f.kb;f.kb*=.7;if(f.t<=0)f.st='idle'}
 else if(f.st==='rec'||f.st==='stun'||f.st==='dn'){f.t--;f.dk=(f.dk|0)+1;if(f.t<=0){f.st='idle';f.hv=0}}
 else if(f.st==='atk'){
  f.t--;const n=f.dur-f.t,a=VAR[f.m]?VAR[f.m][f.v]:(f.m==='f'&&SK2[f.ch])||(f.m==='x'&&UL[f.ch])||(f.m==='o'&&f.ch===2&&KU)||A[f.m];
  if((f.m==='f'&&!SK2[f.ch])||(f.m==='x'&&!UL[f.ch])){if(f.m==='x'&&f.ch===0&&n===1&&o.st!=='ko'){o.st='stun';o.t=a.dur;o.su=tk+a.dur;o.blk=0;o.chi=0;ft('AZURE INFERNO',f.x,'#6ab0ff')}if(f.m==='x'&&f.ch===0){if(n===a.hf){f.fl=1;sfx('u',f===P?1:.7)}if(f.fl&&o.st!=='ko'){f.y=Math.min(46,f.y+6);if(f.y>=46)f.x+=f.d*30;f.vy=0;if(Math.abs(o.x-f.x)<84){f.fl=0;f.vy=-4;f.t=14;hurt(o,60,f.d,18,1);spark={x:o.x,y:G-80-o.y,t:3,c:'#6ab0ff',big:1};beams.push({x:o.x,y:G-14,r:1,t:14,c:'#3d8bff'});shake=Math.max(shake,14);hs=Math.max(hs,6);ft('CRASH!',o.x,'#6ab0ff');sfx('x')}}}else if(n===a.hf||n===a.hf2){for(const dy of(f.m==='f'?[12,-12]:[0]))pr.push({x:f.x+f.d*34,y:f.y+dy,d:f.d,o:f,u:f.m==='x',col:f.m==='x'?(f.ch===0?'#3d8bff':'#e8d8ff'):'#ff3a1a'});if(f.m==='f')ft('TWIN RED FLAMES',f.x,'#ff6a3d');sfx(f.m==='x'?'u':'f',f===P?1:.7);if(f.m==='x')shake=10}}
  else if(a.jx){
   const hit=(dm,sv,vy,sm)=>{if(o.st==='ko')return;hurt(o,dm,f.d,2,1);if(o.st==='hit'){o.st='stun';o.t=Math.max(10,o.su-tk)}o.sv=sv*f.d;if(vy){o.vy=vy;if(vy>0)o.y=1}if(sm)o.smash=1};
   if(n===1&&o.st!=='ko'){o.st='stun';o.t=135;o.su=tk+135;o.blk=0;o.chi=0;o.sv=0;ft('SHADOW STEP',f.x,'#3dffa0')}
   if(n===8)f.sw=1;if(n===14){beams.push({x:f.x,y:G-80-f.y,r:1,t:14,c:'#a040ff'});f.x=Math.min(610,Math.max(30,o.x+f.d*46));beams.push({x:f.x,y:G-80,r:1,t:14,c:'#a040ff'});ft('BEHIND YOU',f.x,'#c8a0ff')}if(n===60)f.sw=0;
   if(n===34||n===52)hit(5,0,0,0);
   if(n===72){hit(20,0,0,0);o.hv=170;ft('LAUNCH',o.x,'#fff')}
   if(n===92){beams.push({x:f.x,y:G-80-f.y,r:1,t:14,c:'#3dffa0'});f.x=o.x;beams.push({x:f.x,y:G-80-o.y,r:1,t:14,c:'#3dffa0'});ft('TELEPORT',f.x,'#fff')}
   if(n>=92&&n<108){f.y=o.y+55;f.vy=0}
   if(n===108){o.hv=0;hit(30,0,-40,1);f.vy=-10}}
  else if(a.yt){if(n===1){ft('GOL D STRAKTUHR',f.x,'#ffd21a');if(o.st!=='ko'){o.st='stun';o.t=90;o.su=tk+90;o.blk=0;o.chi=0}}if(n===60){Y[f===P?'P':'E']=1;f.gt=1;f.bn=3;f.gb=0;shake=Math.max(shake,8);sfx('u',f===P?1:.7)}}
  else if(a.vo){if(n===1&&o.st!=='ko'){o.st='stun';o.t=150;o.su=tk+150;o.blk=0;o.chi=0;ft('TIME STOP',f.x,'#f33')}if(n===1)f.tf=300;if(n===75){shake=Math.max(shake,8);sfx('u',f===P?1:.7);ft('ANCIENT FORM',f.x,'#f33')}}
  else if(a.gold){if(n===6&&o.st!=='ko'){o.st='stun';o.t=64;o.blk=0;o.chi=0;o.hv=70;ft('LIFT!',o.x,'#d8c8ff')}
   if(n>=16&&n<=46&&(n-16)%6===0&&o.st!=='ko'){beams.push({x:f.x+f.d*28,y:G-86-f.y,x2:o.x,y2:G-84-o.y,t:6,c:'#d8c8ff'});sfx('f',f===P?1:.7);shake=Math.max(shake,5);hurt(o,10,f.d,2,1);if(o.st==='hit'){o.st='stun';o.t=64-(n-6)}}
   if(n===52)o.hv=0}
  else if(a.jd){
   if(n===1&&o.st!=='ko'){o.st='stun';o.t=150;o.blk=0;o.chi=0}
   const hit=(dm,sv,rg)=>{if(o.st==='ko')return;hurt(o,dm,f.d,2,1);if(o.st==='hit'){o.st='stun';o.t=Math.max(10,150-n)}o.sv=sv*f.d;if(rg){o.vy=15;o.y=1;o.rag=1}};
   if(n===12)hit(15,26);
   if(n===34||n===64){beams.push({x:f.x,y:G-80,s:1,t:6,c:f.c});f.x=Math.min(610,Math.max(30,o.x+f.d*50));beams.push({x:f.x,y:G-80,s:1,t:6,c:f.c});ft('TELEPORT',f.x,'#fff')}
   if(n===46)hit(15,26);
   if(n===76)hit(30,52,1)}
  else if(a.ku){if(n===a.hf||n===a.hf+3||n===a.hf+6){pr.push({x:f.x+f.d*26,y:f.y+(n-a.hf-3)*3,d:f.d,o:f,ku:1,dm:8});sfx('p',f===P?1:.7)}}
  else if(a.laser){if(n===a.hf||n===a.hf+7||n===a.hf+14){beams.push({x:f.x+f.d*28,y:G-86-f.y+(n-a.hf-7)*1.5,d:f.d,t:8,c:f.c});sfx('f',f===P?1:.7);shake=Math.max(shake,4);if(o.st!=='ko'&&(o.x-f.x)*f.d>0&&Math.abs(o.y-f.y)<60)hurt(o,10,f.d,3,1)}}
  else if(a.sc){if(n===1)ft('THOUSAND AGE!',f.x,'#c9a8ff');if(a.sc.includes(n)&&o.st!=='ko'){hurt(o,6,f.d,2,1);beams.push({x:o.x,y:G-80-o.y,s:1,t:6,c:'#c9a8ff'});sfx('x',.6)}}
  else if(a.hits){if(a.dash&&n<=5&&!(f.ch===3&&f.tf>0))f.x+=f.d*(a.ds||14);if(a.chase&&n>6&&Math.abs(o.x-f.x)>45)f.x+=f.d*5;if(a.jump&&!(f.ch===3&&f.tf>0)){f.y=n>=a.dur?0:52*Math.sin(Math.PI*n/a.dur);f.x+=f.d*3}
   for(const h of a.hits)if(n===h[0]&&(sfx(f.m==='f'?(n>40?'k':'p'):f.m==='k'||(f.m==='o'&&h[3]>3)?'k':'p',f===P?1:.7),1)&&o.st!=='ko'&&Math.abs(o.x-f.x)<h[2]*(f.tf>0&&f.tf<=150?10:1)&&Math.abs(o.y-f.y)<55){hurt(o,f.tf>0&&f.tf<=150&&f.m!=='f'?12:h[1],f.d,h[3],f.m==='f');if(f.tf>0&&f.tf<=150)beams.push({x:f.x+f.d*20,y:G-86-f.y,x2:o.x,y2:G-84-o.y,t:5,c:'#ff2020'});if(h[4]&&o.st==='hit'){o.st='stun';o.t=h[4]}if(h[5]&&o.st==='stun'){o.vy=14;o.y=1}if(a.up&&o.st==='hit'){o.vy=20;o.y=1;o.t=18;o.drop=1}}
   if(f.m==='o'&&f.ch!==3&&Math.abs(o.x-f.x)>40)f.x+=f.d*4;
  }
  else if(n===a.hf&&o.st!=='ko'&&Math.abs(o.x-f.x)<a.reach&&Math.abs(o.y-f.y)<55)hurt(o,a.dmg,f.d);
  for(const k of['p','k','o','f','x'])if(i[k]&&!f.pv[k])f.buf=k;
  if(f.t<=0){f.st='idle';if(f.m==='o')f.cd=12;if(f.ct[f.m]!==undefined)f.ct[f.m]=20;const q=f.buf;f.buf='';if((f.m==='f'||f.m==='x')&&!(f.m==='x'&&f.ch===3)){f.st='rec';f.t=f.m==='x'?20:10}else if(q)startAtk(f,q)}
 }else{
  f.d=o.x>f.x?1:-1;
  f.chi=i.h&&f.y===0?1:0;
  f.blk=!f.chi&&i.b&&f.y===0?1:0;f.bt=f.blk?(f.bt|0)+1:0;
  if(f.chi){f.en=Math.min(100,f.en+10/30*(f.ce||1));f.hp=Math.min(100,f.hp+5/30);if(tk%8===0)sfx('h',f===P?1:.5,260+f.en*4)}
  else if(!f.blk)f.x+=(i.r-i.l)*5*(f.ag||1);
  if(i.u&&f.y===0&&!f.blk&&!f.chi)f.vy=16;
  for(const k of['p','k','o','f','x'])if(i[k]&&startAtk(f,k))break;
 }
 f.pv=Object.assign({},i);f.x=Math.min(610,Math.max(30,f.x));
}
function styleAct(dist,r){const s=mode==='camp'?W().sty:'';
 if(s==='zoner'){if(dist<140)return r<.6?'ret':'o';if(r<.5)return'f';if(r<.8)return'o'}
 if(s==='kicker'&&dist<120)return r<.6?'k':'p';
 if(s==='brawler'&&dist<110)return r<.5?'p':r<.7?'o':'k';
 if(s==='rusher'&&dist>=110)return'adv';
 if(s==='guard'&&dist<110&&P.st==='atk')return r<.8?'b':null;
 if(s==='trickster'&&r<.25)return'j';
 return null}
function ai(){
 const dx=P.x-E.x,dist=Math.abs(dx),adv=dx>0?'r':'l',ret=dx>0?'l':'r',i={l:0,r:0,u:0,p:0,k:0,f:0,b:0,o:0,h:0};
 if(act==='chi'&&(dist<70||E.en>=70))aiT=0;
 if(--aiT<=0){
  const D=DIFF[mode==='camp'?W().d:diff],r=Math.random(),sa=styleAct(dist,r);aiT=D.lo+Math.random()*(D.hi-D.lo)|0;
  if(E.en>=70&&r<.6&&dist>120)act='x';else if(E.en<30&&dist>60&&Math.random()<.4+(30-E.en)/60){act='chi';aiT=20+Math.random()*30|0}
  else if(sa)act=sa;
  else if(dist>220)act=r<.5?'adv':r<.75?'f':'w';
  else if(dist>90)act=r<.65?'adv':r<.75?'f':r<.85?'j':'w';
  else if(P.st==='atk'&&Math.random()<D.blk)act='b';
  else if(Math.random()<D.idle)act='w';
  else{const q=Math.random();act=q<.25?'o':q<.5?'p':q<.75?'k':q<.9?'b':'ret'}
 }
 if(act==='adv')i[adv]=1;else if(act==='ret')i[ret]=1;else if(act==='b')i.b=1;else if(act==='chi')i.h=1;
 else if(act==='j'){i.u=1;i[adv]=1}else if(act==='p'||act==='k'||act==='f'||act==='o'||act==='x'){i[act]=1;act='w'}
 return i;
}
function tick(){
 if(paused)return;
 if(hs>0){hs--;for(const f of[P,E]){f.pp=f.cp;f.px=f.x;f.py=f.y}return}
 tk++;if(shake)shake--;if(spark&&--spark.t<=0)spark=null;fl.forEach(o=>{o.y-=1.5;o.t--});fl=fl.filter(o=>o.t>0);beams.forEach(b=>b.t--);beams=beams.filter(b=>b.t>0);
 if(phase==='ready'||phase==='done')return;
 pt++;const z={l:0,r:0,u:0,p:0,k:0,f:0,b:0,o:0,h:0},live=phase==='fight'&&pt>30;
 for(const f of[P,E]){f.px=f.x;f.py=f.y;f.pp=f.cp}
 upd(P,live?K:z,E);upd(E,live?ai():z,P);
 for(const p of pr.slice()){
  if(!((P.tf>150&&p.o===E)||(E.tf>150&&p.o===P)))p.x+=p.d*(p.u?22:p.ku?20:14);const t=p.o===P?E:P;
  if(Math.abs(p.x-t.x)<(p.u?260:22)&&(p.u||t.y<45)&&t.st!=='ko'&&phase==='fight'){hurt(t,p.u?60:p.dm||15,p.d,p.u?16:p.ku?4:9,p.ku?0:1);pr.splice(pr.indexOf(p),1)}
  else if(p.x<-20||p.x>660)pr.splice(pr.indexOf(p),1);
 }
 if(P.st!=='ko'&&E.st!=='ko'&&Math.abs(P.x-E.x)<34&&P.y===0&&E.y===0){const s=P.x<E.x?1:-1;P.x-=s*3;E.x+=s*3}
 {const ov=phase==='over';P.cp=bl(P.cp,pose(P,ov&&E.hp===0),.55);E.cp=bl(E.cp,pose(E,ov&&P.hp===0),.55)}
 for(const f of[P,E]){if(f.st==='atk'&&(f.m==='k'||f.m==='x'||(f.m==='p'&&f.v===1))){(f.tr=f.tr||[]).push({x:f.x,y:f.y,d:f.d,cp:f.cp});if(f.tr.length>3)f.tr.shift()}else if(f.tr&&f.tr.length)f.tr.shift()}
 for(const f of[P,E])if(f.gt&&f.st!=='ko'&&phase==='fight'&&pt>30){f.gb=(f.gb|0)+1;if(f.gb>=90){f.gb=0;f.bn=2;f.br=25;const a=tk*.12+2*2.09;pr.push({x:f.x+Math.cos(a)*58,y:f.y-Math.sin(a)*18,d:f.d,o:f,bo:1});sfx('x',f===P?1:.7);ft('GOLD BOULDER',f.x,'#ffd21a')}if(f.br>0&&--f.br===0)f.bn=3}
 if(mode==='camp'&&STG[camp.st].boss&&E.hp<40&&E.hp>0&&!E.rg){E.rg=1;E.pw*=1.25;ft('ENRAGED!',E.x,'#f55')}
 if(mode==='camp'&&phase==='fight'&&pt>30&&E.st!=='ko'&&E.ab){if(E.ab.includes('regen')&&E.sh<100)E.sh=Math.min(100,E.sh+.05);if(E.ab.includes('rage')&&E.hp<50&&!E.rgg){E.rgg=1;E.pw*=1.3;ft('RAGE!',E.x,'#f55')}if(E.ab.includes('tp')&&pt%150===0&&Math.abs(E.x-P.x)>100&&E.st==='idle'){beams.push({x:E.x,y:G-80,r:1,t:14,c:'#a040ff'});E.x=Math.min(610,Math.max(30,P.x+(E.x>P.x?-55:55)));beams.push({x:E.x,y:G-80,r:1,t:14,c:'#a040ff'})}}
 if(phase==='over'&&pt>70){if(mode==='camp'){if(P.hp<=0){wP=0;wE=2;phase='done';done()}else if((camp.wv|0)<STG[camp.st].w.length-1)nextWave();else{wP=2;wE=0;phase='done';done()}}else if(wP>=2||wE>=2){phase='done'}else{rd++;reset()}}
}
