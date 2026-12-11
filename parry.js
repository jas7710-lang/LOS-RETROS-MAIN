const load=require('./harness');
function rates(file,mv,N){
 const g=load(file);
 g.run("mode='free';wP=wE=0;rd=1;reset();paused=false;phase='fight';pt=100");
 let par=0,blocked=0,full=0,guard=0;
 for(let i=0;i<N;i++){
  g.run("P.hp=100;P.sh=100;P.st='idle';P.blk=1;P.bt=3;P.d=1;P.y=0;E.st='atk';E.m='"+mv+"';E.d=-1;E.hp=100;E.sh=100");
  const before=g.run("P.hp+P.sh");
  g.run("hurt(P,10,-1)");
  const loss=before-g.run("P.hp+P.sh"),eHit=g.run("E.st==='hit'");
  if(eHit&&loss===0)par++;else if(loss<=3)blocked++;else full++;
 }
 return {par:(par/N*100).toFixed(1)+'%',blocked:(blocked/N*100).toFixed(1)+'%',fullDamage:(full/N*100).toFixed(1)+'%'};
}
for(const [lbl,f] of [['BEFORE','../history/snapshots/before_combo.html'],['AFTER','../game/takken.html']]){
 console.log(lbl,'punch vs blocker:',JSON.stringify(rates(f,'p',4000)));
 console.log(lbl,'kick  vs blocker:',JSON.stringify(rates(f,'k',4000)));
}
// Jade skill
const load2=require('./harness');
const g=load2('../game/takken.html');
g.run("mode='dummy';camp.sk=2;wP=wE=0;rd=1;reset();paused=false;phase='fight';pt=100;globalThis.EV=[];{const o=hurt;hurt=function(t,dmg,dir,kb,sk){const r=o.apply(this,arguments);if(t===E)EV.push([tk,P.m,(P.dur-P.t)].join(':'));return r}}");
g.run("P.x=150;E.x=215;P.en=100");
g.run("for(const x in K)K[x]=0;K.f=1;tick()");
let x0=null,xs=[];
for(let i=0;i<110;i++){g.run("for(const x in K)K[x]=0;tick()");xs.push(g.run("[E.x|0,P.x|0,P.st,E.st].join('/')"))}
const ev=JSON.parse(g.run("JSON.stringify(EV)"));
console.log('Jade skill: hits on dummy =',ev.length,'(expected 10 punches + 1 kunai = 11)');
console.log('frames of hits:',ev.map(e=>e.split(':')[2]).join(','));
const lastPunchIdx=ev.length-2;
console.log('E.x/P.x track (every 6 ticks):',xs.filter((_,i)=>i%6===0).join('  '));
