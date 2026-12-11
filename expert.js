const load=require('./harness');
function fight(file,skill,seedSkip,st){
 const g=load(file);
 for(let i=0;i<seedSkip;i++)g.run("Math.random()");
 g.run("mode='camp';camp.best=15;camp.st="+st+";camp.wv=0;ARENA=ARENAS[1];wP=wE=0;reset();phase='fight';pt=0;paused=false;camp.sk=0");
 g.run("globalThis.LG=[];{const o=hurt;hurt=function(t,dmg,dir,kb,sk){const b=P.hp+P.sh,pst=P.st,pb=P.blk,py=P.y|0;const r=o.apply(this,arguments);if(t===P)LG.push([tk,E.g.s+(E.g.p2?'2':'1'),E.g.t,'blk'+pb,pst,'y'+py,(b-P.hp-P.sh).toFixed(1),'sk'+(sk?1:0)].join(' '));return r}}");const memo={};const react=(k)=>{if(memo[k]===undefined)memo[k]=Math.random()<skill;return memo[k]};
 let ticks=0,chiT=0;
 for(;ticks<12000;ticks++){
  const s=JSON.parse(g.run(`(()=>{const gg=E.g,dist=Math.abs(P.x-E.x);let jump=0,block=0,toSafe=null,wave=0;
   for(const q of swa){if(q.k==='w'&&Math.abs(q.x-P.x)<130&&((q.vx>0)===(P.x>q.x)))jump=1;if(q.k==='sb'&&!q.o&&Math.abs(q.x-P.x)<140)jump=1}
   for(const q of sws)if(q.t>=7&&q.t<=9&&Math.abs(q.x-P.x)<58)jump=1;for(const q of swa)if(q.k==='sb'&&!q.o&&Math.abs(q.x-P.x)<220)block=1;
   if(gg.s==='rblade'&&((gg.t>=14&&gg.t<26)||(gg.t>=30&&gg.t<42)))jump=1;
   if((gg.s==='cut'&&gg.t>=13||gg.s==='slash'&&gg.t>=19||gg.s==='phantom'&&gg.t>=41)&&dist<210)block=1;
   for(const c of swc)if(c.dv&&Math.abs(c.x-P.x)<100)block=1;
   if(gg.s==='perf'&&gg.safe.length){toSafe=gg.safe.reduce((a,b)=>Math.abs(a-P.x)<Math.abs(b-P.x)?a:b)}
   return JSON.stringify({jump,block,toSafe,dist,gs:gg.s,gt:gg.t,ex:gg.ex|0,cd:gg.cd,en:P.en,hp:P.hp,sh:P.sh,y:P.y,px:P.x,ex2:E.x,mg:gg.mgs|0,q:gg.q?1:0,st:P.st,vine:0})})()`));
  const inp={};
  const toward=s.px<s.ex2?'r':'l',away=s.px<s.ex2?'l':'r';
  if(s.mg){/* wait out merger */}
  else if(s.toSafe!==null&&react('safe'+Math.floor(ticks/200))){if(Math.abs(s.px-s.toSafe)>18)inp[s.px<s.toSafe?'r':'l']=1}
  else if(s.jump&&react('j'+Math.floor(ticks/25))&&s.y===0)inp.u=1;
  else if(s.block&&react('b'+Math.floor(ticks/40)))inp.b=1;
  else if(s.gs==='drain'&&s.dist<290&&react('d'+Math.floor(ticks/100))){inp[away]=1}
  else if(s.gs==='perf'){}
  else if(s.gs==='souls'){inp.b=1}
  else{
   const free=s.ex>0||s.gs==='stag'||(s.gs==='idle'&&s.cd>22&&!s.q);
   if(s.gs==='idle'&&s.cd<=22&&s.dist<220)inp.b=1;
   else if(free){
    if(s.en>=70&&s.dist<170)inp.x=1;
    else if(s.dist>88)inp[toward]=1;
    else{const m=ticks%22;if(m<3)inp.p=1;else if(m>=9&&m<11)inp.k=1}}
   else if(s.dist<130)inp[away]=1;
   else if(s.hp<55&&s.dist>200&&s.cd>40&&s.gs==='idle')inp.h=1;
  }
  g.run("for(const x in K)K[x]=0;Object.assign(K,"+JSON.stringify(inp)+");if(paused){paused=false;story.hidden=true}tick()");
  if(g.run("phase")==='done'||g.run("phase==='over'&&P.hp<=0"))break;
 }
 globalThis.TRACE=JSON.parse(g.run('JSON.stringify(LG)'));return {ticks,win:g.run("E.hp<=0&&P.hp>0")?1:0,lost:g.run("P.hp<=0")?1:0,php:g.run("P.hp|0"),p2:g.run("E.g.p2|0")};
}
module.exports={fight};
if(require.main===module){
 const file=process.argv[2];
 for(const skill of [.6,.8,.95,1]){
  const rs=[];for(let i=0;i<12;i++)rs.push(fight(file,skill,i*7+1,9));
  const w=rs.filter(r=>r.win).length,l=rs.filter(r=>r.lost).length;
  console.log('expert skill',skill,'| wins',w+'/12 | losses',l,'| reached phase 2',rs.filter(r=>r.p2).length,'| avg win time (s)',(rs.filter(r=>r.win).reduce((a,r)=>a+r.ticks,0)/Math.max(1,w)/30)|0,'| avg HP left on win',(rs.filter(r=>r.win).reduce((a,r)=>a+r.php,0)/Math.max(1,w))|0);
 }
}
