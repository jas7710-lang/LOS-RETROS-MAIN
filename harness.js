const fs=require('fs');
function load(file){
 const s=fs.readFileSync(file,'utf8'),js=s.split('<script>')[1].split('</script>')[0];
 const el=()=>new Proxy(function(){},{get:(t,k)=>k==='dataset'?{}:k==='style'?{}:k==='classList'?{toggle(){},add(){},remove(){},contains(){return false}}:k===Symbol.toPrimitive?()=>0:el(),set:()=>true,apply:()=>el(),has:()=>false});
 const doc={getElementById:()=>el(),querySelectorAll:()=>[],addEventListener(){},querySelector:()=>null,hidden:false};
 const body=js+"\n;return {run:c=>eval(c)}";
 let seed=12345;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const M=Object.create(Math);M.random=rnd;
 const f=new Function('document','window','Math','requestAnimationFrame','performance','addEventListener','localStorage',body);
 return f(doc,{},M,()=>{},{now:()=>0},()=>{},undefined);
}
module.exports=load;
