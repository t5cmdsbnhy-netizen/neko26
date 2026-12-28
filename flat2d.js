// 2D表示：絵本のような絵で描くねこ
window.Cat2D=WEAR=>{
'use strict';
const LINE='#33232a';
/* ---------- ねこの絵 ---------- */
function shp(g,f,fill,lw=3){g.beginPath();f();if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=LINE;g.stroke()}}
const el=(g,x,y,a,b,r=0)=>g.ellipse(x,y,a,b,r,0,7);
function clipPat(g,path,fill,draw){g.beginPath();path();g.fillStyle=fill;g.fill();g.save();g.clip();draw();g.restore();g.beginPath();path();g.lineWidth=3;g.strokeStyle=LINE;g.stroke()}
function strokes(g,c,w,arr){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(const a of arr){g.moveTo(a[0],a[1]);g.quadraticCurveTo(a[2],a[3],a[4],a[5])}g.stroke()}
function tail(g,b,x,y,x1,y1,x2,y2){if(b.T&&b.T<.6){x2=x+(x2-x)*b.T;y2=y+(y2-y)*b.T;x1=x+(x1-x)*b.T;y1=y+(y1-y)*b.T}const c=b.van?b.dark2:b.pat=='point'||b.pat=='calico'?b.dark:b.base,w=b.fur?20:13;for(const[k,q]of[[LINE,w+6],[c,w]]){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x1,y1,x2,y2);g.lineWidth=q;g.strokeStyle=k;g.stroke()}
 if(b.pat=='tabby'||b.pat=='tux'){g.beginPath();g.moveTo(x2,y2);g.lineTo(x2+.1,y2);g.lineWidth=w;g.strokeStyle=b.pat=='tux'?'#fff':b.dark;g.stroke()}}
