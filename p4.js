function fig(f,win,ga=1){
 const fx=f.px===undefined?f.x:L(f.px,f.x,al),fy=f.py===undefined?f.y:L(f.py,f.y,al),Q=f.pp&&f.cp?bl(f.pp,f.cp,al):(f.cp||pose(f,win)),d=Q.fl>.5?-f.d:f.d,hx=fx+Q.ox,hy=G-56-fy+Q.dy,tv=[d*Math.sin(Q.lean*R),-Math.cos(Q.lean*R)],sx=hx+tv[0]*38,sy=hy+tv[1]*38;
 X.strokeStyle=X.fillStyle=f.tf>0?'#150000':f.ch===0?'#1c0d0a':f.ch===1?'#0c0a06':f.ch===2?'#050c08':f.ch===3?'#0a0204':f.c;X.shadowColor=f.ch===1&&!f.gt&&!(f.tf>0)?'#fff0c0':f.ch===3?'#ff2a2a':f.ch<3&&!(f.tf>0)?f.c:'#f00';X.shadowBlur=f.tf>0?16:f.ch===0?9:f.ch===1?(f.gt?14:7):f.ch===2?12:f.ch===3?10:0;X.lineWidth=f.ch===1?(f.gt?11:7.5):f.ch===2?5:6;X.lineCap=X.lineJoin='round';
 X.globalAlpha=.65*ga;const be=seg(sx,sy,Q.a2,20,d),bf=seg(hx,hy,Q.l2,28,d);X.globalAlpha=ga;
 X.beginPath();X.moveTo(hx,hy);X.lineTo(sx,sy);X.stroke();const fe=seg(hx,hy,Q.l1,28,d),he=seg(sx,sy,Q.a1,20,d);
 if(f.st==='atk'&&f.m!=='f'&&f.m!=='x'){for(const[e,r]of[[he,16],[fe,18]]){const g=X.createRadialGradient(e[0],e[1],1,e[0],e[1],r);g.addColorStop(0,'#fff6c0');g.addColorStop(.4,f.c);g.addColorStop(1,'#0000');X.fillStyle=g;X.beginPath();X.arc(e[0],e[1],r,0,7);X.fill();if(f.ch===2){X.save();X.strokeStyle='#8affc8';X.globalAlpha=.6;X.lineWidth=3;X.beginPath();X.moveTo(e[0]-d*34,e[1]+14);X.quadraticCurveTo(e[0]-d*10,e[1]-16,e[0]+d*6,e[1]-2);X.stroke();X.restore()}}X.fillStyle=X.strokeStyle}
 {for(const e of[he,be]){if(f.ch===2&&e===he&&f.st!=='atk'){X.lineWidth=4;X.beginPath();X.moveTo(e[0],e[1]-6);X.lineTo(e[0]+d,e[1]+6);X.stroke()}else{X.beginPath();X.arc(e[0],e[1],f.ch===1?8:5.5,0,7);X.fill();if(f.ch===1){X.strokeStyle='#5a5a5a';X.lineWidth=1.2;X.beginPath();X.moveTo(e[0]-5,e[1]-2);X.lineTo(e[0]+5,e[1]-2);X.moveTo(e[0]-5,e[1]+2);X.lineTo(e[0]+5,e[1]+2);X.stroke()}}}}
 if(f.ch===0){for(const e of[he,be]){X.shadowBlur=0;for(let i=0;i<3;i++){const o=(i-1)*3.5,h=11+6*Math.sin(tk*.6+i*1.7+e[0]),sw=2.5*Math.sin(tk*.45+i);X.fillStyle=f.c;X.beginPath();X.moveTo(e[0]+o-3,e[1]);X.lineTo(e[0]+o+sw,e[1]-h);X.lineTo(e[0]+o+3,e[1]);X.fill();X.fillStyle='#ffe08a';X.beginPath();X.moveTo(e[0]+o-1.5,e[1]);X.lineTo(e[0]+o+sw,e[1]-h*.6);X.lineTo(e[0]+o+1.5,e[1]);X.fill()}}X.fillStyle=X.strokeStyle}
 if(f.ch===0&&!(f.tf>0)){X.shadowBlur=0;X.strokeStyle='#e0301f';X.lineWidth=5;X.beginPath();X.moveTo(hx-d*3,hy-8);X.lineTo(hx+d*3,hy-8);X.moveTo(hx,hy-8);X.lineTo(hx-d*(16+4*Math.sin(tk*.6)),hy+6+2*Math.sin(tk*.5));X.stroke()}
 X.beginPath();X.arc(hx+tv[0]*52,hy+tv[1]*52,f.ch===1?(f.gt?13:12):11,0,7);X.fill();
 if(f.ch===0&&!(f.tf>0)){const cx=hx+tv[0]*52,cy=hy+tv[1]*52-8;X.shadowBlur=0;for(let i=0;i<5;i++){const o=(i-2)*5,h=15+8*Math.sin(tk*.55+i*1.7)+(i===2?9:0),sw=3*Math.sin(tk*.4+i);X.fillStyle=f.c;X.beginPath();X.moveTo(cx+o-4,cy+2);X.lineTo(cx+o+sw,cy-h);X.lineTo(cx+o+4,cy+2);X.fill();X.fillStyle='#ffe08a';X.beginPath();X.moveTo(cx+o-2,cy+2);X.lineTo(cx+o+sw,cy-h*.6);X.lineTo(cx+o+2,cy+2);X.fill()}}
 if(f.ch===3){const sw=Math.sin(tk*.3),nx=hx+tv[0]*43,ny=hy+tv[1]*43;X.shadowBlur=0;
 X.fillStyle='#0a0204';X.beginPath();X.moveTo(sx-9,sy+2);X.lineTo(sx+9,sy+2);X.lineTo(hx+d*18,hy+26);X.lineTo(hx+d*9,hy+36+2*sw);X.lineTo(hx+d*1,hy+27);X.lineTo(hx-d*6,hy+40+3*sw);X.lineTo(hx-d*13,hy+28);X.lineTo(hx-d*20,hy+36);X.lineTo(hx-9,hy-4);X.closePath();X.fill();
 X.strokeStyle='#ff2a2a';X.lineWidth=1.2;X.globalAlpha=.7;X.beginPath();X.moveTo(hx+d*18,hy+26);X.lineTo(hx+d*9,hy+36+2*sw);X.lineTo(hx+d*1,hy+27);X.lineTo(hx-d*6,hy+40+3*sw);X.lineTo(hx-d*13,hy+28);X.lineTo(hx-d*20,hy+36);X.stroke();X.globalAlpha=1;
 rb([[nx-d*2,ny-2],[nx+d*6,ny+2],[nx+d*2,ny+8],[nx-d*8,ny+5],[nx-d*16,ny+10+3*sw],[nx-d*28,ny+18+5*sw],[nx-d*40,ny+16+6*sw]],8)}
 if(f.ch===2){const cx=hx+tv[0]*52,cy=hy+tv[1]*52,sw=Math.sin(tk*.35);X.shadowBlur=0;
 X.fillStyle='#16251c';X.beginPath();X.arc(cx,cy+3,9,0,Math.PI);X.fill();
 X.strokeStyle='#050c08';X.lineWidth=5;X.beginPath();X.moveTo(cx-d*6,cy-6);X.bezierCurveTo(cx-d*20,cy-18,cx-d*34-4*sw,cy-4,cx-d*(30+5*sw),cy+18+4*sw);X.stroke();
 X.fillStyle='#3dffa0';X.beginPath();X.arc(cx-d*7,cy-7,3.2,0,7);X.fill();
 X.strokeStyle='#3dffa0';X.lineWidth=4;X.beginPath();X.moveTo(hx-d*3,hy-8);X.lineTo(hx+d*3,hy-8);X.moveTo(hx,hy-8);X.lineTo(hx-d*(10+3*sw),hy+8);X.moveTo(hx,hy-8);X.lineTo(hx-d*(6-2*sw),hy+12);X.stroke()}
 if(f.ch===2){const cx=hx+tv[0]*52,cy=hy+tv[1]*52,sw=Math.sin(tk*.35),nx=hx+tv[0]*43,ny=hy+tv[1]*43;
 X.strokeStyle='#050c08';X.lineWidth=3;X.beginPath();X.moveTo(cx-d*9,cy-2);X.quadraticCurveTo(cx-d*14,cy+10,cx-d*11,cy+22);X.moveTo(cx+d*8,cy-3);X.quadraticCurveTo(cx+d*13,cy+8,cx+d*9,cy+17);X.stroke();
 X.lineWidth=4;X.beginPath();X.moveTo(cx-d*6,cy-8);X.bezierCurveTo(cx-d*24,cy-26,cx-d*44-5*sw,cy-10,cx-d*(40+6*sw),cy+26+5*sw);X.stroke();
 X.fillStyle='#142018';X.fillRect(nx-6,ny-3,12,6);X.strokeStyle='#3dffa0';X.lineWidth=1.5;X.beginPath();X.moveTo(nx-6,ny+3);X.lineTo(nx+6,ny+3);X.stroke();
 X.strokeStyle='#0f2a1c';X.lineWidth=4;X.beginPath();X.moveTo(nx,ny);X.quadraticCurveTo(nx-d*14,ny+2+3*sw,nx-d*(24+4*sw),ny+12+4*sw);X.stroke();
 X.strokeStyle='#3dffa0';X.lineWidth=1.5;for(const e of[he,be,fe,bf]){X.beginPath();X.arc(e[0],e[1],4.5,0,7);X.stroke()}
 X.fillStyle='#050c08';X.beginPath();X.moveTo(hx-5,hy-8);X.lineTo(hx+d*17,hy+24);X.lineTo(hx-d*9,hy+26);X.closePath();X.fill();X.strokeStyle='#3dffa0';X.beginPath();X.moveTo(hx+d*17,hy+24);X.lineTo(hx-d*9,hy+26);X.stroke()}
 if(f.ch===2){if(f.sw){const dx=he[0]-sx,dy=he[1]-sy,l=Math.hypot(dx,dy)||1;blade(he[0],he[1],he[0]+dx/l*38,he[1]+dy/l*38)}else{X.save();X.strokeStyle='#1a1a1f';X.lineWidth=4;X.beginPath();X.moveTo(sx-d*11,sy-23);X.lineTo(sx-d*8,sy-14);X.stroke();X.restore();blade(sx-d*8,sy-14,hx-d*15,hy+12)}}
 if(f.ch===1){const cx=hx+tv[0]*52,cy=hy+tv[1]*52,sw=Math.sin(tk*.35),G1=f.gt,ck=(x0,y0,x1,y1)=>{X.moveTo(x0,y0);for(let i=1;i<=4;i++){const t=i/4;X.lineTo(x0+(x1-x0)*t+(i%2?3:-3),y0+(y1-y0)*t+(i%2?-2:2))}};
 X.shadowBlur=0;X.strokeStyle='#0c0a06';X.lineWidth=G1?14:9;X.beginPath();X.moveTo(sx-(G1?13:9),sy+3);X.lineTo(sx+(G1?13:9),sy+3);X.stroke();
 const gl=X.createRadialGradient(cx+d*5,cy-2,1,cx+d*5,cy-2,G1?14:10);gl.addColorStop(0,G1?'#fff':'#ffe27a');gl.addColorStop(1,'#0000');X.fillStyle=gl;X.beginPath();X.arc(cx+d*5,cy-2,G1?14:10,0,7);X.fill();
 X.fillStyle=G1?'#fff':'#ffd21a';X.beginPath();X.moveTo(cx,cy+1);X.lineTo(cx+d*10,cy-3);X.lineTo(cx+d*9,cy+2);X.closePath();X.fill();
 if(G1){X.fillStyle='#fff';for(let i=0;i<5;i++){const tx=cx+d*(i*2.4-1);X.beginPath();X.moveTo(tx-1.2,cy+7);X.lineTo(tx,cy+10.5);X.lineTo(tx+1.2,cy+7);X.fill()}
  X.strokeStyle='#ffd21a';X.lineWidth=1.8;X.beginPath();ck(sx,sy,he[0],he[1]);ck(sx,sy,be[0],be[1]);ck(hx,hy,fe[0],fe[1]);ck(hx,hy,bf[0],bf[1]);X.stroke();
  X.fillStyle='#0c0a06';for(const e of[he,be]){X.beginPath();X.moveTo(e[0]-4,e[1]+2);X.lineTo(e[0]-d*5,e[1]-12);X.lineTo(e[0]+4,e[1]-3);X.fill();X.beginPath();X.moveTo(e[0]-9,e[1]+8);X.lineTo(e[0]-d*12,e[1]-3);X.lineTo(e[0]-1,e[1]+4);X.fill()}
  X.strokeStyle='#ffd21a';X.lineWidth=5;X.beginPath();X.moveTo(hx-d*5,hy-8);X.lineTo(hx+d*5,hy-8);X.moveTo(hx,hy-8);X.lineTo(hx-d*(14+4*sw),hy+8+2*sw);X.stroke()}}
 if(f.ch===1&&f.gt){const cx=hx+tv[0]*52,cy=hy+tv[1]*52-8;X.shadowBlur=0;X.fillStyle='#0c0a06';for(let i=0;i<7;i++){const o=(i-3)*3.8,h=12+(i%2?8:2)+(i===3?6:0);X.beginPath();X.moveTo(cx+o-3,cy+4);X.lineTo(cx+o*1.6,cy-h);X.lineTo(cx+o+3,cy+4);X.fill()}X.strokeStyle='#ffd21a';X.lineWidth=2;X.beginPath();for(let i=0;i<4;i++){const t0=.15+i*.2,px=hx+(sx-hx)*t0,py=hy+(sy-hy)*t0;X.moveTo(px-5,py);X.lineTo(px+1,py-4);X.lineTo(px+6,py+1)}X.stroke()}
 X.shadowBlur=0;X.fillStyle=f.tf>0?'#f22':f.ch===1?(f.gt?'#fff':'#ffd21a'):f.ch===2?'#e8fff2':f.ch===3?'#ff3030':f.ch===0?'#ffe14a':'#111';X.fillRect(hx+tv[0]*52+d*3,hy+tv[1]*52-4,f.tf>0||f.ch<4?9:5,f.tf>0||f.ch>0&&f.ch<4?3:2);
 if(ga===1){X.fillStyle='#0006';X.beginPath();X.ellipse(fx,G+4,Math.max(8,22-fy/6),5,0,0,7);X.fill()}
}
