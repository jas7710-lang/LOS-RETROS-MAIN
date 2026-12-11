const load=require('./harness');
function fight(file,skill,seedSkip,st){
 const g=load(file);
 for(let i=0;i<seedSkip;i++)g.run("Math.random()");
 g.run("mode='camp';camp.best=15;camp.st="+st+";camp.wv=0;ARENA=ARENAS[1];wP=wE=0;reset();phase='fight';pt=0;paused=false;camp.sk=0");
 g.run("globalThis.__log={};{const o=hurt;hurt=function(t,dmg,dir,kb,sk){const b=P.hp+P.sh;const r=o.apply(this,arguments);if(t===P&&E.g&&E.g.s){const k=E.g.s+(E.g.p2?'2':'1');__log[k]=(__log[k]||0)+(b-P.hp-P.sh)}return r}}");const memo={};
 let react=(key)=>{if(memo[key]===undefined)memo[key]=Math.random()<skill;return memo[key]};
 let ticks=0;
 for(;ticks<9000;ticks++){
  const K=g.run(`(()=>{
   const o={},gg=E.g,dist=Math.abs(P.x-E.x),dir=E.x>P.x?1:-1;
   const k=(x)=>o[x]=1;
   let evade=0,block=0,jump=0,toSafe=null;
   for(const q of swa){if(q.k==='w'&&Math.abs(q.x-P.x)<120&&((q.vx>0)===(P.x>q.x)))jump=1;if(q.k==='sb'&&!q.o&&Math.abs(q.x-P.x)<130)jump=1}
   for(const q of sws)if(q.t>=4&&q.t<12&&Math.abs(q.x-P.x)<55)jump=1;
   if(gg.s==='rblade'&&gg.t>=12&&gg.t<26)jump=1;
   if(gg.s==='rblade'&&gg.t>=30&&gg.t<42)jump=1;
   if((gg.s==='cut'&&gg.t>=8||gg.s==='slash'&&gg.t>=16||gg.s==='phantom'&&gg.t>=38)&&dist<200)block=1;
   for(const c of swc)if(c.dv&&Math.abs(c.x-P.x)<90)block=1;
   if(gg.s==='perf'&&gg.t>60&&gg.t<112&&gg.safe.length){toSafe=gg.safe.reduce((a,b)=>Math.abs(a-P.x)<Math.abs(b-P.x)?a:b)}
   return JSON.stringify({jump,block,toSafe,dist,dir,gs:gg.s,gt:gg.t,ex:gg.ex|0,cd:gg.cd,en:P.en,y:P.y,px:P.x,ex2:E.x,p2:gg.p2|0,mg:gg.mgs|0})})()`);
  const s=JSON.parse(K);const inp={};
  const key=(n)=>s.gs+':'+n;
  if(s.toSafe!==null&&react('safe'+Math.floor(ticks/200))){if(Math.abs(s.px-s.toSafe)>20)inp[s.px<s.toSafe?'r':'l']=1}
  else if(s.jump&&react('j'+Math.floor(ticks/25))&&s.y===0)inp.u=1;
  else if(s.block&&react('b'+Math.floor(ticks/40)))inp.b=1;
  else if(s.gs==='perf'||s.mg){/* wait */}
  else{
   const safe=(s.gs==='idle'&&s.cd>12)||s.gs==='stag'||s.gs==='drain'||s.ex>0;
   if(!safe&&s.dist<150){inp[s.px<s.ex2?'l':'r']=1}
   else if(s.dist>85)inp[s.px<s.ex2?'r':'l']=1;
   else if(safe&&s.en>=70&&s.dist<200){inp.x=1}
   else if(safe){const m=ticks%24;if(m<3)inp.p=1;else if(m>=12&&m<14)inp.k=1;if(s.en>=70&&ticks%60===0)inp.x=1}
  }
  g.run("for(const x in K)K[x]=0;Object.assign(K,"+JSON.stringify(inp)+");if(paused){paused=false;story.hidden=true}tick()");
  const ph=g.run("phase");
  if(ph==='done'||g.run("phase==='over'&&(P.hp<=0)"))break;
 }
 const LOG=JSON.parse(g.run('JSON.stringify(__log)'));return {LOG,ticks,win:g.run("E.hp<=0&&P.hp>0")?1:0,php:g.run("P.hp|0"),psh:g.run("P.sh|0"),ehp:g.run("(E.hp*10|0)/10"),p2:g.run("E.g.p2|0"),lost:g.run("P.hp<=0")?1:0};
}
module.exports={fight};
if(require.main===module){
 const file=process.argv[2];
 for(const skill of [.5,.75,.9,.97]){
  const rs=[];for(let i=0;i<14;i++)rs.push(fight(file,skill,i*7+1,9));
  const w=rs.filter(r=>r.win).length,l=rs.filter(r=>r.lost).length;
  const avgT=(rs.filter(r=>r.win).reduce((a,r)=>a+r.ticks,0)/Math.max(1,w)/30)|0;
  const reach2=rs.filter(r=>r.p2).length;
  const avgHp=(rs.filter(r=>r.win).reduce((a,r)=>a+r.php,0)/Math.max(1,w))|0;
  const agg={};rs.forEach(r=>{for(const k in r.LOG)agg[k]=(agg[k]||0)+r.LOG[k]/14});console.log('  dmg/fight by ability:',Object.entries(agg).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+':'+(v|0)).join(' '));console.log('skill',skill,'| bot wins',w+'/14','| losses',l,'| reached phase 2',reach2,'| avg win time(s)',avgT,'| avg HP left on win',avgHp,'| timeouts',14-w-l);
 }
}