function leg(g,b,x,y,a,len=28,w=15){g.save();g.translate(x,y);g.rotate(a);shp(g,()=>g.roundRect(-w/2,0,w,len,7),b.leg||b.belly||b.base);g.restore()}
function shade(g,x,y,w,h){g.fillStyle='#33206018';g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill()}
function head(g,b,x,y,k,o){
 g.save();g.translate(x,y);g.rotate(o.tilt||0);g.scale(k,k);
 const ear=b.pat=='point'?b.dark:null;
 if(b.fur)for(const s of[-1,1])shp(g,()=>{g.moveTo(s*30,-20);g.lineTo(s*62,-2);g.lineTo(s*52,6);g.lineTo(s*62,20);g.lineTo(s*46,22);g.lineTo(s*44,38);g.lineTo(s*10,34)},b.base);
 if(!b.fold)for(const s of[-1,1]){const c=ear||(b.pat=='calico'?(s<0?b.dark2:b.dark):b.base);shp(g,()=>{g.moveTo(s*10,-30);g.quadraticCurveTo(s*26,-64,s*36,-64);g.quadraticCurveTo(s*48,-46,s*46,-8)},c);shp(g,()=>{g.moveTo(s*21,-34);g.quadraticCurveTo(s*31,-54,s*35,-54);g.quadraticCurveTo(s*41,-42,s*40,-22)},'#f5a9a4',0)}
 const hp=()=>{g.moveTo(0,-38);g.bezierCurveTo(32,-40,52,-18,50,6);g.bezierCurveTo(48,30,24,37,0,37);g.bezierCurveTo(-24,37,-48,30,-50,6);g.bezierCurveTo(-52,-18,-32,-40,0,-38);g.closePath()};
 clipPat(g,hp,b.base,()=>{
  if(b.pat=='calico'){g.fillStyle=b.dark2;g.beginPath();el(g,-32,-24,27,25,.4);g.fill();g.fillStyle=b.dark;g.beginPath();el(g,33,-24,24,27,-.4);g.fill()}
  if(b.pat=='point'){const r=g.createRadialGradient(0,12,6,0,12,40);r.addColorStop(0,b.dark);r.addColorStop(.55,b.dark+'cc');r.addColorStop(1,b.dark+'00');g.fillStyle=r;g.fillRect(-50,-40,100,80)}
  if(b.pat=='tux'){g.fillStyle='#fff';g.beginPath();g.moveTo(0,-26);g.quadraticCurveTo(8,0,36,18);g.lineTo(40,40);g.lineTo(-40,40);g.lineTo(-36,18);g.quadraticCurveTo(-8,0,0,-26);g.fill()}
  if(b.pat=='tortie'){for(const[x,y,q]of[[-24,-20,13],[14,-28,10],[34,4,12],[-8,8,8],[-38,14,9],[20,26,10]]){g.fillStyle=b.dark2;g.beginPath();el(g,x,y,q,q*.7,x);g.fill()}}
  if(b.van){g.fillStyle=b.dark2;g.beginPath();el(g,-26,-32,20,13,-.3);g.fill();g.beginPath();el(g,26,-32,20,13,.3);g.fill()}
  if(b.pat=='tabby'||b.pat=='spot'){strokes(g,b.dark,6,[[0,-42,0,-30,0,-20],[-13,-42,-12,-32,-10,-25],[13,-42,12,-32,10,-25],[-54,2,-46,4,-37,3],[54,2,46,4,37,3],[-52,16,-44,17,-36,14],[52,16,44,17,36,14]]);g.fillStyle=b.belly;g.beginPath();el(g,0,24,22,17);g.fill()}
  if(b.wh&&b.pat!='tux'){g.fillStyle='#fff';g.beginPath();el(g,0,24,24,19);g.fill()}
  shade(g,0,48,60,20)});
 if(b.fold)for(const s of[-1,1])shp(g,()=>{g.moveTo(s*13,-36);g.quadraticCurveTo(s*30,-50,s*42,-36);g.quadraticCurveTo(s*49,-26,s*44,-14);g.quadraticCurveTo(s*26,-18,s*13,-36)},b.base);
 const e=o.eyes||'open',dk=b.base=='#4b4854'||b.pat=='tux',big=o.baby?1.14:1;
 for(const s of[-1,1]){g.save();g.translate(s*21,3);
  if(e=='open'||e=='half'){g.scale(big,big*(e=='half'?.5:1));shp(g,()=>el(g,0,0,10.5,12),b.eye,2.6);g.fillStyle='#1d1420';g.beginPath();el(g,(o.lx||0)*2.5,0,o.baby||o.wide?6.6:4.4,9.6);g.fill();g.fillStyle='#fff';g.beginPath();el(g,-3,-4.5,3,3.4);el(g,3.4,4,1.5,1.7);g.fill()}
  else{g.strokeStyle=dk&&b.pat!='tux'?'#fff3d8':dk?'#fff3d8':LINE;g.lineWidth=3.4;g.beginPath();if(e=='happy')g.arc(0,5,8.5,Math.PI*1.1,Math.PI*1.9);else g.arc(0,-4,8.5,Math.PI*.1,Math.PI*.9);g.stroke()}
  g.restore()}
 g.fillStyle='#f2808055';g.beginPath();el(g,-34,17,7.5,5);g.fill();g.beginPath();el(g,34,17,7.5,5);g.fill();
 const mc=b.base=='#4b4854'||b.pat=='point'?'#f7e3d2':LINE;
 g.fillStyle=b.pat=='point'?'#3c2a2c':'#ef8a8a';g.beginPath();g.moveTo(-5,13);g.quadraticCurveTo(0,11,5,13);g.quadraticCurveTo(3,18,0,19);g.quadraticCurveTo(-3,18,-5,13);g.fill();
 if(o.open){shp(g,()=>{g.moveTo(-7,22);g.quadraticCurveTo(0,20,7,22);g.quadraticCurveTo(5,33,0,33);g.quadraticCurveTo(-5,33,-7,22)},'#d8504f',2.2)}
 else{g.strokeStyle=mc;g.lineWidth=2.4;g.beginPath();g.moveTo(-10,21);g.quadraticCurveTo(-5,28,0,20);g.quadraticCurveTo(5,28,10,21);g.stroke()}
 g.strokeStyle=dk?'#ffffffaa':'#33232a88';g.lineWidth=1.6;g.beginPath();for(const s of[-1,1])for(const d of[0,8]){g.moveTo(s*38,14+d);g.lineTo(s*63,10+d*1.6)}g.stroke();
 const h=o.wh;
 if(h=='rib'||h=='ribb'){for(const s of[-1,1])shp(g,()=>{g.moveTo(30,-40);g.quadraticCurveTo(30+s*20,-60,30+s*22,-40);g.quadraticCurveTo(30+s*20,-24,30,-40)},WEAR[h].c,2.6);shp(g,()=>el(g,30,-40,5.5,6),h=='rib'?'#ffd1e0':'#dff2ff',2.6)}
 if(h=='hat'){shp(g,()=>el(g,0,-38,54,12),'#f3d27a');shp(g,()=>{g.moveTo(-28,-40);g.bezierCurveTo(-28,-76,28,-76,28,-40);g.quadraticCurveTo(0,-32,-28,-40)},'#f3d27a');shp(g,()=>{g.moveTo(-28,-41);g.quadraticCurveTo(0,-33,28,-41);g.lineTo(28,-50);g.quadraticCurveTo(0,-42,-28,-50);g.closePath()},'#e8432f',2)}
 if(h=='crown')shp(g,()=>{g.moveTo(-20,-36);g.lineTo(-25,-62);g.lineTo(-10,-50);g.lineTo(0,-68);g.lineTo(10,-50);g.lineTo(25,-62);g.lineTo(20,-36);g.quadraticCurveTo(0,-30,-20,-36)},'#ffd23d');
 hat2(g,h);face2(g,o.wf);g.restore()}
