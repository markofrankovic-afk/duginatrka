'use strict';
(()=>{
const $=id=>document.getElementById(id);
const cv=$('c'),g=cv.getContext('2d');
const H=720,GY=590,TW=1800;
let DPR=1,S=1,W=1280;
// ---------- save ----------
const SK='dugina-trka-v1';
let save={rings:0,done:{},up:{let:0,skok:0,jur:0,mag:0},uni:0,owned:[0],music:1,story:0,world:0};
try{const o=JSON.parse(localStorage.getItem(SK)||'{}');Object.assign(save,o);save.up=Object.assign({let:0,skok:0,jur:0,mag:0},o.up||{});}catch(e){}
if(!save.goal)save.goal={};
const store=()=>{try{localStorage.setItem(SK,JSON.stringify(save))}catch(e){}};
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// ---------- colour ----------
let SAT=1,HAZE='#ffffff',HAZEK=0;
const cc={};
function rgb(h){let v=cc[h];if(!v){const s=h.replace('#','');v=cc[h]=[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)];}return v;}
function C(h,a){let[r,gg,b]=rgb(h);
  if(SAT<1){const l=r*.3+gg*.59+b*.11,qr=l*.74+58,qg=l*.76+62,qb=l*.78+72;r=qr+(r-qr)*SAT;gg=qg+(gg-qg)*SAT;b=qb+(b-qb)*SAT;}
  if(HAZEK>0){const[hr,hg,hb]=rgb(HAZE);r+=(hr-r)*HAZEK;gg+=(hg-gg)*HAZEK;b+=(hb-b)*HAZEK;}
  return a==null?`rgb(${r|0},${gg|0},${b|0})`:`rgba(${r|0},${gg|0},${b|0},${a})`;}
const hx2=v=>Math.max(0,Math.min(255,v|0)).toString(16).padStart(2,'0');
function dk(h,k=.25){const[r,gg,b]=rgb(h);return '#'+hx2(r*(1-k))+hx2(gg*(1-k))+hx2(b*(1-k)*1.04);}
function lt(h,k=.3){const[r,gg,b]=rgb(h);return '#'+hx2(r+(255-r)*k)+hx2(gg+(255-gg)*k)+hx2(b+(255-b)*k);}
function mix(a,b,t){const A=rgb(a),B=rgb(b);return '#'+hx2(A[0]+(B[0]-A[0])*t)+hx2(A[1]+(B[1]-A[1])*t)+hx2(A[2]+(B[2]-A[2])*t);}
// ---------- shape helpers ----------
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function ell(c,x,y,rx,ry,rot=0){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,Math.PI*2);}
function fs(c,fill,line,lw=3){if(fill){c.fillStyle=C(fill);c.fill();}if(line){c.strokeStyle=C(line);c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.stroke();}}
function poly(c,pts){c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();}
function star5(c,x,y,R,r,rot=0){c.beginPath();for(let i=0;i<10;i++){const a=rot-Math.PI/2+i*Math.PI/5,q=i%2?r:R;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}c.closePath();}
function heartP(c,x,y,s){c.beginPath();c.moveTo(x,y+s*.35);c.bezierCurveTo(x-s*1.1,y-s*.35,x-s*.45,y-s*1.05,x,y-s*.45);c.bezierCurveTo(x+s*.45,y-s*1.05,x+s*1.1,y-s*.35,x,y+s*.35);c.closePath();}
// ---------- worlds ----------
const META={"w1":{"layers":[{"src":"w1_l0.webp","y":0.15092592592592594,"h":0.8490740740740741,"par":0.08,"mir":false,"top0":false},{"src":"w1_l1.webp","y":0.044444444444444446,"h":0.23981481481481481,"par":0.03,"mir":false,"top0":false},{"src":"w1_l2.webp","y":0.2564814814814815,"h":0.5787037037037037,"par":0.25,"mir":false,"top0":false},{"src":"w1_l3.webp","y":0.21851851851851853,"h":0.6731481481481482,"par":0.42,"mir":false,"top0":false}],"sky":"w1_sky.webp","ground":{"src":"w1_g.webp","h":0.21666666666666667,"surf":0.017592592592592594,"fill":"#855542","dark":"#664136","mir":false},"map":"w1_map.webp","mapg":"w1_mapg.webp"},"w2":{"layers":[{"src":"w2_l0.webp","y":0.0,"h":1.0,"par":0.06,"mir":false,"top0":true},{"src":"w2_l1.webp","y":0.0,"h":1.0,"par":0.12,"mir":false,"top0":true},{"src":"w2_l2.webp","y":0.0,"h":1.0,"par":0.2,"mir":false,"top0":true},{"src":"w2_l3.webp","y":0.13148148148148148,"h":0.8685185185185185,"par":0.33,"mir":true,"top0":false},{"src":"w2_l4.webp","y":0.0824074074074074,"h":0.9175925925925926,"par":0.55,"mir":true,"top0":false}],"sky":"w2_sky.webp","ground":{"src":"w2_g.webp","h":0.16666666666666666,"surf":0.04351851851851852,"fill":"#7e7b66","dark":"#62604c","mir":false},"map":"w2_map.webp","mapg":"w2_mapg.webp"},"w3":{"layers":[{"src":"w3_l0.webp","y":0.1259259259259259,"h":0.8046296296296296,"par":0.06,"mir":false,"top0":false},{"src":"w3_l1.webp","y":0.05092592592592592,"h":0.2759259259259259,"par":0.03,"mir":false,"top0":false},{"src":"w3_l2.webp","y":0.2861111111111111,"h":0.7138888888888889,"par":0.16,"mir":false,"top0":false},{"src":"w3_l3.webp","y":0.3648148148148148,"h":0.6351851851851852,"par":0.3,"mir":false,"top0":false},{"src":"w3_l4.webp","y":0.2222222222222222,"h":0.7777777777777778,"par":0.5,"mir":false,"top0":false}],"sky":"w3_sky.webp","ground":{"src":"w3_g.webp","h":0.35462962962962963,"surf":0.19166666666666668,"fill":"#23485f","dark":"#184255","mir":false},"map":"w3_map.webp","mapg":"w3_mapg.webp"},"w4":{"layers":[{"src":"w4_l0.webp","y":0.0,"h":0.7407407407407407,"par":0.02,"mir":false,"top0":true},{"src":"w4_l1.webp","y":0.013888888888888888,"h":0.7574074074074074,"par":0.04,"mir":false,"top0":false},{"src":"w4_l2.webp","y":0.0,"h":0.7240740740740741,"par":0.06,"mir":false,"top0":true},{"src":"w4_l3.webp","y":0.05,"h":0.38796296296296295,"par":0.09,"mir":false,"top0":false},{"src":"w4_l4.webp","y":0.34629629629629627,"h":0.35833333333333334,"par":0.2,"mir":false,"top0":false},{"src":"w4_l5.webp","y":0.4601851851851852,"h":0.175,"par":0.3,"mir":false,"top0":false},{"src":"w4_l6.webp","y":0.4185185185185185,"h":0.5814814814814815,"par":0.45,"mir":false,"top0":false}],"sky":"w4_sky.webp","ground":{"src":"w4_g.webp","h":0.17962962962962964,"surf":0.075,"fill":"#c2e3f6","dark":"#9db9c7","mir":false},"map":"w4_map.webp","mapg":"w4_mapg.webp"},"w5":{"layers":[{"src":"w5_l0.webp","y":0.5111111111111111,"h":0.4888888888888889,"par":0.06,"mir":false,"top0":false},{"src":"w5_l1.webp","y":0.000925925925925926,"h":0.9990740740740741,"par":0.12,"mir":true,"top0":true},{"src":"w5_l2.webp","y":0.0,"h":1.0,"par":0.2,"mir":false,"top0":true},{"src":"w5_l3.webp","y":0.0,"h":0.9111111111111111,"par":0.33,"mir":true,"top0":true},{"src":"w5_l4.webp","y":0.13703703703703704,"h":0.8629629629629629,"par":0.55,"mir":true,"top0":false}],"sky":"w5_sky.webp","ground":{"src":"w5_g.webp","h":0.09351851851851851,"surf":0.0,"fill":"#5f3763","dark":"#624264","mir":false},"map":"w5_map.webp","mapg":"w5_mapg.webp"},"w6":{"layers":[{"src":"w6_l0.webp","y":0.053703703703703705,"h":0.4064814814814815,"par":0.03,"mir":false,"top0":false},{"src":"w6_l1.webp","y":0.06666666666666667,"h":0.9333333333333333,"par":0.08,"mir":false,"top0":false},{"src":"w6_l2.webp","y":0.13703703703703704,"h":0.8629629629629629,"par":0.16,"mir":false,"top0":false},{"src":"w6_l3.webp","y":0.0,"h":1.0,"par":0.3,"mir":true,"top0":true},{"src":"w6_l4.webp","y":0.0,"h":1.0,"par":0.5,"mir":false,"top0":true}],"sky":"w6_sky.webp","ground":{"src":"w6_g.webp","h":0.10925925925925926,"surf":0.014814814814814815,"fill":"#97a16e","dark":"#777f56","mir":true},"map":"w6_map.webp","mapg":"w6_mapg.webp"},"w7":{"layers":[{"src":"w7_l0.webp","y":0.19074074074074074,"h":0.8092592592592592,"par":0.06,"mir":false,"top0":false},{"src":"w7_l1.webp","y":0.45185185185185184,"h":0.5453703703703704,"par":0.14,"mir":false,"top0":false},{"src":"w7_l2.webp","y":0.04814814814814815,"h":0.2361111111111111,"par":0.03,"mir":false,"top0":false},{"src":"w7_l3.webp","y":0.14166666666666666,"h":0.8583333333333333,"par":0.26,"mir":false,"top0":false},{"src":"w7_l4.webp","y":0.49907407407407406,"h":0.35462962962962963,"par":0.45,"mir":false,"top0":false}],"sky":"w7_sky.webp","ground":{"src":"w7_g.webp","h":0.21944444444444444,"surf":0.019444444444444445,"fill":"#87665b","dark":"#644b41","mir":false},"map":"w7_map.webp","mapg":"w7_mapg.webp"},"w8":{"layers":[{"src":"w8_l0.webp","y":0.0,"h":1.0,"par":0.04,"mir":false,"top0":true},{"src":"w8_l1.webp","y":0.0,"h":1.0,"par":0.1,"mir":false,"top0":true},{"src":"w8_l2.webp","y":0.0,"h":0.6722222222222223,"par":0.18,"mir":false,"top0":true},{"src":"w8_l3.webp","y":0.028703703703703703,"h":0.9712962962962963,"par":0.32,"mir":false,"top0":false},{"src":"w8_l4.webp","y":0.37222222222222223,"h":0.6277777777777778,"par":0.52,"mir":true,"top0":false}],"sky":"w8_sky.webp","ground":{"src":"w8_g.webp","h":0.0824074074074074,"surf":0.001851851851851852,"fill":"#aac1e4","dark":"#7c8ea9","mir":false},"map":"w8_map.webp","mapg":"w8_mapg.webp"}};
const WORLDS=[
 {id:'w1',name:'Slatko selo',deco:['cake','tower','tent','windmill'],pal:['#ffc1d9','#ffe7a3','#ffd1e8','#fff3c4','#ffb3a7','#c9f0d1','#cfe0ff'],feat:{},mus:0,
  story:'Tamno trnje je ukralo boje Slatkom selu! Trči, skači i skupljaj prstenove.'},
 {id:'w2',name:'Šuma gljiva',deco:['mush','tree','mush2','pine'],pal:['#ff8fa8','#ffd27a','#c9a3ff','#ffe0f0','#ff6b8a','#b5e6c0'],feat:{tramp:1},mus:1,
  story:'U šumi rastu skočne gljive. Skoči na njih i odbij se visoko do zvjezdica!'},
 {id:'w3',name:'Tirkizna dolina',deco:['tree','windmill','pine','tower'],pal:['#7fe0d0','#ffd36e','#ff9fd0','#c6f3ff','#9ab0ff','#b5e6c0'],feat:{mover:1},mus:2,
  story:'U dolini lebde čarobne ploče koje se pomiču. Pazi kad skačeš na njih!'},
 {id:'w4',name:'Zvjezdani oblaci',deco:['ctower','balloon','arch','ctower2'],pal:['#ffb3d1','#b3d9ff','#fff1a8','#d6c2ff','#a8f0d8','#ffd1a8'],feat:{storm:1},night:1,mus:3,
  story:'Noću u oblacima žive mrzovoljni olujni oblačići. Zaobiđi ih!'},
 {id:'w5',name:'Čarobna šuma',deco:['mush2','tree','spire','pine'],pal:['#c98bff','#ff9fd0','#7fe0f0','#ffe0f0','#a98bff','#ffd27a'],feat:{bob:1,mover:1},mus:4,
  story:'Kroz ljubičastu šumu lete tamni duhići. Preskoči ih!'},
 {id:'w6',name:'Džungla slapova',deco:['hut','palm','light','boat'],pal:['#ff8a7a','#ffd36e','#7fd6ff','#ffffff','#ff9fd0','#9ef0c8'],feat:{water:1,bob:1},mus:5,
  story:'U džungli je puno vode. Ne upadni u nju i čuvaj se tamnih meduza!'},
 {id:'w8',name:'Mjesečeva šuma',deco:['pine','igloo','spire','tree'],pal:['#b9c8ff','#e2d4ff','#9fe0ff','#ffffff','#ffc8f0','#c6f3ff'],feat:{bubble:1,bob:1},mus:3,moon:1,
  story:'U Mjesečevoj šumi lebde čarobni mjehurići. Uleti u mjehurić i on će te ponijeti uvis! Dodirni ekran da ga probušiš.'},
 {id:'w7',name:'Dvorac duge',deco:['castle','ttower','tent','ttower2'],pal:['#ff9ad5','#b9a3ff','#ffd36e','#8fe3ff','#ff7aa8','#c6ffb3'],feat:{tramp:1,mover:1,storm:1},mus:0,
  story:'Zadnji put do Dvorca duge! Vrati duge boje cijeloj zemlji.'}
];
WORLDS.forEach((w,i)=>w.wi=i);
const NL=4; // levels per world
const UNIS=[
 {name:'Duga',body:'#ffffff',line:'#b39ad6',mane:['#ff5d8f','#ffa64d','#ffe14d','#6ee07a','#5ec8ff','#a37bff'],horn:'#ffd166',hoof:'#f9b8d6',eye:'#5b3a8c',wing:'#ffffff',price:0},
 {name:'Ružica',body:'#ffd0e8',line:'#d07bab',mane:['#ff4fa0','#c86bff','#ffffff','#ff9ad5','#ff4fa0'],horn:'#fff0a8',hoof:'#c86bff',eye:'#3a2a8c',wing:'#fff0f8',price:0},
 {name:'Plavica',body:'#d4f0ff',line:'#6fa7d6',mane:['#3d7bff','#7fd6ff','#ffffff','#b8a6ff','#3d7bff'],horn:'#ffe08a',hoof:'#3d7bff',eye:'#1d3a7a',wing:'#ffffff',price:300},
 {name:'Zlatica',body:'#fff1bd',line:'#d1a64a',mane:['#ff9a3c','#ffd23f','#fff4c2','#ff6f61','#ffd23f'],horn:'#ff9a3c',hoof:'#ff6f61',eye:'#6a3a1a',wing:'#fff8dc',price:500},
 {name:'Ljubica',body:'#e6d8ff',line:'#9a7bd1',mane:['#7b4dff','#ff6ad5','#55d6ff','#ffffff','#7b4dff'],horn:'#9ff0ff',hoof:'#7b4dff',eye:'#3a1a6a',wing:'#f4eeff',price:800},
 {name:'Mentica',body:'#d8fbe8',line:'#5fb38a',mane:['#2fd18a','#ffe14d','#5ec8ff','#ffffff','#2fd18a'],horn:'#ffb3d1',hoof:'#2fd18a',eye:'#1a5a3a',wing:'#ffffff',price:1200}
];
if(!save.owned.includes(1))save.owned.push(1);
if(!save.v2){const nd={};for(const k in save.done){const[a,b]=k.split('-').map(Number);nd[(a>=6?a+1:a)+'-'+b]=save.done[k];}save.done=nd;if(save.world>=6)save.world++;if(save.seen)save.seen=save.seen.map(x=>x>=6?x+1:x);save.v2=1;store();}
const UPS=[
 {k:'let',name:'Super let',desc:'Duže lebdiš kad držiš prst',ic:'🪽'},
 {k:'skok',name:'Super skok',desc:'Viši skokovi i dodatni skok u zraku',ic:'⬆️'},
 {k:'jur',name:'Dugin juriš',desc:'Dugina staza traje duže',ic:'🌈'},
 {k:'mag',name:'Magnet',desc:'Prstenovi sami lete k tebi',ic:'🧲'}];
const UPC=[150,300,500];

// ---------- buildings ----------
function bld(c,type,x,y,s,v,pal){
  c.save();c.translate(x,y);c.scale(s,s);
  const P=i=>pal[(i+v)%pal.length];
  const L=h=>dk(h,.38);
  switch(type){
  case 'cake':{const a=P(0),b=P(1),d=P(2);
    rr(c,-62,-86,124,86,12);fs(c,a,L(a),4);
    for(const wx of[-34,24]){rr(c,wx-11,-66,22,26,10);fs(c,'#fff8ee',L(a),3);c.beginPath();c.moveTo(wx,-66);c.lineTo(wx,-40);c.moveTo(wx-11,-53);c.lineTo(wx+11,-53);fs(c,null,L(a),2);}
    rr(c,-13,-44,26,44,13);fs(c,dk(a,.12),L(a),3);
    c.beginPath();c.moveTo(-74,-82);c.bezierCurveTo(-70,-170,70,-170,74,-82);for(let i=74;i>=-74;i-=18.5){c.quadraticCurveTo(i-4,-62,i-9,-80);}c.closePath();fs(c,b,L(b),4);
    for(let i=-50;i<=50;i+=34){ell(c,i,-120,5,5);fs(c,P(4));}
    rr(c,-22,-178,44,34,8);fs(c,d,L(d),3);for(let i=-16;i<=16;i+=8){c.beginPath();c.moveTo(i,-176);c.lineTo(i,-146);fs(c,null,L(d),2);}
    ell(c,0,-182,28,15);fs(c,'#ffffff',L(d),3);ell(c,0,-202,9,9);fs(c,'#ff4d6d',L('#ff4d6d'),3);
    break;}
  case 'tower':{const a=P(3),b=P(0),d=P(5);
    rr(c,-34,-170,68,170,8);fs(c,a,L(a),4);
    for(const wy of[-140,-95]){rr(c,-12,wy,24,28,12);fs(c,'#fff8ee',L(a),3);}
    rr(c,-12,-40,24,40,10);fs(c,dk(a,.15),L(a),3);
    c.save();poly(c,[-46,-166,46,-166,0,-262]);c.clip();for(let i=0;i<8;i++)for(let j=0;j<8;j++){if((i+j)%2){c.fillStyle=C(b);c.fillRect(-48+i*12,-264+j*12.5,12,12.5);}else{c.fillStyle=C(d);c.fillRect(-48+i*12,-264+j*12.5,12,12.5);}}c.restore();
    poly(c,[-46,-166,46,-166,0,-262]);fs(c,null,L(b),4);
    c.beginPath();c.moveTo(0,-262);c.lineTo(0,-292);fs(c,null,'#8a6a4a',3);poly(c,[0,-292,26,-284,0,-276]);fs(c,P(4),L(P(4)),2);
    break;}
  case 'tent':{const a=P(2),b=P(5),d=P(1);
    rr(c,-70,-70,140,70,8);fs(c,'#f6e7cf',L('#f6e7cf'),4);
    rr(c,-60,-50,120,18,6);fs(c,d,L(d),3);
    for(let i=0;i<7;i++){const x0=-80+i*23;c.beginPath();c.moveTo(x0,-80);c.lineTo(x0+23,-80);c.lineTo(x0+23,-62);c.quadraticCurveTo(x0+11.5,-48,x0,-62);c.closePath();fs(c,i%2?a:'#ffffff',L(a),3);}
    poly(c,[-84,-80,84,-80,0,-150]);fs(c,b,L(b),4);c.save();poly(c,[-84,-80,84,-80,0,-150]);c.clip();for(let i=-84;i<84;i+=28){poly(c,[i,-80,i+14,-80,0,-150]);fs(c,'#ffffff');}c.restore();poly(c,[-84,-80,84,-80,0,-150]);fs(c,null,L(b),4);
    for(let i=-44;i<=44;i+=44){ell(c,i,-38,9,9);fs(c,P(4),L(P(4)),2);}
    break;}
  case 'windmill':{const a=P(1),b=P(4);
    poly(c,[-40,0,40,0,24,-130,-24,-130]);fs(c,a,L(a),4);rr(c,-12,-38,24,38,10);fs(c,dk(a,.15),L(a),3);ell(c,0,-90,10,12);fs(c,'#fff8ee',L(a),3);
    poly(c,[-34,-126,34,-126,0,-170]);fs(c,b,L(b),4);
    c.save();c.translate(0,-140);c.rotate(v*.4);for(let i=0;i<4;i++){c.rotate(Math.PI/2);rr(c,-9,-92,18,84,4);fs(c,'#fffdf5',L(a),3);for(let k=-82;k<-14;k+=14){c.beginPath();c.moveTo(-9,k);c.lineTo(9,k);fs(c,null,L(a),1.5);}}ell(c,0,0,9,9);fs(c,P(0),L(P(0)),3);c.restore();
    break;}
  case 'mush':case 'mush2':{const a=type==='mush'?'#ff6b8a':P(2),st='#fff1dc';
    rr(c,-34,-100,68,100,18);fs(c,st,L(st),4);rr(c,-12,-46,24,46,12);fs(c,'#c98b5a',L('#c98b5a'),3);ell(c,18,-72,8,10);fs(c,'#ffe9a8',L(st),3);
    c.beginPath();c.moveTo(-92,-96);c.bezierCurveTo(-90,-210,90,-210,92,-96);c.quadraticCurveTo(0,-76,-92,-96);c.closePath();fs(c,a,L(a),4);
    for(const[dx,dy,r]of[[-44,-130,12],[0,-160,14],[42,-126,11],[-10,-112,8],[66,-104,7]]){ell(c,dx,dy,r,r*.85);fs(c,'#ffffff');}
    break;}
  case 'tree':{const a=P(5);rr(c,-12,-90,24,90,8);fs(c,'#a8784f',L('#a8784f'),4);
    for(const[dx,dy,r]of[[-40,-110,44],[38,-112,42],[0,-160,52],[-10,-104,40]]){ell(c,dx,dy,r,r);fs(c,mix(a,'#5fb06e',.5),L(mix(a,'#5fb06e',.5)),4);}
    for(const[dx,dy]of[[-30,-130],[20,-170],[40,-110]]){ell(c,dx,dy,6,6);fs(c,P(0));}
    break;}
  case 'pine':{rr(c,-9,-40,18,40,6);fs(c,'#a8784f',L('#a8784f'),3);const a='#5fb07a';for(let i=0;i<3;i++){poly(c,[-58+i*12,-30-i*55,58-i*12,-30-i*55,0,-110-i*55]);fs(c,a,L(a),4);}break;}
  case 'ctower':case 'ctower2':{const a=type==='ctower'?'#ffffff':P(3),b=P(1);
    rr(c,-30,-200,60,200,10);fs(c,a,L('#c8dcf0'),4);for(const wy of[-170,-120,-70]){rr(c,-10,wy,20,26,10);fs(c,P(0),L('#c8dcf0'),3);}
    c.beginPath();c.moveTo(-40,-196);c.bezierCurveTo(-40,-270,40,-270,40,-196);c.closePath();fs(c,b,L(b),4);ell(c,0,-262,6,6);fs(c,P(2),L(P(2)),2);
    for(const[dx,r]of[[-60,30],[-25,38],[20,36],[58,28]]){ell(c,dx,-6,r,r*.7);fs(c,'#ffffff');}
    break;}
  case 'balloon':{c.translate(0,-210);const a=P(0),b=P(2);ell(c,0,0,50,58);fs(c,a,L(a),4);c.save();ell(c,0,0,50,58);c.clip();for(let i=-40;i<=40;i+=40){ell(c,i,0,12,58);fs(c,b);}c.restore();ell(c,0,0,50,58);fs(c,null,L(a),4);
    c.beginPath();c.moveTo(-26,50);c.lineTo(-14,92);c.moveTo(26,50);c.lineTo(14,92);fs(c,null,'#8a6a4a',2);rr(c,-16,90,32,24,6);fs(c,'#d9a066',L('#d9a066'),3);break;}
  case 'arch':{const cols=['#ff8fb1','#ffc178','#fff08a','#9de8a0','#8fd3ff','#c3a6ff'];for(let i=0;i<6;i++){c.beginPath();c.arc(0,0,130-i*12,Math.PI,0);c.strokeStyle=C(cols[i]);c.lineWidth=12;c.stroke();}
    for(const dx of[-120,120]){for(const[ox,r]of[[-26,26],[0,32],[26,24]]){ell(c,dx+ox,-4,r,r*.7);fs(c,'#ffffff');}}break;}
  case 'spire':case 'spire2':{const cols=[P(0),P(1),P(2)];
    for(const[dx,h,w,k]of[[-40,140,34,0],[30,200,40,1],[0,120,36,2],[60,110,28,0]]){const a=cols[k];poly(c,[dx-w/2,0,dx+w/2,0,dx+w/2,-h*.75,dx,-h,dx-w/2,-h*.75]);fs(c,a,L(a),4);poly(c,[dx-w/2+5,-6,dx-2,-6,dx-2,-h*.9,dx-w/2+5,-h*.72]);fs(c,lt(a,.45));}
    break;}
  case 'igloo':{c.beginPath();c.arc(0,0,80,Math.PI,0);c.closePath();fs(c,'#f4fbff',L('#cfe6fb'),4);for(const yy of[-24,-48]){c.beginPath();const w=Math.sqrt(6400-yy*yy);c.moveTo(-w,yy);c.lineTo(w,yy);fs(c,null,'#b8d4f0',2);}
    c.beginPath();c.arc(30,0,22,Math.PI,0);c.closePath();fs(c,P(0),L(P(0)),3);break;}
  case 'peak':{poly(c,[-150,0,0,-230,150,0]);fs(c,P(4),L(P(4)),4);poly(c,[-56,-144,0,-230,56,-144,30,-124,10,-140,-14,-120,-34,-138]);fs(c,'#ffffff',L(P(4)),3);break;}
  case 'light':{const a='#ffffff',b='#ff6b6b';poly(c,[-34,0,34,0,22,-200,-22,-200]);fs(c,a,L('#d8c8c8'),4);c.save();poly(c,[-34,0,34,0,22,-200,-22,-200]);c.clip();for(let yy=-30;yy>-200;yy-=60){c.fillStyle=C(b);c.fillRect(-40,yy-30,80,30);}c.restore();poly(c,[-34,0,34,0,22,-200,-22,-200]);fs(c,null,L(b),4);
    rr(c,-26,-240,52,40,6);fs(c,'#fff6a8',L('#e6c75a'),4);poly(c,[-32,-238,32,-238,0,-280]);fs(c,b,L(b),4);rr(c,-12,-34,24,34,10);fs(c,P(2),L(P(2)),3);break;}
  case 'hut':{const a=P(1),b=P(0);for(const dx of[-46,46]){rr(c,dx-5,-40,10,40,3);fs(c,'#b88a5a',L('#b88a5a'),3);}rr(c,-60,-110,120,72,8);fs(c,a,L(a),4);rr(c,-14,-90,28,52,10);fs(c,P(2),L(P(2)),3);
    poly(c,[-80,-106,80,-106,0,-170]);fs(c,b,L(b),4);c.save();poly(c,[-80,-106,80,-106,0,-170]);c.clip();for(let i=-80;i<80;i+=32){poly(c,[i,-106,i+16,-106,0,-170]);fs(c,'#ffffff');}c.restore();poly(c,[-80,-106,80,-106,0,-170]);fs(c,null,L(b),4);break;}
  case 'palm':{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-10,-90,20,-180);c.lineWidth=18;c.strokeStyle=C(L('#c99a5c'));c.stroke();c.lineWidth=13;c.strokeStyle=C('#c99a5c');c.stroke();
    c.translate(20,-180);for(let i=0;i<6;i++){c.save();c.rotate(-2.6+i*.95);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(40,-30,90,6);c.quadraticCurveTo(40,-6,0,0);fs(c,'#5fc27a',L('#5fc27a'),3);c.restore();}ell(c,-6,8,9,9);fs(c,'#8a5a3a');ell(c,8,10,9,9);fs(c,'#8a5a3a');break;}
  case 'boat':{c.translate(0,-10);c.beginPath();c.moveTo(-70,-20);c.lineTo(70,-20);c.quadraticCurveTo(60,10,40,12);c.lineTo(-40,12);c.quadraticCurveTo(-60,10,-70,-20);fs(c,P(0),L(P(0)),4);rr(c,-3,-150,6,130,2);fs(c,'#a8784f');poly(c,[4,-146,4,-30,70,-34]);fs(c,'#ffffff',L('#cccccc'),3);poly(c,[-4,-120,-4,-34,-50,-36]);fs(c,P(2),L(P(2)),3);break;}
  case 'castle':{const a=P(1),b=P(0),w='#fff4d6';
    rr(c,-110,-150,220,150,8);fs(c,a,L(a),4);for(let i=-100;i<=80;i+=40){rr(c,i,-170,22,22,3);fs(c,a,L(a),3);}
    for(const[dx,h]of[[-110,250],[110,250],[0,320]]){rr(c,dx-30,-h,60,h,6);fs(c,lt(a,.15),L(a),4);poly(c,[dx-42,-h+4,dx+42,-h+4,dx,-h-90]);fs(c,b,L(b),4);c.beginPath();c.moveTo(dx,-h-90);c.lineTo(dx,-h-120);fs(c,null,'#8a6a4a',3);poly(c,[dx,-h-120,dx+24,-h-112,dx,-h-104]);fs(c,P(2),L(P(2)),2);
      for(let yy=-h+40;yy<-50;yy+=60){rr(c,dx-10,yy,20,28,10);fs(c,w,L(a),3);}}
    c.beginPath();c.moveTo(-28,0);c.lineTo(-28,-50);c.arc(0,-50,28,Math.PI,0);c.lineTo(28,0);c.closePath();fs(c,dk(a,.3),L(a),4);break;}
  case 'ttower':case 'ttower2':{const a=type==='ttower'?P(1):P(3),b=P(0);rr(c,-36,-210,72,210,6);fs(c,a,L(a),4);for(let yy=-180;yy<-30;yy+=55){rr(c,-11,yy,22,30,11);fs(c,'#fff2b8',L(a),3);}
    poly(c,[-50,-206,50,-206,0,-300]);fs(c,b,L(b),4);ell(c,0,-304,6,6);fs(c,'#ffd36e');break;}
  case 'lantern':{rr(c,-4,-150,8,150,3);fs(c,'#5a4a6a');c.beginPath();c.moveTo(0,-150);c.quadraticCurveTo(30,-160,44,-140);fs(c,null,'#5a4a6a',6);rr(c,32,-140,24,34,6);fs(c,'#ffe58a',L('#ffe58a'),3);break;}
  }
  c.restore();
}
// ---------- sprites cache ----------
const SPR={};
function sprite(key,w,h,fn){let s=SPR[key];if(s)return s;const k=Math.min(2,S*1.1);s=document.createElement('canvas');s.width=Math.ceil(w*k);s.height=Math.ceil(h*k);const c=s.getContext('2d');c.scale(k,k);fn(c);s.lw=w;s.lh=h;SPR[key]=s;return s;}
function cloudSpr(i){return sprite('cl'+i,300,140,c=>{const r=mulberry(50+i);c.translate(150,95);const puffs=[];for(let k=0;k<6;k++)puffs.push([-95+k*38+r()*10,-r()*30-(k>0&&k<5?20:0),30+r()*22]);
  c.fillStyle='rgba(255,255,255,.95)';for(const[x,y,rd]of puffs){ell(c,x,y,rd,rd);c.fill();}rr(c,-110,-20,220,40,20);c.fill();
  c.strokeStyle='rgba(170,205,230,.6)';c.lineWidth=3;c.beginPath();c.arc(-30,-30,16,.5,4.6);c.stroke();c.beginPath();c.arc(40,-22,12,3.6,7.5);c.stroke();});}
