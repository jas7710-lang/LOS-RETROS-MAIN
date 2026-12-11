const load=require('./harness');
const g=load('../game/takken.html');
g.run("mode='camp';camp.best=15;camp.st=9;camp.wv=0;ARENA=ARENAS[1];wP=wE=0;reset();phase='fight';pt=0;paused=false;camp.sk=0;globalThis.LG=[];{const o=hurt;hurt=function(t,dmg,dir,kb,sk){const b=P.hp+P.sh,pst=P.st,pb=P.blk,py=P.y;const r=o.apply(this,arguments);if(t===P)LG.push([tk,E.g.s,E.g.t,'blk'+pb,pst,py,(b-P.hp-P.sh).toFixed(1),dir,P.d].join(' '));return r}}");
for(let i=0;i<900;i++){
 const o=JSON.parse(g.run('JSON.stringify({d:Math.abs(P.x-E.x),px:P.x,ex:E.x,gs:E.g.s,gt:E.g.t})'));
 const inp={};
 const block=((o.gs==='cut'&&o.gt>=8)||(o.gs==='slash'&&o.gt>=16)||(o.gs==='phantom'&&o.gt>=38))&&o.d<200;
 if(block)inp.b=1;else if(o.d>85)inp[o.px<o.ex?'r':'l']=1;else if(i%24<3)inp.p=1;
 g.run('for(const x in K)K[x]=0;Object.assign(K,'+JSON.stringify(inp)+');tick()');
}
console.log(JSON.parse(g.run('JSON.stringify(LG)')).join('\n'));