/* 第25版で足した着せかえ */
const star2=(g,x,y,r,q=.45)=>{for(let i=0;i<=10;i++){const a=i/10*6.283-1.571,e=i%2?r*q:r;i?g.lineTo(x+Math.cos(a)*e,y+Math.sin(a)*e):g.moveTo(x+Math.cos(a)*e,y+Math.sin(a)*e)}},heart2=(g,x,y,r)=>{g.moveTo(x,y+r);g.bezierCurveTo(x-r*1.5,y,x-r*.9,y-r*1.05,x,y-r*.42);g.bezierCurveTo(x+r*.9,y-r*1.05,x+r*1.5,y,x,y+r)},flo=(g,x,y,r,c,c2)=>{for(let i=0;i<5;i++){const a=i/5*6.283-1.57;shp(g,()=>el(g,x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.52,r*.52),c,1.6)}shp(g,()=>el(g,x,y,r*.38,r*.38),c2,1.4)};
const poly=(g,p)=>{p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath()},dome=(g,w,y,h)=>{g.moveTo(-w,y);g.bezierCurveTo(-w,y-h*1.3,w,y-h*1.3,w,y);g.quadraticCurveTo(0,y+7,-w,y)};
function hat2(g,h){const c=WEAR[h]&&WEAR[h].c;
 if(h=='flw')for(let i=0;i<7;i++){const x=(i-3)*13;flo(g,x,-36+x*x*.008,9,['#ff8fb0','#fffaf0','#ffd23d','#a98be0'][i%4],i%4==2?'#e8732f':'#ffd23d')}
 else if(h=='ber'){shp(g,()=>el(g,6,-44,36,14,-.12),c);shp(g,()=>el(g,8,-59,3,4),c,2)}
 else if(h=='cap'){shp(g,()=>dome(g,30,-34,34),c);shp(g,()=>el(g,0,-34,33,7),'#e8432f');g.fillStyle='#fff';g.beginPath();star2(g,0,-49,8);g.fill()}
 else if(h=='knt'){shp(g,()=>dome(g,33,-34,40),c);shp(g,()=>g.roundRect(-36,-41,72,14,7),'#fff7e6');shp(g,()=>el(g,0,-74,9,9),'#fff7e6')}
 else if(h=='sil'){shp(g,()=>g.roundRect(-24,-84,48,46,4),c);g.fillStyle='#c0392b';g.fillRect(-22.5,-50,45,8);shp(g,()=>el(g,0,-38,42,7),c)}
 else if(h=='wit'){shp(g,()=>{g.moveTo(-28,-40);g.quadraticCurveTo(-10,-66,2,-94);g.quadraticCurveTo(16,-98,24,-84);g.quadraticCurveTo(14,-86,14,-74);g.quadraticCurveTo(18,-56,28,-40);g.closePath()},c);g.fillStyle='#ffb52e';g.fillRect(-24,-50,48,9);shp(g,()=>el(g,0,-38,52,9),c)}
 else if(h=='san'){shp(g,()=>{g.moveTo(-32,-36);g.bezierCurveTo(-28,-78,16,-92,46,-58);g.quadraticCurveTo(34,-60,32,-36);g.closePath()},c);shp(g,()=>g.roundRect(-37,-43,74,14,7),'#fff');shp(g,()=>el(g,47,-54,8,8),'#fff')}
 else if(h=='par'){shp(g,()=>poly(g,[[-20,-36],[0,-88],[20,-36]]),c);g.strokeStyle='#e8432f';g.lineWidth=4;g.beginPath();g.moveTo(-13,-53);g.lineTo(13,-53);g.stroke();g.strokeStyle='#2f9fd8';g.beginPath();g.moveTo(-7,-68);g.lineTo(7,-68);g.stroke();shp(g,()=>el(g,0,-90,7,7),'#ff7d9c')}
 else if(h=='chf'){shp(g,()=>{g.moveTo(-26,-54);g.bezierCurveTo(-52,-62,-34,-92,-14,-82);g.bezierCurveTo(-6,-98,14,-96,16,-82);g.bezierCurveTo(38,-90,50,-62,26,-54);g.closePath()},c);shp(g,()=>g.roundRect(-26,-58,52,24,4),c)}
 else if(h=='usa'){for(const s of[-1,1]){shp(g,()=>el(g,s*15,-66,10,31,s*.16),c);g.fillStyle='#ffb3c6';g.beginPath();el(g,s*15,-65,5,23,s*.16);g.fill()}g.strokeStyle='#ff8fb0';g.lineWidth=5;g.beginPath();g.moveTo(-38,-26);g.quadraticCurveTo(0,-52,38,-26);g.stroke()}
 else if(h=='hac'){for(let i=0;i<10;i++){const x=(i-4.5)*10.2;shp(g,()=>el(g,x,-26+x*x*-.002,7.5,6,.7),i%2?'#fffdf6':'#2f5fb0',2)}shp(g,()=>poly(g,[[26,-30],[44,-48],[40,-28]]),'#fffdf6',2)}
 else if(h=='lef'){shp(g,()=>{g.moveTo(-24,-40);g.quadraticCurveTo(-2,-66,26,-48);g.quadraticCurveTo(4,-30,-24,-40)},c);g.beginPath();g.moveTo(-32,-37);g.quadraticCurveTo(-4,-46,22,-48);g.strokeStyle='#3f7d2f';g.lineWidth=2.4;g.stroke()}
 else if(h=='mik'){shp(g,()=>el(g,0,-51,19,15),c);shp(g,()=>el(g,8,-67,9,4,-.3),'#55963a',2)}
 else if(h=='kab'){for(const s of[-1,1])shp(g,()=>poly(g,[[s*30,-34],[s*52,-20],[s*50,2],[s*36,-12]]),'#c0392b');shp(g,()=>dome(g,36,-28,42),c);shp(g,()=>{g.moveTo(-34,-88);g.quadraticCurveTo(-28,-50,0,-48);g.quadraticCurveTo(28,-50,34,-88);g.quadraticCurveTo(18,-60,0,-60);g.quadraticCurveTo(-18,-60,-34,-88)},'#ffcf3a',2.4);shp(g,()=>el(g,0,-48,7,7),'#ffcf3a',2)}
 else if(h=='tia'){shp(g,()=>{g.moveTo(-32,-32);g.lineTo(-24,-46);g.lineTo(-14,-42);g.lineTo(0,-64);g.lineTo(14,-42);g.lineTo(24,-46);g.lineTo(32,-32);g.quadraticCurveTo(0,-42,-32,-32)},'#eef2fa',2.4);for(const[x,y,q]of[[0,-48,'#ff7fa8'],[-16,-41,'#7fc4f0'],[16,-41,'#7fc4f0']])shp(g,()=>el(g,x,y,4,4),q,1.6)}
 else if(h=='hal'){g.lineWidth=9;g.strokeStyle=LINE;g.beginPath();el(g,0,-72,26,8);g.stroke();g.lineWidth=5;g.strokeStyle='#ffd84a';g.beginPath();el(g,0,-72,26,8);g.stroke()}}