function thornSpr(wi){return sprite('th'+wi,140,130,c=>{c.translate(70,118);
  const gr=c.createRadialGradient(0,-40,5,0,-40,68);gr.addColorStop(0,'rgba(255,60,200,.65)');gr.addColorStop(1,'rgba(255,60,200,0)');c.fillStyle=gr;c.fillRect(-70,-118,140,130);
  const cry=wi===4||wi===6;const dark=cry?'#2a1a55':'#24113a',mid=cry?'#4a3a9a':'#4b2370';
  if(cry){for(const[dx,h,w]of[[-22,70,22],[8,92,26],[30,60,20],[-4,50,22]]){poly(c,[dx-w/2,0,dx+w/2,0,dx+w/2,-h*.7,dx,-h,dx-w/2,-h*.7]);c.fillStyle=dark;c.fill();c.strokeStyle='#ff5ad0';c.lineWidth=2;c.stroke();poly(c,[dx-w/2+4,-4,dx-2,-4,dx-2,-h*.85,dx-w/2+4,-h*.66]);c.fillStyle=mid;c.fill();}return;}
  for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.32,l=50+(i%3)*14;c.save();c.rotate(a+Math.PI/2);c.beginPath();c.moveTo(-9,0);c.quadraticCurveTo(-12,-l*.6,0,-l);c.quadraticCurveTo(12,-l*.6,9,0);c.closePath();c.fillStyle=i%2?dark:mid;c.fill();c.strokeStyle='rgba(255,90,210,.8)';c.lineWidth=1.8;c.stroke();c.restore();}
  ell(c,0,-6,26,12);c.fillStyle=dark;c.fill();
  for(let i=0;i<5;i++){c.save();c.rotate(-1.1+i*.55);poly(c,[-3,-30,3,-30,0,-52]);c.fillStyle='#120820';c.fill();c.restore();}});}
function ringSpr(){return sprite('ring',60,60,c=>{c.translate(30,30);c.beginPath();c.arc(0,0,19,0,7);c.lineWidth=13;c.strokeStyle='#ffffff';c.stroke();c.lineWidth=9.6;c.strokeStyle='#b81e74';c.stroke();const q=c.createLinearGradient(-20,-24,20,24);q.addColorStop(0,'#ffc4e4');q.addColorStop(.45,'#ff62b6');q.addColorStop(1,'#e23a95');c.lineWidth=6.8;c.strokeStyle=q;c.stroke();c.lineCap='round';c.lineWidth=2.4;c.strokeStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(0,0,20.4,3.5,4.9);c.stroke();c.beginPath();c.arc(0,0,20.4,5.15,5.25);c.stroke();c.lineWidth=1.8;c.strokeStyle='rgba(255,214,238,.8)';c.beginPath();c.arc(0,0,17.4,.5,1.5);c.stroke();});}

// ---------- unicorn drawing ----------
let AMB=null;const AMC={};
/* svjetlo svijeta malo oboji likove, da pripadaju pozadini */
function A(h){if(!AMB)return h;const k=h+AMB[0];return AMC[k]||(AMC[k]=mix(h,AMB[0],AMB[1]));}
function lg(c,x0,y0,x1,y1,stops){const gr=c.createLinearGradient(x0,y0,x1,y1);stops.forEach((s,i)=>gr.addColorStop(s[0],s[1]));return gr;}
/* pramen: sužava se prema vrhu, tamniji korijen, svijetli odsjaj, rub u svojoj boji */
function lock(c,x0,y0,x1,y1,x2,y2,x3,y3,w,col,ol=1.7,root=.35){const n=11,Lp=[],Rp=[],M=[];
  for(let i=0;i<=n;i++){const t=i/n,u=1-t,x=u*u*u*x0+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x3,y=u*u*u*y0+3*u*u*t*y1+3*u*t*t*y2+t*t*t*y3;
    let dx=3*u*u*(x1-x0)+6*u*t*(x2-x1)+3*t*t*(x3-x2),dy=3*u*u*(y1-y0)+6*u*t*(y2-y1)+3*t*t*(y3-y2);const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    const h=w*.5*Math.pow(Math.sin(Math.PI*(root+(1-root)*t)),.75);Lp.push([x-dy*h,y+dx*h]);Rp.push([x+dy*h,y-dx*h]);M.push([x+dy*h*.35,y-dx*h*.35]);}
  const P=Lp.concat(Rp.reverse());c.beginPath();c.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)c.lineTo(P[i][0],P[i][1]);c.closePath();c.lineJoin='round';
  if(ol){c.strokeStyle=C(dk(col,.38));c.lineWidth=ol*2;c.stroke();}
  c.fillStyle=lg(c,x0,y0,x3,y3,[[0,C(dk(col,.16))],[.35,C(col)],[1,C(lt(col,.38))]]);c.fill();
  c.beginPath();c.moveTo(M[2][0],M[2][1]);for(let i=3;i<n-1;i++)c.lineTo(M[i][0],M[i][1]);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=Math.max(1,w*.13);c.lineCap='round';c.stroke();}
function legPts(hx,hy,a1,a2){const kx=hx+Math.sin(a1)*24,ky=hy+Math.cos(a1)*24,fx=kx+Math.sin(a2)*23,fy=ky+Math.cos(a2)*23;return[hx,hy,kx,ky,fx,fy];}
function limb(c,p,r,g){const seg=(x0,y0,r0,x1,y1,r1)=>{const a=Math.atan2(y1-y0,x1-x0);c.beginPath();c.arc(x0,y0,r0+g,a+Math.PI/2,a-Math.PI/2);c.arc(x1,y1,r1+g,a-Math.PI/2,a+Math.PI/2);c.closePath();c.fill();};seg(p[0],p[1],r[0],p[2],p[3],r[1]);seg(p[2],p[3],r[1],p[4],p[5],r[2]);}
const LR=[13,7,5.6];
function hoof(c,P,p,a2,far){c.save();c.translate(p[4],p[5]);c.rotate(-a2);const h=far?dk(P.hoof,.22):P.hoof;
  c.beginPath();c.moveTo(-5.6,1);c.lineTo(5.8,1);c.quadraticCurveTo(9.5,7,9.8,10.5);c.lineTo(-7.4,10.5);c.quadraticCurveTo(-7,5,-5.6,1);c.closePath();c.strokeStyle=C(P.ol);c.lineWidth=4.4;c.lineJoin='round';c.stroke();c.fillStyle=lg(c,0,0,0,11,[[0,C(lt(h,.35))],[1,C(dk(h,.08))]]);c.fill();
  c.beginPath();c.moveTo(3,3);c.quadraticCurveTo(6,6,6.5,9);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.8;c.stroke();
  /* čuperak iznad kopita */
  const f=far?dk(P.fl,.18):P.fl;c.beginPath();c.moveTo(-6.6,-4);c.quadraticCurveTo(-11,2,-9.5,6.5);c.quadraticCurveTo(-6,3.6,-4,5.8);c.quadraticCurveTo(-1,2.8,1.4,5.6);c.quadraticCurveTo(4,2.6,7.2,4.6);c.quadraticCurveTo(7.6,-1,6.2,-4);c.closePath();c.fillStyle=C(f);c.fill();c.strokeStyle=C(P.ol,.55);c.lineWidth=1.2;c.stroke();c.restore();}
function feather(c,l,w,c0,c1,ol){c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-w*.9,-l*.25,-w*.75,-l*.85,w*.1,-l);c.bezierCurveTo(w*.75,-l*.8,w*.8,-l*.25,0,0);c.closePath();c.strokeStyle=C(ol);c.lineWidth=2.6;c.stroke();c.fillStyle=lg(c,0,0,0,-l,[[0,C(c0)],[.55,C(c0)],[1,C(c1)]]);c.fill();
  c.beginPath();c.moveTo(0,-l*.12);c.quadraticCurveTo(-w*.12,-l*.5,w*.08,-l*.84);c.strokeStyle=C(ol,.35);c.lineWidth=1;c.stroke();}
function wingD(c,P,x,y,rot,far){c.save();c.translate(x,y);c.rotate(rot);if(far)c.scale(.92,.92);const W0=far?dk(P.wing,.1):P.wing,tip=mix(P.wing,P.mane[P.mane.length>5?4:0],far?.5:.42);
  for(const[n,l0,l1,w,a0,a1,ty]of[[6,66,40,9.5,.05,-1.25,1],[5,44,28,9,.1,-1.05,.5],[4,26,18,8,.12,-.85,0]])for(let i=n-1;i>=0;i--){const t=i/(n-1);c.save();c.rotate(a0+(a1-a0)*t);feather(c,l0+(l1-l0)*t,w,W0,mix(W0,tip,ty),P.ol2);c.restore();}
  ell(c,-2,-3,8.5,7,-.5);c.fillStyle=C(lt(W0,.5));c.fill();c.restore();}
const UPAL={};
function uniPal(ui){const k=ui+(AMB?AMB[0]:'');if(UPAL[k])return UPAL[k];const U=UNIS[ui];const b=A(U.body);return UPAL[k]={body:b,mane:U.mane.map(m=>A(m==='#ffffff'?mix(U.line,'#ffffff',.72):m)),horn:A(U.horn),hoof:A(U.hoof),eye:U.eye,wing:A(U.wing),line:U.line,ol:mix(dk(U.line,.42),'#4a2c6b',.28),ol2:mix(dk(U.line,.12),b,.12),sh:mix(b,mix(U.line,'#7a6ae0',.35),.42),fl:lt(A(mix(U.body,U.line,.22)),.35)};}
function eyeBig(c,x,y,rx,ry,iris,lash,look=1){ell(c,x,y,rx,ry);c.fillStyle='#ffffff';c.fill();c.save();c.clip();
  ell(c,x+look*rx*.14,y+ry*.06,rx*.86,ry*.9);c.fillStyle=lg(c,x,y-ry,x,y+ry,[[0,C(dk(iris,.5))],[.55,C(iris)],[1,C(lt(iris,.55))]]);c.fill();
  ell(c,x+look*rx*.2,y+ry*.04,rx*.46,ry*.52);c.fillStyle='#1a1030';c.fill();ell(c,x+rx*.42,y-ry*.42,rx*.36,ry*.3);c.fillStyle='#ffffff';c.fill();ell(c,x-rx*.3,y+ry*.46,rx*.2,ry*.15);c.fill();
  c.fillStyle='rgba(60,30,90,.18)';c.fillRect(x-rx,y-ry,rx*2,ry*.42);c.restore();
  c.beginPath();c.moveTo(x-rx*1.14,y-ry*.2);c.bezierCurveTo(x-rx*.85,y-ry*1.3,x+rx*.75,y-ry*1.36,x+rx*1.08,y-ry*.3);c.strokeStyle=C(lash);c.lineWidth=rx*.36;c.lineCap='round';c.stroke();}
function drawRider(c,t,air,part){c.save();c.translate(-6,-93);c.scale(1.1,1.1);
  const skin=A('#ffdcc4'),skS=A('#f0b697'),skL=A('#b8765a'),hair=A('#e09a4a'),hL=A('#b06a28'),top=A('#ff72b4'),tD=A('#a8306f'),pant=A('#9d84e6'),pD=A('#5b43a0'),boot=A('#ff5fa2');
  const sw=Math.sin(t*9)*4,up=air?-3:Math.sin(t*13)*.8;c.translate(0,up*.4);
  /* konjski rep */
  for(const[dx,w,cc]of[[0,13,hair],[5,9,lt(hair,.18)],[-4,8,dk(hair,.1)]])lock(c,-11,-68,-27,-76+dx*.4+sw*.3,-39+dx,-58+sw,-33+dx*1.3,-34+sw*1.3+dx*.5,w,cc,1.6,.28);
  /* noga i čizma */
  c.fillStyle=C(pD);limb(c,[-1,2,15,13,11,31],[7.6,6.4,4.8],1.9);c.fillStyle=lg(c,0,0,14,30,[[0,C(lt(pant,.22))],[1,C(pant)]]);limb(c,[-1,2,15,13,11,31],[7.6,6.4,4.8],0);
  c.beginPath();c.moveTo(4.6,23);c.lineTo(17,25);c.lineTo(16.6,31);c.quadraticCurveTo(25,33,24,38.5);c.lineTo(5.6,38.5);c.quadraticCurveTo(3.4,31,4.6,23);c.closePath();c.strokeStyle=C(dk(boot,.42));c.lineWidth=3.4;c.lineJoin='round';c.stroke();c.fillStyle=lg(c,4,22,18,40,[[0,C(lt(boot,.32))],[1,C(boot)]]);c.fill();
  c.beginPath();c.moveTo(5.4,25);c.lineTo(16.6,26.8);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2.4;c.stroke();
  /* jakna */
  c.beginPath();c.moveTo(-7,-36);c.bezierCurveTo(-14,-30,-15,-8,-13,5);c.quadraticCurveTo(0,10,12,4);c.bezierCurveTo(14,-10,13,-26,8,-36);c.closePath();c.strokeStyle=C(tD);c.lineWidth=3.8;c.stroke();c.fillStyle=lg(c,-12,-34,12,6,[[0,C(lt(top,.28))],[.5,C(top)],[1,C(dk(top,.14))]]);c.fill();
  c.save();c.clip();ell(c,-13,-8,8,24);c.fillStyle=C(tD,.22);c.fill();c.beginPath();c.moveTo(-15,0);c.quadraticCurveTo(0,6,14,0);c.lineTo(14,10);c.lineTo(-15,10);c.fillStyle='rgba(255,255,255,.75)';c.fill();c.restore();
  heartP(c,5,-14,5.4);c.fillStyle='#ffffff';c.fill();
  rr(c,-9,-40,19,8,4);c.fillStyle=C(lt(top,.55));c.fill();c.strokeStyle=C(tD);c.lineWidth=1.6;c.stroke();
  /* glava */
  const HX=3,HY=-57;ell(c,HX,HY,18.5,17.6);c.strokeStyle=C(skL);c.lineWidth=3.2;c.stroke();c.fillStyle=lg(c,HX,HY-17,HX-4,HY+18,[[0,C(lt(skin,.35))],[.6,C(skin)],[1,C(skS)]]);c.fill();
  ell(c,14,-48.5,5,3);c.fillStyle='rgba(255,110,140,.42)';c.fill();
  eyeBig(c,9.5,-56.5,4.8,6.4,'#8a4a22','#4a2418');eyeBig(c,18.6,-57,2.3,5.4,'#8a4a22','#4a2418',.4);
  c.beginPath();c.moveTo(4.6,-61);c.lineTo(1.8,-63.4);c.moveTo(5.4,-63);c.lineTo(3.4,-66);c.strokeStyle=C('#4a2418');c.lineWidth=1.4;c.stroke();
  c.beginPath();c.moveTo(4.8,-66.2);c.quadraticCurveTo(8.6,-70.4,13,-68.6);c.strokeStyle=C(hL);c.lineWidth=1.5;c.stroke();
  c.beginPath();c.arc(16.6,-51,1.7,.2,1.9);c.strokeStyle=C(skL);c.lineWidth=1.3;c.stroke();
  c.beginPath();c.moveTo(10,-46.6);c.quadraticCurveTo(14,-41,18,-46.4);c.quadraticCurveTo(14,-44.6,10,-46.6);c.closePath();c.fillStyle=C('#d6476a');c.fill();c.strokeStyle=C('#a83a4e');c.lineWidth=1.3;c.stroke();
  ell(c,-4,-53,3.4,4.4);c.fillStyle=C(skin);c.fill();c.strokeStyle=C(skL);c.lineWidth=1.5;c.stroke();
  /* kosa */
  c.beginPath();c.moveTo(-10,-46);c.bezierCurveTo(-21,-56,-18,-80,3,-79);c.bezierCurveTo(17,-79,24,-70,22,-61);c.bezierCurveTo(18,-69,12,-70,7,-70);c.bezierCurveTo(1,-66,-3,-62,-4,-57);c.bezierCurveTo(-8,-55,-8,-50,-10,-46);c.closePath();c.strokeStyle=C(hL);c.lineWidth=3.2;c.stroke();c.fillStyle=lg(c,2,-80,-6,-48,[[0,C(lt(hair,.34))],[.5,C(hair)],[1,C(dk(hair,.1))]]);c.fill();
  lock(c,6,-77,13,-77,21,-71,22,-60,8,lt(hair,.12),1.2,.3);lock(c,5,-77,10,-74,13,-69,14,-63,7.5,hair,1.2,.3);lock(c,3,-77,3,-72,1,-66,1,-59,8,lt(hair,.08),1.2,.3);lock(c,-3,-75,-9,-68,-9,-58,-7,-43,8,hair,1.2,.3);
  c.beginPath();c.arc(1,-61,14.6,3.75,5.1);c.strokeStyle='rgba(255,244,214,.75)';c.lineWidth=2.8;c.lineCap='round';c.stroke();
  /* mašna */
  c.save();c.translate(-11,-71);c.rotate(-.55);for(const s of[-1,1]){c.beginPath();c.moveTo(0,0);c.bezierCurveTo(s*5,-11,s*15,-9,s*14,0);c.bezierCurveTo(s*15,8,s*5,8,0,0);c.closePath();c.strokeStyle=C('#a02463');c.lineWidth=2.8;c.stroke();c.fillStyle=lg(c,0,-8,0,8,[[0,C(A('#ff9ccb'))],[1,C(A('#ff4f9a'))]]);c.fill();}ell(c,0,0,3.8,3.8);fs(c,A('#ffb3d6'),'#a02463',1.6);c.restore();
  /* ruka */
  c.fillStyle=C(tD);limb(c,[0,-26,11,-14,22,-14],[6,5.2,4.4],1.8);c.fillStyle=lg(c,0,-28,20,-10,[[0,C(lt(top,.3))],[1,C(top)]]);limb(c,[0,-26,11,-14,22,-14],[6,5.2,4.4],0);
  ell(c,26,-14.4,4.6,4.4);c.strokeStyle=C(skL);c.lineWidth=2.6;c.stroke();c.fillStyle=C(skin);c.fill();ell(c,21.8,-14,2,5);c.fillStyle='rgba(255,255,255,.85)';c.fill();
  c.restore();}
function drawUni(c,ui,t,st){
  const P=uniPal(ui),ph=st.ph||0,air=st.air,wv=t*8,n=P.mane.length,wa=st.wing||0;
  const bob=air?0:-Math.abs(Math.sin(ph))*4;const tilt=air?Math.max(-.16,Math.min(.12,(st.vy||0)/4000)):Math.sin(ph*2)*.025;
  c.save();c.translate(0,bob);c.rotate(tilt);c.lineCap='round';c.lineJoin='round';
  const BG=lg(c,20,-165,4,-6,[[0,C(lt(P.body,.7))],[.42,C(P.body)],[.72,C(mix(P.body,P.sh,.45))],[.86,C(mix(P.body,P.sh,.2))],[1,C(P.body)]]);
  const FG=lg(c,0,-70,0,-4,[[0,C(mix(P.body,P.sh,.95))],[1,C(mix(P.body,P.sh,.65))]]);
  /* rep */
  for(let i=0;i<7;i++){const o=i-3,w=Math.sin(wv+i*.7)*6,w2=Math.cos(wv*.8+i)*5;lock(c,-46,-80+o*1.2,-72,-104+o*4+w*.5,-88+o*2,-62+o*5-w,-112+Math.abs(o)*4+w2,-34+o*7+w*1.2,14,P.mane[(i+n)%n],1.7,.22);}
  wingD(c,P,-6,-84,-.15-wa*.9,1);
  let FL,BL;if(air){FL=[[.95,-.45],[1.2,-.15]];BL=[[-.95,-.35],[-.7,-.65]];}else{const s=Math.sin(ph),s2=Math.sin(ph+Math.PI);FL=[[s*.75,s*.75-Math.max(0,Math.cos(ph))*1.25],[s2*.75,s2*.75-Math.max(0,Math.cos(ph+Math.PI))*1.25]];BL=[[s2*.65,s2*.65+Math.max(0,Math.cos(ph+Math.PI))*.9],[s*.65,s*.65+Math.max(0,Math.cos(ph))*.9]];}
  const fF=legPts(33,-57,...FL[1]),fB=legPts(-31,-57,...BL[1]),nF=legPts(30,-57,...FL[0]),nB=legPts(-34,-57,...BL[0]);
  for(const[p,a]of[[fF,FL[1][1]],[fB,BL[1][1]]]){c.fillStyle=C(P.ol);limb(c,p,LR,2.1);hoof(c,P,p,a,1);c.fillStyle=FG;limb(c,p,LR,0);}
  c.fillStyle=C(P.ol);limb(c,nF,LR,2.1);limb(c,[nB[0],nB[1]-3,...nB.slice(2)],[17,7.4,5.6],2.1);hoof(c,P,nF,FL[0][1],0);hoof(c,P,nB,BL[0][1],0);
  /* drugo uho */
  c.beginPath();c.moveTo(50,-156);c.quadraticCurveTo(50,-172,59,-180);c.quadraticCurveTo(64,-168,60,-155);c.closePath();c.strokeStyle=C(P.ol);c.lineWidth=4;c.stroke();c.fillStyle=C(mix(P.body,P.sh,.8));c.fill();
  /* tijelo, vrat i glava u jednom obrisu */
  const bp=()=>{c.beginPath();c.moveTo(-51,-72);c.bezierCurveTo(-53,-92,-36,-98,-16,-93);c.bezierCurveTo(0,-90,11,-91,18,-100);c.bezierCurveTo(27,-112,30,-128,34,-142);c.bezierCurveTo(39,-160,58,-165,70,-155);c.bezierCurveTo(79,-148,83,-137,91,-129);c.bezierCurveTo(99,-121,97,-109,87,-107);c.bezierCurveTo(79,-105,72,-108,65,-110);c.bezierCurveTo(58,-108,55,-104,54,-98);c.bezierCurveTo(53,-86,57,-76,50,-61);c.bezierCurveTo(45,-48,30,-43,14,-42);c.bezierCurveTo(-4,-39,-20,-41,-34,-44);c.bezierCurveTo(-50,-48,-52,-58,-51,-72);c.closePath();};
  bp();c.strokeStyle=C(P.ol);c.lineWidth=4.4;c.stroke();c.fillStyle=BG;c.fill();
  c.save();bp();c.clip();
  const sh=(x,y,rx,ry,r,a)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(rx,ry);const gr=c.createRadialGradient(0,0,.1,0,0,1);gr.addColorStop(0,C(P.sh,a));gr.addColorStop(1,C(P.sh,0));c.fillStyle=gr;c.fillRect(-1,-1,2,2);c.restore();};
  sh(0,-38,60,20,0,.95);sh(52,-104,24,17,-.5,.95);sh(26,-118,14,34,.35,.6);sh(-52,-64,18,30,0,.7);
  ell(c,90,-115,14,12,.3);c.fillStyle=C(mix(P.body,A('#ffb3cf'),.5),.75);c.fill();
  c.beginPath();c.moveTo(-44,-85);c.bezierCurveTo(-34,-92,-22,-90,-12,-88);c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=5;c.stroke();ell(c,-38,-74,9,12,.5);c.fillStyle='rgba(255,255,255,.35)';c.fill();c.beginPath();c.moveTo(49,-94);c.quadraticCurveTo(49,-80,46,-68);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=4;c.stroke();c.restore();
  /* bliže noge stapaju se s tijelom */
  c.fillStyle=BG;limb(c,[nB[0],nB[1]-3,...nB.slice(2)],[17,7.4,5.6],0);if(Math.abs(nF[4]-nB[4])<46||Math.abs(nF[2]-nB[2])<30){c.save();c.beginPath();c.rect(-90,-40,220,90);c.clip();c.fillStyle=C(P.ol);limb(c,nF,LR,2.1);hoof(c,P,nF,FL[0][1],0);c.restore();}c.fillStyle=BG;limb(c,nF,LR,0);
  for(const p of[nF,nB]){c.beginPath();c.moveTo(p[0]+4,p[1]+10);c.lineTo(p[2]+2,p[3]);c.lineTo(p[4]+1.6,p[5]-3);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2.6;c.stroke();c.beginPath();c.moveTo(p[2]-5,p[3]+1);c.lineTo(p[4]-3.8,p[5]-2);c.strokeStyle=C(P.sh,.75);c.lineWidth=2.8;c.stroke();}
  c.beginPath();c.arc(-36,-60,16.5,-.95,.75);c.moveTo(16,-62);c.quadraticCurveTo(17,-50,22,-45);c.strokeStyle=C(P.ol,.28);c.lineWidth=2;c.stroke();
  /* sedlo */
  c.beginPath();c.moveTo(-24,-94);c.quadraticCurveTo(-6,-89,13,-96);c.quadraticCurveTo(19,-76,12,-63);c.quadraticCurveTo(-5,-57,-22,-63);c.quadraticCurveTo(-28,-78,-24,-94);c.closePath();const sd=A(UNIS[ui].mane[Math.min(5,n-1)]===('#ffffff')?'#b08cff':UNIS[ui].mane[Math.min(5,n-1)]);c.strokeStyle=C(dk(sd,.45));c.lineWidth=3.6;c.stroke();c.fillStyle=lg(c,0,-95,0,-60,[[0,C(lt(sd,.3))],[1,C(dk(sd,.05))]]);c.fill();
  c.beginPath();c.moveTo(-22.5,-67);c.quadraticCurveTo(-5,-61,12.5,-67);c.strokeStyle=C(A('#ffd766'));c.lineWidth=3;c.stroke();star5(c,-15,-74,4.6,2.1,.2);c.fillStyle=C(A('#ffe48a'));c.fill();
  wingD(c,P,-19,-80,-.3-wa*.9,0);
  /* griva */
  const B=[[46,-158],[41,-151],[37,-142],[34,-132],[31,-122],[27,-112],[22,-103]];
  B.forEach((b,i)=>{const w=Math.sin(wv+i*.9)*4;lock(c,b[0]+3,b[1],b[0]-14,b[1]-7+w*.5,b[0]-20,b[1]+14-w,b[0]-17-i*.6+w,b[1]+37+w,14.5,P.mane[i%n],1.7,.25);});
  B.slice(0,6).forEach((b,i)=>{const w=Math.sin(wv+i*.9+1.4)*3;lock(c,b[0]+4,b[1]+3,b[0]-4,b[1]+2,b[0]-7,b[1]+16-w,b[0]-1+w,b[1]+31,9,P.mane[(i+2)%n],1.4,.25);});
  /* uho */
  c.beginPath();c.moveTo(40,-152);c.quadraticCurveTo(37,-170,45,-182);c.quadraticCurveTo(54,-172,54,-155);c.closePath();c.strokeStyle=C(P.ol);c.lineWidth=4;c.stroke();c.fillStyle=BG;c.fill();c.beginPath();c.moveTo(43.6,-156);c.quadraticCurveTo(42,-168,46,-175);c.quadraticCurveTo(51,-168,50.6,-157);c.closePath();c.fillStyle=C(A('#ffb8d2'));c.fill();
  /* rog */
  c.save();c.translate(63,-158);c.rotate(.5);const hg=c.createRadialGradient(0,-28,2,0,-28,34);hg.addColorStop(0,'rgba(255,250,200,.6)');hg.addColorStop(1,'rgba(255,250,200,0)');c.fillStyle=hg;c.fillRect(-34,-62,68,68);
  c.beginPath();c.moveTo(-7.6,1);c.quadraticCurveTo(0,4,7.6,1);c.lineTo(.8,-45);c.lineTo(-.8,-45);c.closePath();c.strokeStyle=C(dk(P.horn,.48));c.lineWidth=3.6;c.stroke();c.fillStyle=lg(c,-8,0,8,0,[[0,C(dk(P.horn,.14))],[.45,C(lt(P.horn,.6))],[1,C(P.horn)]]);c.fill();
  for(let k=0;k<4;k++){const y=-4-k*10,w=6.6-k*1.45;c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y+1,w,y-6);c.strokeStyle=C(dk(P.horn,.34));c.lineWidth=1.8;c.stroke();}
  const tw=.6+.4*Math.sin(t*5);star5(c,2,-46,6.5*tw,2.2*tw,t);c.fillStyle='#ffffff';c.fill();c.restore();
  /* lice */
  ell(c,72,-121,8,5,.2);c.fillStyle='rgba(255,120,165,.42)';c.fill();
  const blink=((t*1000|0)%3800)<120;const ec=mix(P.eye,'#2a1838',.35);
  if(blink){c.beginPath();c.moveTo(55,-138);c.quadraticCurveTo(64,-130,72,-138);c.strokeStyle=C(ec);c.lineWidth=3;c.stroke();}else eyeBig(c,64,-138,8,11.4,lt(P.eye,.12),ec);
  c.beginPath();c.moveTo(56,-143);c.lineTo(50.5,-146.5);c.moveTo(57.5,-146.5);c.lineTo(53,-151.6);c.moveTo(60.5,-149.4);c.lineTo(58,-155);c.strokeStyle=C(ec);c.lineWidth=2.3;c.stroke();
  ell(c,91,-120,2,2.7,.5);c.fillStyle=C(P.ol,.85);c.fill();c.beginPath();c.moveTo(90,-111);c.quadraticCurveTo(83,-107.5,78,-113);c.strokeStyle=C(P.ol,.85);c.lineWidth=2.2;c.stroke();
  /* šiške */
  const fw=Math.sin(wv)*2;lock(c,51,-160,60,-172,76,-164,79,-146+fw,10.5,P.mane[0],1.6,.25);lock(c,49,-160,56,-170,66,-163,70,-150+fw,9,P.mane[1%n],1.5,.25);lock(c,47,-159,50,-167,56,-160,55,-147+fw,8.5,P.mane[2%n],1.5,.25);
  if(XON&&!st.plain){c.save();c.translate(44,-158);c.scale(.74,.74);c.translate(-40,160);santaHat(c,t);c.restore();}
  if(st.rider){/* uzde */c.beginPath();c.moveTo(82,-127);c.quadraticCurveTo(78,-116,80,-109);c.moveTo(80,-117);c.quadraticCurveTo(50,-92,23,-109);c.strokeStyle=C(dk(sd,.3));c.lineWidth=3.4;c.stroke();c.strokeStyle=C(lt(sd,.25));c.lineWidth=1.6;c.stroke();drawRider(c,t,air);}
  c.restore();
}

