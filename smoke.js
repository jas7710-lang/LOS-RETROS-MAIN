const load=require('./harness');
const keys=['l','r','u','p','k','f','b','o','h','x'];
let errs=0;
function go(label,setup,n){
 const g=load('../game/takken.html');
 try{
  g.run(setup);
  for(let i=0;i<n;i++){
   const k={};for(let j=0;j<2;j++)if(Math.random()<.5)k[keys[Math.random()*keys.length|0]]=1;
   g.run("for(const x in K)K[x]=0;Object.assign(K,"+JSON.stringify(k)+");if(phase==='dlg'||paused){if(story&&story._b&&story._b[0])story._b[0][1]();paused=false}tick();if(phase==='done'){wP=wE=0;rd=1;reset()}");
  }
  console.log(label,'ok, phase',g.run('phase'),'P.hp',g.run('P.hp|0'),'E.hp',g.run('(E.hp*10|0)/10'));
 }catch(e){errs++;console.log(label,'ERROR',e.message)}
}
for(const ch of[0,1,2,3])go('free fight ch'+ch,"mode='free';camp.sk="+ch+";wP=wE=0;rd=1;reset();paused=false;adm.god=1;adm.inf=1;K.x=0",1500);
go('campaign mission 5 (Guardian)',"mode='camp';camp.best=15;camp.st=4;camp.wv=0;ARENA=ARENAS[0];wP=wE=0;reset();phase='fight';pt=0;paused=false;adm.god=1;adm.inf=1",3500);
go('campaign mission 10 (Shadow Warrior)',"mode='camp';camp.best=15;camp.st=9;camp.wv=0;ARENA=ARENAS[1];wP=wE=0;reset();phase='fight';pt=0;paused=false;adm.god=1;adm.inf=1",4500);
go('campaign mission 3',"mode='camp';camp.best=15;camp.st=2;camp.wv=0;wP=wE=0;reset();paused=false;adm.god=1;adm.inf=1",1500);
console.log('errors:',errs);
// boss fights with the player actually damaging the boss (god mode off for survival checks skipped)
for(const [lbl,st,ar] of [['Guardian',4,0],['Shadow Warrior',9,1]]){
 const g=load('../game/takken.html');
 try{
  g.run("mode='camp';camp.best=15;camp.st="+st+";camp.wv=0;ARENA=ARENAS["+ar+"];wP=wE=0;reset();phase='fight';pt=0;paused=false;adm.god=1;adm.inf=1");
  let seen={};
  for(let i=0;i<9000;i++){
   g.run("for(const x in K)K[x]=0;K.p=(tk%7<3)?1:0;K.k=(tk%11<2)?1:0;K.r=(Math.abs(P.x-E.x)>90&&P.x<E.x)?1:0;K.l=(Math.abs(P.x-E.x)>90&&P.x>E.x)?1:0;if(paused){paused=false;story.hidden=true}tick();if(phase==='over'&&E.g&&!E.g.fin&&pt>5){}");
   const st2=g.run("E.g.s+'|p2='+(E.g.p2|0)+'|ph='+(E.g.ph|0)");seen[st2.split('|')[0]]=1;
   if(g.run("phase")==='done')break;
  }
  console.log(lbl,'fight ok; states seen:',Object.keys(seen).join(','),'| final phase',g.run('phase'),'E.hp',g.run('(E.hp*10|0)/10'));
 }catch(e){console.log(lbl,'ERROR',e.message)}
}