function face2(g,f){if(!f||!WEAR[f])return;const c=WEAR[f].c;if(f=='sea'){for(const s of[-1,1])flo(g,s*34,16,7,'#ff8fb0','#ffd23d');return}
 if(f=='mon'){g.strokeStyle=c;g.lineWidth=3.6;g.beginPath();el(g,21,3,15,15);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(36,6);g.quadraticCurveTo(48,20,42,38);g.stroke();return}
 for(const s of[-1,1]){const x=s*21;if(f=='meg'){g.strokeStyle=c;g.lineWidth=4;g.beginPath();el(g,x,3,15.5,15.5);g.stroke()}else if(f=='sun'){shp(g,()=>el(g,x,3,16,14),c,3);g.fillStyle='#ffffff55';g.beginPath();el(g,x-5,-2,4,3,-.5);g.fill()}else if(f=='hrt'){shp(g,()=>heart2(g,x,4,16),c,2.6);g.fillStyle='#ffc4d6';g.beginPath();heart2(g,x,4,10);g.fill()}else if(f=='hos'){shp(g,()=>star2(g,x,4,21,.55),c,2.6);g.fillStyle='#fff2b8';g.beginPath();star2(g,x,4,13,.55);g.fill()}}
 g.strokeStyle=f=='meg'||f=='sun'?c:LINE;g.lineWidth=3.4;g.beginPath();g.moveTo(-6,2);g.lineTo(6,2);g.stroke()}