// ---------- image layers ----------
const TWL=1280;const IMG={};
function loadImg(src){return new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src='a/'+src;});}
function loadWorld(wi){const id=WORLDS[wi].id;if(IMG[id])return IMG[id].p;const m=META[id];const o=IMG[id]={ready:false};
  o.p=Promise.all([loadImg(m.sky),...m.layers.map(l=>loadImg(l.src)),loadImg(m.ground.src),loadImg(m.map),loadImg(m.mapg)]).then(a=>{o.sky=a[0];o.layers=m.layers.map((l,i)=>Object.assign({img:a[1+i]},l));o.ground=Object.assign({img:a[1+m.layers.length]},m.ground);o.map=a[2+m.layers.length];o.mapg=a[3+m.layers.length];o.ready=true;return o;});return o.p;}
function W_(wi){const o=IMG[WORLDS[wi].id];return o&&o.ready?o:null;}
function tiles(c,img,par,camX,y,h,mir,drift){const off=camX*par+drift;let k=Math.floor(off/TWL);let x=k*TWL-off;for(;x<W;x+=TWL,k++){if(mir&&(k&1)){c.save();c.translate(x+TWL,y);c.scale(-1,1);c.drawImage(img,-.6,0,TWL+1.2,h);c.restore();}else c.drawImage(img,x-.6,y,TWL+1.2,h);}}
function drawBack(c,wi,camX,camY,t){const o=W_(wi);if(!o){c.fillStyle='#bfe3f2';c.fillRect(0,0,W,H);return;}
  const sy=Math.max(-camY,0);c.drawImage(o.sky,0,-40+sy*.04,W,H+80);
  for(const l of o.layers){if(!l.img)continue;const yy=l.y*H+(l.top0?0:sy*l.par*.7);const drift=(l.par<.05&&l.y<.4)?t*8:0;tiles(c,l.img,l.par,camX,yy,l.h*H,l.mir,drift);}}
// ---------- level generation ----------
function genLevel(wi,li){
  const r=mulberry(1000+wi*37+li*11);const d=Math.min(1,(wi*NL+li)/(WORLDS.length*NL-1));const F=WORLDS[wi].feat;
  const len=21000+wi*1400+li*1700;
  const L={wi,li,ground:[],plats:[],rings:[],thorns:[],stars:[],boosts:[],tramps:[],hearts:[],storms:[],bobs:[],bubbles:[],cands:[],len,checks:[],end:0,mobs:[],crates:[],zones:[],signs:[],cnt:{crates:0,stomp:0,secret:0}};
  const ground=(a,b)=>L.ground.push([a,b]);
  const row=(x0,n,y,dx=58)=>{for(let i=0;i<n;i++)L.rings.push({x:x0+i*dx,y,got:0});};
  const arc=(x0,x1,y0,h,n)=>{for(let i=0;i<n;i++){const t=(i+.5)/n;L.rings.push({x:x0+(x1-x0)*t,y:y0-Math.sin(t*Math.PI)*h,got:0});}};
  let x=1000;ground(-800,x);row(420,6,GY-55);
  let last='',lastH=0;const MB=MOB_W[wi];let mbi=0;
  const mob=(mx,o)=>{let k=MB[mbi++%MB.length];if(wi===7)k=MB[(mbi+li)%MB.length];const m=Object.assign({k,x:mx,ph:r()*6},o||{});if(m.by!=null&&m.k!=='imp')m.k='imp';if(m.k==='log')m.x+=260;L.mobs.push(m);return m;};
  const box=(bx,by,k)=>L.crates.push({x:bx,y:by,k:k||'box'});
  /* ono što svaka razina mora imati, redom kroz razinu */
  const must=[[.1,'mob'],[.18,'crates'],[.27,'twin'],[.42,'mob'],[.5,'zone'],[.63,'crates'],[.7,'mob'],[.79,'mob'],[.88,'crates']];
  while(x<len){
    const o=['flat','gap','islands','gap','flat','boost','pit'];if(d>.1)o.push('thorns2');if(d>.2)o.push('stairs','pit');if(d>.3)o.push('thorns3');
    if(F.tramp)o.push('tramp','tramp');if(F.mover)o.push('mover','mover','vmover');if(F.storm)o.push('storm','storm');if(F.bob)o.push('bob','bob');if(F.bubble)o.push('bubbles','bubbles','bubbles');
    o.push('mob','crates');let k=o[r()*o.length|0];if(k===last)k=k==='flat'?'gap':'flat';if(must.length&&x>len*must[0][0])k=must.shift()[1];if(k==='zone'&&!zoneFor(wi,li))k='twin';last=k;
    switch(k){
    case 'flat':{const w=520+r()*380;ground(x,x+w);if(r()<.5)row(x+90,5,GY-55);else arc(x+60,x+w-120,GY-60,120,6);
      if(r()<.9){if(r()<.15+d*.35){L.thorns.push({x:x+w*.5},{x:x+w*.5+95});}else L.thorns.push({x:x+w*.62});}
      if(r()<.2&&x-lastH>3000){L.hearts.push({x:x+w*.3,y:GY-230,got:0});lastH=x;}x+=w;break;}
    case 'mob':{const w=1250;ground(x,x+w);const a=mob(x+420);if(a.k==='wind'){row(x+420,7,GY-55);}else arc(x+300,x+540,GY-80,a.k==='lolly'?250:190,5);const b=mob(x+(a.k==='log'?1010:880));if(b.k!=='wind')arc(x+760,x+1000,GY-80,b.k==='lolly'?250:190,5);if(r()<.35&&x-lastH>3000){L.hearts.push({x:x+650,y:GY-250,got:0});lastH=x;}x+=w;break;}
    case 'crates':{const w=1000,v=r()*3|0,q=x+400;ground(x,x+w);if(v===0){for(const[a,b]of[[0,0],[66,0],[132,0],[33,1],[99,1],[66,2]])box(q+a,GY-b*64);}else if(v===1){for(const a of[-60,130,320]){box(q+a,GY);if(a===130)box(q+a,GY-64);}row(q+400,3,GY-55);}else{for(let i=0;i<3;i++)box(q,GY-i*64);box(q+200,GY);box(q+266,GY);box(q+233,GY-64);}row(x+110,4,GY-55);x+=w;break;}
    case 'twin':{const w=2860;ground(x,x+w);L.signs.push({x:x+110});L.plats.push({x:x+330,w:180,y:GY-150});L.plats.push({x:x+590,w:170,y:GY-250});row(x+370,3,GY-208,50);row(x+625,3,GY-308,50);
      for(let i=0;i<6;i++){const px=x+840+i*320,py=GY-330-(i%2)*30;L.plats.push(i===3?{x:px,w:210,y:py,mv:{ax:0,ay:34,sp:1.4,ph:1}}:{x:px,w:230,y:py});row(px+20,5,py-58,48);if(i===2||i===4&&d>.3)L.mobs.push({k:'imp',x:px+140,ph:r()*6,by:py,rg:44});if(i===5){box(px+90,py);box(px+156,py);box(px+123,py-64);}}
      L.plats.push({x:x+1590,w:170,y:GY-640});box(x+1675,GY-640,'chest');L.cands.push({x:x+2100,y:GY-560});
      for(const a of[700,1500,2250])L.thorns.push({x:x+a});row(x+950,5,GY-55);row(x+1800,5,GY-55);mob(x+1130);x+=w;break;}
    case 'zone':{const k2=zoneFor(wi,li),w=k2==='fly'?3400:k2==='cart'?3600:3300,z={k:k2,a:x,b:x+w,holes:[]};L.zones.push(z);
      if(k2==='cart'){for(const f of d<.4?[.3,.52,.76]:[.26,.43,.6,.78]){const hw=170+d*50,h=x+w*f;z.holes.push([h,h+hw]);arc(h-90,h+hw+90,zoneY(z,h)-70,170,6);}for(const f of[.16,.36,.68,.9])row(x+w*f,4,zoneY(z,x+w*f+80)-62,54);L.cands.push({x:x+w*.52+90,y:zoneY(z,x+w*.52)-330});}
      else if(k2==='slide'){for(let q=x+240;q<x+w-200;q+=62)if(((q-x)/620|0)%3!==2)L.rings.push({x:q,y:zoneY(z,q)-60,got:0});L.cands.push({x:x+w*.5,y:zoneY(z,x+w*.5)-300});}
      else{const fy=q=>GY-235-Math.sin((q-x)/330)*135;for(let q=x+240;q<x+w-160;q+=66)L.rings.push({x:q,y:fy(q)-68,got:0});for(let i=0;i<(d<.4?4:6);i++){const q=x+620+i*(d<.4?660:450),up=fy(q)<GY-235;L.storms.push({x:q,y:up?GY-95:GY-455,ph:r()*6,sp:1.2,amp:16});}L.cands.push({x:x+w*.55,y:fy(x+w*.55)-70});}
      x+=w;const e=700;ground(x,x+e);row(x+200,5,GY-55);x+=e;break;}
    case 'thorns2':{const w=1000;ground(x,x+w);L.thorns.push({x:x+230},{x:x+780});arc(x+130,x+330,GY-60,170,5);arc(x+680,x+880,GY-60,170,5);x+=w;break;}
    case 'thorns3':{const w=900;ground(x,x+w);L.thorns.push({x:x+330},{x:x+420},{x:x+510});arc(x+200,x+640,GY-70,300,9);L.cands.push({x:x+420,y:GY-470});x+=w;break;}
    case 'gap':{const gw=170+r()*130+d*160;arc(x-70,x+gw+70,GY-55,220,7);x+=gw;const w=360+r()*240;ground(x,x+w);x+=w;break;}
    case 'pit':{const gw=480+r()*220+d*220;arc(x-40,x+gw+40,GY-70,330,10);L.cands.push({x:x+gw/2,y:GY-470});x+=gw;const w=420+r()*200;ground(x,x+w);x+=w;break;}
    case 'islands':{const gw=620+r()*380+d*260;const n=gw>1050?4:gw>780?3:2;for(let i=0;i<n;i++){const pw=135+r()*40,px=x+(i+.5)*gw/n-pw/2,py=GY-90-r()*140-(i%2)*70;L.plats.push({x:px,w:pw,y:py});row(px+pw/2-50,3,py-58,50);if(i===n-1)L.cands.push({x:px+pw/2,y:py-290});}
      x+=gw;const w=420;ground(x,x+w);x+=w;break;}
    case 'stairs':{for(let i=0;i<4;i++){const px=x+50+i*230,py=GY-100-i*90;L.plats.push({x:px,w:140,y:py});row(px+25,3,py-58,50);}L.cands.push({x:x+930,y:GY-600});x+=1120;const w=460;ground(x,x+w);x+=w;break;}
    case 'boost':{const w=1350;ground(x,x+w);L.boosts.push({x:x+120});row(x+260,18,GY-55,58);for(const tx of[460,660,860,1060])L.thorns.push({x:x+tx});x+=w;break;}
    case 'tramp':{const w=760;ground(x,x+w);L.tramps.push({x:x+260,sq:0});for(let i=0;i<5;i++)L.rings.push({x:x+300+i*30,y:GY-140-i*70,got:0});L.cands.push({x:x+460,y:GY-520});L.thorns.push({x:x+600},{x:x+700});x+=w;break;}
    case 'mover':{const gw=620+d*120;L.plats.push({x:x+110,w:150,y:GY-80,mv:{ax:170,ay:0,sp:1.3+d*.6,ph:r()*6}});row(x+140,3,GY-140,50);x+=gw;const w=400;ground(x,x+w);x+=w;break;}
    case 'vmover':{const gw=560;L.plats.push({x:x+110,w:150,y:GY-130,mv:{ax:0,ay:100,sp:1.5+d*.6,ph:r()*6}});L.plats.push({x:x+340,w:110,y:GY-250});row(x+360,2,GY-310,50);L.cands.push({x:x+395,y:GY-480});x+=gw;const w=400;ground(x,x+w);x+=w;break;}
    case 'storm':{const w=900;ground(x,x+w);L.storms.push({x:x+420,y:GY-190,ph:r()*6,sp:1.6+d*1.4,amp:95+d*35});if(d>.4)L.storms.push({x:x+700,y:GY-260,ph:r()*6,sp:1.4+d,amp:80});row(x+150,4,GY-55);row(x+560,4,GY-55);x+=w;break;}
    case 'bob':{const gw=300+d*80;arc(x-60,x+gw+60,GY-60,260,7);L.bobs.push({x:x+gw/2,y:GY-60,ph:r()*6,sp:1.8+d*.8});x+=gw;const w=420;ground(x,x+w);x+=w;break;}
    case 'bubbles':{const gw=980;[[150,GY-130],[450,GY-230],[750,GY-320]].forEach(([bx,by],i)=>{L.bubbles.push({x:x+bx,y:by,ph:r()*6});arc(x+bx-60,x+bx+180,by-90,60,4);});L.cands.push({x:x+820,y:GY-560});
      if(d>.3)L.bobs.push({x:x+600,y:GY-80,ph:r()*6,sp:1.6+d});x+=gw;const w=420;ground(x,x+w);x+=w;break;}
    }
  }
  {const gs=[];for(const q of L.ground){const l=gs[gs.length-1];if(l&&q[0]<=l[1]+1)l[1]=Math.max(l[1],q[1]);else gs.push(q.slice());}L.ground=gs;}
  // dvije kontrolne točke
  for(const f of[.33,.66]){const s=L.ground.find(s=>s[0]>len*f&&s[1]-s[0]>300);if(s)L.checks.push({x:s[0]+120,on:0});}
  if(li===3){ground(x,x+90000);L.bx=x+500;L.boss={x:x+1600,off:1100,hp:3,st:'wait',t:0,h:0,n:0,dead:0};L.end=x+1100;L.checks.push({x:x+180,on:0});row(x+250,4,GY-55);}else{ground(x,x+2400);L.end=x+520;row(x+60,5,GY-55);}
  const cs=L.cands.slice();const picks=[];for(const f of[.2,.5,.8]){let bi=-1,bd=1e9;cs.forEach((q,i)=>{const dd=Math.abs(q.x-len*f);if(dd<bd&&!picks.includes(q)){bd=dd;bi=i;}});if(bi>=0&&bd<len*.15)picks.push(cs[bi]);else{const tx=len*f;const s=L.ground.find(s=>s[0]<tx&&s[1]>tx+200)||L.ground[0];picks.push({x:Math.max(s[0]+150,Math.min(s[1]-100,tx)),y:GY-420});}}
  L.stars=picks.map(q=>({x:q.x,y:q.y,got:0}));
  L.mobs=L.mobs.filter(m=>m.by!=null||!L.thorns.some(t=>Math.abs(t.x-m.x)<(m.k==='lolly'?420:240)&&(t.del=1)&&0));L.thorns=L.thorns.filter(t=>!t.del&&!L.crates.some(k=>k.y>GY-10&&Math.abs(k.x-t.x)<200));
  {const st=L.mobs.filter(m=>STOMP[m.k]).length;const G=li===0?'rings':li===1?'crates':li===2?(wi%2?'secret':'stomp'):'hearts';L.goal={k:G,n:G==='rings'?Math.min(120,Math.floor(L.rings.length*.45/10)*10):G==='crates'?6:G==='stomp'?Math.min(4,st):1};}
  L.rings=L.rings.filter(q=>!L.thorns.some(t=>Math.abs(t.x-q.x)<26&&q.y>GY-90));
  {const base=460+wi*18;const v=x=>base*(.92+.2*Math.min(1,x/L.end));L.thorns.sort((a,b)=>a.x-b.x);const keep=[];let gEnd=-1e9,gStart=-1e9;
    for(const t of L.thorns){const seg=L.ground.find(s=>t.x>=s[0]&&t.x<=s[1]);if(seg&&t.x-seg[0]<v(t.x)*.32)continue;if(seg&&seg[1]-t.x<v(t.x)*.22)continue;
      if(t.x-gEnd<=120){keep.push(t);gEnd=t.x;continue;}if(t.x-gEnd<v(t.x)*.75)continue;keep.push(t);gStart=gEnd=t.x;}
    L.thorns=keep;}
  const ok=OBST_W[wi]||OBST_W[0];const hist=[];L.thorns.forEach((t,i)=>{let k,n=0;do{k=ok[(r()*ok.length)|0];n++;}while(n<6&&ok.length>1&&hist.length>=2&&hist[0]===k&&hist[1]===k);t.k=k;hist.unshift(k);hist.length=Math.min(hist.length,2);if(t.k==='hedgehog'&&L.thorns.some(q=>q!==t&&Math.abs(q.x-t.x)<130))t.k='rock';});
  return L;
}
function platPos(p,t){if(!p.mv)return p;return{x:p.x+Math.sin(t*p.mv.sp+p.mv.ph)*p.mv.ax,y:p.y+Math.sin(t*p.mv.sp+p.mv.ph)*p.mv.ay,w:p.w};}

// ---------- audio ----------
let AC=null,master=null,musG=null,musLP=null,musDk=null;
function audio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.5;master.connect(AC.destination);musG=AC.createGain();musG.gain.value=save.music?.55:0;musLP=AC.createBiquadFilter();musLP.type='lowpass';musLP.frequency.value=16000;musDk=AC.createGain();musG.connect(musLP);musLP.connect(musDk);musDk.connect(master);}catch(e){}}
function tone(f,d,type='sine',v=.25,f2=0,dl=0,dest){if(!AC)return;const t=AC.currentTime+dl;const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(v,t+.01);gn.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(gn);gn.connect(dest||master);o.start(t);o.stop(t+d+.05);}
let combo=0,comboT=0;
/* kratka, blaga vibracija; tek nakon prvog dodira */
let vibOn=true;try{vibOn=localStorage.getItem('dugina-trka-vibracija')!=='0';}catch(e){}
const vibCan=()=>typeof navigator.vibrate==='function'&&matchMedia('(pointer:coarse)').matches;
function buzz(p){if(!vibOn||!vibCan()||document.hidden)return;const u=navigator.userActivation;if(u&&!u.hasBeenActive)return;try{navigator.vibrate(p);}catch(e){}}
const BZ={hurt:35,smash:16,star:[12,40,12],boing:18,slam:32,boost:22,win:[18,60,18,60,28]};
function sfx(n){if(BZ[n]&&mode==='play'||n==='win')buzz(BZ[n]);if(!AC)return;switch(n){
  case 'jump':tone(420,.18,'triangle',.18,760);break;
  case 'jump2':tone(600,.2,'triangle',.16,1200);tone(900,.15,'sine',.08,1500,.05);break;
  case 'ring':{const f=880*Math.pow(2,Math.min(combo,12)/12);tone(f,.15,'sine',.16);tone(f*2,.1,'sine',.05,0,.03);break;}
  case 'hurt':tone(330,.35,'sawtooth',.12,110);break;
  case 'star':[0,4,7,12].forEach((s,i)=>tone(660*Math.pow(2,s/12),.25,'triangle',.15,0,i*.07));break;
  case 'heart':[0,7,12].forEach((s,i)=>tone(520*Math.pow(2,s/12),.2,'sine',.15,0,i*.06));break;
  case 'boost':tone(300,.6,'sawtooth',.06,1200);[0,4,7,11,14].forEach((s,i)=>tone(700*Math.pow(2,s/12),.15,'triangle',.08,0,i*.05));break;
  case 'boing':tone(180,.4,'sine',.3,720);break;
  case 'poof':tone(500,.25,'square',.06,120);break;
  case 'portal':for(let i=0;i<10;i++)tone(400*Math.pow(2,i/6),.3,'sine',.1,0,i*.07);break;
  case 'win':[0,4,7,12,16,19,24].forEach((s,i)=>tone(523*Math.pow(2,s/12),.35,'triangle',.14,0,i*.1));break;
  case 'click':tone(700,.07,'sine',.12);break;
  case 'smash':tone(260,.16,'square',.09,90);tone(900,.1,'triangle',.08,300);break;
  case 'slam':tone(150,.35,'sine',.35,45);tone(400,.12,'square',.05,80);break;
  case 'boss':[0,-3,-6].forEach((s,i)=>tone(196*Math.pow(2,s/12),.4,'sawtooth',.09,0,i*.22));break;
  case 'tired':[7,4,0].forEach((s,i)=>tone(392*Math.pow(2,s/12),.22,'triangle',.12,0,i*.12));break;
  case 'splash':tone(800,.3,'triangle',.08,150);break;
}}
// music
const SC=[[0,2,4,7,9],[0,3,5,7,10],[0,2,4,7,9],[0,2,3,7,8],[0,2,4,5,9],[0,2,4,7,11]];
const ROOT=[523,494,587,466,554,523];
let musStep=0,musNext=0,musWorld=0;
function musTick(){if(!AC||!save.music||document.hidden)return;const now=AC.currentTime;if(musNext<now)musNext=now+.05;
  while(musNext<now+.3){const s=musStep%32,sc=SC[musWorld],root=ROOT[musWorld];const r=mulberry(musWorld*97+(musStep>>5)%4*13+s)();
    if(s%2===0||r<.3){const deg=[0,2,4,2,1,3,4,0][(s>>2)%8]+((s&3)===2?2:0);const st=sc[(deg+5)%5]+12*Math.floor(deg/5);if(r<.85)tone(root*Math.pow(2,st/12),.22,'triangle',.11,0,musNext-now,musG);}
    if(s%8===0)tone(root/4*Math.pow(2,[0,5,7,3][(s>>3)%4]/12),.5,'sine',.22,0,musNext-now,musG);
    if(s%4===2)tone(root/2*Math.pow(2,[0,5,7,3][(s>>3)%4]/12+[0,4,7][(s>>2)%3]/12),.18,'sine',.06,0,musNext-now,musG);
    musStep++;musNext+=.16;}}
const MUSL={"m0": 73.84615, "m1": 65.08475, "m2": 68.57143, "m3": 91.42857, "m4": 76.8, "m5": 61.93548, "m6": 68.57143, "m7": 80.0},WMUS=['m1','m2','m1','m3','m4','m5','m7','m6'];const MBUF={};let musSrc=null,musName='',musFade=null;
function decode(ab){return new Promise((res,rej)=>{try{const p=AC.decodeAudioData(ab,res,rej);if(p&&p.then)p.then(res,rej);}catch(e){rej(e)}});}
function getMus(n){if(!MBUF[n])MBUF[n]=fetch('a/'+n+'.mp3').then(r=>r.arrayBuffer()).then(decode).catch(()=>null);return MBUF[n];}
function playMusic(n){if(!AC||n===musName)return;musName=n;getMus(n).then(buf=>{if(!buf||musName!==n)return;const old=musSrc;
  const gn=AC.createGain();gn.gain.value=0;gn.connect(musG);const src=AC.createBufferSource();src.buffer=buf;src.loop=true;src.loopStart=1.0;src.loopEnd=Math.min(buf.duration-.05,1.0+MUSL[n]);src.connect(gn);src.start();
  const t=AC.currentTime;gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(1,t+1.2);musSrc={src,gn,t0:t,q:MUSL[n]/256};/* 128 doba u petlji; q = pola dobe */
  if(old){old.gn.gain.cancelScheduledValues(t);old.gn.gain.setValueAtTime(old.gn.gain.value,t);old.gn.gain.linearRampToValueAtTime(0,t+.9);setTimeout(()=>{try{old.src.stop()}catch(e){}},1100);}});
  for(const k of WMUS)if(k!==n&&!MBUF[k]){setTimeout(()=>getMus(k),4000);break;}}
function wantMusic(){if(!AC)return;if(mode==='play'||mode==='portal'||mode==='pause'||mode==='win')playMusic(WMUS[L?L.wi:0]);else playMusic('m0');}
setInterval(wantMusic,400);

// ---------- game state ----------
let mode='title',L=null,PL=null,T=0,camX=0,camY=0,held=false,jbuf=0,parts=[],trail=[],shake=0,lvRings=0,banner=null,winT=0,mapAnim=null;
const GR=2700,JV=1080,JV2=980;
function SPD(){return 460+(L?L.wi:0)*18;}
function airMax(){return 3+Math.max(0,save.up.skok-1);}
function newPlayer(x){pops=[];waves=[];return{x,y:GY,vy:0,onG:true,jumps:0,coy:0,glide:0,inv:0,boost:0,hearts:maxH(),ph:0,wing:0,safeX:x,trailT:0,gl:0,flt:0,dead:0};}
function startLevel(wi,li){L=genLevel(wi,li);PL=newPlayer(150);camX=PL.x-W*.28;camY=0;parts=[];trail=[];lvRings=0;T=0;musWorld=wi%6;frAdd();loadWorld(wi);if(wi+1<WORLDS.length)setTimeout(()=>loadWorld(wi+1),3000);mode='play';showScr(null);$('hud').style.display='flex';
  {const gt=GOALT[L.goal.k](L.goal.n);banner={t:WORLDS[wi].name,s:`Razina ${li+1} · ${gt}`,life:3};updHud();say(`${WORLDS[wi].name}, razina ${li+1}. ${gt}!`);}}
function glideMax(){return .9+save.up.let*.6;}
function burst(x,y,cols,n=12,sp=260,sz=6){for(let i=0;i<n;i++){const a=Math.random()*7,v=sp*(.4+Math.random()*.6);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,life:.6+Math.random()*.4,max:1,c:cols[i%cols.length],s:sz*(.6+Math.random()*.6),star:Math.random()<.4});}}
const RAIN=['#ff5d8f','#ffa64d','#ffe14d','#6ee07a','#5ec8ff','#a37bff'];
function onGroundX(x){for(const s of L.ground)if(x+22>s[0]&&x-22<s[1])return true;return false;}
function hurt(){const p=PL;if(p.inv>0||p.boost>0)return;p.hearts--;p.inv=save.easy?2.8:1.8;p.vy=-620;p.cut=0;p.drop=0;p.onG=false;p.jumps=1;sfx('hurt');shake=.35;burst(p.x,p.y-70,['#ffffff','#ffb3d1'],10);updHud();if(p.hearts<=0)lose();}
function lose(){const p=PL;p.hearts=maxH();const pc=L.checks.filter(q=>q.on).pop();const cx=pc?pc.x:150;respawn(cx);banner={t:'Još jednom!',s:'Možeš ti to! 💪',life:2};updHud();}
function respawn(x){const p=PL;const zz=L.zones.find(z=>x>z.a-190&&x<z.b);if(zz){x=Math.max(zz.a+60,x);while(x>zz.a+60&&[-60,0,60,130].some(o=>zHole(zz,x+o)))x-=20;p.x=x;p.y=(zz.k==='fly'?GY-240:zoneY(zz,x)-170);p.vy=0;p.flt=.6;p.inv=Math.max(p.inv,1.6);p.onG=false;p.jumps=1;p.drop=0;trail=[];return;}
  const s=L.ground.find(s=>s[1]>x+150)||L.ground[0];p.x=Math.max(s[0]+40,Math.min(x,s[1]-200));p.y=GY-180;p.vy=0;p.flt=.5;p.inv=Math.max(p.inv,1.6);p.onG=false;p.jumps=1;trail=[];}
function fell(){const p=PL;p.drop=0;if(save.easy){sfx('heart');p.fc=Math.abs(p.safeX-(p.fx||-9e9))<500?(p.fc||0)+1:1;p.fx=p.safeX;respawn(p.safeX-120);if(p.fc>=3){/* treći pad na istom mjestu: mjehurić je prenese preko rupe */let x=p.fx+30;while(support(x)&&x<p.fx+400)x+=10;while(!support(x)||!support(x+90))x+=10;p.x=x+60;const zz=zoneAt(p.x);p.y=(zz&&zz.k!=='fly'?zoneY(zz,p.x):GY)-170;p.fc=0;}p.flt=1;pops.push({x:p.x,y:p.y-150,t:-.4,s:'Hop, natrag!'});return;}p.hearts--;sfx(WORLDS[L.wi].feat.water?'splash':'hurt');shake=.3;updHud();if(p.hearts<=0){lose();return;}respawn(p.safeX-120);}
function press(){audio();if(mode==='play'){jbuf=.16;held=true;}}
function release(){held=false;}
function drop(){if(mode==='play'&&PL&&!PL.onG&&!(PL.bub>0)){PL.drop=1;PL.vy=Math.max(PL.vy,1250);held=false;sfx('poof');}}

