function pose(f,win){const Q=pose0(f,win),lv=f.ch===3?26:f.ch===1&&f.gt?24:0;
 if(lv&&f.st!=='ko'&&!f.rag){if(Q.dy>-lv+4)Q.dy=-lv+3*Math.sin(tk*.4);if(f.ch===3&&f.tf>0&&f.tf<=150)Q.ox=0;const at=f.st==='atk';if(!f.y&&!(at&&f.m==='k')){Q.l1=[6,0];Q.l2=[-4,0]}if(!at&&f.st!=='hit'&&f.st!=='stun'){Q.a1=[16,8];Q.a2=[-16,-8];Q.lean=3}}
 return Q}
function pose0(f,win){
 const d=f.d,bob=2*Math.sin(tk*.5),sw=Math.sin(f.x*.14)*9,s=sw*(f.st==='idle'?1:0);
 const ph=tk*.3+(f===E?1.6:0),Q={lean:8+2*Math.sin(ph),dy:5+3*Math.sin(ph*1.3),a1:[38+5*Math.sin(ph+1),138],a2:[12+5*Math.sin(ph+2),122],l1:[30+s+2*Math.sin(ph),10+s],l2:[-32-s-2*Math.sin(ph),-18-s],ox:0};
 {const mv=Math.abs(f.x-(f.px===undefined?f.x:f.px));Object.assign(Q,{lean:14+2*Math.sin(ph),dy:8+3*Math.sin(ph*1.3),a1:[50,148],a2:[28,155],l1:[45+s*.8,10+s*.8],l2:[-40-s*.8,-8-s*.8]});if(f.ch===2)Object.assign(Q,{lean:16+2*Math.sin(ph),dy:12.5+2*Math.sin(ph*1.3),a1:[90,90],a2:[35,150],l1:[55+s*.5,5],l2:[-40-s*.5,-40]});if(f.ch===1)Object.assign(Q,f.gt?{lean:8,dy:-24+3*Math.sin(ph*1.3),a1:[60,95],a2:[-35,120],l1:[10,0],l2:[-8,-4]}:{lean:6,dy:1+Math.sin(ph*1.3),a1:[22,-8],a2:[-5,10],l1:[10,5],l2:[-10,-5]});if(f.ch===3)Object.assign(Q,{lean:4,dy:-26+4*Math.sin(ph*1.3),a1:[55,100],a2:[-30,130],l1:[8,0],l2:[-6,-3]});if(f.st==='idle'&&!f.y&&mv>1){const rs=Math.sin(f.x*.2);Object.assign(Q,{lean:24,dy:7-3*Math.abs(rs),a1:[50-45*rs,125-30*rs],a2:[30+45*rs,135+30*rs],l1:[25+50*rs,-5+45*rs],l2:[-25-50*rs,-35-45*rs]});if(f.ch===2){Q.a1=[90,90];Q.a2=[35,150];Q.lean=16}}}
 if(f.st==='ko'){const q=Math.min(1,f.kt/8);Object.assign(Q,{lean:-88*q,dy:48*q,a1:[-80*q,-85*q],a2:[-60*q,-70*q],l1:[-70*q,-80*q],l2:[-80*q,-85*q],ox:-d*46*q});return Q}
 if(win){Q.a1=[170,176];Q.a2=[160,170];Q.lean=0;Q.dy=-3*Math.abs(Math.sin(tk*.4));return Q}
 if(f.st==='hit'){Object.assign(Q,{lean:-22,dy:0,a1:[-10,-50],a2:[-30,-70],l1:[15,-5],l2:[-35,-20]});return Q}
 if(f.st==='dn'){const q=Math.min(1,(f.dk|0)/6,f.t/16);Object.assign(Q,{lean:-88*q,dy:48*q,a1:[-80*q,-85*q],a2:[-60*q,-70*q],l1:[-70*q,-80*q],l2:[-80*q,-85*q],ox:-f.d*46*q});return Q}
 if(f.rag){Object.assign(Q,{lean:tk*38%360,dy:-10,a1:[130,150],a2:[-130,-150],l1:[90,-60],l2:[-90,60],ox:0});return Q}
 if(f.st==='stun'){Object.assign(Q,{lean:-10,dy:6,a1:[-15,-30],a2:[-25,-40],l1:[20,0],l2:[-25,-15],ox:f.su>tk?0:2*Math.sin(tk*1.5)});return Q}
 if(f.st==='rec'){Object.assign(Q,{lean:16,dy:8,a1:[20,60],a2:[10,50],l1:[30,10],l2:[-30,-15]});return Q}
 if(f.chi){Object.assign(Q,{lean:0,dy:14+bob,a1:[50,100],a2:[45,95],l1:[40,10],l2:[-40,-10]});return Q}
 if(f.blk){Object.assign(Q,{lean:8,dy:8,a1:[70,170],a2:[60,165],l1:[35,-10],l2:[-30,-30]});return Q}
 if(f.y>0){Q.l1=[45,-20];Q.l2=[-10,-45];Q.dy=0;{if(f.vy>0){Q.l1=[75,-25];Q.l2=[-25,-55];Q.a1=[110,170];Q.a2=[-40,-60]}else{Q.l1=[22,10];Q.l2=[-18,6];Q.a1=[45,160];Q.a2=[40,165]}}}
 if(f.lt>0&&!f.y){Q.dy=18;Q.lean=22;Q.l1=[70,-20];Q.l2=[-60,-10];Q.a1=[40,150];Q.a2=[25,150]}
 if(f.st==='atk'){
  const p=(f.dur-f.t)/f.dur,w=Math.sin(Math.PI*p);
  if(f.m==='p'){const v=f.v;
   if(v===0){const s=p<.5?0:1,u=Math.sin(Math.PI*((p*2)%1));Q.lean=5+14*u;if(s)Q.a2=[L(15,92,u),L(125,90,u)];else Q.a1=[L(40,92,u),L(140,90,u)];Q.ox=d*6*u}
   else if(v===1){Q.lean=26*w;Q.a1=[95,90];Q.a2=[85,85];Q.l1=[50,20];Q.l2=[-40,-30]}
   else{const u=p<.25?0:Math.sin(Math.PI*(p-.25)/.75);if(p<.25){Q.dy+=10;Q.lean=-5;Q.a1=[-20,-10]}else{Q.lean=-6*u;Q.dy-=10*u;Q.a1=[L(30,170,u),L(120,175,u)]}Q.ox=d*8*u}}
  else if(f.m==='k'){const v=f.v,ke=p<.35?0:Math.sin(Math.PI*(p-.35)/.65),kc=p<.35?Math.sin(Math.PI/2*p/.35):p>.85?1-(p-.85)/.15:1;
   if(v===0){Q.lean=5-14*ke;Q.l1=[L(25,L(70,82,ke),kc),L(5,L(10,88,ke),kc)];Q.a1=[L(40,-20,ke),L(140,-30,ke)];Q.ox=d*8*ke}
   else if(v===1){Q.lean=-10;Q.l1=[100,96];Q.l2=[35,-30];Q.a1=[60,100]}
   else if(v===2){Q.lean=-34*ke;Q.l2=[-4*ke-25*(1-ke),-2*ke-10*(1-ke)];Q.l1=[L(25,L(60,98,ke),kc),L(5,L(5,98,ke),kc)];Q.a1=[L(40,-30,ke),L(140,-40,ke)];Q.ox=d*4*ke}
   else{const u=Math.sin(Math.PI*Math.max(0,(p-.5)*2));if(p<.55){Q.fl=p>.15?1:0;Q.dy+=6;Q.lean=-6}else{Q.lean=-18*u;Q.l1=[L(25,108,u),L(5,100,u)];Q.ox=d*6*u}}}
  else if(f.m==='f'&&f.ch===2){const n=f.dur-f.t;if(n<=6){Q.lean=26;Q.a1=[95,90];Q.a2=[85,85];Q.l1=[50,20];Q.l2=[-40,-30]}else if(n<=40){const u=Math.sin(Math.PI*(((n-6)%5)/5));Q.lean=10+8*u;if(Math.floor((n-6)/5)%2)Q.a2=[L(15,92,u),L(125,90,u)];else Q.a1=[L(40,92,u),L(140,90,u)]}else{const u=Math.sin(Math.PI*(((n-41)%6)/6));Q.lean=-10*u;Q.l1=[L(25,100,u),L(5,92,u)]}}
  else if(f.m==='x'&&f.ch===0){const n=f.dur-f.t;if(n<110){Q.a1=[160+8*Math.sin(tk*.5),170];Q.a2=[150,160];Q.dy+=8*Math.sin(tk*.4);Q.lean=-6}else if(f.fl){Q.lean=40;Q.a1=[95,100];Q.a2=[90,95];Q.l1=[-40,-70];Q.l2=[-55,-80];Q.dy=0}else{Q.lean=12;Q.a1=[90,90];Q.a2=[88,88]}}
  else if(f.m==='x'&&f.ch===3){Q.a1=[160,170];Q.a2=[150,160];Q.dy-=6*w}
  else if(f.m==='x'&&f.ch===1){const n=f.dur-f.t;Q.lean=0;Q.a1=[45,60];Q.a2=[-45,-60];Q.l1=[10,0];Q.l2=[-8,-4];Q.dy=4*Math.sin(tk)-Math.min(24,Math.max(0,(n-15)*.8))}
  else if(f.m==='x'&&f.ch===2){const n=f.dur-f.t,sw=Math.max(0,1-Math.abs(n-34)/6)+Math.max(0,1-Math.abs(n-52)/6),k=Math.max(0,1-Math.abs(n-72)/6),sm=Math.max(0,1-Math.abs(n-108)/5);Q.lean=14*sw+6*sm-12*k;if(n<=60)Q.a1=n<14?[-150,-165]:[L(150,40,sw),L(160,45,sw)];else if(n<=88)Q.a1=[40,140];else Q.a1=[L(160,30,sm),L(170,35,sm)];Q.l1=[L(25,100,k),L(5,92,k)]}
  else if(f.m==='o'&&f.ch===2){Q.lean=6+8*w;Q.a1=[L(-30,95,w),L(-10,90,w)]}
  else if(f.m==='f'&&f.ch===3){Q.a1=[160,170];Q.a2=[150,160];Q.lean=-4;Q.dy-=4*w}
  else if(f.m==='o'){const s=Math.min(2,p*3|0),u=Math.sin(Math.PI*(p*3-s));
   if(s===0){Q.lean=5+14*u;Q.a1=[L(40,92,u),L(140,90,u)]}
   else if(s===1){Q.lean=5+14*u;Q.a1=[20,110];Q.a2=[L(15,92,u),L(125,90,u)]}
   else{Q.lean=5-22*u;Q.l1=[L(25,100,u),L(5,92,u)]}
   Q.ox=d*6*u}
  else if(p<.45){Q.dy+=14*w;Q.lean=-8;Q.a1=[-30,-10];Q.a2=[-40,-20]}
  else{Q.lean=12;Q.a1=[90,90];Q.a2=[88,88]}
 }
 if(f.st==='atk'&&(f.m==='p'||f.m==='o')){Q.l1=[52,12];Q.l2=[-46,-10];Q.dy+=3}
 return Q;
}
const V=(a,d)=>[d*Math.sin(a*R),Math.cos(a*R)];
function seg(x,y,g,l,d){const a=V(g[0],d),k=[x+a[0]*l,y+a[1]*l],b=V(g[1],d);X.beginPath();X.moveTo(x,y);X.lineTo(k[0],k[1]);X.lineTo(k[0]+b[0]*l,k[1]+b[1]*l);X.stroke();return[k[0]+b[0]*l,k[1]+b[1]*l]}
