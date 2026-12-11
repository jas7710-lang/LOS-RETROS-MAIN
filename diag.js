const {sim}=require('./run');
const flat=o=>Object.values(o).flatMap(v=>Array.isArray(v)?v:[v]);
for(const ch of [2,3]){
 const b=sim('../game/takken.html',ch);
 const out=[];
 for(let i=1;i<b.pose.length;i++){const p=flat(JSON.parse(b.pose[i-1])),q=flat(JSON.parse(b.pose[i]));const d=p.map((v,j)=>Math.abs(v-q[j]));const m=Math.max(...d);if(m>45)out.push(i+':'+b.rec[i].split(',').slice(6).join('/')+':'+m.toFixed(0)+'@'+d.indexOf(m))}
 console.log('char',ch,out.join('  '))
}