function update(dt){T+=dt;const p=PL;
  if(mode==='portal'){winT+=dt;p.x+=SPD()*dt*.5*(1-Math.min(1,winT));if(winT>1.4){finishLevel();}return;}
  const boostOn=p.boost>0;const ramp=.92+.2*Math.min(1,Math.max(0,p.x/L.end));const z=zoneAt(p.x);const sp=SPD()*ramp*(boostOn?1.65:1)*(z?{fly:1.02,cart:1.2,slide:1.28}[z.k]:1)*(p.wd>0?.6:1);p.zk=z?z.k:'';
  if(p.flt>0){p.flt-=dt;p.vy=0;}else{
  p.x+=sp*dt;if(z&&z.k==='fly')flyStep(dt,z);else{const wasG=p.onG;
  if(jbuf>0)jbuf-=dt;
  if(p.onG)p.coy=.13;else p.coy-=dt;
  if(p.bub>0){p.bub-=dt;p.glide=glideMax();if(jbuf>0){p.bub=0;jbuf=0;p.vy=-JV2;p.cut=0;p.jumps=1;sfx('poof');burst(p.x,p.y-80,['#ffffff','#bfe6ff'],14,260,6);}else p.vy=Math.max(-260,p.vy-900*dt);}
  if(jbuf>0){if(p.coy>0){p.vy=-(JV+(sp-460)*.22);p.jy=p.y;p.cut=1;p.jumps=1;p.onG=false;p.coy=0;jbuf=0;sfx('jump');burst(p.x-10,p.y,['#ffffff'],5,120,4);}
    else if(p.jumps<1+airMax()){p.vy=-JV2;p.jy=p.y;p.cut=1;p.drop=0;p.jumps=Math.max(1,p.jumps)+1;jbuf=0;sfx('jump2');p.trailT=.7;burst(p.x,p.y-40,RAIN,10,200,5);}}
  if(p.cut&&!held&&p.vy<-480&&p.jy-p.y>70){p.vy=-480;p.cut=0;}
  if(!(p.bub>0))p.vy+=GR*dt*(p.drop?2.4:1);
  p.gl=0;if(held&&!p.drop&&p.vy>0&&!p.onG&&p.glide>0){p.vy=Math.min(p.vy,120);p.glide-=dt;p.gl=1;if(Math.random()<.4)parts.push({x:p.x-30,y:p.y-60,vx:-60,vy:30,life:.5,max:.5,c:RAIN[Math.random()*6|0],s:4,star:1});}
  const py0=p.y;p.y+=p.vy*dt;p.onG=false;
  let zf=0;const zc=zoneAt(p.x);if(zc&&zc.k!=='fly'){const zy=zoneY(zc,p.x);p.slope=Math.atan2(zoneY(zc,p.x+9)-zoneY(zc,p.x-9),18);if(p.vy>=0&&!zHole(zc,p.x)&&((p.y>=zy&&py0<=zoneY(zc,p.x-sp*dt)+44)||(wasG&&p.y>zy-52))){p.y=zy;land();p.safeX=p.x;zf=1;}}else p.slope=0;
  if(p.vy>=0&&!zf){
    if(p.y>=GY&&py0<=GY+28&&onGroundX(p.x)){p.y=GY;land();p.safeX=p.x;
      for(const tr of L.tramps)if(Math.abs(p.x-tr.x)<62){p.vy=-(1520+save.up.skok*90);p.cut=0;p.onG=false;p.jumps=1;tr.sq=1;sfx('boing');burst(tr.x,GY-50,['#ffffff','#ff8fb1'],8);}}
    else for(const pl of L.plats){const q=platPos(pl,T);if(p.x+24>q.x&&p.x-24<q.x+q.w&&py0<=q.y+8+Math.max(0,q.y-platPos(pl,T-dt).y)&&p.y>=q.y){p.y=q.y;land();break;}}
  }}}
  if(p.y>GY+300){fell();}
  if(p.inv>0)p.inv-=dt;if(p.boost>0){p.boost-=dt;if(Math.random()<.6)parts.push({x:p.x-40,y:p.y-30-Math.random()*60,vx:-200,vy:0,life:.4,max:.4,c:RAIN[Math.random()*6|0],s:5,star:1});}
  if(p.trailT>0)p.trailT-=dt;
  if(p.onG&&p.y<=GY+2&&p.zk!=='cart'){p.du=(p.du||0)-dt;if(p.du<=0){p.du=p.boost>0?.05:.1;puff(p.x-34,p.y,1,70+sp*.12,p.boost>0?11:8);}}p.ph+=dt*(p.onG?sp/34:0);p.wing=p.onG?0:(p.gl?Math.sin(T*18)*.5+.3:Math.sin(T*12)*.4+.4);
  if(comboT>0){comboT-=dt;if(comboT<=0)combo=0;}
  // trail
  if(p.boost>0||p.trailT>0)trail.push([p.x-20,p.y-62,T]);while(trail.length&&(T-trail[0][2]>.45||trail.length>60))trail.shift();
  // pickups
  const cxp=p.x+12,cyp=p.y-72,mag=save.up.mag?60+save.up.mag*55:0;
  for(const q of L.rings){if(q.got)continue;const dx=q.x-cxp,dy=q.y-cyp;if(Math.abs(dx)>300)continue;const d2=dx*dx+dy*dy;
    if(mag&&d2<(mag+60)**2){const d=Math.sqrt(d2)||1;q.x-=dx/d*620*dt;q.y-=dy/d*620*dt;}
    if(d2<52*52){q.got=1;lvRings++;combo++;comboT=.5;sfx('ring');burst(q.x,q.y,['#ff6fbd','#ffffff','#ffd3ec'],6,160,4);updHud();}}
  for(const q of L.stars){if(q.got)continue;if(Math.hypot(q.x-cxp,q.y-cyp)<62){q.got=1;sfx('star');burst(q.x,q.y,['#ffe14d','#ffffff','#ffb84d'],20,320,7);updHud();banner={t:'⭐ Zvjezdica!',s:'',life:1.1,small:1};}}
  frStep(cxp,cyp);stepPlus(dt,sp);
  for(const q of L.hearts){if(q.got)continue;if(Math.hypot(q.x-cxp,q.y-cyp)<56){q.got=1;p.hearts=Math.min(maxH(),p.hearts+1);sfx('heart');burst(q.x,q.y,['#ff5d8f','#ffffff'],12);updHud();}}
  for(const b of L.boosts){if(!b.used&&p.onG&&Math.abs(p.x-(b.x+50))<70){b.used=1;p.boost=2.2+save.up.jur*.8;sfx('boost');banner={t:'🌈 Dugin juriš!',s:'',life:1.2,small:1};}}
  // hazards
  for(const t of L.thorns){if(t.dead)continue;if(t.k==='hedgehog'&&t.x-p.x<1100&&t.x-p.x>-200){t.x-=38*dt;}if(t.vx){t.x+=t.vx*dt;if(t.x<p.x-500)t.dead=1;}const dx=t.x-p.x;if(Math.abs(dx)>150)continue;if(hitObst(p,t)){if(p.boost>0||(p.drop&&p.vy>0)){if(p.drop&&!(p.boost>0)){bounce(820);sfx('smash');shake=.15;}t.dead=1;sfx('poof');burst(t.x,GY-30,['#ff5ad0','#7a3aa8','#ffffff'],14);lvRings+=2;updHud();}else hurt();}}
  for(const s of L.storms){const sy=s.y+Math.sin(T*(s.sp||1.6)+s.ph)*(s.amp||95);const dx=s.x-p.x,dy=sy-(p.y-62);if(Math.abs(dx)<170&&dx*dx+dy*dy<70*70){if(p.boost>0&&!s.dead){s.dead=1;sfx('poof');burst(s.x,sy,['#9a8ab8','#ffffff'],14);}else if(!s.dead)hurt();}}
  for(const s of L.bobs){const sy=s.y-Math.abs(Math.sin(T*(s.sp||1.8)+s.ph))*220;const dx=s.x-p.x,dy=sy-(p.y-62);if(!s.dead&&dx*dx+dy*dy<56*56){if(p.boost>0){s.dead=1;sfx('poof');burst(s.x,sy,['#b06ad8','#ffffff'],14);}else hurt();}}
  for(const tr of L.tramps)if(tr.sq>0)tr.sq-=dt*3;
  for(const q of L.checks)if(!q.on&&p.x>q.x){q.on=1;sfx('heart');burst(q.x,GY-150,RAIN,18);banner={t:'🌸 Kontrolna točka',s:'',life:1.2,small:1};}
  for(const b of L.bubbles){if(b.used)continue;const by=b.y+Math.sin(T*2+b.ph)*18;if(Math.hypot(b.x-(p.x+10),by-(p.y-70))<72){b.used=1;p.bub=1.5;p.jumps=1;sfx('heart');burst(b.x,by,['#ffffff','#bfe6ff'],10);}}
  if(p.x>=L.end-40&&(!L.boss||L.boss.dead)){mode='portal';winT=0;sfx('portal');burst(L.end,GY-170,RAIN,40,400,8);}
  // camera
  const tx=p.x-W*.28;camX+=(tx-camX)*Math.min(1,dt*10);const ty=Math.max(-340,Math.min(0,p.y-330));camY+=(ty-camY)*Math.min(1,dt*4);
  // parts
  for(const q of parts){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.puff){q.vx*=1-2.6*dt;q.s+=20*dt;}else q.vy+=500*dt;}parts=parts.filter(q=>q.life>0);
  if(shake>0)shake-=dt;
  if(banner){banner.life-=dt;if(banner.life<=0)banner=null;}
  updProgress();
}
function land(){const p=PL;if(p.drop)p.sl=1;p.drop=0;p.cut=0;if(p.vy>420)puff(p.x,p.y,8,150,11);p.vy=0;p.onG=true;p.jumps=0;p.glide=glideMax();}

// ---------- rendering of level ----------
/* meka sjena na tlu ispod lika ili prepreke */
let SHT=null;function shadow(c,x,y,w,a){if(!SHT){SHT=document.createElement('canvas');SHT.width=128;SHT.height=32;const q=SHT.getContext('2d');q.scale(1,.25);const gr=q.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(38,16,60,1)');gr.addColorStop(.5,'rgba(38,16,60,.6)');gr.addColorStop(1,'rgba(38,16,60,0)');q.fillStyle=gr;q.fillRect(0,0,128,128);}
  c.globalAlpha=a;c.drawImage(SHT,x-w,y-w*.13,w*2,w*.26);c.globalAlpha=1;}
function floorAt(x,y){let b=1e9;for(const pl of L.plats){const q=platPos(pl,T);if(x>q.x&&x<q.x+q.w&&q.y>=y-6&&q.y<b)b=q.y;}if(b>1e8&&onGroundX(x)&&y<=GY+6)b=GY;return b;}
function puff(x,y,n,sp,s,col){if(parts.length>160)return;for(let i=0;i<n;i++)parts.push({x:x+(Math.random()-.5)*16,y:y-3-Math.random()*5,vx:sp*(n>1?(i/(n-1)-.5)*2:-1)*(.7+Math.random()*.5),vy:-14-Math.random()*34,life:.42+Math.random()*.2,max:.6,c:col||(DUST[L.wi]||'#ffffff'),s:s*(.7+Math.random()*.6),puff:1});}
const DUST=['#fff0f4','#e9dfc0','#cdf3ea','#ffffff','#f3d6ff','#f1e8c6','#e6ecff','#efe0c8'];
const AMBS=[null,['#3f6a3a',.07],['#0f7f8a',.08],['#24417e',.17],['#6a2a8e',.15],['#1f8a7a',.07],['#4a62a8',.16],['#1f8a80',.07]];
function gTop(){const o=W_(L.wi);return GY-o.ground.surf*H-2;}
function drawGround(c,x0,x1,Wd){const o=W_(L.wi);if(!o)return;const G=o.ground,gh=G.h*H,top=gTop();
  for(const s of L.ground){if(s[1]<x0-50||s[0]>x1+50)continue;const a=s[0],b=s[1];
    c.save();rr(c,a,top-200,b-a,1000,22);c.clip();
    c.fillStyle=G.fill;c.fillRect(Math.max(a,x0-10),top+gh-4,Math.min(b,x1+10)-Math.max(a,x0-10),400);
    let k=Math.floor(Math.max(a,x0-10)/TWL);for(let x=k*TWL;x<Math.min(b,x1+10);x+=TWL,k++){if(G.mir&&(k&1)){c.save();c.translate(x+TWL,top);c.scale(-1,1);c.drawImage(G.img,-.6,0,TWL+1.2,gh);c.restore();}else c.drawImage(G.img,x-.6,top,TWL+1.2,gh);}
    c.restore();
    // soft edge shading
    for(const ex of[a,b]){if(ex<x0-30||ex>x1+30)continue;const gr=c.createLinearGradient(ex,0,ex+(ex===a?24:-24),0);gr.addColorStop(0,'rgba(40,20,40,.35)');gr.addColorStop(1,'rgba(40,20,40,0)');c.fillStyle=gr;c.fillRect(ex===a?ex:ex-24,GY,24,300);}
  }}
function drawGaps(c,x0,x1,Wd,t){if(!Wd.feat.water)return;const y=GY+30;const gr=c.createLinearGradient(0,y,0,y+200);gr.addColorStop(0,'#5fe0e0');gr.addColorStop(1,'#1f9fc0');c.fillStyle=gr;c.fillRect(x0-50,y,x1-x0+100,500);c.fillStyle='rgba(255,255,255,.7)';for(let x=Math.floor(x0/60)*60;x<x1+60;x+=60){ell(c,x+Math.sin(t*2+x)*8,y+4,20,4);c.fill();}}
function drawIsland(c,q,Wd){const o=W_(L.wi);if(!o)return;const G=o.ground;const{x,y,w}=q;const gh=G.h*H,sf=G.surf*H;
  c.beginPath();c.moveTo(x+6,y+20);c.quadraticCurveTo(x+w*.2,y+64,x+w*.45,y+96);c.quadraticCurveTo(x+w*.55,y+104,x+w*.62,y+84);c.quadraticCurveTo(x+w*.85,y+52,x+w-6,y+20);c.closePath();c.fillStyle=G.dark;c.fill();c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=3;c.stroke();
  c.lineCap='round';for(let i=0;i<3;i++){const rx=x+w*(.38+i*.12),ry=y+74+(i%2)*10;c.beginPath();c.moveTo(rx,ry-14);c.quadraticCurveTo(rx+(i-1)*10,ry+12,rx+(i-1)*18+6,ry+22);c.strokeStyle='#3a1f52';c.lineWidth=5;c.stroke();ell(c,rx+(i-1)*18+6,ry+24,5,7,(i-1)*.6);c.fillStyle='#2a1640';c.fill();}
  c.save();rr(c,x,y-sf-40,w,sf+40+Math.min(gh-sf,46),18);c.clip();c.fillStyle=G.fill;c.fillRect(x,y,w,50);{const k=G.img.width/TWL,sw=Math.min(G.img.width,w*k),sx=Math.abs(x*1.7)%Math.max(1,G.img.width-sw);c.drawImage(G.img,sx,0,sw,G.img.height,x,y-sf-2,w,gh);}c.restore();}
function drawTramp(c,tr,Wd){const sq=Math.max(0,tr.sq);const x=tr.x,y=GY;c.save();c.translate(x,y);c.scale(1+sq*.25,1-sq*.3);
  rr(c,-12,-46,24,46,10);fs(c,'#fff1dc','#c9a27a',3);c.beginPath();c.moveTo(-62,-40);c.bezierCurveTo(-60,-104,60,-104,62,-40);c.quadraticCurveTo(0,-26,-62,-40);c.closePath();fs(c,'#ff6fae','#a83a6a',4);
  for(const[dx,dy,r]of[[-30,-62,9],[8,-80,10],[34,-58,8]]){ell(c,dx,dy,r,r*.8);fs(c,'#ffffff');}c.restore();}
function drawBoost(c,b,t){const x=b.x,y=GY;c.save();c.globalAlpha=b.used?.4:1;rr(c,x,y-8,100,14,7);fs(c,'#ffffff','#c9a0e0',3);for(let i=0;i<6;i++){c.fillStyle=RAIN[i];c.fillRect(x+6+i*15,y-5,13,8);}
  for(let k=0;k<3;k++){const a=((t*2+k/3)%1);c.globalAlpha=(b.used?.2:1)*(1-a);poly(c,[x+20+k*24,y-26-a*30,x+34+k*24,y-40-a*30,x+20+k*24,y-54-a*30]);fs(c,null,RAIN[k*2],4);}c.restore();}
function drawStorm(c,s,t,Wd){if(s.dead)return;const y=s.y+Math.sin(t*(s.sp||1.6)+s.ph)*(s.amp||95);c.save();c.translate(s.x,y);
  if((t+s.ph)%2.2<.25){c.beginPath();c.moveTo(-6,30);c.lineTo(8,58);c.lineTo(-4,60);c.lineTo(10,92);fs(c,null,'#ffe14d',5);}
  for(const[dx,dy,r]of[[-38,4,28],[0,-12,38],[38,2,30],[0,14,30]]){ell(c,dx,dy,r,r*.85);fs(c,'#6f6390','#3e3460',4);}for(const[dx,dy,r]of[[-38,4,28],[0,-12,38],[38,2,30],[0,14,30]]){ell(c,dx,dy,r-3,r*.85-3);fs(c,'#6f6390');}
  ell(c,-14,-4,6,7);fs(c,'#ffffff');ell(c,14,-4,6,7);fs(c,'#ffffff');ell(c,-13,-2,3,4);fs(c,'#2a2040');ell(c,15,-2,3,4);fs(c,'#2a2040');
  c.beginPath();c.moveTo(-22,-14);c.lineTo(-8,-10);c.moveTo(22,-14);c.lineTo(8,-10);fs(c,null,'#2a2040',3);c.beginPath();c.arc(0,16,8,3.6,5.8);fs(c,null,'#2a2040',3);c.restore();}
function drawBob(c,s,t){if(s.dead)return;const y=s.y-Math.abs(Math.sin(t*(s.sp||1.8)+s.ph))*220;c.save();c.translate(s.x,y);const gr=c.createRadialGradient(0,0,4,0,0,60);gr.addColorStop(0,'rgba(255,60,200,.45)');gr.addColorStop(1,'rgba(255,60,200,0)');c.fillStyle=gr;c.fillRect(-60,-60,120,120);
  for(let i=0;i<5;i++){c.beginPath();c.moveTo(-20+i*10,4);c.quadraticCurveTo(-24+i*10+Math.sin(t*6+i)*8,24,-20+i*10,44);fs(c,null,'#4b2370',4);}
  c.beginPath();c.moveTo(-30,6);c.bezierCurveTo(-30,-40,30,-40,30,6);c.quadraticCurveTo(0,0,-30,6);fs(c,'#3a1a5a','#ff5ad0',2.5);ell(c,-10,-12,5,6);fs(c,'#ffffff');ell(c,10,-12,5,6);fs(c,'#ffffff');ell(c,-9,-11,2.5,3);fs(c,'#1a0a2a');ell(c,11,-11,2.5,3);fs(c,'#1a0a2a');c.restore();}
function drawPortal(c,x,y,t,sc=1){c.save();c.translate(x,y);c.scale(sc,sc);const gr=c.createRadialGradient(0,0,20,0,0,240);gr.addColorStop(0,'rgba(255,120,220,.7)');gr.addColorStop(1,'rgba(255,120,220,0)');c.fillStyle=gr;c.fillRect(-240,-240,480,480);
  c.save();ell(c,0,0,78,175);c.clip();c.rotate(.5);for(let i=-14;i<14;i++){const yy=((i*26+t*140)%728+728)%728-364;c.fillStyle=RAIN[(i+60)%6];c.fillRect(-200,yy,400,27);}c.restore();
  ell(c,0,0,78,175);c.strokeStyle='#ff4fc8';c.lineWidth=10;c.stroke();c.strokeStyle='#ffd3f2';c.lineWidth=4;c.stroke();
  for(let i=0;i<8;i++){const a=t*2+i*.785;star5(c,Math.cos(a)*100,Math.sin(a)*200,9,4,t);c.fillStyle='#ffffff';c.fill();}c.restore();}
function drawFlag(c,x,on,t){c.save();c.translate(x,GY);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(8,-80,0,-150);fs(c,null,'#4f9a49',7);
  const op=on?1:.35;for(let i=0;i<6;i++){const a=i*1.047+t*(on?1:0);ell(c,Math.cos(a)*22*op,-160+Math.sin(a)*22*op,14*op+4,9*op+4,a);fs(c,on?RAIN[i]:'#bbbbbb',on?dk(RAIN[i],.3):'#888888',2);}ell(c,0,-160,10,10);fs(c,'#ffe14d','#c9a020',2);c.restore();}

// ---------- sjaj: obrada slike na grafičkoj kartici (instancirane čestice i trava, reljef tla, odrazi, sjaj, magla, kolor grading) ----------
const FX=(()=>{
const KEY='dugina-trka-fx';let lvl=2;try{const v=localStorage.getItem(KEY);if(v!==null)lvl=+v;}catch(e){}
const gc=document.createElement('canvas');gc.id='gl';gc.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none';cv.after(gc);
let gl=null,ok=false,on=false,bcv=null,bg=null,P={},X={},RT={},vw=0,vh=0,lost=false;
/* svijet: boja magle i gustoća · položaj i boja svjetla, snaga zraka · sjene, svjetla, zasićenost, kontrast, rub · odraz tla · ploča · travke · čestice */
const WP=[
 {fog:[1,.86,.9,.3],sun:[.52,.1],ray:[1,.86,.74,.34],lo:[.02,-.01,.03],hi:[1.05,1,.97],sat:1.1,con:1.05,vig:.2,ref:.34,tex:'snijeg',ts:.004,rel:.5,bl:null,pt:0,pc:[[1,.95,.98],[1,.8,.9]]},
 {fog:[.86,.96,.78,.42],sun:[.6,.02],ray:[1,.97,.72,.6],lo:[-.01,.01,.02],hi:[1.07,1.03,.9],sat:1.14,con:1.08,vig:.3,ref:.1,tex:'trava',ts:.005,rel:.9,bl:[[.36,.5,.16],[.62,.74,.28]],pt:1,pc:[[1,.95,.6],[.9,1,.7]]},
 {fog:[.72,.98,.96,.36],sun:[.45,.04],ray:[.9,1,.94,.4],lo:[-.02,.01,.05],hi:[1.04,1.03,.95],sat:1.12,con:1.07,vig:.26,ref:.16,tex:'stijena',ts:.004,rel:.9,bl:[[.02,.42,.46],[.16,.7,.68]],pt:0,pc:[[1,.86,.94],[1,1,.9]]},
 {fog:[.62,.74,1,.4],sun:[.5,.05],ray:[.8,.86,1,.3],lo:[-.01,0,.05],hi:[1,1.01,1.08],sat:1.16,con:1.1,vig:.36,ref:.3,tex:'snijeg',ts:.004,rel:.45,bl:null,pt:1,pc:[[1,.97,.8],[.8,.9,1]]},
 {fog:[.86,.55,.98,.44],sun:[.45,.12],ray:[1,.76,1,.62],lo:[.02,-.01,.05],hi:[1.05,.98,1.05],sat:1.14,con:1.1,vig:.38,ref:.24,tex:'trava',ts:.005,rel:.7,bl:[[.5,.2,.62],[.94,.68,.96]],pt:1,pc:[[1,.8,1],[.8,.95,1]]},
 {fog:[.82,1,.94,.36],sun:[.52,.02],ray:[1,1,.8,.46],lo:[-.02,.01,.03],hi:[1.06,1.03,.94],sat:1.12,con:1.07,vig:.26,ref:.14,tex:'stijena',ts:.005,rel:.8,bl:[[.24,.5,.2],[.5,.72,.3]],pt:1,pc:[[1,1,.8],[.8,1,.95]]},
 {fog:[.7,.8,1,.5],sun:[.82,.13],ray:[.86,.92,1,.55],lo:[-.01,0,.06],hi:[1,1.02,1.08],sat:1.12,con:1.1,vig:.38,ref:.42,tex:'snijeg',ts:.004,rel:.5,bl:[[.42,.52,.78],[.84,.92,1]],pt:1,pc:[[1,1,.76],[.8,.9,1]]},
 {fog:[.86,1,.97,.34],sun:[.5,.05],ray:[1,.96,.8,.42],lo:[-.01,0,.04],hi:[1.06,1.02,.95],sat:1.14,con:1.07,vig:.26,ref:.14,tex:'stijena',ts:.005,rel:.9,bl:[[.05,.55,.48],[.36,.85,.7]],pt:0,pc:[[1,.7,.85],[1,.95,.6]]}];
const FULL={fog:[1,1,1,0],sun:[.5,.05],ray:[1,.95,.85,.14],lo:[.01,0,.02],hi:[1.03,1.01,.98],sat:1.07,con:1.04,vig:.16,ref:0,tex:'snijeg',ts:.004,rel:0,bl:null,pt:0,pc:[[1,1,1],[1,.95,.8]]};
const VS='#version 300 es\nin vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const HD='#version 300 es\nprecision highp float;in vec2 v;out vec4 o;';
const F_COMP=HD+`uniform sampler2D B,F,R,N,Z;uniform vec2 res,cam,sun;uniform float W,GY,t,full,wat,refK,ts,rel,ns;uniform vec4 fog,ray;uniform vec2 sg[8];
float gnd(float x){if(ns>7.5)return 1.;for(int i=0;i<8;i++){if(float(i)>=ns)break;if(x>sg[i].x&&x<sg[i].y)return 1.;}return 0.;}
vec2 U(vec2 q){return vec2(q.x/W,1.-q.y/720.);}
vec3 scene(vec2 q){vec2 u=U(q);vec4 f=texture(F,u);return texture(B,u).rgb*(1.-f.a)+f.rgb;}
void main(){vec2 q=vec2(v.x*W,(1.-v.y)*720.);vec3 b=texture(B,v).rgb;if(full>.5){o=vec4(b+ray.rgb*texture(R,v).r*ray.a*(1.-b*.6),1.);return;}
 float gy=GY-cam.y,d=q.y-gy;
 /* magla u slojevima između pozadine i staze */
 float wx=q.x+cam.x*.55;float n1=texture(Z,vec2(wx*.00062+t*.006,q.y*.0016+t*.002)).b,n2=texture(Z,vec2(wx*.0017-t*.011,q.y*.0038)).b;float n=clamp((n1*.62+n2*.5-.32)*2.1,0.,1.);
 float hg=smoothstep(-430.,20.,d);float k=fog.a*(hg*.55+hg*hg*n*1.15);k=min(k,.66);float sd=length((v-vec2(sun.x,1.-sun.y))*vec2(W/720.,1.));vec3 fc=mix(fog.rgb,ray.rgb,.45*exp(-sd*2.2));
 b=mix(b,fc,k);float ry=texture(R,v).r*ray.a;b=1.-(1.-b)*(1.-ray.rgb*ry);
 vec4 f=texture(F,v);float X=q.x+cam.x,g=gnd(X);if(g<.5&&wat<.5&&d>-30.)b*=mix(1.,.42,smoothstep(-30.,150.,d));
 if(d>0.&&g>.5&&f.a>.5){vec3 f0=f.rgb;float gw=smoothstep(.6,1.,f.a)*smoothstep(0.,9.,d); /* tlo: reljef iz ploče i iz crteža, sjaj i odraz */
  vec2 px=1.5/res;vec3 L=vec3(.3,.59,.11);float l0=dot(f.rgb,L),gx=dot(texture(F,v+vec2(px.x,0.)).rgb,L)-l0,gz=dot(texture(F,v-vec2(0.,px.y)).rgb,L)-l0;
  vec3 m=texture(N,vec2(X,q.y)*ts).rgb;vec2 nn=(m.rg-.5)*2.*rel-vec2(gx,gz)*2.2;vec3 nr=normalize(vec3(nn,1.));vec3 ld=normalize(vec3((sun.x*W-q.x)/720.,-.75,.62));float df=dot(nr,ld)/max(ld.z,.01);
  float ao=mix(1.,.72+.4*m.b,rel);vec3 a=f.rgb*ao*mix(1.,clamp(df,.45,1.5),.55*rel+.12);float sp=pow(max(dot(reflect(-ld,nr),normalize(vec3(0.,-.35,1.))),0.),26.);a+=ray.rgb*sp*.3*rel*(.4+l0);
  float e=exp(-max(d,0.)/70.);float rk=refK*e*smoothstep(-2.,10.,d);if(rk>.01){vec2 ru=vec2(q.x+nn.x*14.+sin(q.y*.35+t*1.4)*.8,gy-d*.95-3.+nn.y*10.);a=mix(a,scene(ru)*.92+.04,rk*(.55+.6*m.b));}
  a*=mix(1.,.86,smoothstep(20.,150.,d));f.rgb=mix(f0,a,gw);}
 else if(wat>.5&&d>26.&&g<.5){ /* voda */
  float dy=d-26.;vec2 w=vec2(sin(X*.021+q.y*.11+t*1.5)+.6*sin(X*.05-t*2.1),sin(q.y*.23-t*2.6+X*.012));vec2 ru=vec2(q.x+w.x*(2.+dy*.09),gy+26.-dy*1.05+w.y*2.5);vec3 r=mix(texture(B,U(ru)).rgb,scene(ru),.85);float fr=.62-.32*smoothstep(0.,130.,dy);
  vec3 a=mix(f.rgb,r,fr);float gz=texture(Z,vec2(X*.006+t*.02,q.y*.02-t*.03)).b*texture(Z,vec2(X*.009-t*.025,q.y*.016)).b;a+=smoothstep(.34,.46,gz)*.4*exp(-dy/80.);a+=.35*exp(-dy*dy/9.);f=vec4(a,1.);}
 else if(f.a>.02){ /* rub lika uhvati svjetlo */
  vec2 dr=normalize(vec2(sun.x-v.x,(1.-sun.y)-v.y)+1e-4)*vec2(1.,W/720.)*(2.2/W);float a1=(texture(F,v+dr).a+texture(F,v+dr*2.).a+texture(F,v+dr*3.).a)/3.;float rim=clamp(f.a-a1,0.,1.)*smoothstep(.5,1.,f.a);f.rgb+=ray.rgb*rim*.26;}
 vec3 c=b*(1.-f.a)+f.rgb;
 /* tanki pramen magle i ispred likova, uz samo tlo */
 float lo=exp(-pow((d+6.)/34.,2.));c=mix(c,fc,lo*fog.a*n*.42);o=vec4(c,1.);}`;
const F_BR=HD+'uniform sampler2D A;uniform float th;void main(){vec2 s=1./vec2(textureSize(A,0));vec3 c=(texture(A,v+s*vec2(-1,-1)).rgb+texture(A,v+s*vec2(1,-1)).rgb+texture(A,v+s*vec2(-1,1)).rgb+texture(A,v+s).rgb)*.25;float l=max(c.r,max(c.g,c.b)),m=min(c.r,min(c.g,c.b));float k=smoothstep(th,1.02,l*.72+dot(c,vec3(.3,.59,.11))*.28);o=vec4(c*k,1.);}';
const F_BL=HD+'uniform sampler2D A;uniform vec2 d;void main(){vec3 c=texture(A,v).rgb*.227;c+=(texture(A,v+d*1.385).rgb+texture(A,v-d*1.385).rgb)*.316;c+=(texture(A,v+d*3.231).rgb+texture(A,v-d*3.231).rgb)*.0703;o=vec4(c,1.);}';
const F_R1=HD+'uniform sampler2D A;uniform vec2 s;uniform float a;void main(){vec3 c=texture(A,v).rgb;float l=dot(c,vec3(.35,.5,.15));vec2 d=v-s;d.x*=a;float f=1.-smoothstep(0.,.95,length(d));float r=.0,w=1.,W=0.;vec2 q=(s-v)*.5;for(int i=0;i<10;i++){vec2 u=v+q*float(i)/10.;float z=dot(texture(A,u).rgb,vec3(.35,.5,.15));r+=smoothstep(.55,.98,z)*w;W+=w;w*=.93;}o=vec4(vec3(r/W*(f*.75+.12)),1.);}';
const F_R2=HD+'uniform sampler2D A;uniform vec2 s;void main(){vec2 q=(s-v)*.13;float r=0.;for(int i=0;i<6;i++)r+=texture(A,v+q*float(i)/6.).r;o=vec4(vec3(r/6.),1.);}';
const F_FIN=HD+'uniform sampler2D A,Q1,Q2;uniform vec3 lo,hi;uniform float sat,con,vig,bk;void main(){vec3 c=texture(A,v).rgb;vec3 bl=texture(Q1,v).rgb*.6+texture(Q2,v).rgb*.7;c=1.-(1.-c)*(1.-min(bl*bk,.9));float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat);c=(c-.5)*con+.5;c+=lo*(1.-l)*(1.-l)*1.7;c*=mix(vec3(1.),hi,smoothstep(.2,.9,l));vec2 q=v-.5;c*=1.-vig*smoothstep(.2,.62,dot(q,q)*1.4);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/255.;o=vec4(clamp(c,0.,1.),1.);}';
/* čestice: jedan potez za sve; kretanje računa kartica */
const V_PT='#version 300 es\nin vec2 p;in vec4 s;uniform vec2 cam;uniform float W,t,k;uniform vec3 c0,c1;out vec2 u;out vec4 c;void main(){float z=.35+s.z*.9;float sp=W+160.;vec2 q;if(k>.5){q=vec2(s.x*sp*3.-cam.x*z+sin(t*(.4+s.w*.5)+s.y*40.)*46.,90.+s.y*500.+sin(t*(.5+s.z*.6)+s.x*60.)*34.-cam.y*z);}else{q=vec2(s.x*sp*3.-cam.x*z-t*(14.+s.w*26.)+sin(t*.9+s.y*30.)*26.,mod(s.y*760.+t*(22.+s.w*34.),760.)-20.-cam.y*.2);}q.x=mod(q.x,sp)-80.;float tw=k>.5?.35+.65*pow(abs(sin(t*(.8+s.w*1.4)+s.x*50.)),2.):.75;float r=(k>.5?5.+s.w*9.:3.+s.w*4.)*z;float an=t*(1.+s.w*2.)+s.x*20.;vec2 e=k>.5?p:vec2(p.x*cos(an)-p.y*sin(an)*.55,p.x*sin(an)+p.y*cos(an)*.55);u=p;c=vec4(mix(c0,c1,step(.5,fract(s.x*77.))),tw);q+=e*r*(k>.5?2.4:1.);gl_Position=vec4(q.x/W*2.-1.,1.-q.y/360.,0.,1.);}';
const F_PT='#version 300 es\nprecision highp float;in vec2 u;in vec4 c;out vec4 o;uniform float k;void main(){float r=length(u);float a=k>.5?(exp(-r*r*5.)*.55+exp(-r*r*60.))*smoothstep(1.,.7,r):smoothstep(1.,.75,length(u*vec2(1.,1.9)));a*=c.a;if(k>.5)a*=.62;o=vec4(c.rgb*a,k>.5?0.:a*.9);}';
/* travke uz stazu: njišu se na vjetru i razmaknu se pred jednorogom */
const V_BL='#version 300 es\nin vec2 p;in float i;uniform vec2 cam,sg[8];uniform float W,t,GY,ns,px,py;uniform vec3 c0,c1;out vec3 c;float h(float n){return fract(sin(n*127.1)*43758.5453);}void main(){float st=7.5;float n=floor(cam.x/st)+i-4.;float x=n*st+h(n)*7.,r=h(n+.37),q=h(n*1.7+3.);float g=0.;for(int j=0;j<8;j++){if(float(j)>=ns)break;if(x>sg[j].x+12.&&x<sg[j].y-12.)g=1.;}float cl=step(.36,h(floor(x/62.)));float H=(9.+17.*r*r)*g*cl;float w=2.1+1.5*q;float u=p.y;float dx=x-px;float ps=clamp(1.-abs(dx)/58.,0.,1.)*step(abs(py-GY),40.);float bn=(sin(t*1.9+x*.013)*.5+sin(t*3.3+x*.05)*.22+.18)*H*.42+sign(dx)*ps*H*1.1+(q-.5)*H*.5;float y=GY+5.+q*6.-u*H*(1.-ps*.45);x+=p.x*w*(1.-u*.92)+bn*u*u;c=mix(c0,c1,u*.85+r*.25)*(.86+.28*q);gl_Position=vec4((x-cam.x)/W*2.-1.,1.-(y-cam.y)/360.,0.,g*cl>0.?1.:0.);}';
const F_BD='#version 300 es\nprecision mediump float;in vec3 c;out vec4 o;void main(){o=vec4(c,1.);}';
const DT={};
function prog(vs,fs){const mk=(t,s)=>{const q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(q));return q;};const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,vs));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
  const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name.replace('[0]','')]=[gl.getUniformLocation(p,a.name),a.type];}return{p,u};}