/* せなか（体より先にかく） */
function back2D(g,x,y,k,o,w){const b=o.wb;if(!b||!WEAR[b])return;const c=WEAR[b].c;g.save();g.translate(x,y);g.scale(k,k);
 if(b=='mnt'||b=='mntb'){shp(g,()=>{g.moveTo(-22,-24);g.bezierCurveTo(-46,0,-66,34,-64+w*3,58);g.quadraticCurveTo(-32,50,0,58);g.quadraticCurveTo(32,50,64+w*3,58);g.bezierCurveTo(66,34,46,0,22,-24);g.closePath()},c);if(b=='mntb'){g.fillStyle='#ffe48a';for(const[a,d]of[[-54,40],[-46,14],[54,40],[46,14],[-58,50],[57,28]]){g.beginPath();star2(g,a,d,4);g.fill()}}}
 else if(b=='wng')for(const s of[-1,1])for(let i=0;i<4;i++)shp(g,()=>el(g,s*(44+i*3),-34+i*14,34-i*4,9.5,s*(-.75+i*.33)),i%2?'#f3f5ff':'#fff',2.4);
 else if(b=='bat')for(const s of[-1,1])shp(g,()=>{g.moveTo(s*14,-8);g.quadraticCurveTo(s*34,-56,s*62,-58);g.quadraticCurveTo(s*86,-40,s*88,-2);g.quadraticCurveTo(s*74,-18,s*66,2);g.quadraticCurveTo(s*54,-12,s*42,8);g.quadraticCurveTo(s*30,-4,s*14,12);g.closePath()},c);
 else if(b=='tyo')for(const s of[-1,1]){shp(g,()=>{g.moveTo(s*12,0);g.bezierCurveTo(s*24,-60,s*80,-78,s*86,-42);g.bezierCurveTo(s*88,-12,s*40,2,s*12,0)},c);shp(g,()=>{g.moveTo(s*12,0);g.bezierCurveTo(s*40,0,s*78,8,s*66,32);g.bezierCurveTo(s*50,48,s*20,26,s*12,0)},'#ffc75a');shp(g,()=>el(g,s*62,-40,10,8),'#2f6fc0',2);shp(g,()=>el(g,s*50,20,7,6),'#2f6fc0',2)}
 else if(b=='ryu'||b=='ran'){shp(g,()=>g.roundRect(-34,-32,68,62,14),c);shp(g,()=>g.roundRect(-24,-40,48,14,6),b=='ran'?c:'#e9a23b')}
 else if(b=='dai')for(const s of[-1,1])shp(g,()=>{g.moveTo(0,0);g.quadraticCurveTo(s*40,-48,s*70,-26);g.quadraticCurveTo(s*76,16,s*50,24);g.quadraticCurveTo(s*24,18,0,0)},c);
 g.restore()}
