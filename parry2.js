const load=require('./harness');
function rates(file,mv,bt,N){
 const g=load(file);
 g.run("mode='free';wP=wE=0;rd=1;reset();paused=false;phase='fight';pt=100");
 let par=0,blocked=0,full=0;let blockedDmg=[];
 for(let i=0;i<N;i++){
  g.run("P.hp=100;P.sh=100;P.st='idle';P.blk=1;P.bt="+bt+";P.d=1;P.y=0;E.st='atk';E.m='"+mv+"';E.d=-1;E.hp=100;E.sh=100;E.gd=0");
  const before=g.run("P.hp+P.sh");
  g.run("hurt(P,10,-1)");
  const loss=before-g.run("P.hp+P.sh"),eHit=g.run("E.st==='hit'");
  if(eHit&&loss===0)par++;else if(loss<=3){blocked++;blockedDmg.push(loss)}else full++;
 }
 return 'parried '+(par/N*100).toFixed(1)+'% | blocked(-80%) '+(blocked/N*100).toFixed(1)+'% (avg dmg '+(blockedDmg.reduce((a,b)=>a+b,0)/Math.max(1,blockedDmg.length)).toFixed(1)+' of 10) | full damage '+(full/N*100).toFixed(1)+'%';
}
const nw='../game/takken.html',old='../history/snapshots/before_parry2.html';
console.log('PUNCH, block raised just in time (parry window):');console.log('  before:',rates(old,'p',3,5000));console.log('  after :',rates(nw,'p',3,5000));
console.log('PUNCH, block held too early (outside window):');console.log('  after :',rates(nw,'p',12,5000));
console.log('KICK vs blocker:');console.log('  before:',rates(old,'k',3,5000));console.log('  after :',rates(nw,'k',3,5000));
console.log('SKILL/other attack vs blocker (sk flag):');
{const g=load(nw);g.run("mode='free';reset();paused=false;phase='fight';pt=100");let tot=0;for(let i=0;i<500;i++){g.run("P.hp=100;P.sh=100;P.st='idle';P.blk=1;P.bt=12;P.d=1;P.y=0;E.st='atk';E.m='f';E.d=-1");const b=g.run("P.hp+P.sh");g.run("hurt(P,10,-1,3,1)");tot+=b-g.run("P.hp+P.sh")}console.log('  avg damage taken from a blocked skill hit: '+(tot/500).toFixed(1)+' of 10')}