function set(P,o){for(const k in o){const u=P.u[k];if(!u)continue;const v=o[k];if(v&&v.tex!==undefined){gl.activeTexture(gl.TEXTURE0+v.u);gl.bindTexture(gl.TEXTURE_2D,v.tex);gl.uniform1i(u[0],v.u);}else if(typeof v==='number')gl.uniform1f(u[0],v);else if(u[1]===gl.FLOAT_VEC2)gl.uniform2fv(u[0],v);else if(u[1]===gl.FLOAT_VEC3)gl.uniform3fv(u[0],v);else gl.uniform4fv(u[0],v);}}
function tex(w,h,fl=gl.LINEAR,rep){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,fl);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);for(const a of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);return t;}
function target(n,w,h){const o=RT[n];if(o&&o.w===w&&o.h===h)return o;if(o){gl.deleteTexture(o.t);gl.deleteFramebuffer(o.f);}const t=tex(w,h),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return RT[n]={t,f,w,h};}
function pass(P,r,o){gl.bindFramebuffer(gl.FRAMEBUFFER,r?r.f:null);gl.viewport(0,0,r?r.w:gc.width,r?r.h:gc.height);gl.useProgram(P.p);set(P,o);gl.bindVertexArray(X.quad);gl.drawArrays(gl.TRIANGLES,0,3);}
function det(k){if(DT[k])return DT[k];const t=DT[k]=tex(0,0,gl.LINEAR_MIPMAP_LINEAR,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([128,128,128,255]));gl.generateMipmap(gl.TEXTURE_2D);
  loadImg('t_'+k+'.webp').then(im=>{if(!im||lost||!ok)return;try{gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);}catch(e){}});return t;}
function init(){try{gl=gc.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});if(!gl)return false;
    P={comp:prog(VS,F_COMP),br:prog(VS,F_BR),bl:prog(VS,F_BL),r1:prog(VS,F_R1),r2:prog(VS,F_R2),fin:prog(VS,F_FIN),pt:prog(V_PT,F_PT),bd:prog(V_BL,F_BD)};
    const buf=(a)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return b;};
    X.quad=gl.createVertexArray();gl.bindVertexArray(X.quad);buf([-1,-1,3,-1,-1,3]);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    X.pt=gl.createVertexArray();gl.bindVertexArray(X.pt);buf([-1,-1,1,-1,-1,1,1,1]);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);const r=mulberry(21),a=[];for(let i=0;i<260*4;i++)a.push(r());buf(a);const s=gl.getAttribLocation(P.pt.p,'s');gl.enableVertexAttribArray(s);gl.vertexAttribPointer(s,4,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(s,1);
    X.bd=gl.createVertexArray();gl.bindVertexArray(X.bd);buf([-1,0,1,0,-1,.5,1,.5,0,1]);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);buf([...Array(420).keys()]);const i=gl.getAttribLocation(P.bd.p,'i');gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,1,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(i,1);gl.bindVertexArray(null);
    X.B=tex();X.F=tex();X.none=tex();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));RT={};for(const k in DT)delete DT[k];return true;}catch(e){console.warn('sjaj',e);gl=null;return false;}}
gc.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;use(false);});gc.addEventListener('webglcontextrestored',()=>{lost=false;if(init()){ok=true;use(lvl>0);}});
function use(v){on=!!(v&&ok&&!lost);gc.style.display=on?'block':'none';}
function setLvl(n){lvl=n;try{localStorage.setItem(KEY,String(n));}catch(e){}if(n>0&&!ok)ok=init();use(n>0);tm=tn=ts=warm=0;label();}
function label(){document.querySelectorAll('.bFx').forEach(b=>{b.textContent=on?'✨ Lijepa slika':'⚡ Brza slika';b.classList.toggle('ez',on);});}
let two=false,tm=0,tn=0,ts=0,warm=0,lt=0;
/* pozadina ide na svoje platno, likovi i staza na glavno (prozirno) */
function start(){two=false;if(!on)return g;if(!bcv){bcv=document.createElement('canvas');bg=bcv.getContext('2d');}const k=lvl>1?.85:.6,w=Math.round(cv.width*k),h=Math.round(cv.height*k);if(bcv.width!==w||bcv.height!==h){bcv.width=w;bcv.height=h;}bg.setTransform(w/W,0,0,h/H,0,0);two=true;return bg;}
function front(){if(!two)return g;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0);return g;}
function up(t,c){gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);}
/* o: {wi,cx,cy,seg,pl,flat} */
function draw(o){if(!on)return;try{const q=lvl>1?1:.85,w=Math.round(cv.width*q),h=Math.round(cv.height*q);if(gc.width!==w||gc.height!==h){gc.width=w;gc.height=h;}
    const flat=!two,wp=flat?FULL:WP[o.wi]||FULL,m=flat?null:o;gl.disable(gl.BLEND);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.activeTexture(gl.TEXTURE0);up(X.B,flat?cv:bcv);if(!flat)up(X.F,cv);
    const sun=wp.sun.slice();if(!flat&&o.wi===6)sun[1]=(95-o.cy*.03)/H;const qw=Math.max(8,w>>2),qh=Math.max(8,h>>2);const A=target('A',w,h),q1=target('q1',qw,qh),q2=target('q2',qw,qh),e1=target('e1',qw>>1,qh>>1),e2=target('e2',qw>>1,qh>>1),r1=target('r1',qw,qh),r2=target('r2',qw,qh);const su=[sun[0],1-sun[1]];
    pass(P.r1,r1,{A:{tex:X.B,u:0},s:su,a:w/h});pass(P.r2,r2,{A:{tex:r1.t,u:0},s:su});
    const sg=new Float32Array(16);let ns=0;if(m)for(const s of m.seg){if(s[1]<m.cx-60||s[0]>m.cx+W+60)continue;if(ns<8){sg[ns*2]=s[0];sg[ns*2+1]=s[1];ns++;}}
    const cam=m?[m.cx,m.cy]:[T*30,0];pass(P.comp,A,{B:{tex:X.B,u:0},F:{tex:flat?X.none:X.F,u:1},R:{tex:r2.t,u:2},N:{tex:det(wp.tex),u:3},Z:{tex:det('snijeg'),u:4},res:[w,h],cam,sun,W,GY,t:T%4000,full:flat?1:0,wat:m&&WORLDS[o.wi].feat.water?1:0,refK:lvl>1?wp.ref:wp.ref*.6,ts:wp.ts,rel:wp.rel,ns,fog:wp.fog,ray:wp.ray,sg});
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    if(m&&wp.bl){gl.useProgram(P.bd.p);set(P.bd,{cam,sg,W,t:T%4000,GY,ns,px:m.pl[0],py:m.pl[1],c0:wp.bl[0],c1:wp.bl[1]});gl.bindVertexArray(X.bd);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,5,Math.min(420,Math.ceil(W/7.5)+8));}
    if(!o.noPt){gl.useProgram(P.pt.p);set(P.pt,{cam,W,t:T%4000,k:wp.pt,c0:wp.pc[0],c1:wp.pc[1]});gl.bindVertexArray(X.pt);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,flat?70:lvl>1?wp.pt?110:110:55);}
    gl.disable(gl.BLEND);
    pass(P.br,q1,{A:{tex:A.t,u:0},th:.86});pass(P.bl,q2,{A:{tex:q1.t,u:0},d:[1/qw,0]});pass(P.bl,q1,{A:{tex:q2.t,u:0},d:[0,1/qh]});pass(P.bl,e1,{A:{tex:q1.t,u:0},d:[2/qw,0]});pass(P.bl,e2,{A:{tex:e1.t,u:0},d:[0,2/qh]});pass(P.bl,e1,{A:{tex:e2.t,u:0},d:[4/qw,0]});pass(P.bl,e2,{A:{tex:e1.t,u:0},d:[0,4/qh]});
    pass(P.fin,null,{A:{tex:A.t,u:0},Q1:{tex:q1.t,u:1},Q2:{tex:e2.t,u:2},lo:wp.lo,hi:wp.hi,sat:wp.sat,con:wp.con,vig:wp.vig,bk:flat?.28:.46});tick(flat);}
  catch(e){console.warn('sjaj',e);ok=false;use(false);label();}}
/* ako uređaj ne stiže, slika se sama pojednostavi */
function tick(flat){const n=performance.now(),d=n-lt;lt=n;if(flat||d>400||document.hidden){warm=0;return;}warm+=d;if(warm<1800)return;tm+=d;tn++;if(d>25)ts++;if(tm>4000){const a=ts/tn;tm=tn=ts=0;if(a>.55){if(DRS>.75&&(devicePixelRatio||1)*DRS>1)setDrs(DRS>.9?.85:.7);else setLvl(lvl-1);warm=0;}}}
if(lvl>0){ok=init();use(ok);}
return{flat(){two=false;},start,front,draw,label,setLvl,get on(){return on},get lvl(){return lvl},toggle(){setLvl(on?0:2);}};})();
function render(){const Wd=WORLDS[L.wi];let c=FX.start();if(c===g)c.setTransform(S,0,0,S,0,0);if(!W_(L.wi)){c.fillStyle='#ffd3ec';c.fillRect(0,0,W,H);loadingTxt(c);FX.front();return;}
  let sx=0,sy=0;if(shake>0){sx=(Math.random()-.5)*14*shake;sy=(Math.random()-.5)*14*shake;}
  SAT=1;HAZEK=0;drawBack(c,L.wi,camX,camY,T);
  if(Wd.moon){const mx=W*.82,my=95-camY*.03;const mg=c.createRadialGradient(mx,my,10,mx,my,150);mg.addColorStop(0,'rgba(255,255,240,.9)');mg.addColorStop(.3,'rgba(230,235,255,.35)');mg.addColorStop(1,'rgba(230,235,255,0)');c.fillStyle=mg;c.fillRect(mx-150,my-150,300,300);ell(c,mx,my,42,42);c.fillStyle='#fffbe8';c.fill();ell(c,mx-12,my-8,8,8);c.fillStyle='#efe8d0';c.fill();ell(c,mx+14,my+12,6,6);c.fill();
    for(let i=0;i<28;i++){const fx=((i*173-camX*.35+Math.sin(T*.7+i)*40)%W+W)%W,fy=150+((i*97)%380)+Math.sin(T*1.3+i*2)*20-camY*.3;const a=.4+.6*Math.abs(Math.sin(T*2+i));const fg=c.createRadialGradient(fx,fy,0,fx,fy,12);fg.addColorStop(0,`rgba(255,250,190,${a})`);fg.addColorStop(1,'rgba(255,250,190,0)');c.fillStyle=fg;c.fillRect(fx-12,fy-12,24,24);}}
  c=FX.front();c.save();c.translate(-camX+sx,-camY+sy);const x0=camX,x1=camX+W;
  if(!FX.on){const hz=c.createLinearGradient(0,GY-300,0,GY);const q=Wd.night||Wd.moon?'190,210,255':'255,255,255';hz.addColorStop(0,`rgba(${q},0)`);hz.addColorStop(1,`rgba(${q},.24)`);c.fillStyle=hz;c.fillRect(x0-20,GY-300,W+40,300);}
  drawGaps(c,x0,x1,Wd,T);
  for(const q of L.checks)if(q.x>x0-200&&q.x<x1+200)drawFlag(c,q.x,q.on,T);
  if(L.end<x1+300&&(!L.boss||L.boss.dead))drawPortal(c,L.end,GY-175,T);
  for(const z of L.zones)if(z.b>x0-200&&z.a<x1+200)drawZone(c,z,x0,x1,T);
  drawGround(c,x0,x1,Wd);
  for(const pl of L.plats){const q=platPos(pl,T);if(q.x>x1+50||q.x+q.w<x0-50)continue;drawIsland(c,q,Wd);}
  for(const tr of L.tramps)if(tr.x>x0-100&&tr.x<x1+100)shadow(c,tr.x,GY+3,58,.34);
  for(const t of L.thorns)if(!t.dead&&t.x>x0-100&&t.x<x1+100){const k=t.k||'thorn';shadow(c,t.x,GY+4,k==='spikeball'?46:66,k==='spikeball'?.3:.42);}
  for(const s of L.bobs)if(!s.dead&&s.x>x0-100&&s.x<x1+100&&onGroundX(s.x))shadow(c,s.x,GY+4,40,.22);
  if(mode!=='portal'&&!PL.zk){const p=PL,f=floorAt(p.x,p.y);if(f<1e8){const d=Math.min(1,(f-p.y)/460);shadow(c,p.x-2,f+4,74*(1-d*.45),.46*(1-d*.75));}}
  for(const s of L.signs)if(s.x>x0-90&&s.x<x1+90)drawSign(c,s);
  for(const m of L.mobs){if(m.dead||m.x<x0-300||m.x>x1+300||m.k==='wind')continue;const q=mobPos(m,T),b=m.by==null?GY:m.by;if(m.k==='lolly'){if(q.y>GY-240)shadow(c,q.x,GY+4,44,.25);}else shadow(c,q.x,b+4,q.r*1.5,(q.v!=null?.3*q.v:.38)*(1-Math.min(.7,(b-q.y)/300)));}
  for(const k of L.crates)if(!k.dead&&k.x>x0-80&&k.x<x1+80){if(k.k==='box'&&k.y>GY-10)shadow(c,k.x,k.y+3,52,.4);drawCrate(c,k,T);}
  for(const m of L.mobs)if(m.x>x0-(m.k==='wind'?620:420)&&m.x<x1+420)drawMob(c,m,T);
  for(const b of L.boosts)if(b.x>x0-150&&b.x<x1+50)drawBoost(c,b,T);
  for(const tr of L.tramps)if(tr.x>x0-100&&tr.x<x1+100)drawTramp(c,tr,Wd);
  for(const t of L.thorns){if(t.dead||t.x<x0-100||t.x>x1+100)continue;drawObst(c,t,T,L.wi);}
  for(const s of L.storms)if(s.x>x0-150&&s.x<x1+150)drawStorm(c,s,T,Wd);
  for(const s of L.bobs)if(s.x>x0-150&&s.x<x1+150)drawBob(c,s,T);
  for(const b of L.bubbles){if(b.used||b.x<x0-100||b.x>x1+100)continue;const by=b.y+Math.sin(T*2+b.ph)*18;const gr=c.createRadialGradient(b.x-14,by-16,4,b.x,by,52);gr.addColorStop(0,'rgba(255,255,255,.85)');gr.addColorStop(.5,'rgba(200,230,255,.25)');gr.addColorStop(1,'rgba(170,200,255,.45)');
    ell(c,b.x,by,50,50);c.fillStyle=gr;c.fill();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=3;c.stroke();ell(c,b.x-16,by-18,10,6,-.6);c.fillStyle='rgba(255,255,255,.9)';c.fill();
    c.strokeStyle=RAIN[(b.x/97|0)%6];c.globalAlpha=.5;c.lineWidth=2;c.beginPath();c.arc(b.x,by,44,3.6,5.4);c.stroke();c.globalAlpha=1;}
  const rs=ringSpr();for(const q of L.rings){if(q.got||q.x<x0-40||q.x>x1+40)continue;const sw=Math.cos(T*3+q.x*.01);c.drawImage(rs,q.x-30*Math.abs(sw)-1,q.y-30,60*Math.abs(sw)+2,60);}
  for(const q of L.hearts){if(q.got||q.x<x0-60||q.x>x1+60)continue;const y=q.y+Math.sin(T*3)*8;heartP(c,q.x,y,26);fs(c,'#ff5d8f','#b02a5a',4);ell(c,q.x-9,y-12,5,4);fs(c,'#ffffff');}
  for(const q of L.stars){if(q.got||q.x<x0-60||q.x>x1+60)continue;const y=q.y+Math.sin(T*2.4+q.x)*10;const gr=c.createRadialGradient(q.x,y,4,q.x,y,60);gr.addColorStop(0,'rgba(255,240,150,.8)');gr.addColorStop(1,'rgba(255,240,150,0)');c.fillStyle=gr;c.fillRect(q.x-60,y-60,120,120);star5(c,q.x,y,30,14,Math.sin(T*2)*.2);fs(c,'#ffd84d','#d08a10',4);ell(c,q.x-6,y-8,5,3.5,-.5);fs(c,'#fffbe0');}
  frDraw(c,x0,x1);if(L.boss)drawBoss(c,T);
  // rainbow trail
  if(trail.length>2){for(let k=0;k<6;k++){c.beginPath();trail.forEach((q,i)=>{const y=q[1]-15+k*6;i?c.lineTo(q[0],y):c.moveTo(q[0],y);});{const a0=trail[0][0],a1=trail[trail.length-1][0];const gr=c.createLinearGradient(a0,0,Math.max(a0+1,a1),0),q=rgb(RAIN[k]);gr.addColorStop(0,`rgba(${q},0)`);gr.addColorStop(.45,`rgba(${q},.75)`);gr.addColorStop(1,`rgba(${q},.95)`);c.strokeStyle=gr;}c.lineWidth=6.8;c.lineCap='butt';c.lineJoin='round';c.stroke();}}
  // player
  const p=PL;if(!(p.inv>0&&Math.floor(T*14)%2&&p.boost<=0)){c.save();c.translate(p.x,p.y);let sc=1;if(mode==='portal'){sc=Math.max(0,1-winT*.9);c.globalAlpha=sc;}c.scale(sc*(1-SQ.q*.55),sc*(1+SQ.q));
    if(p.boost>0){const gr=c.createRadialGradient(0,-70,10,0,-70,110);gr.addColorStop(0,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,200,240,0)');c.fillStyle=gr;c.fillRect(-110,-180,220,220);}
    if(p.flt>0||p.bub>0){ell(c,10,-80,90,90);c.fillStyle='rgba(200,230,255,.35)';c.fill();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3;c.stroke();}
    AMB=AMBS[L.wi];const zk=p.zk;if(zk==='cart'||zk==='slide'){c.rotate(p.onG?p.slope||0:Math.max(-.3,Math.min(.35,p.vy/2600)));}
    if(zk==='cart'){c.save();c.translate(-2,-16);drawUni(c,save.uni,T,{ph:0,air:0,wing:p.onG?0:.4,rider:1});c.restore();drawCart(c,T);}
    else if(zk==='slide'&&p.onG){drawUni(c,save.uni,T,{ph:0,air:1,wing:.35+Math.sin(T*10)*.2,rider:1,vy:0});if(Math.random()<.5)parts.push({x:p.x-46,y:p.y-4,vx:-90,vy:-60-Math.random()*90,life:.5,max:.5,c:RAIN[Math.random()*6|0],s:5,star:1});}
    else drawUni(c,save.uni,T,{ph:p.ph,air:!p.onG,wing:zk==='fly'?Math.sin(T*(held?22:11))*.55+.35:p.wing,rider:1,vy:zk==='fly'?p.vy*1.2:p.vy});AMB=null;c.restore();}
  if(!p.onG&&mode==='play'&&p.zk!=='fly'){const left=1+airMax()-Math.max(1,p.jumps);for(let k=0;k<airMax();k++){star5(c,p.x-((airMax()-1)*14)+k*28,p.y-215,9,4,0);c.fillStyle=k<left?RAIN[k%6]:'rgba(255,255,255,.35)';c.fill();}}
  for(const q of parts){c.globalAlpha=Math.max(0,q.life/q.max);if(q.plank){c.save();c.translate(q.x,q.y);c.rotate(q.rot+q.life*9);rr(c,-15,-5,30,10,3);c.fillStyle=q.c;c.fill();c.strokeStyle='#6a3c14';c.lineWidth=2;c.stroke();c.restore();}else if(q.puff){c.globalAlpha*=.85;ell(c,q.x,q.y,q.s,q.s*.82);c.fillStyle=q.c;c.fill();}else if(q.star){star5(c,q.x,q.y,q.s,q.s*.45,q.life*4);c.fillStyle=q.c;c.fill();}else{ell(c,q.x,q.y,q.s,q.s);c.fillStyle=q.c;c.fill();}}c.globalAlpha=1;drawPops(c);
  c.restore();
  if(mode==='portal'&&winT>.8){c.fillStyle=`rgba(255,255,255,${Math.min(1,(winT-.8)/.6)})`;c.fillRect(0,0,W,H);}
  drawSnow(c,camX);drawBanner(c);
}
function drawBanner(c){if(!banner)return;const b=banner,a=Math.min(1,b.life*2,(b.small?1.1:2.4)-b.life+.3);c.save();c.globalAlpha=Math.max(0,Math.min(1,a));c.textAlign='center';c.textBaseline='middle';
  const y=b.small?190:250;c.font=`800 ${b.small?44:72}px "Baloo 2",system-ui,sans-serif`;c.lineWidth=b.small?9:12;c.strokeStyle='#b0447e';c.strokeText(b.t,W/2,y);c.fillStyle='#ffffff';c.fillText(b.t,W/2,y);
  if(b.s){c.font='800 36px "Baloo 2",system-ui,sans-serif';c.lineWidth=7;c.strokeText(b.s,W/2,y+62);c.fillStyle='#fff3a8';c.fillText(b.s,W/2,y+62);}c.restore();}

// ---------- map ----------
const NODES=[[.14,.74],[.34,.44],[.56,.72],[.76,.42]],GATE=[.91,.66];
let MAP=null;
function buildMap(wi){const Wd=WORLDS[wi];const o=W_(wi);if(!o)return false;const mk=sat=>{const cnv=document.createElement('canvas');const k=Math.min(S,1.5);cnv.width=Math.ceil(W*k);cnv.height=Math.ceil(H*k);const c=cnv.getContext('2d');c.scale(k,k);SAT=sat;HAZEK=0;const r=mulberry(300+wi);
    const im=sat?o.map:o.mapg;const sc=Math.max(W/im.width,H/im.height);c.drawImage(im,(W-im.width*sc)/2,(H-im.height*sc)/2,im.width*sc,im.height*sc);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(0,0,W,H);
    const pts=[[-.02,.86],...NODES,GATE].map(q=>[q[0]*W,q[1]*H]);c.lineCap='round';c.lineJoin='round';
    for(const[lw,col]of[[46,'#b89a78'],[38,'#fbf6ea']]){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];c.bezierCurveTo((a[0]+b[0])/2,a[1],(a[0]+b[0])/2,b[1],b[0],b[1]);}c.strokeStyle=C(col);c.lineWidth=lw;c.stroke();}
    c.setLineDash([2,22]);c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];c.bezierCurveTo((a[0]+b[0])/2,a[1],(a[0]+b[0])/2,b[1],b[0],b[1]);}c.strokeStyle=C('#e6c9a0');c.lineWidth=8;c.stroke();c.setLineDash([]);
    NODES.forEach((q,i)=>{const x=q[0]*W,y=q[1]*H;ell(c,x,y+10,92,30);c.fillStyle=C('#000000',.18);c.fill();ell(c,x,y+6,88,28);fs(c,sat?'#bfe8a0':'#e8e8ee',sat?'#6fae5a':'#a8a8b8',3);const ty=Wd.deco[i];bld(c,ty,x,y+10,ty==='castle'?.42:ty==='balloon'?.55:.62,i,Wd.pal);});
    SAT=1;return cnv;};
  MAP={wi,grey:mk(0),color:mk(1)};return true;}