function neck2(g,x,y,w,o,c){const k=o.wn;
 if(k=='ban'||k=='kar'){shp(g,()=>poly(g,[[x-w,y-2],[x+w,y-2],[x+w*.55,y+12],[x,y+28],[x-w*.55,y+12]]),c,2.6);g.fillStyle=g.strokeStyle='#fff';g.lineWidth=1.8;for(const[a,b]of[[-9,6],[0,5],[9,6],[-4,14],[4,14]]){g.beginPath();el(g,x+a,y+b,k=='ban'?1.8:3,k=='ban'?1.8:3);k=='ban'?g.fill():g.stroke()}return 1}
 if(k=='bib'){for(let i=0;i<5;i++)shp(g,()=>el(g,x+(i-2)*w*.42,y+8-Math.abs(i-2)*2,w*.28,8),c,2.2);shp(g,()=>g.roundRect(x-w,y-4,w*2,8,4),c,2.4);shp(g,()=>el(g,x,y+2,4.5,4.5),'#ef6f9b',2);return 1}
 if(k=='nek'){shp(g,()=>g.roundRect(x-w,y-4,w*2,8,4),'#fffdf6',2.4);shp(g,()=>poly(g,[[x-4,y+4],[x+4,y+4],[x+9,y+30],[x,y+38],[x-9,y+30]]),c,2.4);shp(g,()=>poly(g,[[x-6,y-2],[x+6,y-2],[x+4,y+6],[x-4,y+6]]),c,2.2);return 1}
 if(k=='lei'){for(let i=0;i<6;i++){const a=(i-2.5)/2.5;flo(g,x+a*w,y+8-a*a*8,7.5,['#ff7d9c','#ffd23d','#fff','#ff9f4a'][i%4],'#ffe27a')}return 1}
 if(k=='prl'){for(let i=0;i<9;i++){const a=(i-4)/4;shp(g,()=>el(g,x+a*w,y+9-a*a*10,4.2,4.2),'#fff6ee',1.8)}return 1}
 if(k=='med'){for(const s of[-1,1])shp(g,()=>poly(g,[[x+s*w*.7,y-4],[x+s*w*.4,y-4],[x,y+18],[x+s*4,y+22]]),s<0?'#e8432f':'#2f6fc0',2);shp(g,()=>el(g,x,y+26,10,10),'#ffcf3a',2.4);g.fillStyle='#fff3b8';g.beginPath();star2(g,x,y+26,6);g.fill();return 1}}
function neck(g,x,y,w,o){if(o.wb=='ryu'||o.wb=='ran')for(const s of[-1,1])shp(g,()=>g.roundRect(x+s*w*.82-4.5,y-8,9,38,4),o.wb=='ran'?'#9e2320':'#e9a23b',2.2);const n=WEAR[o.wn];if(!n||neck2(g,x,y,w,o,n.c))return;const mq=/^muf/.test(o.wn);
 if(/^tie/.test(o.wn)){for(const s of[-1,1])shp(g,()=>{g.moveTo(x,y+4);g.lineTo(x+s*18,y-6);g.lineTo(x+s*18,y+14);g.closePath()},n.c,2.6);shp(g,()=>el(g,x,y+4,5,5),n.c,2.6);return}
 const h=mq?16:9;shp(g,()=>g.roundRect(x-w,y-4,w*2,h,5),n.c,2.6);
 if(mq){shp(g,()=>g.roundRect(x+w-20,y+4,14,30,3),n.c,2.6);g.fillStyle='#fff';g.fillRect(x+w-18.5,y+16,11,5);g.fillRect(x-w+10,y-2.5,6,13);g.fillRect(x-4,y-2.5,6,13)}
 else{const q=o.wn=='blk'?9:6.5;shp(g,()=>el(g,x,y+9,q,q),'#ffd23d',2.4)}}
