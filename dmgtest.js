const load=require('./harness');
function measure(file,ch){
 const g=load(file);
 g.run("mode='dummy';camp.sk="+ch+";wP=wE=0;rd=1;reset();paused=false;phase='fight';pt=100;globalThis.TOT=0;{const o=hurt;hurt=function(t,dmg,dir,kb,sk){const b=E.hp+E.sh;const r=o.apply(this,arguments);if(t===E)TOT+=(b-E.hp-E.sh);return r}}");
 const res={};
 for(const mv of ['p','k','o','f']){
  let sum=0,n=0;
  for(let rep=0;rep<12;rep++){
   g.run("P.x=200;E.x="+(mv==='f'?300:240)+";P.st='idle';E.st='idle';P.hp=100;P.en=100;P.cd=0;TOT=0;E.st='idle'");
   g.run("for(const x in K)K[x]=0;K."+mv+"=1;tick()");
   for(let i=0;i<110;i++){g.run("for(const x in K)K[x]=0;tick();E.x=E.x<0?0:E.x;"+(mv==='f'?"E.x=300;":"E.x=240;")+"P.x=200")}
   sum+=g.run("TOT");n++;
  }
  res[mv]=sum/n;
 }
 return res;
}
const names=['Ashura','Yano','Jade','Void'];
console.log('avg damage per use against the dummy (HP+shield lost)');
for(let ch=0;ch<4;ch++){
 const a=measure('../history/snapshots/before_dmg.html',ch),b=measure('../game/takken.html',ch);
 console.log(names[ch].padEnd(7),['p','k','o','f'].map(m=>({p:'punch',k:'kick',o:'combo',f:'skill'}[m])+' '+a[m].toFixed(1)+' -> '+b[m].toFixed(1)+' ('+(b[m]/a[m]*100|0)+'%)').join(' | '));
}