function nodeDone(wi,i){return save.done[wi+'-'+i]!=null;}
function nodeOpen(wi,i){if(i===0)return wi===0||worldDone(wi-1);return nodeDone(wi,i-1);}
function worldDone(wi){for(let i=0;i<NL;i++)if(!nodeDone(wi,i))return false;return true;}
function worldOpen(wi){return wi===0||worldDone(wi-1);}
function renderMap(dt){const c=g;c.setTransform(S,0,0,S,0,0);const wi=save.world;if(!MAP||MAP.wi!==wi||MAP.W!==W){loadWorld(wi);if(!buildMap(wi)){c.fillStyle='#ffd3ec';c.fillRect(0,0,W,H);loadingTxt(c);return;}MAP.W=W;}
  c.drawImage(MAP.grey,0,0,W,H);
  NODES.forEach((q,i)=>{if(!nodeDone(wi,i))return;let rad=230;if(mapAnim&&mapAnim.wi===wi&&mapAnim.i===i){rad=230*Math.min(1,Math.max(0,(mapAnim.t-.5)/1.4));}
    if(rad<=0)return;c.save();ell(c,q[0]*W,q[1]*H,rad*1.25,rad*.8);c.clip();c.drawImage(MAP.color,0,0,W,H);c.restore();});
  if(worldDone(wi)){c.save();ell(c,GATE[0]*W,GATE[1]*H,170,120);c.clip();c.drawImage(MAP.color,0,0,W,H);c.restore();}
  // gate portal
  drawPortal(c,GATE[0]*W,GATE[1]*H-70,T,.42);if(!worldDone(wi)){ell(c,GATE[0]*W,GATE[1]*H-70,40,80);c.fillStyle='rgba(120,120,140,.65)';c.fill();c.font='40px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('🔒',GATE[0]*W,GATE[1]*H-70);}
  // node badges
  NODES.forEach((q,i)=>{const x=q[0]*W,y=q[1]*H+50,open=nodeOpen(wi,i),dn=nodeDone(wi,i);ell(c,x,y,26,26);fs(c,dn?'#ff6fae':open?'#ffffff':'#c9c9d6',dn?'#b0447e':'#8a7aa8',4);
    c.font='800 30px "Baloo 2",system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle=dn?'#fff':open?'#b0447e':'#8a8aa0';c.fillText(String(i+1),x,y+2);
    const st=save.done[wi+'-'+i]||0;if(dn)for(let k=0;k<3;k++){star5(c,x-30+k*30,y+38,12,5.5);fs(c,k<st?'#ffd84d':'#e0dbe8',k<st?'#c98a10':'#a8a0b8',2.5);}
    if(save.goal[wi+'-'+i]){ell(c,x-50,y-2,17,17);fs(c,'#ffd84d','#c98a10',3);c.font='800 22px "Baloo 2",system-ui';c.fillStyle='#8a5208';c.fillText('✔',x-50,y);}
    if(i===3&&!dn)emo(c,'👿',x-50,y-4,34);
    if(save.fr[frKey(wi,i)])emo(c,FRD[wi*NL+i][0],x+52,y-4,40);else if(dn)emo(c,'❔',x+50,y-2,26);
    if(open&&!dn){const by=q[1]*H-150+Math.sin(T*5)*10;poly(c,[x-20,by-24,x+20,by-24,x,by+8]);fs(c,'#ff6fae','#ffffff',4);}});
  if(mapAnim){mapAnim.t+=dt;const q=NODES[mapAnim.i],x=q[0]*W,y=q[1]*H;const a=mapAnim.t<.4?mapAnim.t/.4:Math.max(0,1-(mapAnim.t-1.6)/.8);
    if(a>0){c.save();c.globalAlpha=a;for(let k=0;k<6;k++){c.fillStyle=RAIN[k];c.fillRect(x-36+k*12,-20,12,y+10);}const gr=c.createRadialGradient(x,y,10,x,y,160);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.fillRect(x-160,y-160,320,320);
      for(let k=0;k<14;k++){const ang=k*.45+mapAnim.t*3,rd=40+((mapAnim.t*120+k*30)%140);star5(c,x+Math.cos(ang)*rd,y+Math.sin(ang)*rd*.6,8,3.5,ang);c.fillStyle=RAIN[k%6];c.fill();}c.restore();}
    if(mapAnim.t>2.6)mapAnim=null;}
  // player icon at next node
  let cur=NODES.findIndex((_,i)=>nodeOpen(wi,i)&&!nodeDone(wi,i));const tq=cur<0?GATE:NODES[cur];c.save();c.translate(tq[0]*W-70,tq[1]*H+30);c.scale(.5,.5);drawUni(c,save.uni,T,{ph:0,air:0,wing:0,rider:1});c.restore();
}
function mapClick(px,py){const wi=save.world;for(let i=0;i<NL;i++){const q=NODES[i];if(Math.hypot(px-q[0]*W,py-(q[1]*H-30))<95){if(nodeOpen(wi,i)){sfx('click');startLevel(wi,i);}else{sfx('hurt');}return;}}
  if(Math.hypot(px-GATE[0]*W,py-(GATE[1]*H-70))<100){if(worldDone(wi)){sfx('portal');if(wi<WORLDS.length-1){save.world=wi+1;store();mapIntro();}else showEnd();}}}
function mapIntro(){const wi=save.world;$('mapTitle').textContent=WORLDS[wi].name;$('mapPrev').style.visibility=wi>0?'visible':'hidden';$('mapNext').style.visibility=wi<WORLDS.length-1&&worldOpen(wi+1)?'visible':'hidden';$('mapRings').textContent=save.rings;if((save.seen||[]).includes(wi))say(WORLDS[wi].name);
  const seen=save.seen||(save.seen=[]);if(!seen.includes(wi)){seen.push(wi);store();showStory(WORLDS[wi].name,WORLDS[wi].story,()=>{showScr('sMap');});}}

// ---------- title scene ----------
function loadingTxt(c){c.font='800 44px "Baloo 2",system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#b0447e';c.fillText('Učitavam… ✨',W/2,H/2);}
function renderTitle(dt){let c=FX.start();if(c===g)c.setTransform(S,0,0,S,0,0);loadWorld(0);const cam=T*300;SAT=1;drawBack(c,0,cam,0,T);const o=W_(0);if(!o){loadingTxt(c);FX.front();return;}c=FX.front();
  const G=o.ground,top=GY-G.surf*H-2;c.fillStyle=G.fill;c.fillRect(0,top+G.h*H-4,W,300);tiles(c,G.img,1,cam,top,G.h*H,G.mir,0);
  for(let k=0;k<6;k++){c.beginPath();for(let i=0;i<20;i++){const x=W*.5-60-i*24,y=GY-122+k*9+Math.sin(T*6-i*.4)*4;i?c.lineTo(x,y):c.moveTo(x,y);}const gr=c.createLinearGradient(W*.5-520,0,W*.5-60,0),q=rgb(RAIN[k]);gr.addColorStop(0,`rgba(${q},0)`);gr.addColorStop(.6,`rgba(${q},.8)`);gr.addColorStop(1,`rgba(${q},.9)`);c.strokeStyle=gr;c.lineWidth=9.4;c.lineCap='butt';c.lineJoin='round';c.stroke();}
  shadow(c,W*.5,GY+4,125,.45);for(let i=0;i<7;i++){const u=(T*1.9+i/7)%1;c.globalAlpha=.8*(1-u);ell(c,W*.5-60-u*210-(i%3)*8,GY-6-u*26,7+u*17,6+u*13);c.fillStyle='#fff0f4';c.fill();}c.globalAlpha=1;
  c.save();c.translate(W*.5,GY);c.scale(1.5,1.5);drawUni(c,save.uni,T,{ph:T*13,air:0,wing:0,rider:1});c.restore();
  c.globalAlpha=1;drawPals(c);drawSnow(c,cam);drawLights(c);if(mode==='shop'&&$('sGift').classList.contains('on')){fwStep(dt);fwDraw(c);}}

// ---------- raznovrsne prepreke ----------
const OBST_W=[['thorn','rock','hedgehog'],['mushroom','thorn','hedgehog'],['rock','hedgehog','thorn','mushroom'],['spikeball','rock','thorn'],['crystal','mushroom','plant','spikeball'],['plant','rock','hedgehog','mushroom'],['crystal','spikeball','hedgehog','rock'],['thorn','rock','hedgehog','mushroom','spikeball','crystal','plant']];
function glowBase(c,r=62,col='255,60,200',a=.6){const gr=c.createRadialGradient(0,-40,5,0,-40,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);c.fillStyle=gr;c.fillRect(-70,-118,140,130);}
function obstSpr(k,wi){if(k==='thorn')return thornSpr(wi===4||wi===6?0:wi);if(k==='crystal')return thornSpr(4);
  return sprite('ob_'+k,140,130,c=>{c.translate(70,118);const D='#24113a',M='#4b2370',G='#ff5ad0';c.lineJoin='round';c.lineCap='round';
  if(k==='rock'){glowBase(c,60,'190,90,255',.45);
    for(const[dx,h,w2]of[[-30,40,18],[-12,62,20],[8,74,22],[28,52,18],[40,34,14]]){poly(c,[dx-w2/2,-18,dx,-h,dx+w2/2,-18]);c.fillStyle=D;c.fill();c.strokeStyle=G;c.lineWidth=1.6;c.stroke();}
    c.beginPath();c.moveTo(-50,0);c.quadraticCurveTo(-48,-34,-14,-36);c.quadraticCurveTo(30,-44,50,-14);c.lineTo(52,0);c.closePath();const rg=c.createLinearGradient(0,-40,0,0);rg.addColorStop(0,'#6a5a86');rg.addColorStop(1,'#3a2e52');c.fillStyle=rg;c.fill();c.strokeStyle='#22183a';c.lineWidth=3;c.stroke();
    c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=3;c.beginPath();c.moveTo(-34,-24);c.quadraticCurveTo(-20,-32,-4,-30);c.stroke();
    c.strokeStyle='#22183a';c.lineWidth=2;c.beginPath();c.moveTo(-6,-30);c.lineTo(2,-18);c.lineTo(-4,-8);c.stroke();}
  else if(k==='mushroom'){glowBase(c,62,'120,255,140',.38);
    c.beginPath();c.moveTo(-12,0);c.quadraticCurveTo(-16,-30,-10,-44);c.lineTo(10,-44);c.quadraticCurveTo(16,-30,12,0);c.closePath();c.fillStyle='#5a4a6a';c.fill();c.strokeStyle='#22183a';c.lineWidth=3;c.stroke();
    c.beginPath();c.moveTo(-48,-38);c.bezierCurveTo(-46,-98,46,-98,48,-38);c.quadraticCurveTo(0,-26,-48,-38);c.closePath();const mg=c.createLinearGradient(0,-90,0,-30);mg.addColorStop(0,'#6b2a8a');mg.addColorStop(1,'#33124a');c.fillStyle=mg;c.fill();c.strokeStyle='#1a0a2a';c.lineWidth=3;c.stroke();
    for(const[dx,dy,r]of[[-24,-62,7],[4,-78,8],[26,-58,6],[-6,-52,5]]){ell(c,dx,dy,r,r*.85);c.fillStyle='#a6ff6a';c.fill();}
    ell(c,-6,-36,3,4);c.fillStyle='#fff';c.fill();ell(c,8,-36,3,4);c.fill();ell(c,-6,-35,1.6,2.2);c.fillStyle='#1a0a2a';c.fill();ell(c,8,-35,1.6,2.2);c.fill();}
  else if(k==='spikeball'){glowBase(c,60,'255,80,120',.5);c.save();c.translate(0,-48);
    for(let i=0;i<10;i++){c.save();c.rotate(i*Math.PI/5);poly(c,[-7,-22,7,-22,0,-46]);c.fillStyle=i%2?D:M;c.fill();c.strokeStyle=G;c.lineWidth=1.6;c.stroke();c.restore();}
    ell(c,0,0,26,26);const bg=c.createRadialGradient(-8,-8,2,0,0,26);bg.addColorStop(0,'#6a3a9a');bg.addColorStop(1,'#1e0c30');c.fillStyle=bg;c.fill();c.strokeStyle=G;c.lineWidth=2;c.stroke();
    ell(c,-8,-3,5,6);c.fillStyle='#ffd1f0';c.fill();ell(c,8,-3,5,6);c.fill();ell(c,-7,-2,2.4,3);c.fillStyle='#1a0a2a';c.fill();ell(c,9,-2,2.4,3);c.fill();
    c.beginPath();c.moveTo(-15,-12);c.lineTo(-4,-9);c.moveTo(15,-12);c.lineTo(4,-9);c.strokeStyle='#ffd1f0';c.lineWidth=2.4;c.stroke();c.restore();}
  else if(k==='hedgehog'){glowBase(c,60,'255,140,60',.4);
    for(let i=0;i<11;i++){const a=Math.PI*(1.05+i*.09);poly(c,[Math.cos(a)*30,-26+Math.sin(a)*24,Math.cos(a+.12)*58-4,-26+Math.sin(a+.12)*50,Math.cos(a+.24)*30,-26+Math.sin(a+.24)*24]);c.fillStyle=i%2?D:M;c.fill();c.strokeStyle='#ff8a4a';c.lineWidth=1.4;c.stroke();}
    ell(c,-4,-24,38,24);c.fillStyle='#3a2448';c.fill();c.strokeStyle='#1a0a2a';c.lineWidth=3;c.stroke();
    c.beginPath();c.moveTo(-30,-28);c.quadraticCurveTo(-50,-22,-56,-12);c.quadraticCurveTo(-44,-4,-26,-10);c.closePath();c.fillStyle='#8a6a7a';c.fill();c.stroke();ell(c,-56,-12,4,3.5);c.fillStyle='#1a0a2a';c.fill();
    ell(c,-38,-20,3.5,4);c.fillStyle='#fff';c.fill();ell(c,-39,-19,1.8,2.4);c.fillStyle='#1a0a2a';c.fill();
    for(const fx of[-24,8]){ell(c,fx,-2,7,4);c.fillStyle='#5a3a5a';c.fill();}}
  else if(k==='plant'){glowBase(c,62,'160,255,80',.35);
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-10,-30,4,-52);c.strokeStyle='#2a5a2a';c.lineWidth=8;c.stroke();
    for(const s of[-1,1]){c.beginPath();c.moveTo(0,-10);c.quadraticCurveTo(s*30,-20,s*34,-4);c.quadraticCurveTo(s*16,-6,0,-10);c.fillStyle='#2f6a2f';c.fill();c.strokeStyle='#123a12';c.lineWidth=2;c.stroke();}}
  });}
function plantHead(c,x,y,t){const o=(Math.sin(t*4+x)*.5+.5)*.55;c.save();c.translate(x+4,y-58);
  for(const s of[-1,1]){c.save();c.rotate(s*o);c.beginPath();c.moveTo(-2,0);c.bezierCurveTo(-30,s*-4,-34,s*26,-2,s*24);c.closePath();c.fillStyle='#6a1a3a';c.fill();c.strokeStyle='#2a0a1a';c.lineWidth=3;c.stroke();
    for(let i=0;i<4;i++){poly(c,[-8-i*6,s*(3+i*4),-4-i*6,s*(10+i*4),-12-i*6,s*(8+i*4)]);c.fillStyle='#fff';c.fill();}
    ell(c,-16,s*12,3,3);c.fillStyle='#ffb3d1';c.fill();c.restore();}
  c.restore();}
function drawObst(c,t,tm,wi){const k=t.k||'thorn';const pu=1+Math.sin(tm*3+t.x)*.03;let y=GY;
  if(k==='spikeball')y=GY-Math.abs(Math.sin(tm*2.2+t.x))*26;
  const sp=obstSpr(k,wi);c.save();
  if(k==='hedgehog'){c.translate(t.x,y);c.scale(1,1+Math.abs(Math.sin(tm*9))*.04);c.drawImage(sp,-70,-118+6,140,130);}
  else if(k==='spikeball'){c.translate(t.x,y-48);c.rotate(tm*1.5);c.drawImage(sp,-70,-118+48+6,140,130);}
  else c.drawImage(sp,t.x-70*pu,y-118*pu+6,140*pu,130*pu);
  c.restore();if(k==='plant')plantHead(c,t.x,y,tm);}
const OBOX={thorn:[[-30,-72,60,72],[-46,-30,92,30]],crystal:[[-34,-86,68,86]],rock:[[-48,-34,98,34],[-30,-68,60,34]],hedgehog:[[-58,-46,104,46]],mushroom:[[-46,-90,92,50],[-12,-44,24,44]],spikeball:[[-34,-82,68,68]],plant:[[-26,-92,56,92]]};
function uniBoxes(p){const x=p.x,y=p.y;return p.onG?[[-44,-92,92,40],[30,-162,46,42],[-36,-54,74,50]]:[[-44,-92,92,40],[30,-162,46,42],[-30,-58,70,30]];}
function hitObst(p,t){const k=t.k||'thorn';const oy=k==='spikeball'?-Math.abs(Math.sin(T*2.2+t.x))*26:0;const ob=OBOX[k]||OBOX.thorn;const ub=uniBoxes(p);const s=6;
  for(const a of ub){const ax=p.x+a[0]+s,ay=p.y+a[1]+s,aw=a[2]-2*s,ah=a[3]-2*s;for(const b of ob){const bx=t.x+b[0]+s,by=GY+oy+b[1]+s,bw=b[2]-2*s,bh=b[3]-2*s;if(ax<bx+bw&&ax+aw>bx&&ay<by+bh&&ay+ah>by)return true;}}return false;}
function obstY(t,tm){return t.k==='spikeball'?GY-30-Math.abs(Math.sin(tm*2.2+t.x))*26:GY-30;}

// ---------- vatromet ----------
const FW={rk:[],pt:[],rate:0,t:0};
function fwStart(rate,dur){FW.rate=rate;FW.t=dur;}
function fwStep(dt){FW.t-=dt;if(FW.t>0&&Math.random()<FW.rate*dt){const x=W*(.12+Math.random()*.76);FW.rk.push({x,y:H+10,vx:(Math.random()-.5)*60,vy:-(620+Math.random()*260),fuse:.9+Math.random()*.5,c:RAIN[Math.random()*6|0],tr:[]});if(AC)tone(900,.5,'sine',.03,300);}
  for(const r of FW.rk){r.fuse-=dt;r.vy+=300*dt;r.x+=r.vx*dt;r.y+=r.vy*dt;r.tr.push([r.x,r.y]);if(r.tr.length>8)r.tr.shift();
    if(r.fuse<=0||r.vy>-60){r.dead=1;const n=60+(Math.random()*40|0),rain=Math.random()<.35,heart=Math.random()<.2;const base=r.c;
      for(let i=0;i<n;i++){let a=i/n*Math.PI*2,v=150+Math.random()*170;let vx=Math.cos(a)*v,vy=Math.sin(a)*v;if(heart){const tt=a;vx=16*Math.pow(Math.sin(tt),3)*13;vy=-(13*Math.cos(tt)-5*Math.cos(2*tt)-2*Math.cos(3*tt)-Math.cos(4*tt))*13;}
        FW.pt.push({x:r.x,y:r.y,vx,vy,l:1.4+Math.random()*.6,m:2,c:rain?RAIN[i%6]:(Math.random()<.25?'#ffffff':base)});}
      if(AC){tone(110,.6,'sine',.28,40);tone(1800,.25,'square',.02,600,.05);for(let k=0;k<5;k++)tone(2400+Math.random()*1500,.05,'square',.012,0,.15+k*.07);}}}
  FW.rk=FW.rk.filter(r=>!r.dead);
  for(const q of FW.pt){q.l-=dt;q.vx*=Math.pow(.35,dt);q.vy=q.vy*Math.pow(.35,dt)+120*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;}FW.pt=FW.pt.filter(q=>q.l>0);}
function fwDraw(c){c.save();
  for(const r of FW.rk){c.strokeStyle=r.c;c.lineWidth=4;c.lineCap='round';c.beginPath();r.tr.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();ell(c,r.x,r.y,4,4);c.fillStyle='#fff';c.fill();}
  for(const q of FW.pt){const a=Math.min(1,q.l/1);c.globalAlpha=a;c.fillStyle=q.c;ell(c,q.x,q.y,3.2,3.2);c.fill();c.globalAlpha=a*.35;ell(c,q.x,q.y,8,8);c.fill();}
  c.restore();c.globalAlpha=1;}
let endT=0;
function renderEnd(dt){const c=g;c.setTransform(S,0,0,S,0,0);const wi=WORLDS.length-1;loadWorld(wi);endT+=dt;const cam=endT*60;drawBack(c,wi,cam,0,T);const o=W_(wi);
  if(o){const G=o.ground,top=GY-G.surf*H-2;c.fillStyle=G.fill;c.fillRect(0,top+G.h*H-4,W,300);tiles(c,G.img,1,cam,top,G.h*H,G.mir,0);}
  c.fillStyle='rgba(20,10,60,.5)';c.fillRect(0,0,W,H);
  for(let k=0;k<6;k++){c.beginPath();c.arc(W*.5,GY+40,330-k*16,Math.PI,0);c.strokeStyle=RAIN[k];c.globalAlpha=.8;c.lineWidth=16;c.stroke();}c.globalAlpha=1;
  const jump=Math.abs(Math.sin(endT*2.2))*90;c.save();c.translate(W*.5,GY-jump);c.scale(1.6,1.6);drawUni(c,save.uni,T,{ph:0,air:jump>8,wing:Math.sin(T*10)*.5+.4,rider:1,vy:-100});c.restore();
  fwStep(dt);fwDraw(c);
  if(endT<4.2){c.save();c.textAlign='center';c.textBaseline='middle';const a=Math.min(1,endT*1.5);c.globalAlpha=a;c.font='800 86px "Baloo 2",system-ui';c.lineWidth=14;c.strokeStyle='#b0447e';c.strokeText('Bravo, Leona!',W/2,150);c.fillStyle='#fff';c.fillText('Bravo, Leona!',W/2,150);c.restore();}}


// ---------- novo: glas, izgubljeni prijatelji, Božić ----------
const TTS=window.speechSynthesis||null;let hrV=null;function pickHr(){if(!TTS)return;let b=null,bs=0;for(const v of TTS.getVoices()){const l=(v.lang||'').toLowerCase().replace('_','-'),n=v.name.toLowerCase();let q=l.startsWith('hr')?100:l.startsWith('bs')?60:l.startsWith('sr')&&(l.includes('latn')||n.includes('latin'))?50:0;if(!q)continue;if(n.includes('natural'))q+=20;if(n.includes('google'))q+=10;if(/gabrijela|lana|female/.test(n))q+=5;if(q>bs){bs=q;b=v;}}hrV=b;}
if(TTS){pickHr();try{TTS.addEventListener('voiceschanged',pickHr);}catch(e){}}
let sayTm=null;function say(t){if(!TTS||save.voice===0)return;t=String(t).replace(/[\u{1F000}-\u{1FAFF}\u2190-\u2BFF\uFE0F]/gu,'').replace(/\s+/g,' ').trim();if(!t)return;clearTimeout(sayTm);try{TTS.cancel();sayTm=setTimeout(()=>{try{if(!hrV)pickHr();const u=new SpeechSynthesisUtterance(t);u.lang=hrV?hrV.lang:'hr-HR';if(hrV)u.voice=hrV;u.rate=.95;u.pitch=1.12;TTS.speak(u);}catch(e){}},90);}catch(e){}}
function setVoice(on){save.voice=on?1:0;store();if(!on&&TTS)TTS.cancel();document.querySelectorAll('.bVoc').forEach(b=>{b.textContent=on?'🗣️':'🤫';b.setAttribute('aria-label',on?'Glas uključen':'Glas isključen');});}
/* u svakoj razini jedan izgubljeni prijatelj; mjesta su na provjerenoj putanji prolaza */
const FRP={"0-0":[16565,351],"0-1":[17648,351],"0-2":[17996,351],"0-3":[17826,351],"1-0":[15969,350],"1-1":[17522,350],"1-2":[18289,350],"1-3":[17486,293],"2-0":[17079,349],"2-1":[18261,349],"2-2":[19520,349],"2-3":[18301,343],"3-0":[19132,348],"3-1":[19421,348],"3-2":[19381,349],"3-3":[20824,345],"4-0":[18633,347],"4-1":[19681,347],"4-2":[21091,351],"4-3":[21147,348],"5-0":[19969,346],"5-1":[20416,347],"5-2":[20932,347],"5-3":[20997,340],"6-0":[20842,349],"6-1":[21366,349],"6-2":[22071,344],"6-3":[24775,346],"7-0":[21112,348],"7-1":[21906,343],"7-2":[22680,345],"7-3":[22729,304]};
const FRD=[['🐱','mačkica'],['🐶','psić'],['🐹','hrčak'],['🐭','mišić'],['🐿️','vjeverica'],['🦔','ježić'],['🐞','bubamara'],['🐌','pužić'],['🐰','zečić'],['🦊','lisica'],['🐥','pilić'],['🦋','leptir'],['🦉','sovica'],['🐻‍❄️','bijeli medo'],['🐦','ptičica'],['🐧','pingvin'],
 ['🦝','rakun'],['🦡','jazavac'],['🐸','žabica'],['🐝','pčelica'],['🐵','majmunčić'],['🦜','papiga'],['🐢','kornjača'],['🐠','ribica'],['🐺','vučić'],['🦌','lane'],['🐨','koala'],['🐼','panda'],['🦄','mali jednorog'],['🐲','zmajić'],['🦚','paun'],['🦢','labud']];
if(!save.fr)save.fr={};
function frKey(wi,li){return wi+'-'+li;}
function frN(){return Object.keys(save.fr).length;}
function frAdd(){const k=frKey(L.wi,L.li),q=FRP[k];L.fr=q&&!save.fr[k]?{x:q[0],y:q[1],i:L.wi*NL+L.li,got:0}:null;}
function frStep(cx,cy){const q=L.fr;if(!q||q.got)return;if(Math.hypot(q.x-cx,q.y-cy)<82){q.got=1;save.fr[frKey(L.wi,L.li)]=1;save.rings+=20;store();sfx('star');burst(q.x,q.y,RAIN,34,380,7);const d=FRD[q.i];banner={t:`${d[0]} Spašen prijatelj!`,s:`${d[1]} · +20 prstenova`,life:2.2,small:1};say(`Bravo! Novi prijatelj: ${d[1]}!`);}}
function emo(c,e,x,y,z,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.font=z+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.fillText(e,0,0);c.restore();}
function frDraw(c,x0,x1){const q=L.fr;if(!q||q.got||q.x<x0-120||q.x>x1+120)return;const y=q.y+Math.sin(T*2.2)*8;const gr=c.createRadialGradient(q.x,y,10,q.x,y,85);gr.addColorStop(0,'rgba(255,255,255,.75)');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.fillRect(q.x-85,y-85,170,170);
  emo(c,FRD[q.i][0],q.x,y+2,54,Math.sin(T*3)*.12);ell(c,q.x,y,46,46);c.fillStyle='rgba(190,225,255,.28)';c.fill();c.strokeStyle='#ffffff';c.lineWidth=4;c.stroke();ell(c,q.x-17,y-20,10,6,-.6);c.fillStyle='rgba(255,255,255,.9)';c.fill();
  emo(c,'❗',q.x+38,y-44+Math.sin(T*6)*4,28);}
function openAlbum(from){shopBack=from;mode='shop';$('alH').textContent=`Prijatelji ${frN()} / ${FRD.length}`;$('alG').innerHTML='';FRD.forEach((d,i)=>{const wi=i/NL|0,li=i%NL,on=save.fr[frKey(wi,li)];const b=document.createElement('button');b.className='al'+(on?' on':'');b.innerHTML=`<span>${on?d[0]:'❔'}</span><small>${on?d[1]:`${WORLDS[wi].name} ${li+1}`}</small>`;b.onclick=()=>{sfx('click');say(on?d[1]:`Ovaj prijatelj se skriva. ${WORLDS[wi].name}, razina ${li+1}.`);};$('alG').appendChild(b);});showScr('sAlbum');say(`Spasila si ${frN()} od ${FRD.length} prijatelja.`);}
/* Božić: 1. prosinca – 6. siječnja */
let xNow=()=>new Date();function xYear(){const d=xNow(),m=d.getMonth();return m===11?d.getFullYear():m===0&&d.getDate()<=6?d.getFullYear()-1:0;}
const xKey=()=>{const d=xNow();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};let XON=!!xYear();
function giftReady(){return !!xYear()&&!(save.gift&&save.gift.last===xKey());}
const UX=UNIS.length;UNIS.push({name:'Pahuljica',body:'#f3fbff',line:'#7fa6cf',mane:['#e0343f','#ffffff','#2f9e5f','#ffffff','#e0343f','#ffd166'],horn:'#ffd166',hoof:'#e0343f',eye:'#1f5a8c',wing:'#ffffff',price:0,gift:1});
function openGift(){if(!giftReady())return;const y=xYear();if(!save.gift||save.gift.y!==y)save.gift={y,n:0};const n=save.gift.n++;save.gift.last=xKey();let e,t;if(n===1&&!save.owned.includes(UX)){save.owned.push(UX);save.uni=UX;e='🦄';t='Novi jednorog: Pahuljica!';}else{const v=[60,0,50,60,70,80,100][n]||60;save.rings+=v;e='⭕';t=`${v} prstenova!`;}
  store();updGift();mode='shop';shopBack='title';$('gfE').textContent='🎁';$('gfE').classList.remove('op');$('gfT').textContent='Dodirni poklon!';$('gfOk').style.visibility='hidden';showScr('sGift');say('Dodirni poklon!');
  $('gfE').onclick=()=>{if($('gfE').classList.contains('op'))return;$('gfE').classList.add('op');$('gfE').textContent=e;$('gfT').textContent=t;$('gfOk').style.visibility='';sfx('win');FW.rk=[];FW.pt=[];fwStart(3,2.5);say(`Dobila si: ${t} Sutra te čeka novi poklon.`);};}
