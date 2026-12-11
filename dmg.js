const load=require('./harness');
const {fight}=require('./bot');
// monkeypatch: run fights while collecting per-ability damage via instrumented hurt
const fs=require('fs');
function run(file,skill,n){
 const tot={};let cnt=0;
 for(let i=0;i<n;i++){
  const g=load(file);
  for(let j=0;j<i*7+1;j++)g.run("Math.random()");
  g.run("window.__log={};{const o=hurt;hurt=function(t,dmg,dir,kb,sk){if(t===P&&mode==='camp'&&E.g)__log[E.g.s+(E.g.p2?'2':'1')]=(__log[E.g.s+(E.g.p2?'2':'1')]||0)+dmg;return o.apply(this,arguments)}}");
 }
}