function drawCat(g,b,x,y,s,pose,t,o={}){
 g.save();g.translate(x,y);g.lineJoin=g.lineCap='round';
 if(!o.noshadow){g.fillStyle='#33206033';g.beginPath();el(g,0,(o.z||0),56*s,9*s);g.fill()}
 g.scale(s*(o.dir||1),s);const w=Math.sin(t*2.4),hk=o.baby?1.12:1,P=b.pat;
 const patch=(x0,y0,q)=>{ if(P=='spot'){for(let i=0;i<26;i++){const a=i*2.4,d=Math.sqrt(i)*11;g.fillStyle=b.dark;g.beginPath();el(g,x0+Math.cos(a)*d,y0+Math.sin(a)*d*.8,4.2,3.4,a);g.fill()}}if(P=='tortie'){for(let i=0;i<18;i++){const a=i*2.4,d=Math.sqrt(i)*13;g.fillStyle=b.dark2;g.beginPath();el(g,x0+Math.cos(a)*d,y0+Math.sin(a)*d*.8,8+i%3*3,5+i%2*3,a);g.fill()}}if(P=='calico'){g.fillStyle=b.dark2;g.beginPath();el(g,x0-28*q,y0-8,24,20,.3);g.fill();g.fillStyle=b.dark;g.beginPath();el(g,x0+30*q,y0+2,20,24,.3);g.fill()}};
 if(pose=='walk'||pose=='eat'||pose=='jump'){
  const v=pose=='walk'?Math.sin(t*(o.fast?18:10))*.45:pose=='jump'?.8:0,bob=pose=='walk'?Math.abs(Math.sin(t*(o.fast?18:10)))*3:0;
  if(pose=='jump')g.rotate(-.28);back2D(g,2,-74,.72,o,w);
  tail(g,b,-46,-50,-76,-60,-72+w*6,-98);
  leg(g,b,-34,-28,pose=='jump'?.9:-v);leg(g,b,28,-28,pose=='jump'?-1:v);
  g.translate(0,-bob);
  clipPat(g,()=>g.roundRect(-56,-70,106,49,24),b.base,()=>{patch(-8,-50,1);if(P=='tabby')strokes(g,b.dark,7,[[-38,-74,-33,-58,-37,-46],[-20,-74,-15,-58,-19,-44],[-2,-74,3,-58,-1,-44],[16,-74,21,-58,17,-46]]);if(b.belly){g.fillStyle=b.belly;g.beginPath();el(g,2,-20,46,11);g.fill()}shade(g,0,-18,60,14)});
  g.translate(0,bob);leg(g,b,-44,-28,pose=='jump'?.7:v);leg(g,b,38,-28,pose=='jump'?-1.2:-v);
  const hy=pose=='eat'?-46+Math.sin(t*9)*4:-86-bob;neck(g,38,hy+32,21,o);head(g,b,46,hy,.92*hk,{...o,eyes:pose=='eat'?'closed':o.eyes});
 }else if(pose=='sleep'){
  back2D(g,16,-52,.7,o,0);const br=1+Math.sin(t*1.8)*.025;g.save();g.scale(1,br);
  clipPat(g,()=>el(g,8,-32,62,33),b.base,()=>{patch(14,-38,1);if(P=='tabby')strokes(g,b.dark,7,[[6,-70,12,-54,6,-42],[26,-68,32,-52,27,-40],[46,-62,50,-48,47,-34]]);shade(g,8,0,70,16)});g.restore();
  tail(g,b,60,-20,40,2,-2,-6);head(g,b,-32,-32,.9*hk,{...o,eyes:'closed',tilt:-.12});
 }else if(pose=='belly'){
  const u=Math.sin(t*3)*4;tail(g,b,58,-16,88,-6,92,-34+w*5);
  clipPat(g,()=>el(g,8,-30,62,31),b.base,()=>{patch(14,-24,1);if(P=='tabby')strokes(g,b.dark,7,[[-20,-4,-14,-14,-18,-24],[6,2,10,-12,6,-22],[34,2,38,-12,34,-22]]);g.fillStyle=b.belly||'#ffffff66';g.beginPath();el(g,8,-42,44,17);g.fill()});
  for(const[x,y,a]of[[-22,-50,-.25],[-4,-54,.1],[34,-52,-.1],[52,-46,.3]]){g.save();g.translate(x,y);g.rotate(a+Math.sin(t*3+x)*.12);shp(g,()=>g.roundRect(-8,-20,16,28,8),b.leg||b.belly||b.base);g.fillStyle='#f3a3a0';g.beginPath();el(g,0,-13,4,3.4);g.fill();g.restore()}
  head(g,b,-48,-30+u*.2,.9*hk,{...o,tilt:-.95+Math.sin(t*1.4)*.08});
 }else if(pose=='stretch'){
  back2D(g,-6,-66,.68,o,w);tail(g,b,-46,-62,-66,-84,-50+w*6,-112);leg(g,b,-34,-34,0,34);leg(g,b,-44,-34,0,34);
  leg(g,b,40,-14,-1.25,34);leg(g,b,48,-12,-1.3,34);
  clipPat(g,()=>{g.moveTo(-58,-52);g.bezierCurveTo(-54,-84,-20,-74,0,-60);g.bezierCurveTo(20,-48,52,-44,56,-24);g.bezierCurveTo(52,-4,20,-8,0,-22);g.bezierCurveTo(-20,-34,-56,-26,-58,-52);g.closePath()},b.base,()=>{patch(-10,-52,1);if(P=='tabby')strokes(g,b.dark,7,[[-38,-84,-33,-66,-37,-52],[-18,-80,-13,-62,-17,-48],[4,-68,9,-50,5,-38]])});
  head(g,b,60,-44,.92*hk,{...o,tilt:-.12});
 }else if(pose=='loaf'){
  back2D(g,0,-50,.9,o,w);tail(g,b,42,-12,74,-8,64,-30+w*4);
  clipPat(g,()=>{g.moveTo(-24,-54);g.bezierCurveTo(-60,-46,-62,0,-42,0);g.lineTo(42,0);g.bezierCurveTo(62,0,60,-46,24,-54);g.closePath()},b.base,()=>{patch(0,-30,1.2);if(P=='tabby')strokes(g,b.dark,7,[[-60,-30,-46,-28,-38,-32],[-60,-14,-46,-12,-38,-16],[60,-30,46,-28,38,-32],[60,-14,46,-12,38,-16]]);if(b.belly){g.fillStyle=b.belly;g.beginPath();el(g,0,-16,24,30);g.fill()}shade(g,0,2,60,14)});
  for(const s of[-1,1])shp(g,()=>el(g,s*12,-6,11,7),b.leg||b.belly||b.base,2.6);
  neck(g,0,-43,26,o);head(g,b,0,-78+Math.sin(t*1.8)*1.2,hk,o);
 }else{
  back2D(g,0,-56,.95,o,w);tail(g,b,34,-12,78,-10,70+w*6,-52+w*3);
  clipPat(g,()=>{g.moveTo(-22,-82);g.bezierCurveTo(-42,-60,-54,-30,-48,-8);g.quadraticCurveTo(-46,0,-34,0);g.lineTo(34,0);g.quadraticCurveTo(46,0,48,-8);g.bezierCurveTo(54,-30,42,-60,22,-82);g.closePath()},b.base,()=>{patch(0,-34,1);if(P=='tabby')strokes(g,b.dark,7,[[-56,-52,-40,-48,-28,-52],[-58,-34,-44,-30,-34,-34],[-58,-16,-46,-12,-38,-16],[56,-52,40,-48,28,-52],[58,-34,44,-30,34,-34],[58,-16,46,-12,38,-16]]);if(b.belly){g.fillStyle=b.belly;g.beginPath();el(g,0,-40,20,46);g.fill()}shade(g,0,2,56,16)});
  if(b.fur)shp(g,()=>{g.moveTo(-24,-70);g.lineTo(-18,-44);g.lineTo(-8,-52);g.lineTo(0,-36);g.lineTo(8,-52);g.lineTo(18,-44);g.lineTo(24,-70)},'#fffdf8',2.4);
  if(pose!='tatsu')leg(g,b,-11,-38,0,38,17);
  if(pose!='play'&&pose!='tatsu')leg(g,b,11,-38,0,38,17);
  neck(g,0,-70,25,o);head(g,b,0,-106+Math.sin(t*1.8)*1.2,hk,{...o,tilt:pose=='play'?Math.sin(t*6)*.08:o.tilt});
  if(pose=='tatsu')for(const s of[-1,1]){g.save();g.translate(s*24,-54);g.rotate(s*-2.5+Math.sin(t*9)*.1);shp(g,()=>g.roundRect(-9,-2,18,40,9),b.leg||b.belly||b.base);g.restore()}
  if(pose=='play'){g.save();g.translate(26,-52);g.rotate(-2.2+Math.sin(t*12)*.4);shp(g,()=>g.roundRect(-9,-2,18,44,9),b.leg||b.belly||b.base);g.fillStyle='#f3a3a0';g.beginPath();el(g,0,33,4.5,4);g.fill();g.restore()}
 }g.restore()}

const memo=new Map();
function art(b){let v=memo.get(b);if(!v){v={...b};if(b.base=='#2c2a31'){v.base='#4b4854';v.leg='#4b4854'}if(b.base=='#2f2c35'){v.base='#4a4752';v.leg='#fff'}if(b.pat=='point'&&!b.fur)v.leg=b.dark;if(b.pat=='rose')v.pat='spot';if(b.pat=='marble')v.pat='tabby';if(b.pat=='van'){v.van=1}if(b.pat=='smoke'||b.pat=='roan')v.base=Cat3D.mix(b.base,b.belly,.3);if(b.wh){v.belly='#ffffff';v.leg='#ffffff'}if(b.pat=='tux'&&b.base!='#2f2c35')v.leg='#fff';memo.set(b,v)}return v}
return{draw:(g,b,x,y,s,pose,t,o)=>drawCat(g,art(b),x,y,s,pose,t,o),shp:shp,el}};