function updGift(){$('bGift').style.display=giftReady()?'':'none';}
const SNOW=[];{const r=mulberry(9);for(let i=0;i<70;i++)SNOW.push([r(),r(),1.5+r()*3.5,.4+r()*.9,r()*6]);}
function drawSnow(c,cam){if(!XON)return;c.fillStyle='rgba(255,255,255,.9)';for(const q of SNOW){const x=((q[0]*W*1.2-cam*.25*q[3]+Math.sin(T*.8+q[4])*26)%(W+40)+W+40)%(W+40)-20,y=(q[1]*H+T*70*q[3])%(H+20)-10;c.beginPath();c.arc(x,y,q[2],0,7);c.fill();}}
function drawLights(c){if(!XON)return;const n=26;c.lineWidth=3;c.strokeStyle='#2f7a4c';c.beginPath();const P=i=>{const t=i/n;return[t*W,14+Math.abs(Math.sin(t*Math.PI*5))*34];};for(let i=0;i<=n*4;i++){const q=P(i/4);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);}c.stroke();
  for(let i=0;i<=n;i++){const[x,y]=P(i),col=['#ff4d5e','#ffd84d','#5ec8ff','#6ee07a','#ff8fd0'][i%5],on=.45+.55*Math.abs(Math.sin(T*2.2+i*1.3));const gr=c.createRadialGradient(x,y+10,1,x,y+10,24);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(255,255,255,0)');c.globalAlpha=on*.7;c.fillStyle=gr;c.fillRect(x-24,y-14,48,48);c.globalAlpha=1;ell(c,x,y+10,6,9);c.fillStyle=col;c.fill();ell(c,x-2,y+7,2,3);c.fillStyle='rgba(255,255,255,.8)';c.fill();}}
function santaHat(c,t){c.save();c.translate(40,-160);c.rotate(-.22);c.beginPath();c.moveTo(-23,0);c.quadraticCurveTo(-20,-34,-26,-46);c.quadraticCurveTo(-34,-56,-46,-44+Math.sin(t*6)*3);c.quadraticCurveTo(-24,-70,-4,-50);c.quadraticCurveTo(14,-30,20,0);c.closePath();c.fillStyle='#e0343f';c.fill();c.strokeStyle='#8f1c28';c.lineWidth=3;c.stroke();rr(c,-29,-8,54,16,8);c.fillStyle='#fff';c.fill();c.strokeStyle='#c9cfe0';c.lineWidth=2.5;c.stroke();ell(c,-47,-40+Math.sin(t*6)*3,9,9);c.fillStyle='#fff';c.fill();c.stroke();c.restore();}
function drawPals(c){const l=FRD.filter((d,i)=>save.fr[frKey(i/NL|0,i%NL)]).slice(-6);l.forEach((d,k)=>{const x=W*.5+150+k*78;if(x>W-30)return;emo(c,d[0],x,GY-34-Math.abs(Math.sin(T*6+k*.9))*22,52,Math.sin(T*6+k)*.1);});}

// ---------- loop ----------
let last=performance.now();
// ---------- nova igrivost: neprijatelji, kutije, dionice, Veliko Trnje, zadaci ----------
const MOB_W=[['imp','lolly'],['pop','imp'],['frog','imp'],['imp','wind'],['ghost','imp'],['log','imp'],['moon','imp'],['imp','lolly','frog','log','ghost','pop']];
const STOMP={imp:1,pop:1,frog:1,moon:1,ghost:1};
const ACC=['#ff5fa2','#ff8a3d','#1fb3a6','#7f9cff','#c06cff','#3fae4a','#8aa6ff','#ff6ad5'];
const ZK=['cart','slide','fly'];
const maxH=()=>save.easy?5:3;
function zoneFor(wi,li){return li===3?null:ZK[(wi+li)%3];}
const GOALT={rings:n=>`Skupi ${n} prstenova`,crates:n=>`Razbij ${n} ${n<5?'kutije':'kutija'}`,stomp:n=>`Skoči na ${n} ${n<5?'neprijatelja':'neprijatelja'}`,secret:()=>'Nađi tajnu škrinju',hearts:()=>'Završi sa svim srcima'};
const GOALI={rings:'<span class="rg"></span>',crates:'📦',stomp:'👟',secret:'🗝️',hearts:'❤️'};
function goalNow(){const G=L.goal,c=L.cnt;return G.k==='rings'?lvRings:G.k==='hearts'?PL.hearts:c[G.k]||0;}
function goalOk(){return goalNow()>=(L.goal.k==='hearts'?maxH():L.goal.n);}
/* dionice s vlastitom podlogom: kolica i duga */
function zoneAt(x){for(const z of L.zones)if(x>=z.a&&x<z.b)return z;return null;}
function zoneY(z,x){const u=x-z.a,w=z.b-z.a;const e=Math.min(1,u/520)*Math.min(1,(w-u)/520),env=e*e*(3-2*e);
  return z.k==='cart'?GY-env*(78+46*Math.sin(u/250)+24*Math.sin(u/121+1)):GY-env*(250+120*Math.sin(u/330-.6)+36*Math.sin(u/170));}
function zHole(z,x){for(const h of z.holes)if(x>h[0]&&x<h[1])return true;return false;}
function support(x){const z=zoneAt(x);if(z)return z.k==='fly'||!zHole(z,x);return onGroundX(x)||L.plats.some(q=>{const w=platPos(q,T);return x>w.x&&x<w.x+w.w;});}
/* položaj neprijatelja ovisi samo o vremenu, pa je svaki put isti i dijete ga može naučiti */
function mobPos(m,t){const b=m.by==null?GY:m.by;switch(m.k){
  case 'imp':return{x:m.x+Math.sin(t*1.1+m.ph)*(m.rg||60),y:b-29,r:29,on:1,dir:Math.cos(t*1.1+m.ph)>0?1:-1};
  case 'pop':{const u=Math.max(0,Math.min(1,Math.sin(t*1.5+m.ph)*1.7+.35));return{x:m.x,y:b+34-78*u,r:33,on:u>.45,u};}
  case 'frog':case 'moon':{const mo=m.k==='moon',s=t*(mo?.62:.85)+m.ph,n=Math.floor(s),q=s-n,j=Math.max(0,(q-.42)/.58),sd=n%2?1:-1,rg=mo?90:55;return{x:m.x+(j>0?sd*rg*(1-2*j)*1:sd*rg)*1,y:b-28-Math.sin(j*Math.PI)*(mo?230:150),r:mo?33:30,on:1,j,dir:-sd};}
  case 'ghost':{const v=Math.max(0,Math.min(1,Math.sin(t*1.5+m.ph)*1.6+.45));return{x:m.x+Math.sin(t*.8+m.ph)*30,y:b-84+Math.sin(t*2+m.ph)*18,r:34,on:v>.55,v};}
  case 'log':return{x:m.x,y:b-36,r:36,on:1};
  case 'lolly':{const a=Math.sin(t*1.75+m.ph)*.78;return{x:m.x+Math.sin(a)*300,y:GY-436+Math.cos(a)*300,r:40,on:1,a};}
  default:return{x:m.x,y:b-200,r:0,on:0};}}
function touch(p,x,y,r){const s=r*.78;for(const a of uniBoxes(p)){const ax=p.x+a[0]+5,ay=p.y+a[1]+5,aw=a[2]-10,ah=a[3]-10;if(ax<x+s&&ax+aw>x-s&&ay<y+s&&ay+ah>y-s)return true;}return false;}
function gain(n,x,y){lvRings+=n;pops.push({x,y,t:0,s:'+'+n});if(pops.length>8)pops.shift();updHud();}
let pops=[];
function bounce(v){const p=PL;p.vy=-v;p.jumps=1;p.drop=0;p.cut=0;p.onG=false;p.glide=glideMax();}
function killMob(m,q,how){m.dead=.001;m.dx=q.x;m.dy=q.y;L.cnt.stomp++;sfx('smash');burst(q.x,q.y,['#ffffff',ACC[L.wi],'#ffe14d'],14,280,6);gain(how==='slam'?5:3,q.x,q.y-40);}
function smash(k,big){if(k.dead)return;k.dead=1;const y=k.y-32;if(k.k==='chest'){L.cnt.secret=1;sfx('star');burst(k.x,y,['#ffe14d','#ffffff','#ffb84d'],34,380,7);gain(25,k.x,y-40);banner={t:'🗝️ Tajna škrinja!',s:'+25 prstenova',life:1.8,small:1};say('Našla si tajnu škrinju!');return;}
  L.cnt.crates++;sfx('smash');for(let i=0;i<7;i++)parts.push({x:k.x+(Math.random()-.5)*40,y:y+(Math.random()-.5)*40,vx:(Math.random()-.3)*420,vy:-120-Math.random()*260,life:.7,max:.7,c:['#d99a55','#b87333','#f0c48a'][i%3],s:7,plank:1,rot:Math.random()*6});gain(big?4:2,k.x,y-30);}
function slamHit(x,y){shake=.22;sfx('slam');puff(x,y,12,260,13);waves.push({x,y,t:0});
  for(const m of L.mobs){if(m.dead||!(STOMP[m.k]||m.k==='log'))continue;const q=mobPos(m,T);if(q.on&&Math.abs(q.x-x)<185&&Math.abs(q.y-(y-30))<90)killMob(m,q,'slam');}
  for(const k of L.crates)if(!k.dead&&Math.abs(k.x-x)<170&&Math.abs(k.y-y)<110)smash(k,1);
  for(const t of L.thorns)if(!t.dead&&y>GY-20&&t.x-x>-60&&t.x-x<150){t.dead=1;burst(t.x,GY-30,['#ff5ad0','#7a3aa8','#ffffff'],12);gain(2,t.x,GY-90);}}
let waves=[];
/* kamo prvo dotakne: odozgo je skok na neprijatelja, sa strane je udarac */
function stepPlus(dt,sp){const p=PL;
  for(const m of L.mobs){if(m.dead){m.dead+=dt;continue;}if(m.x-p.x>1500||m.x-p.x<-700)continue;
    if(m.k==='wind'){if(p.x>m.x-60&&p.x<m.x+430)p.wd=.12;continue;}
    if(m.k==='log'&&m.x-p.x<1050)m.x-=170*dt;
    const q=mobPos(m,T);if(!q.on||Math.abs(q.x-p.x)>150)continue;
    if(p.boost>0){if(touch(p,q.x,q.y,q.r)){killMob(m,q,'boost');}continue;}
    if((STOMP[m.k]||(m.k==='log'&&p.drop))&&p.vy>60&&!p.onG&&p.y<q.y+12&&p.y>q.y-q.r-34&&Math.abs(q.x-p.x)<q.r+42){const d=p.drop;killMob(m,q,d?'slam':'');bounce(d?900:800);sfx('boing');continue;}
    if(touch(p,q.x,q.y,q.r))hurt();}
  for(const s of [...L.storms,...L.bobs]){if(s.dead||p.boost>0||p.vy<=60||p.onG)continue;const isS=s.amp!=null;const sy=isS?s.y+Math.sin(T*(s.sp||1.6)+s.ph)*(s.amp||95):s.y-Math.abs(Math.sin(T*(s.sp||1.8)+s.ph))*220;
    if(zoneAt(p.x)&&zoneAt(p.x).k==='fly')continue;if(Math.abs(s.x-p.x)<78&&p.y>sy-66&&p.y<sy+8){s.dead=1;L.cnt.stomp++;sfx('smash');burst(s.x,sy,['#9a8ab8','#ffffff','#ffe14d'],16);gain(3,s.x,sy-40);bounce(820);sfx('boing');}}
  for(const k of L.crates){if(k.dead||Math.abs(k.x-p.x)>110)continue;const l=k.x-32,r=k.x+32,t=k.y-64;if(p.x+52>l&&p.x-40<r&&p.y>t-2&&p.y-150<k.y){
      if(p.vy>60&&!p.onG&&p.y<t+44&&p.boost<=0){const d=p.drop;smash(k,d);bounce(d?760:640);}else smash(k,p.boost>0);}}
  if(p.sl){p.sl=0;slamHit(p.x,p.y);}
  if(p.wd>0)p.wd-=dt;
  for(const q of pops)q.t+=dt;pops=pops.filter(q=>q.t<.9);for(const q of waves)q.t+=dt;waves=waves.filter(q=>q.t<.4);
  const hint=(k,t,q)=>{if(!save[k]){save[k]=1;store();banner={t,s:q,life:3.4};say(t+' '+q);}};
  if(!save.hn1&&L.mobs.some(m=>STOMP[m.k]&&!m.dead&&m.x-p.x>200&&m.x-p.x<750))hint('hn1','👟 Skoči mu na glavu!','Tako nestane i dobiješ prstene');
  else if(!save.hn2&&L.crates.some(k=>!k.dead&&k.x-p.x>200&&k.x-p.x<750))hint('hn2','📦 Skoči pa povuci prst dolje!','Bum! Kutije se razbiju');
  const z=zoneAt(p.x);if(z&&!z.seen){z.seen=1;const Z={fly:['☁️ Let kroz oblake!','Drži prst za gore, pusti za dolje'],cart:['🛒 Vožnja u kolicima!','Preskoči rupe'],slide:['🌈 Klizanje po dugi!','Juhuuu!']}[z.k];banner={t:Z[0],s:Z[1],life:2.4};say(Z[0]+' '+Z[1]);sfx('boost');}
  if(L.boss)stepBoss(dt,sp);}
/* letenje: drži prst za gore */
function flyStep(dt,z){const p=PL;if(jbuf>0){p.vy=Math.min(p.vy,-200);jbuf=0;}p.vy+=(held?-1900:1250)*dt;p.vy=Math.max(-400,Math.min(400,p.vy));p.y+=p.vy*dt;const hi=GY-440,lo=GY-40;if(p.y<hi){p.y=hi;p.vy=Math.max(0,p.vy);}if(p.y>lo&&p.x<z.b-60){p.y=lo;p.vy=Math.min(0,p.vy);}p.onG=false;p.jumps=1;p.coy=0;p.drop=0;p.bub=0;p.glide=glideMax();p.gl=held?1:0;p.safeX=z.a+60;}
/* ---- Veliko Trnje ---- */
const BY=()=>GY-138;
function stepBoss(dt,sp){const b=L.boss,p=PL;if(b.dead)return;const go=s=>{b.st=s;b.t=0;};b.t+=dt;b.h=0;b.sq=Math.max(0,(b.sq||0)-dt*3);
  if(b.st==='wait'){if(p.x>L.bx){go('in');b.off=1100;banner={t:'👿 Veliko Trnje!',s:'Kad se umori, skoči mu na glavu',life:3};say('Pazi, Veliko Trnje! Kad se umori, skoči mu na glavu!');sfx('boss');}return;}
  if(b.st==='in'){b.off+=(590-b.off)*Math.min(1,dt*3.4);if(b.t>1.5){go('atk');b.n=0;}}
  else if(b.st==='atk'){b.off+=(590-b.off)*Math.min(1,dt*3);const plan=[[.5],[.45,1.55],[.4,1.4,2.4]][3-b.hp]||[.5];if(b.n<plan.length&&b.t>plan[b.n]){b.n++;b.sq=1;L.thorns.push({x:p.x+b.off-90,k:'spikeball',vx:-140});sfx('boing');}
    if(b.t>plan[plan.length-1]+1.35){go('tired');sfx('tired');}}
  else if(b.st==='tired'){b.off-=(save.easy?205:235)*dt;const top=BY();
    if(p.vy>50&&!p.onG&&!(p.inv>0)&&Math.abs(b.off)<112&&p.y>top-26&&p.y<top+78){b.hp--;b.sq=1.6;L.cnt.boss=(L.cnt.boss||0)+1;bounce(980);shake=.35;sfx('slam');sfx('star');burst(p.x+b.off*.5,top,['#ffffff','#ffe14d',ACC[L.wi]],30,420,8);gain(10,b.x,top-60);if(b.hp<=0){go('die');banner={t:'🎉 Pobijedila si!',s:'Trnje je nestalo',life:2.6};say('Bravo, Leona! Pobijedila si Veliko Trnje!');}else{go('leap');banner={t:['','Još jednom!','Još dvaput!'][b.hp],s:'',life:1.1,small:1};}}
    else if(Math.abs(b.off)<84&&p.y>GY-92)hurt();
    if(b.st==='tired'&&b.off<-230)go('leap');b.fr=b.off;}
  else if(b.st==='leap'){const u=Math.min(1,b.t/1);const f=b.fr==null?0:b.fr;b.off=f+(590-f)*u;b.h=Math.sin(u*Math.PI)*330;if(u>=1){go('atk');b.n=0;shake=.2;puff(p.x+b.off,GY,10,240,14);}}
  else if(b.st==='die'){b.off+=60*dt;if(Math.random()<.5)burst(p.x+b.off+(Math.random()-.5)*150,GY-40-Math.random()*130,[...RAIN,'#ffffff'],5,300,7);if(b.t>1.7){b.dead=1;sfx('win');burst(p.x+b.off,GY-90,RAIN,46,520,9);L.end=p.x+1500;}}
  b.x=p.x+b.off;}
/* ---- crtanje ---- */
const OL='#2a1440';
function faceE(c,x,y,s,mad,dx=0){for(const k of[-1,1]){ell(c,x+k*s*.42,y,s*.27,s*.33);c.fillStyle='#fff';c.fill();c.strokeStyle=OL;c.lineWidth=1.6;c.stroke();ell(c,x+k*s*.42+dx*s*.09,y+s*.05,s*.14,s*.19);c.fillStyle='#1a0a2a';c.fill();ell(c,x+k*s*.42+dx*s*.09+s*.05,y-s*.05,s*.05,s*.06);c.fillStyle='#fff';c.fill();if(mad){c.beginPath();c.moveTo(x+k*s*.78,y-s*.5);c.lineTo(x+k*s*.16,y-s*.28);c.strokeStyle=OL;c.lineWidth=s*.13;c.lineCap='round';c.stroke();}}}
function drawMob(c,m,t){const q=mobPos(m,t),a=ACC[L.wi];if(m.dead){const u=m.dead/.35;if(u>=1)return;c.save();c.globalAlpha=1-u;c.translate(m.dx,m.dy+q.r*.6);c.scale(1+u*.5,Math.max(.08,1-u*1.4));c.translate(0,-q.r*.6);mobArt(c,m,Object.assign({},q,{x:0,y:0,u:1,v:1}),t,a);c.restore();return;}
  c.save();if(m.k==='pop'){const b=m.by==null?GY:m.by;c.beginPath();c.rect(m.x-90,b-260,180,262);c.clip();}if(m.k!=='wind'&&m.k!=='lolly'){c.translate(q.x,q.y);mobArt(c,m,q,t,a);}else mobArt(c,m,q,t,a);c.restore();
  if(m.k==='pop'){const b=m.by==null?GY:m.by;for(const[dx,r]of[[-24,9],[-8,12],[10,11],[26,8]]){ell(c,m.x+dx,b-1,r,r*.6);c.fillStyle='#8a5a3a';c.fill();c.strokeStyle='#4a2a1a';c.lineWidth=2;c.stroke();}}}
function mobArt(c,m,q,t,a){c.lineJoin='round';c.lineCap='round';switch(m.k){
  case 'imp':{const w=Math.sin(t*10+m.ph);for(const k of[-1,1]){ell(c,k*12,24+Math.max(0,w*k)*-5,10,6);c.fillStyle='#4a2560';c.fill();c.strokeStyle=OL;c.lineWidth=2.4;c.stroke();}
    for(let i=0;i<9;i++){const g=Math.PI+(i+.5)*Math.PI/9;c.save();c.rotate(g+Math.PI/2);poly(c,[-7,-18,7,-18,0,-38+(i%2)*5]);c.fillStyle=i%2?'#5b2a80':'#7a3aa8';c.fill();c.strokeStyle=OL;c.lineWidth=2;c.stroke();c.restore();}
    ell(c,0,0,26,24);c.fillStyle=lg(c,0,-24,0,24,[[0,'#a35fd6'],[1,'#4b2370']]);c.fill();c.strokeStyle=OL;c.lineWidth=3;c.stroke();ell(c,-8,-13,8,4,-.4);c.fillStyle='rgba(255,255,255,.35)';c.fill();faceE(c,0,-3,22,1,-1);c.beginPath();c.arc(0,16,6,Math.PI*1.15,Math.PI*1.85);c.strokeStyle=OL;c.lineWidth=2.4;c.stroke();poly(c,[-5,-24,0,-36,6,-24]);c.fillStyle=a;c.fill();break;}
  case 'pop':{rr(c,-13,0,26,60,10);c.fillStyle=lg(c,-13,0,13,0,[[0,'#fff3dc'],[1,'#e0c39a']]);c.fill();c.strokeStyle='#7a4a2a';c.lineWidth=3;c.stroke();c.beginPath();c.moveTo(-40,4);c.bezierCurveTo(-42,-52,42,-52,40,4);c.quadraticCurveTo(0,16,-40,4);c.closePath();c.fillStyle=lg(c,0,-42,0,10,[[0,'#ff8a6a'],[1,'#d23a4a']]);c.fill();c.strokeStyle='#6a1424';c.lineWidth=3.4;c.stroke();for(const[x,y,r]of[[-22,-12,7],[2,-27,8],[24,-12,6]]){ell(c,x,y,r,r*.8);c.fillStyle='#fff6e8';c.fill();}faceE(c,0,18,18,1);break;}
  case 'frog':case 'moon':{const mo=m.k==='moon',c1=mo?'#dfe6ff':'#8fe08a',c2=mo?'#8f9ce0':'#2f9a5a',o=mo?'#3a4488':'#155a38',s=q.j>0?1.12:1-.06*Math.sin(t*6);c.scale((q.dir||1)*(2-s),s);
    for(const k of[-1,1]){c.beginPath();if(q.j>0){c.moveTo(k*16,14);c.lineTo(k*26,34);}else{c.moveTo(k*14,16);c.quadraticCurveTo(k*38,6,k*32,26);}c.strokeStyle=o;c.lineWidth=13;c.stroke();c.strokeStyle=c2;c.lineWidth=8;c.stroke();}
    if(mo)for(const k of[-1,1]){c.beginPath();c.moveTo(k*8,-18);c.quadraticCurveTo(k*22,-62,k*6,-60);c.quadraticCurveTo(k*-3,-44,k*2,-18);c.closePath();c.fillStyle=c1;c.fill();c.strokeStyle=o;c.lineWidth=3;c.stroke();}
    ell(c,0,4,30,24);c.fillStyle=lg(c,0,-20,0,28,[[0,c1],[1,c2]]);c.fill();c.strokeStyle=o;c.lineWidth=3.2;c.stroke();ell(c,2,12,18,12);c.fillStyle='rgba(255,255,255,.5)';c.fill();
    if(!mo)for(const k of[-1,1]){ell(c,k*13,-20,10,10);c.fillStyle=c1;c.fill();c.strokeStyle=o;c.lineWidth=3;c.stroke();}faceE(c,0,mo?-3:-20,mo?20:30,mo?1:0,1);c.beginPath();c.moveTo(-13,6);c.quadraticCurveTo(0,mo?13:17,13,6);c.strokeStyle=o;c.lineWidth=3;c.stroke();break;}
  case 'ghost':{c.globalAlpha*=.18+.82*q.v;const g=c.createRadialGradient(0,0,8,0,0,70);g.addColorStop(0,'rgba(220,150,255,.55)');g.addColorStop(1,'rgba(220,150,255,0)');c.fillStyle=g;c.fillRect(-70,-70,140,140);c.beginPath();c.moveTo(-30,30);c.bezierCurveTo(-36,-52,36,-52,30,30);for(let i=0;i<3;i++){const x=30-i*20;c.quadraticCurveTo(x-5,20+Math.sin(t*6+i)*4,x-10,34);c.quadraticCurveTo(x-15,22,x-20,30);}c.closePath();c.fillStyle=lg(c,0,-40,0,36,[[0,'#fff4ff'],[1,'#c9a0ff']]);c.fill();c.strokeStyle='#5a2a8a';c.lineWidth=3;c.stroke();faceE(c,0,-6,24,1,-1);ell(c,0,13,5,6);c.fillStyle='#5a2a8a';c.fill();break;}
  case 'log':{const w=62;c.fillStyle=lg(c,0,-36,0,36,[[0,'#c98a4a'],[.5,'#9a5e2c'],[1,'#5a3214']]);rr(c,-20,-36,w,72,20);c.fill();c.strokeStyle='#3a1e0a';c.lineWidth=3.6;c.stroke();for(let i=0;i<4;i++){const y=((m.x*.8+i*22)%72+72)%72-36;c.beginPath();c.moveTo(2,y);c.lineTo(38,y+3);c.strokeStyle='rgba(58,30,10,'+(.55*(1-Math.abs(y)/38))+')';c.lineWidth=2.4;c.stroke();}
    ell(c,-14,0,22,36);c.fillStyle='#f0cf98';c.fill();c.strokeStyle='#3a1e0a';c.lineWidth=3.6;c.stroke();c.save();c.translate(-14,0);c.scale(.61,1);c.rotate(-m.x/36);for(const r of[27,18,9]){c.beginPath();c.arc(0,0,r,.3,5.9);c.strokeStyle='#b9824a';c.lineWidth=2.6;c.stroke();}c.restore();break;}
  case 'lolly':{const px=m.x,py=GY-436;c.beginPath();c.moveTo(px+190,GY);c.lineTo(px+190,py+60);c.bezierCurveTo(px+190,py-40,px+10,py-50,px,py);const S1=()=>{c.strokeStyle='#8a1f4a';c.lineWidth=23;c.stroke();c.strokeStyle='#ffffff';c.lineWidth=17;c.stroke();c.setLineDash([16,16]);c.lineCap='butt';c.strokeStyle='#ff4f8a';c.stroke();c.setLineDash([]);c.lineCap='round';};S1();
    c.beginPath();c.moveTo(px,py);c.lineTo(q.x,q.y);c.strokeStyle='#8a6a7a';c.lineWidth=10;c.stroke();c.strokeStyle='#ffffff';c.lineWidth=6;c.stroke();c.translate(q.x,q.y);c.rotate(-q.a*1.5);ell(c,0,0,40,40);c.fillStyle='#ffffff';c.fill();c.save();c.clip();for(let i=0;i<6;i++){c.beginPath();c.moveTo(0,0);const g=i*Math.PI/3;c.bezierCurveTo(Math.cos(g+.5)*22,Math.sin(g+.5)*22,Math.cos(g+.9)*34,Math.sin(g+.9)*34,Math.cos(g+1)*46,Math.sin(g+1)*46);c.lineTo(Math.cos(g+1.55)*46,Math.sin(g+1.55)*46);c.bezierCurveTo(Math.cos(g+1.4)*34,Math.sin(g+1.4)*34,Math.cos(g+1)*22,Math.sin(g+1)*22,0,0);c.fillStyle=RAIN[i];c.fill();}c.restore();ell(c,0,0,40,40);c.strokeStyle='#8a1f4a';c.lineWidth=4;c.stroke();c.beginPath();c.arc(0,0,31,3.6,4.8);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=5;c.stroke();break;}
  case 'wind':{const x=m.x+470,y=GY-190+Math.sin(t*2)*10;c.strokeStyle='rgba(255,255,255,.8)';for(let i=0;i<7;i++){const u=(t*1.2+i*.37)%1,wx=x-70-u*430,wy=GY-300+i*42;c.globalAlpha=Math.sin(u*Math.PI)*.8;c.lineWidth=5;c.beginPath();c.moveTo(wx+90,wy);c.quadraticCurveTo(wx+40,wy-12,wx,wy);c.quadraticCurveTo(wx-16,wy+4,wx-6,wy+12);c.stroke();}c.globalAlpha=1;
    for(const p of[1,0])for(const[dx,dy,r]of[[34,8,38],[0,-16,46],[-34,10,34],[6,20,38]]){ell(c,x+dx,y+dy,r+p*3.4,r*.86+p*3.4);c.fillStyle=p?'#5a6fb0':'#f2f7ff';c.fill();}
    ell(c,x-52,y+12,13,10);c.fillStyle='#5a6fb0';c.fill();ell(c,x-55,y+12,8,6);c.fillStyle='#2a3a70';c.fill();for(const k of[-28,-2]){ell(c,x+k,y-14,5,7);c.fillStyle='#2a3a70';c.fill();}ell(c,x-14,y+6,9,6);c.fillStyle='rgba(255,130,170,.5)';c.fill();break;}
  }}
function crateSpr(k){return sprite('kr_'+k,84,84,c=>{c.translate(42,42);c.lineJoin='round';if(k==='box'){rr(c,-32,-32,64,64,8);c.fillStyle=lg(c,0,-32,0,32,[[0,'#f3c98c'],[1,'#c98a48']]);c.fill();c.strokeStyle='#6a3c14';c.lineWidth=4;c.stroke();c.beginPath();c.moveTo(-22,-22);c.lineTo(22,22);c.strokeStyle='#8a5424';c.lineWidth=13;c.stroke();c.strokeStyle='#e8b878';c.lineWidth=8;c.stroke();rr(c,-27,-27,54,54,4);c.strokeStyle='#8a5424';c.lineWidth=10;c.stroke();c.strokeStyle='#e2ad6a';c.lineWidth=6;c.stroke();for(const x of[-27,27])for(const y of[-27,27]){ell(c,x,y,2.6,2.6);c.fillStyle='#6a3c14';c.fill();}c.beginPath();c.moveTo(-24,-29);c.lineTo(16,-29);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2.4;c.stroke();ell(c,0,0,11,11);c.lineWidth=6;c.strokeStyle='#b81e74';c.stroke();c.lineWidth=3.4;c.strokeStyle='#ff8fc9';c.stroke();}
  else{rr(c,-34,-10,68,42,7);c.fillStyle=lg(c,0,-10,0,32,[[0,'#c9803a'],[1,'#8a4a1a']]);c.fill();c.strokeStyle='#4a2408';c.lineWidth=4;c.stroke();c.beginPath();c.moveTo(-35,-8);c.bezierCurveTo(-35,-40,35,-40,35,-8);c.closePath();c.fillStyle=lg(c,0,-34,0,-8,[[0,'#e8a452'],[1,'#b56a26']]);c.fill();c.stroke();for(const x of[-22,22]){rr(c,x-4,-30,8,60,3);c.fillStyle='#ffd24a';c.fill();c.strokeStyle='#8a5a08';c.lineWidth=1.6;c.stroke();}rr(c,-10,-14,20,20,5);c.fillStyle='#ffe48a';c.fill();c.strokeStyle='#8a5a08';c.lineWidth=2.4;c.stroke();ell(c,0,-6,3.4,3.4);c.fillStyle='#4a2408';c.fill();rr(c,-1.6,-5,3.2,8,1);c.fill();}});}
function drawCrate(c,k,t){if(k.dead)return;if(k.k==='chest'){const g=c.createRadialGradient(k.x,k.y-32,6,k.x,k.y-32,80);g.addColorStop(0,'rgba(255,230,120,.75)');g.addColorStop(1,'rgba(255,230,120,0)');c.fillStyle=g;c.fillRect(k.x-80,k.y-112,160,160);for(let i=0;i<4;i++){const a=t*1.4+i*1.57;star5(c,k.x+Math.cos(a)*52,k.y-34+Math.sin(a)*34,6,2.6,t);c.fillStyle='#fff6c8';c.fill();}}c.drawImage(crateSpr(k.k),k.x-42,k.y-74,84,84);}
function drawSign(c,s){c.save();c.translate(s.x,GY);rr(c,-6,-96,12,98,4);c.fillStyle='#b87a40';c.fill();c.strokeStyle='#5a3010';c.lineWidth=3;c.stroke();for(const[y,r,col,ic]of[[-112,-.22,'#ffe08a','★'],[-66,.08,'#fff1dc','→']]){c.save();c.translate(4,y);c.rotate(r);poly(c,[-40,-18,34,-18,54,0,34,18,-40,18]);c.fillStyle=col;c.fill();c.strokeStyle='#7a4414';c.lineWidth=3.4;c.stroke();c.font='800 26px "Baloo 2",system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#a3521a';c.fillText(ic,2,1);c.restore();}c.restore();}
function drawZone(c,z,x0,x1,t){const a=Math.max(z.a,x0-40),b=Math.min(z.b,x1+40);if(a>=b)return;
  if(z.k==='fly'){for(let l=0;l<2;l++)for(let i=Math.floor((a-100)/110);i*110<b+100;i++){const x=i*110+l*55,r=62+((i*37)%24);if(x<z.a-20||x>z.b+20)continue;ell(c,x,GY+66+l*46+Math.sin(t*1.3+i)*6,r+18,r);c.fillStyle=l?'rgba(255,255,255,.96)':'rgba(232,240,255,.85)';c.fill();}c.fillStyle='#ffffff';c.fillRect(Math.max(z.a,a),GY+124,b-a,500);return;}
  const seg=(f)=>{let open=false;c.beginPath();for(let x=Math.floor(a/12)*12;x<=b;x+=12){if(x<z.a||x>z.b)continue;if(zHole(z,x)){open=false;continue;}const y=zoneY(z,x)+f;open?c.lineTo(x,y):c.moveTo(x,y);open=true;}};
  if(z.k==='slide'){c.lineJoin='round';c.lineCap='butt';seg(33);c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=76;c.stroke();for(let k=0;k<6;k++){seg(5+k*11);c.strokeStyle=RAIN[k];c.lineWidth=11.6;c.stroke();}seg(3);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=4;c.stroke();
    for(let i=Math.floor(a/140);i*140<b;i++){const x=i*140+((t*60)%140);if(x<z.a||x>z.b)continue;star5(c,x,zoneY(z,x)+20+(i%3)*14,7,3,t*2+i);c.fillStyle='rgba(255,255,255,.9)';c.fill();}
    for(const e of[z.a,z.b])if(e>x0-160&&e<x1+160)for(const[dx,dy,r]of[[-40,26,34],[0,12,44],[42,28,36],[4,48,42]]){ell(c,e+dx,GY+dy,r,r*.8);c.fillStyle='#ffffff';c.fill();}return;}
  c.lineCap='round';for(let i=Math.floor(a/96);i*96<b;i++){const x=i*96;if(x<z.a||x>z.b||zHole(z,x-14)||zHole(z,x+14))continue;const y=zoneY(z,x);c.beginPath();c.moveTo(x-10,y+16);c.lineTo(x-18,y+520);c.moveTo(x+10,y+16);c.lineTo(x+18,y+520);for(let k=0;k<5;k++){c.moveTo(x-12-k*2,y+40+k*96);c.lineTo(x+14+k*2,y+100+k*96);}c.strokeStyle='#5a3418';c.lineWidth=9;c.stroke();c.strokeStyle='#a86a38';c.lineWidth=5;c.stroke();}
  for(let i=Math.floor(a/30);i*30<b;i++){const x=i*30;if(x<z.a||x>z.b||zHole(z,x))continue;const y=zoneY(z,x),s=Math.atan2(zoneY(z,x+6)-zoneY(z,x-6),12);c.save();c.translate(x,y+11);c.rotate(s);rr(c,-8,-5,16,14,3);c.fillStyle='#c98a4a';c.fill();c.strokeStyle='#5a3418';c.lineWidth=2;c.stroke();c.restore();}
  c.lineCap='round';seg(3);c.strokeStyle='#3a4060';c.lineWidth=9;c.stroke();c.strokeStyle='#c9d4ec';c.lineWidth=5;c.stroke();for(const h of z.holes)for(const e of h)if(e>x0-20&&e<x1+20){ell(c,e,zoneY(z,e)+4,8,8);c.fillStyle='#ff5f6e';c.fill();c.strokeStyle='#8a1f2a';c.lineWidth=3;c.stroke();}}
function drawCart(c,t){const a=ACC[L.wi];rr(c,-62,-58,130,48,16);c.strokeStyle=dk(a,.5);c.lineWidth=7;c.lineJoin='round';c.stroke();c.fillStyle=lg(c,0,-58,0,-10,[[0,lt(a,.35)],[1,dk(a,.12)]]);c.fill();rr(c,-68,-64,142,13,6);c.fillStyle='#ffe08a';c.fill();c.strokeStyle='#a86a10';c.lineWidth=3;c.stroke();heartP(c,4,-28,13);c.fillStyle='#ffffff';c.fill();
  for(const x of[-36,42]){c.save();c.translate(x,-9);ell(c,0,0,14,14);c.fillStyle='#4a5578';c.fill();c.strokeStyle='#242b45';c.lineWidth=3.4;c.stroke();c.rotate(PL.x/14);for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.beginPath();c.moveTo(3,0);c.lineTo(11,0);c.strokeStyle='#dfe6f5';c.lineWidth=3;c.stroke();}ell(c,0,0,4,4);c.fillStyle='#ffe08a';c.fill();c.restore();}}
