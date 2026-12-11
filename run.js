const load=require('./harness');
const script=(ch)=>{ // input script: per tick keys
 const seq=[];const add=(n,k)=>{for(let i=0;i<n;i++)seq.push(k)};
 add(40,{}); add(30,{r:1}); add(20,{}); add(1,{p:1});add(6,{});add(1,{p:1});add(6,{});add(1,{p:1});add(30,{});
 add(1,{k:1});add(10,{});add(1,{k:1});add(10,{});add(1,{k:1});add(10,{});add(1,{k:1});add(40,{});
 add(1,{u:1});add(14,{r:1});add(40,{});add(30,{b:1});add(20,{});add(1,{o:1});add(40,{});add(1,{f:1});add(70,{});
 add(60,{h:1});add(20,{});add(1,{x:1});add(200,{});add(40,{l:1});add(40,{});
 return seq};
function sim(file,ch){
 const g=load(file);
 g.run("mode='dummy';camp.sk="+ch+";wP=wE=0;rd=1;reset();paused=false;phase='fight';pt=100");
 const rec=[],pose=[];const seq=script(ch);
 for(const k of seq){
  g.run("for(const x in K)K[x]=0;Object.assign(K,"+JSON.stringify(k)+");tick()");
  rec.push(g.run("[P.x,P.y,P.hp,P.en,E.hp,E.x,P.st,E.st,P.t].join(',')"));
  pose.push(g.run("JSON.stringify(P.cp)"));
 }
 return {rec,pose,g};
}
module.exports={sim};
if(require.main===module){
 const orig='../history/snapshots/orig.html',nw='../game/takken.html';
 for(let ch=0;ch<4;ch++){
  const a=sim(orig,ch),b=sim(nw,ch);
  let same=a.rec.length===b.rec.length&&a.rec.every((x,i)=>x===b.rec[i]);
  // pose checks
  const flat=o=>Object.values(o).flatMap(v=>Array.isArray(v)?v:[v]);
  let bad=0,maxA=0,maxB=0,jumpsA=0,jumpsB=0;
  const stat=(arr)=>{let m=0,big=0;for(let i=1;i<arr.length;i++){const p=flat(JSON.parse(arr[i-1])),q=flat(JSON.parse(arr[i]));const dd=Math.max(...p.map((v,j)=>Math.abs(v-q[j])));m=Math.max(m,dd);if(dd>45)big++}return[m,big]};
  for(const s of b.pose){for(const v of flat(JSON.parse(s)))if(!Number.isFinite(v))bad++}
  const [mA,bA]=stat(a.pose),[mB,bB]=stat(b.pose);
  // stuck check: last 30 ticks idle
  const last=b.rec.slice(-30).map(x=>x.split(',')[6]);
  console.log('char',ch,'| gameplay identical:',same,'| non-finite poses:',bad,'| max per-tick joint jump orig/new:',mA.toFixed(1),mB.toFixed(1),'| jumps>45 orig/new:',bA,bB,'| ends idle:',last.every(x=>x==='idle'));
 }
}