function drawBoss(c,t){const b=L.boss;if(!b||b.dead||b.st==='wait')return;const a=ACC[L.wi],tired=b.st==='tired',die=b.st==='die',sq=Math.min(.45,(b.sq||0)*.3);let k=die?Math.max(0,1-b.t/1.7):1;if(b.st!=='leap')shadow(c,b.x,GY+5,128*k,.5);
  c.save();c.translate(b.x+(die?Math.sin(t*50)*7:0),GY-b.h);c.scale(k*(1+sq*.5)*(tired?1.05:1),k*(1-sq)*(tired?.9+Math.sin(t*7)*.02:1+Math.sin(t*5)*.03));c.lineJoin='round';c.lineCap='round';
  const g=c.createRadialGradient(0,-75,20,0,-75,170);g.addColorStop(0,C(a,.6));g.addColorStop(1,C(a,0));c.fillStyle=g;c.fillRect(-170,-245,340,250);
  for(const s of[-1,1]){const w=Math.sin(t*(tired?3:6)+s)*(tired?5:14);c.beginPath();c.moveTo(s*64,-60);c.bezierCurveTo(s*120,-70+w,s*118,-128+w,s*(tired?132:112),tired?-18:-152+w);c.strokeStyle=OL;c.lineWidth=21;c.stroke();c.strokeStyle='#6a3496';c.lineWidth=14;c.stroke();for(let i=0;i<3;i++){const x=s*(88+i*9),y=(tired?-62+i*12:-76-i*20)+w*.6;poly(c,[x-5,y,x+5,y,x+s*13,y-13]);c.fillStyle=lt(a,.2);c.fill();}}
  for(let i=0;i<15;i++){const r=Math.PI*(.98+i*1.04/14),l=i%2?122:104;c.save();c.translate(0,-66);c.rotate(r+Math.PI/2);poly(c,[-15,-62,15,-62,0,-l]);c.fillStyle=i%2?'#4b2370':'#6a3496';c.fill();c.strokeStyle=OL;c.lineWidth=3.4;c.stroke();poly(c,[-4,-l+24,4,-l+24,0,-l]);c.fillStyle=a;c.fill();c.restore();}
  ell(c,0,-66,86,72);c.fillStyle=lg(c,-30,-140,20,6,[[0,tired?'#c79ae8':'#a35fd6'],[.55,'#6a3496'],[1,'#35154f']]);c.fill();c.strokeStyle=OL;c.lineWidth=5;c.stroke();ell(c,-34,-106,24,11,-.5);c.fillStyle='rgba(255,255,255,.28)';c.fill();
  for(let i=0;i<6;i++){ell(c,-60+i*24,-8+((i*7)%5),15,11);c.fillStyle=i%2?dk(a,.35):dk(a,.15);c.fill();c.strokeStyle=OL;c.lineWidth=3;c.stroke();}
  if(tired||die){for(const s of[-1,1]){ell(c,s*30-4,-78,20,22);c.fillStyle='#fff';c.fill();c.strokeStyle=OL;c.lineWidth=3.4;c.stroke();c.beginPath();for(let i=0;i<26;i++){const r=1+i*.6,h=i*.62+t*5*s;const x=s*30-4+Math.cos(h)*r,y=-78+Math.sin(h)*r;i?c.lineTo(x,y):c.moveTo(x,y);}c.strokeStyle='#5a2a8a';c.lineWidth=3;c.stroke();}c.beginPath();c.moveTo(-28,-38);c.quadraticCurveTo(-14,-50,0,-38);c.quadraticCurveTo(14,-26,28,-38);c.strokeStyle=OL;c.lineWidth=5;c.stroke();ell(c,16,-24,10,13);c.fillStyle='#ff7a9a';c.fill();c.strokeStyle=OL;c.lineWidth=3;c.stroke();}
  else{for(const s of[-1,1]){ell(c,s*30-4,-78,20,23);c.fillStyle='#fff7d6';c.fill();c.strokeStyle=OL;c.lineWidth=3.4;c.stroke();ell(c,s*30-10,-74,9,12);c.fillStyle=dk(a,.25);c.fill();ell(c,s*30-11,-73,5,8);c.fillStyle='#1a0a2a';c.fill();ell(c,s*30-7,-80,3,4);c.fillStyle='#fff';c.fill();c.beginPath();c.moveTo(s*56-4,-116);c.lineTo(s*10-4,-96);c.strokeStyle=OL;c.lineWidth=11;c.stroke();}
    const o=b.sq>0?20:9;c.beginPath();c.moveTo(-38,-42);c.quadraticCurveTo(0,-30,38,-42);c.quadraticCurveTo(30,-42+o*2.2,0,-38+o*2.2);c.quadraticCurveTo(-30,-42+o*2.2,-38,-42);c.closePath();c.fillStyle='#3a0a2a';c.fill();c.strokeStyle=OL;c.lineWidth=4;c.stroke();for(let i=0;i<5;i++){const x=-26+i*13;poly(c,[x-5,-37+Math.abs(i-2)*-1.5,x+5,-37+Math.abs(i-2)*-1.5,x,-26]);c.fillStyle='#fff';c.fill();}}
  /* kruna */c.save();c.translate(0,-140);c.rotate(tired?.2:-.05);c.beginPath();c.moveTo(-34,6);c.lineTo(-40,-30);c.lineTo(-18,-12);c.lineTo(0,-40);c.lineTo(18,-12);c.lineTo(40,-30);c.lineTo(34,6);c.closePath();c.fillStyle=lg(c,0,-40,0,8,[[0,'#fff0a8'],[1,'#f0a820']]);c.fill();c.strokeStyle='#8a5208';c.lineWidth=4;c.stroke();for(const[x,y]of[[-40,-32],[0,-42],[40,-32]]){ell(c,x,y,6,6);c.fillStyle=a;c.fill();c.strokeStyle='#8a5208';c.lineWidth=2.4;c.stroke();}c.restore();c.restore();
  if(tired){for(let i=0;i<4;i++){const h=t*4+i*1.57;star5(c,b.x+Math.cos(h)*62,GY-200+Math.sin(h)*16,11,5,t*3);c.fillStyle='#ffe14d';c.fill();c.strokeStyle='#a86a10';c.lineWidth=2;c.stroke();}const y=GY-258+Math.sin(t*9)*12;poly(c,[b.x-15,y-40,b.x+15,y-40,b.x+15,y-12,b.x+32,y-12,b.x,y+20,b.x-32,y-12,b.x-15,y-12]);c.fillStyle='#7ee07a';c.fill();c.strokeStyle='#ffffff';c.lineWidth=5;c.stroke();}
  if(!die)for(let i=0;i<3;i++){const x=b.x-34+i*34,y=GY-b.h-(tired?322:236);heartP(c,x,y,13);fs(c,i<b.hp?'#a35fd6':'rgba(255,255,255,.5)',OL,3);}}
function drawPops(c){c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';for(const q of pops){const u=q.t/.9;c.globalAlpha=1-u*u;c.font='800 30px "Baloo 2",system-ui';c.lineWidth=7;c.strokeStyle='#b0447e';c.strokeText(q.s,q.x,q.y-u*60);c.fillStyle='#fff';c.fillText(q.s,q.x,q.y-u*60);}c.globalAlpha=1;for(const q of waves){const u=q.t/.4;c.globalAlpha=1-u;ell(c,q.x,q.y-2,40+u*170,8+u*20);c.strokeStyle='#ffffff';c.lineWidth=9*(1-u)+2;c.stroke();}c.globalAlpha=1;}
function setEasy(on){save.easy=on?1:0;store();document.querySelectorAll('.bEasy').forEach(b=>{b.textContent=on?'🐣 Lagano':'🦄 Normalno';b.classList.toggle('ez',!!on);b.setAttribute('aria-label',on?'Lagani način je uključen':'Lagani način je isključen');});}
function goalHud(){const G=L.goal,n=G.k==='hearts'?maxH():G.n,v=Math.min(goalNow(),n),el=$('hGoal');el.innerHTML=`${GOALI[G.k]} ${G.k==='secret'?(v?'✔':'?'):v+' / '+n}`;el.classList.toggle('ok',v>=n);if(v>=n&&!L.gd&&G.k!=='hearts'&&mode==='play'){L.gd=1;sfx('star');pops.push({x:PL.x,y:PL.y-190,t:-.3,s:'Zadatak ispunjen!'});}}

const fxO=()=>({wi:L.wi,cx:camX,cy:camY,seg:L.ground,pl:[PL.x,PL.y]});
function frame(now){const dt=Math.min(1/30,(now-last)/1000);last=now;
  if(mode==='play'||mode==='portal'){if(W_(L.wi)&&!window.__freeze){const d=dt*(save.easy?.8:1);update(d);sqTick(d);dayWatch();}render();FX.draw(fxO());}
  else if(mode==='map'){T+=dt;FX.flat();renderMap(dt);FX.draw({});}
  else if(mode==='end'){T+=dt;FX.flat();renderEnd(dt);FX.draw({});}
  else if(mode==='title'||mode==='story'||mode==='shop'){T+=dt;renderTitle(dt);FX.draw({wi:0,cx:T*300,cy:0,seg:[[-1e9,1e9]],pl:[-1e6,0]});}
  else if(mode==='pause'||mode==='win'){render();if(mode==='win'){g.setTransform(S,0,0,S,0,0);fwStep(dt);fwDraw(g);}FX.draw(fxO());}
  requestAnimationFrame(frame);}

// ---------- UI ----------
function showScr(id){document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));}
function updHud(){if(!PL)return;goalHud();$('hHearts').classList.toggle('h5',maxH()>3);$('hHearts').innerHTML=[0,1,2,3,4].slice(0,maxH()).map(i=>`<span class="ht ${i<PL.hearts?'':'off'}">❤</span>`).join('');$('hRings').textContent=lvRings;$('hStars').innerHTML=L.stars.map(s=>`<span class="${s.got?'':'off'}">★</span>`).join('');}
function updProgress(){const f=Math.max(0,Math.min(1,PL.x/L.end));$('pFill').style.width=(f*100)+'%';}
function finishLevel(){mode='win';const key=L.wi+'-'+L.li;const st=L.stars.filter(s=>s.got).length;const first=save.done[key]==null;save.done[key]=Math.max(save.done[key]||0,st);
  const gk=goalOk(),gn=gk&&!save.goal[key];if(gk)save.goal[key]=1;$('wGoal').innerHTML=`<span>${GOALI[L.goal.k]} ${GOALT[L.goal.k](L.goal.n)}</span> <b>${gk?'✔':''}</b>`;$('wGoal').className=gk?'ok':'';
  const bonus=(first?50:10)+(gn?30:0);save.rings+=lvRings+bonus;store();sfx('win');$('hud').style.display='none';
  setTimeout(()=>{if(mode==='win')say(`Bravo, Leona! ${st===3?'Sve tri zvjezdice!':st===2?'Dvije zvjezdice!':st===1?'Jedna zvjezdica!':''} Skupila si ${lvRings} ${lvRings%10===1&&lvRings%100!==11?'prsten':'prstenova'}.`);},700);
  $('wStars').innerHTML=[0,1,2].map(i=>`<span class="ws ${i<st?'on':''}" style="animation-delay:${.2+i*.25}s">★</span>`).join('');
  $('wRings').textContent='+'+lvRings;$('wBonus').textContent=(first?'+50 bonus za novu razinu!':'+10 bonus')+(gn?' +30 za zadatak!':'');
  $('wTitle').textContent=['Bravo!','Super!','Odlično!','Juhu!'][Math.random()*4|0];
  showScr('sWin');FW.rk=[];FW.pt=[];fwStart(1.6,3.2);if(first)mapAnim={wi:L.wi,i:L.li,t:0};}
function goMap(){mode='map';FW.t=0;FW.rk=[];FW.pt=[];$('hud').style.display='none';showScr('sMap');mapIntro();}
function showStory(t,s,cb){$('stT').textContent=t;$('stS').textContent=s;showScr('sStory');say(t+'. '+s);$('stGo').onclick=()=>{sfx('click');cb();};}
function showEnd(){mode='end';endT=0;FW.rk=[];FW.pt=[];fwStart(2.4,9999);showScr(null);$('hud').style.display='none';sfx('win');say('Bravo, Leona! Sve boje su se vratile!');setTimeout(()=>{if(mode==='end')showScr('sEnd');},4800);}
function renderShop(){$('shRings').textContent=save.rings;
  $('shUps').innerHTML=UPS.map(u=>{const lv=save.up[u.k],max=lv>=3,pr=UPC[lv];return `<div class="it"><div class="ic">${u.ic}</div><div class="tx"><b>${u.name}</b><small>${u.desc}</small><div class="dots">${[0,1,2].map(i=>`<i class="${i<lv?'on':''}"></i>`).join('')}</div></div>
    <button class="buy ${max?'max':save.rings<pr?'no':''}" data-u="${u.k}">${max?'✔':`<span class="rg"></span>${pr}`}</button></div>`;}).join('');
  $('shUnis').innerHTML=UNIS.map((u,i)=>{const own=save.owned.includes(i);return `<div class="uni ${save.uni===i?'sel':''}" data-i="${i}"><canvas width="220" height="200"></canvas><b>${u.name}</b>${own?'':`<span class="pr">${u.gift?'🎁 poklon':`<span class="rg"></span>${u.price}`}</span>`}</div>`;}).join('');
  document.querySelectorAll('#shUnis .uni').forEach(el=>{const i=+el.dataset.i,cn=el.querySelector('canvas'),c=cn.getContext('2d');c.translate(95,190);c.scale(.95,.95);drawUni(c,i,1,{ph:0,air:0,wing:0,rider:0,plain:1});
    el.onclick=()=>{if(save.owned.includes(i)){save.uni=i;sfx('click');say(UNIS[i].name);}else if(UNIS[i].gift){sfx('hurt');say('Pahuljicu dobiješ u božićnom poklonu.');return;}else if(save.rings>=UNIS[i].price){save.rings-=UNIS[i].price;save.owned.push(i);save.uni=i;sfx('star');say(`Bravo! ${UNIS[i].name} je tvoja!`);}else{sfx('hurt');say(`Treba još ${UNIS[i].price-save.rings} prstenova.`);return;}store();renderShop();};});
  document.querySelectorAll('#shUps .buy').forEach(b=>b.onclick=()=>{const k=b.dataset.u,lv=save.up[k];if(lv>=3)return;const pr=UPC[lv];const nm=UPS.find(u=>u.k===k);if(save.rings<pr){sfx('hurt');say(`${nm.name}. Treba još ${pr-save.rings} prstenova.`);return;}say(`${nm.name}! ${nm.desc}.`);save.rings-=pr;save.up[k]++;sfx('star');store();renderShop();});}
let shopBack='title';
function openShop(from){shopBack=from;mode='shop';renderShop();showScr('sShop');}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){XON=!!xYear();updGift();}else if(TTS)TTS.cancel();});
function setMusic(on){save.music=on?1:0;store();if(musG)musG.gain.value=on?.55:0;document.querySelectorAll('.bMus').forEach(b=>b.textContent=on?'🎵':'🔇');}

// input
function lp(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H];}
let swY=null,swT=0;cv.addEventListener('pointermove',e=>{if(swY!=null&&mode==='play'){const[,y]=lp(e);if(y-swY>55&&performance.now()-swT<450){drop();swY=null;}}});
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(mode==='play'){press();swY=lp(e)[1];swT=performance.now();}else if(mode==='map'){const[x,y]=lp(e);mapClick(x,y);}});
addEventListener('pointerup',()=>{swY=null;release();});addEventListener('pointercancel',release);
addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW'){e.preventDefault();if(!e.repeat)press();}if(e.code==='ArrowDown'||e.code==='KeyS'){e.preventDefault();drop();}if(e.code==='Escape'&&mode==='play')pause();});
addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW')release();});
function pause(){if(mode!=='play')return;mode='pause';showScr('sPause');}
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();if(AC)AC.suspend();}else if(AC)AC.resume();});
const on=(id,f)=>$(id).addEventListener('click',e=>{e.stopPropagation();audio();sfx('click');f();});
on('bPlay',()=>{if(!save.story){save.story=1;store();showStory('Dugina trka','Tamno trnje je ukralo boje iz Duginje zemlje. Leona i njezin jednorog trče, skaču i lete kroz osam svjetova da vrate sve boje! Dodirni ekran za skok. U zraku možeš skočiti još tri puta, čak i kad nema tla! Drži prst za lebdenje.',()=>goMap());}else goMap();});
on('bShop',()=>openShop('title'));on('bShop2',()=>openShop('map'));
const shB=()=>{if(shopBack==='map')goMap();else{mode='title';showScr('sTitle');updGift();}};on('shBack',shB);on('alBack',shB);on('gfOk',shB);on('bAlb',()=>openAlbum('title'));on('bAlb2',()=>openAlbum('map'));on('bGift',openGift);
document.querySelectorAll('.bVoc').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();audio();setVoice(save.voice===0);if(save.voice)say('Glas je uključen.');}));
on('mapBack',()=>{mode='title';showScr('sTitle');updGift();});
on('mapPrev',()=>{if(save.world>0){save.world--;store();mapIntro();}});
on('mapNext',()=>{if(save.world<WORLDS.length-1&&worldOpen(save.world+1)){save.world++;store();mapIntro();}});
on('hPause',pause);
on('pCont',()=>{mode='play';showScr(null);});
on('pMap',()=>goMap());on('pRetry',()=>startLevel(L.wi,L.li));
on('wMap',()=>goMap());on('wRetry',()=>startLevel(L.wi,L.li));
on('wNext',()=>{const n=L.li+1;if(n<NL)startLevel(L.wi,n);else goMap();});
on('eBack',()=>{mode='title';showScr('sTitle');});
document.querySelectorAll('.bMus').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();audio();setMusic(!save.music);}));
$('hud').addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.stopPropagation();});

let DRS=1;/* oštrina: smanji se prva kad zapne */
function setDrs(v){DRS=v;resize();}
function resize(){DPR=Math.min(2,devicePixelRatio||1)*DRS;cv.width=Math.round(innerWidth*DPR);cv.height=Math.round(innerHeight*DPR);S=cv.height/H;W=cv.width/S;for(const k in SPR)delete SPR[k];MAP=null;
  $('rot').classList.toggle('on',innerHeight>innerWidth*1.05);}
addEventListener('resize',resize);
document.querySelectorAll('.bFx').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();audio();sfx('click');FX.toggle();say(FX.on?'Lijepa slika.':'Brza slika.');}));FX.label();
document.querySelectorAll('.bEasy').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();audio();sfx('click');setEasy(!save.easy);if(PL&&mode==='pause'){PL.hearts=save.easy?Math.min(5,PL.hearts+2):Math.min(3,PL.hearts);updHud();}say(save.easy?'Lagani način. Sporije je i imaš pet srca.':'Normalni način.');}));
resize();setMusic(save.music);setEasy(save.easy);setVoice(save.voice!==0);updGift();showScr('sTitle');requestAnimationFrame(frame);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{MAP=null;});
/* ================= Osjećaj igre, slojevi glazbe, dnevni zadatak, brojač ================= */
/* sve ovo samo gleda što se događa; kretanje i razine ostaju potpuno isti */
const SQ={q:0,v:0,on:1,vy:0,p:null};
function sqTick(dt){const p=PL;if(!p)return;const s=SQ;if(s.p!==p){s.p=p;s.q=s.v=0;s.on=p.onG;s.vy=p.vy;}
  if(p.vy<s.vy-330&&!p.onG){s.v+=3.6;if(mode==='play')dayHit('jump');}   /* odskok i skok u zraku */
  if(p.onG&&!s.on&&s.vy>240){s.v-=Math.min(4.8,s.vy/230);if(s.vy>900)buzz(12);}   /* doskok */
  s.on=p.onG;s.vy=p.vy;for(let i=0;i<2;i++){s.v+=(-s.q*230-s.v*17)*dt*.5;s.q+=s.v*dt*.5;}s.q=Math.max(-.16,Math.min(.16,s.q));}

/* drugi sloj glazbe: bubnjići u ritmu pjesme kad je napeto, tišina i mekoća kad je mirno */
const MX={g:null,nb:null,k:-1,src:null,lv:0};
function mxInit(){const n=AC.sampleRate*.12|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let s=9;for(let i=0;i<n;i++){s=s*16807%2147483647;d[i]=s/1073741824-1;}MX.nb=b;MX.g=AC.createGain();MX.g.gain.value=0;MX.g.connect(musLP);}
function mxHit(t,v,hz){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),q=AC.createGain();s.buffer=MX.nb;f.type='highpass';f.frequency.value=hz;q.gain.setValueAtTime(v,t);q.gain.exponentialRampToValueAtTime(.0005,t+.07);s.connect(f);f.connect(q);q.connect(MX.g);s.start(t);s.stop(t+.09);}
function mxTom(t,v,f0,d){const o=AC.createOscillator(),q=AC.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f0*.42,t+d*.7);q.gain.setValueAtTime(v,t);q.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(q);q.connect(MX.g);o.start(t);o.stop(t+d+.02);}
function mxLevel(){if(mode!=='play'||!PL||!L)return 0;const p=PL;if(L.boss&&!L.boss.dead&&p.x>L.boss.x-1500)return 1;if(p.boost>0)return .95;if(p.zk==='fly'||p.zk==='cart'||p.zk==='slide')return .7;return p.x>L.end*.72?.45:0;}
function mxTick(){if(!AC||AC.state!=='running'||!musLP)return;if(!MX.g)mxInit();const now=AC.currentTime,talk=TTS&&TTS.speaking,lv=mxLevel();MX.lv=lv;
  musLP.frequency.setTargetAtTime(mode==='pause'?620:PL&&mode==='play'&&PL.bub>0?1300:16000,now,.18);musDk.gain.setTargetAtTime(talk?.42:1,now,talk?.1:.4);MX.g.gain.setTargetAtTime(lv,now,lv>MX.g.gain.value?.25:.7);
  const m=musSrc;if(!save.music||!m||m.t0===undefined)return;if(MX.src!==m){MX.src=m;MX.k=Math.ceil((now-m.t0)/m.q);}if(MX.k*m.q+m.t0<now)MX.k=Math.ceil((now+.02-m.t0)/m.q);
  const boss=L&&L.boss&&!L.boss.dead;let n=0;while(m.t0+MX.k*m.q<now+.3&&n++<16){const t=m.t0+MX.k*m.q,s=MX.k%8;MX.k++;if(lv<.05&&MX.g.gain.value<.02)continue;
    if(boss){if(s===0||s===3||s===4)mxTom(t,s===3?.2:.34,s===4?120:96,.3);if(s%2===0)mxHit(t,.05,3000);}
    else{if(s%4===0)mxTom(t,.24,150,.16);if(s===4)mxHit(t,.1,1500);mxHit(t,s%2?.03:.055,6000);}}}
setInterval(()=>{try{mxTick();}catch(e){}},100);

/* dnevni zadatak: broji se iz stanja igre, ništa se ne gubi ako se preskoči */
const DAYT=[{id:'ring',e:'⭕',n:100,t:'Skupi 100 prstenova'},{id:'crate',e:'📦',n:4,t:'Razbij 4 kutije'},{id:'level',e:'🌈',n:1,t:'Završi jednu razinu'},{id:'jump',e:'☁️',n:40,t:'Skoči 40 puta'},{id:'star',e:'⭐',n:3,t:'Skupi 3 zvjezdice'},{id:'boost',e:'🚀',n:2,t:'Uhvati 2 dugina juriša'},{id:'stomp',e:'👟',n:4,t:'Skoči na 4 neprijatelja'}];
const DAYG=60;let daySaid='';
function dayNow(){const d=xNow(),k=xKey();if(!save.day||save.day.k!==k){const n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);save.day={k,i:(n*3)%DAYT.length,c:0,done:0};}return save.day;}
function dayBtn(){const s=dayNow(),q=DAYT[s.i%DAYT.length];document.querySelectorAll('.bDay').forEach(b=>{b.innerHTML=s.done?'<span>☀️</span> ✔':`<span>${q.e}</span> ${Math.min(s.c,q.n)} / ${q.n}`;b.classList.toggle('ez',!!s.done);b.setAttribute('aria-label','Zadatak za danas: '+q.t);});}
function dayHit(id,n=1){const s=dayNow(),q=DAYT[s.i%DAYT.length];if(s.done||q.id!==id||n<=0)return;s.c+=n;if(s.c<q.n)return;s.c=q.n;s.done=1;save.dayN=(save.dayN||0)+1;save.rings+=DAYG;store();
  setTimeout(()=>{sfx('star');if(mode==='play')banner={t:'☀️ Zadatak za danas je gotov!',s:`+${DAYG} prstenova`,life:2.6,small:1};say(`Bravo! Zadatak za danas je gotov. Dobila si ${DAYG} prstenova.`);dayBtn();},mode==='portal'||mode==='win'?3600:300);}
const DW={L:null};function dayWatch(){if(!L||(mode!=='play'&&mode!=='portal'))return;const w=DW,st=L.stars.reduce((a,s)=>a+(s.got?1:0),0),bo=L.boosts.reduce((a,b)=>a+(b.used?1:0),0);if(w.L!==L){w.L=L;w.r=lvRings;w.c=L.cnt.crates;w.k=L.cnt.stomp;w.s=st;w.b=bo;return;}
  if(lvRings>w.r)dayHit('ring',lvRings-w.r);if(L.cnt.crates>w.c)dayHit('crate',L.cnt.crates-w.c);if(L.cnt.stomp>w.k)dayHit('stomp',L.cnt.stomp-w.k);if(st>w.s)dayHit('star',st-w.s);if(bo>w.b)dayHit('boost',bo-w.b);w.r=lvRings;w.c=L.cnt.crates;w.k=L.cnt.stomp;w.s=st;w.b=bo;}
function daySay(auto){const s=dayNow(),q=DAYT[s.i%DAYT.length];if(auto&&(s.done||daySaid===s.k))return;daySaid=s.k;const m=s.done?'Današnji zadatak je gotov. Sutra te čeka novi!':s.c?`Zadatak za danas: ${q.t}. Imaš ${s.c} od ${q.n}.`:`Zadatak za danas: ${q.t}.`;say(m);}
document.querySelectorAll('.bDay').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();audio();sfx('click');daySay();b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');}));
{const _m=goMap;goMap=function(){_m();store();dayBtn();setTimeout(()=>{if(mode==='map'&&!(TTS&&TTS.speaking))daySay(1);},2600);};}
{const _f=finishLevel;finishLevel=function(){dayWatch();dayHit('level');_f();};}

/* vibracija i brojač */
function vibLabel(){document.querySelectorAll('.bVib').forEach(b=>{b.textContent=vibOn?'📳 Vibracija':'📴 Vibracija';b.classList.toggle('ez',vibOn);b.style.display=vibCan()?'':'none';});}
document.querySelectorAll('.bVib').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();audio();vibOn=!vibOn;try{localStorage.setItem('dugina-trka-vibracija',vibOn?'1':'0');}catch(_){}buzz(30);sfx('click');vibLabel();say(vibOn?'Vibracija je uključena.':'Vibracija je isključena.');}));vibLabel();
let fpsOn=false,fT=0,fN=0,fW=0,fL=0;try{fpsOn=localStorage.getItem('dugina-trka-fps')==='1';}catch(e){}
function fpsLoop(n){const e=$('fps');if(!fpsOn){e.style.display='none';return;}if(fL){const d=n-fL;fT+=d;fN++;fW=Math.max(fW,d);if(fT>=700){e.style.display='block';e.textContent=`${Math.round(fN*1000/fT)} FPS · najduže ${Math.round(fW)} ms · oštrina ${Math.round(DRS*100)} % · razina ${FX.on?FX.lvl:0}`;fT=fN=fW=0;}}fL=n;requestAnimationFrame(fpsLoop);}
function setFps(on){fpsOn=on;fL=fT=fN=fW=0;try{localStorage.setItem('dugina-trka-fps',on?'1':'0');}catch(e){}document.querySelectorAll('.bFps').forEach(b=>b.classList.toggle('ez',on));requestAnimationFrame(fpsLoop);}
document.querySelectorAll('.bFps').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();audio();sfx('click');setFps(!fpsOn);}));setFps(fpsOn);dayBtn();

window.__dt={SQ,sqTick,dayWatch,dayHit,dayNow,DAYT,MX,mxLevel,get DRS(){return DRS},setDrs,buzz,get AC(){return AC},audio,get musSrc(){return musSrc},FX,frame:o=>FX.draw(o||fxO()),snap:()=>structuredClone({L,PL,T,jbuf,held,mode,winT,lvRings,camX,camY}),restore:o=>{const q=structuredClone(o);L=q.L;PL=q.PL;T=q.T;jbuf=q.jbuf;held=q.held;mode=q.mode;winT=q.winT;lvRings=q.lvRings;camX=q.camX;camY=q.camY;},press,release,drop,showEnd,startLevel,get PL(){return PL},get L(){return L},save,goMap,set mode(v){mode=v},get mode(){return mode},finishLevel,update,render,set T(v){T=v},openShop,store,openAlbum,drawUni,support,zoneAt,zoneY,mobPos,setEasy,goalOk,get held(){return held},get lvRings(){return lvRings},set xNow(f){xNow=f;XON=!!xYear();updGift();},UNIS};
})();
