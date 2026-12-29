'use strict';
/* Central permission layer. Everything is unlocked for now.
   Later: connect to the RAXDEV diamond balance here; the game core does not change. */
RP.EntitlementService = {
  canPlayGame(id) { return true; },
  canPlaySize(count) { return true; },
  canUseFrame(frameId) { return true; },
  canShareCustom() { return true; }
};

'use strict';
/* Player activity per day and game, kept on this device.
   Later: hand RP.activity.all() to the RX portal, which pays rewards for it. */
RP.activity = (() => {
  const KEY='rp-activity'; let data={};
  try{ data=JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){}
  function add(game, what, n){
    const now=new Date(), d=[now.getFullYear(),now.getMonth()+1,now.getDate()].map(v=>String(v).padStart(2,'0')).join('-');
    const day=data[d]=data[d]||{}, g=day[game]=day[game]||{seconds:0,started:0,solved:0};
    g[what]+=n===undefined?1:n; try{ localStorage.setItem(KEY,JSON.stringify(data)); }catch(e){}
  }
  return { add, all:()=>data, total:(game,what)=>Object.values(data).reduce((a,d)=>a+(d[game]?.[what]||0),0) };
})();

'use strict';
/* Procedural demo pictures, so no external files are needed. */
RP.demos = (() => {
  const W = 2400, H = 1800;
  function rng(s){ return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function sky(g, stops, h){ const gr = g.createLinearGradient(0,0,0,h); stops.forEach((c,i)=>gr.addColorStop(i/(stops.length-1),c)); g.fillStyle=gr; g.fillRect(0,0,W,h); }
  function ridge(g, r, base, amp, color, step){
    const pts=[]; for(let x=-step;x<=W+step;x+=step) pts.push([x, base - r()*amp]);
    g.fillStyle=color; g.beginPath(); g.moveTo(-step,H); pts.forEach(p=>g.lineTo(p[0],p[1])); g.lineTo(W+step,H); g.fill(); return pts;
  }
  function dots(g,r,n,x,y,w,h,colors,min,max){ for(let i=0;i<n;i++){ g.fillStyle=colors[r()*colors.length|0]; g.beginPath(); const s=min+r()*(max-min); g.ellipse(x+r()*w,y+r()*h,s,s*.7,r()*3,0,7); g.fill(); } }
  function cloud(g,r,x,y,s,col){ for(let i=0;i<40;i++){ g.fillStyle=col; g.beginPath(); g.ellipse(x+(r()-.5)*s*3,y+(r()-.5)*s*.6,s*(.2+r()*.5),s*(.1+r()*.25),0,0,7); g.fill(); } }
  function water(g,r,y,c1,c2,glints){ const gr=g.createLinearGradient(0,y,0,H); gr.addColorStop(0,c1); gr.addColorStop(1,c2); g.fillStyle=gr; g.fillRect(0,y,W,H-y);
    for(let i=0;i<2600;i++){ const yy=y+Math.pow(r(),1.3)*(H-y), d=(yy-y)/(H-y); g.fillStyle=glints[r()*glints.length|0]; g.fillRect(r()*W,yy,12+d*110*r(),2+d*6); } }
  function pine(g,x,y,h,col){ g.fillStyle=col; for(let i=0;i<5;i++){ const yy=y-h+i*h*.17, w=h*(.09+i*.045); g.beginPath(); g.moveTo(x,yy); g.lineTo(x+w,yy+h*.28); g.lineTo(x-w,yy+h*.28); g.fill(); } }
  const painters = [
    function bay(g,r){
      sky(g,['#24356b','#8a5a8f','#f08a5d','#ffd27a'],1050);
      g.fillStyle='#fff1c4'; g.beginPath(); g.arc(1720,780,150,0,7); g.fill();
      for(let i=0;i<9;i++) cloud(g,r,r()*W,110+r()*520,90+r()*90,'rgba(255,180,160,.22)');
      ridge(g,r,1030,170,'#5b4a78',120); ridge(g,r,1080,130,'#38415f',90);
      water(g,r,1080,'#e6926a','#12415f',['#ffd9a0aa','#1d6b8a99','#ff9e7a77','#0b2b4499']);
      g.fillStyle='#1d3a34'; g.beginPath(); g.moveTo(0,1150); g.bezierCurveTo(500,1060,700,1360,1000,1800); g.lineTo(0,1800); g.fill();
      dots(g,r,2200,0,1220,640,580,['#24503f','#356b47','#16302b','#4c7a46'],8,30);
      for(let i=0;i<14;i++) pine(g,40+r()*650,1330+r()*400,150+r()*200,'#0f2621');
      for(const [x,y,s] of [[1350,1330,1.5],[1900,1180,.8]]){ g.save(); g.translate(x,y); g.scale(s,s); g.fillStyle='#fff4df'; g.beginPath(); g.moveTo(0,-230); g.lineTo(115,-25); g.lineTo(0,-25); g.fill(); g.fillStyle='#d9534f'; g.beginPath(); g.moveTo(-12,-190); g.lineTo(-105,-25); g.lineTo(-12,-25); g.fill(); g.fillStyle='#2b1d1a'; g.beginPath(); g.moveTo(-150,-15); g.lineTo(150,-15); g.lineTo(95,40); g.lineTo(-105,40); g.fill(); g.restore(); }
    },
    function peaks(g,r){
      sky(g,['#123a6e','#4f8ec4','#bfe0f2','#ffe3c9'],1100);
      for(let i=0;i<7;i++) cloud(g,r,r()*W,90+r()*360,80+r()*80,'rgba(255,255,255,.28)');
      for(const [px,py,w,l,d] of [[1150,230,900,'#f4f7fb','#7f97bd'],[420,520,620,'#e7eef8','#6e85ad'],[1950,450,700,'#eef2f9','#7489b0']]){
        g.fillStyle=d; g.beginPath(); g.moveTo(px-w,1300); g.lineTo(px,py); g.lineTo(px+w,1300); g.fill();
        g.fillStyle=l; g.beginPath(); g.moveTo(px-w,1300); g.lineTo(px,py); for(let k=1;k<=9;k++) g.lineTo(px+(k%2?60:-70)+k*18, py+k*118); g.fill();
        for(let i=0;i<260;i++){ const t=r(), x=px+(r()-.5)*2*w*t*.85, y=py+t*(1300-py); g.strokeStyle=r()<.5?'#4d5b7aaa':'#ffffffcc'; g.lineWidth=3+r()*7; g.beginPath(); g.moveTo(x,y); g.lineTo(x+(x<px?-1:1)*(15+r()*50),y+30+r()*70); g.stroke(); }
      }
      ridge(g,r,1250,110,'#c9d8ec',160);
      for(let i=0;i<150;i++) pine(g,r()*W,1200+r()*200,90+r()*120,['#1f4a4a','#2d5f57','#173a3f'][r()*3|0]);
      const gr=g.createLinearGradient(0,1340,0,H); gr.addColorStop(0,'#f7fbff'); gr.addColorStop(1,'#9fb6da'); g.fillStyle=gr; g.beginPath(); g.moveTo(0,1420); g.bezierCurveTo(700,1300,1500,1530,W,1360); g.lineTo(W,H); g.lineTo(0,H); g.fill();
      dots(g,r,1500,0,1430,W,370,['#ffffff','#b9cbe8','#dbe7f8'],3,14);
      g.fillStyle='#7a3b2a'; g.fillRect(1520,1420,330,190); g.fillStyle='#c0392b'; g.beginPath(); g.moveTo(1480,1425); g.lineTo(1685,1290); g.lineTo(1890,1425); g.fill();
      g.fillStyle='#ffd774'; [1560,1650,1770].forEach(x=>g.fillRect(x,1475,48,62));
      for(const [x,y,h] of [[180,1750,430],[380,1700,300],[2180,1760,470]]) pine(g,x,y,h,'#10302f');
    },
    function harbour(g,r){
      sky(g,['#3b82c4','#a8d8ee','#eaf6f7'],900);
      for(let i=0;i<6;i++) cloud(g,r,r()*W,100+r()*240,100+r()*80,'rgba(255,255,255,.3)');
      ridge(g,r,620,190,'#4f7a52',150); dots(g,r,2500,0,470,W,450,['#3f6b45','#668f55','#2f5238'],8,26);
      const cols=['#f2c14e','#f28c6a','#e9e0c9','#d96c75','#8fc0b0','#f6a94a','#c9d7e8','#e8b4a0'];
      let x=-30;
      while(x<W){ const w=170+r()*150, h=300+r()*370, y=1180-h;
        g.fillStyle=cols[r()*cols.length|0]; g.fillRect(x,y,w,h);
        g.fillStyle=['#a8432f','#c4603a','#8b3a32'][r()*3|0]; g.beginPath(); g.moveTo(x-16,y); g.lineTo(x+w/2,y-60-r()*70); g.lineTo(x+w+16,y); g.fill();
        const sh=['#2f5d7c','#3f7a55','#7a4a33','#9b3d3d'][r()*4|0];
        for(let yy=y+40;yy<1060;yy+=110) for(let xx=x+28;xx<x+w-60;xx+=82){ g.fillStyle='#24303d'; g.fillRect(xx,yy,38,62); g.fillStyle=sh; g.fillRect(xx-14,yy,13,62); g.fillRect(xx+39,yy,13,62); if(r()<.25) dots(g,r,14,xx-4,yy+60,46,14,['#e0456b','#5a9b4a'],5,9); }
        g.fillStyle=sh; g.fillRect(x+w/2-24,1100,48,80); x+=w+5; }
      g.fillStyle='#b9ab96'; g.fillRect(0,1180,W,90);
      for(let i=0;i<70;i++){ g.fillStyle=i%2?'#a2937f':'#cbbfab'; g.fillRect(i*36,1185+r()*50,32,28); }
      water(g,r,1270,'#2c8a98','#0d3551',['#f2c14e66','#f28c6a66','#bfe9ee88','#06263d88','#e9e0c955']);
      for(const [bx,by,c] of [[300,1470,'#d9413a'],[980,1610,'#f4f1e8'],[1640,1450,'#2d6cb5'],[2100,1650,'#f2b134']]){ g.fillStyle=c; g.beginPath(); g.moveTo(bx-210,by); g.quadraticCurveTo(bx,by+40,bx+230,by-20); g.quadraticCurveTo(bx+120,by+110,bx-120,by+95); g.fill(); g.fillStyle='#fff'; g.fillRect(bx-190,by+22,360,14); g.strokeStyle='#4a3424'; g.lineWidth=10; g.beginPath(); g.moveTo(bx,by); g.lineTo(bx,by-190); g.stroke(); g.fillStyle='#fbe9c6'; g.beginPath(); g.moveTo(bx+6,by-190); g.lineTo(bx+110,by-45); g.lineTo(bx+6,by-45); g.fill(); }
    }
  ];
  const kit={W,H,rng,sky,ridge,dots,cloud,water,pine};
  // Every picture is painted in 2400x1800 coordinates and scaled to the requested width.
  function make(i, width){
    const k=(width||W)/W, c=document.createElement('canvas'); c.width=Math.round(W*k); c.height=Math.round(H*k);
    const g=c.getContext('2d'), r=rng(1234+i*77); g.scale(k,k); painters[i](g,r);
    for(let n=0;n<26000;n++){ g.fillStyle=r()<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.07)'; g.fillRect(r()*W,r()*H,3+r()*5,3+r()*5); }
    return c;
  }
  return { painters, kit, make, get count(){ return painters.length; } };
})();

'use strict';
/* 18 further procedural pictures (indices 3..20). */
(() => {
  const {W,H,sky,ridge,dots,cloud,water,pine}=RP.demos.kit;
  const pick=(r,a)=>a[r()*a.length|0];
  const circ=(g,x,y,s,c)=>{ g.fillStyle=c; g.beginPath(); g.arc(x,y,s,0,7); g.fill(); };
  const ell=(g,x,y,a,b,c,rot)=>{ g.fillStyle=c; g.beginPath(); g.ellipse(x,y,a,b,rot||0,0,7); g.fill(); };
  const poly=(g,c,pts)=>{ g.fillStyle=c; g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.fill(); };
  const box=(g,x,y,w,h,c)=>{ g.fillStyle=c; g.fillRect(x,y,w,h); };
  const line=(g,x1,y1,x2,y2,c,w)=>{ g.strokeStyle=c; g.lineWidth=w; g.lineCap='round'; g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2); g.stroke(); };
  const fill=(g,c1,c2,y,h)=>{ const gr=g.createLinearGradient(0,y,0,y+h); gr.addColorStop(0,c1); gr.addColorStop(1,c2); box(g,0,y,W,h,gr); };
  const clouds=(g,r,n,y,c)=>{ for(let i=0;i<n;i++) cloud(g,r,r()*W,80+r()*y,80+r()*100,c||'rgba(255,255,255,.3)'); };
  const stars=(g,r,n,h)=>{ for(let i=0;i<n;i++) circ(g,r()*W,r()*h,1+r()*r()*6,pick(r,['#fff','#ffe9b0','#bcd4ff'])); };
  function tree(g,r,x,y,h,cols){ box(g,x-h*.035,y-h*.5,h*.07,h*.5,'#5a3b25'); for(let i=0;i<70;i++){ const a=r()*7, d=Math.sqrt(r())*h*.3; circ(g,x+Math.cos(a)*d,y-h*.65+Math.sin(a)*d,h*(.04+r()*.05),pick(r,cols)); } }
  function flower(g,r,x,y,s,c){ line(g,x,y,x+(r()-.5)*s,y+s*2.4,'#3c6b35',s*.2); for(let i=0;i<6;i++){ const a=i*1.047; ell(g,x+Math.cos(a)*s*.6,y+Math.sin(a)*s*.6,s*.55,s*.33,c,a); } circ(g,x,y,s*.32,'#ffd23f'); }
  function house(g,r,x,y,w,h,wall,roof,lit){ box(g,x,y-h,w,h,wall); poly(g,roof,[[x-w*.1,y-h],[x+w/2,y-h-h*.6],[x+w*1.1,y-h]]); box(g,x+w*.42,y-h*.45,w*.18,h*.45,'#5b3a2a'); for(const k of [.1,.68]) { box(g,x+w*k,y-h*.75,w*.22,h*.26,lit?'#ffd774':'#2d4357'); box(g,x+w*(k+.1),y-h*.75,w*.02,h*.26,'#f4efe2'); } }
  function butterfly(g,x,y,s,c,c2){ for(const d of [-1,1]){ ell(g,x+d*s*.62,y-s*.3,s*.65,s*.45,c,d*-.5); ell(g,x+d*s*.45,y+s*.35,s*.42,s*.32,c2,d*.5); circ(g,x+d*s*.75,y-s*.35,s*.14,'#fff'); } ell(g,x,y,s*.1,s*.6,'#2b1d1a'); }
  function fish(g,x,y,s,c,c2,d){ ell(g,x,y,s,s*.55,c); poly(g,c,[[x-d*s*.8,y],[x-d*s*1.6,y-s*.55],[x-d*s*1.6,y+s*.55]]); for(const k of [-.25,.2]) ell(g,x+d*s*k,y,s*.11,s*.5,c2); circ(g,x+d*s*.6,y-s*.12,s*.13,'#fff'); circ(g,x+d*s*.64,y-s*.12,s*.07,'#111'); }

  RP.demos.painters.push(
    function meadow(g,r){ sky(g,['#4a90d9','#bfe3f7'],900); clouds(g,r,9,420); ridge(g,r,850,220,'#6f9fb0',200); ridge(g,r,950,130,'#5e9355',160);
      fill(g,'#86b94a','#356b2a',930,870); house(g,r,1500,1010,260,170,'#f3e6cf','#b0472f'); for(let i=0;i<9;i++) tree(g,r,r()*W,940+r()*90,230+r()*150,['#3f7d3a','#57954a','#2f6330']);
      dots(g,r,3000,0,950,W,850,['#5a8f34','#7fb044','#3f7429'],5,16); for(let i=0;i<330;i++){ const d=r(); flower(g,r,r()*W,1080+d*700,10+d*34,pick(r,['#e63946','#fff','#8e6fd8','#ff8fab','#ffb703'])); }
      for(let i=0;i<9;i++) butterfly(g,r()*W,850+r()*500,35+r()*30,pick(r,['#ff7b00','#4361ee','#f72585']),'#ffd166'); },
    function autumn(g,r){ sky(g,['#f4a261','#ffe8c2'],900); circ(g,500,400,140,'#fff3d0'); ridge(g,r,900,260,'#b5838d',180); ridge(g,r,1000,180,'#9c6644',130);
      const c=['#d62828','#f77f00','#fcbf49','#9d0208','#e85d04','#6a994e']; for(let i=0;i<80;i++) tree(g,r,r()*W,940+i*4,260+r()*260,[pick(r,c),pick(r,c),pick(r,c)]);
      fill(g,'#a4652c','#5e3418',1270,530); water(g,r,1500,'#4f7c8a','#1d3f52',['#f77f0088','#fcbf4977','#d6282855','#bfe3ee66']); dots(g,r,2600,0,1270,W,240,c,6,20); dots(g,r,140,0,1520,W,270,c,12,28); },
    function lighthouse(g,r){ sky(g,['#1d3557','#457b9d','#f4a5a5','#ffe0b5'],1100); clouds(g,r,11,600,'rgba(255,190,180,.28)'); water(g,r,1100,'#457b9d','#0b2545',['#a8dadc88','#f4a5a577','#ffffff55','#06132a88']);
      poly(g,'#4a4e69',[[1100,1800],[1280,1360],[1500,1180],[1900,1120],[2400,1240],[2400,1800]]); for(let i=0;i<420;i++){ const x=1200+r()*1200, y=1220+r()*580; ell(g,x,y,20+r()*55,14+r()*30,pick(r,['#5c6178','#3b3f58','#797d94','#2f3248']),r()); }
      poly(g,'#fff6e0',[[1640,1170],[1700,420],[1860,420],[1920,1170]]); for(const y of [540,760,980]) poly(g,'#d62828',[[1693-(y-420)*.08,y],[1867+(y-420)*.08,y],[1875+(y-420)*.08,y+100],[1685-(y-420)*.08,y+100]]);
      box(g,1670,390,220,40,'#222'); box(g,1710,270,140,120,'#ffd166'); poly(g,'#9d0208',[[1690,275],[1780,160],[1870,275]]); poly(g,'rgba(255,240,180,.35)',[[1710,330],[0,60],[0,520]]);
      for(let i=0;i<16;i++){ const x=200+r()*1200,y=300+r()*600; line(g,x-35,y-18,x,y,'#1b1b2f',8); line(g,x,y,x+35,y-18,'#1b1b2f',8); }
      for(const [x,y] of [[420,1350],[900,1600]]){ poly(g,'#fff',[[x,y-220],[x+120,y-30],[x,y-30]]); poly(g,'#b23a48',[[x-150,y],[x+160,y],[x+100,y+60],[x-90,y+60]]); } },
    function nightcity(g,r){ sky(g,['#0b0c2a','#3a1c71','#d76d77'],1250); stars(g,r,500,800); circ(g,1900,300,130,'#fdf4d0'); circ(g,1850,270,110,'#2a1a55');
      for(const [base,c,mh] of [[1180,'#2b2250',650],[1260,'#171433',850]]) for(let x=-20;x<W;){ const w=110+r()*170,h=220+r()*mh; box(g,x,base-h,w,h,c); for(let y=base-h+30;y<base-40;y+=52) for(let xx=x+18;xx<x+w-30;xx+=42) if(r()<.55) box(g,xx,y,22,28,pick(r,['#ffd166','#ffe9a8','#7bdff2','#f78c6b'])); if(r()<.3){ line(g,x+w/2,base-h,x+w/2,base-h-90,c,10); circ(g,x+w/2,base-h-90,11,'#ff4d4d'); } x+=w+8; }
      water(g,r,1260,'#241b4d','#080718',['#ffd16699','#7bdff277','#f78c6b88','#d76d7766']); line(g,0,1420,W,1420,'#11102a',34); for(let x=100;x<W;x+=260){ line(g,x,1420,x,1800,'#11102a',26); circ(g,x+130,1385,16,'#ffd166'); } },
    function balloons(g,r){ sky(g,['#5aa9e6','#c9e9ff','#fff1d6'],1500); clouds(g,r,16,1000); ridge(g,r,1420,200,'#7aa874',180); fill(g,'#a7c957','#4f772d',1480,320);
      for(let i=0;i<70;i++) box(g,r()*W,1500+r()*280,120+r()*200,30+r()*50,pick(r,['#e9c46a','#90be6d','#bc6c25','#dda15e','#43aa8b']));
      const pals=[['#e63946','#ffd166'],['#4361ee','#4cc9f0'],['#7209b7','#f72585'],['#2a9d8f','#e9f5db'],['#fb5607','#ffbe0b']];
      for(const [x,y,s] of [[420,520,260],[1180,360,330],[1950,620,240],[800,1050,170],[1600,1100,190],[2180,230,130],[150,1150,110]]){ const [a,b]=pick(r,pals); ell(g,x,y,s,s*1.1,a); for(const k of [.72,.34]) ell(g,x,y,s*k,s*1.1,k>.5?b:a); ell(g,x,y,s*.09,s*1.1,b); line(g,x-s*.45,y+s*.95,x-s*.14,y+s*1.45,'#5a3b25',5); line(g,x+s*.45,y+s*.95,x+s*.14,y+s*1.45,'#5a3b25',5); box(g,x-s*.18,y+s*1.42,s*.36,s*.26,'#8d5524'); } },
    function reef(g,r){ sky(g,['#48cae4','#0077b6','#023e8a','#03045e'],H); for(let i=0;i<9;i++) poly(g,'rgba(255,255,255,.07)',[[i*300,0],[i*300+110,0],[i*300-200,1500],[i*300-460,1500]]);
      fill(g,'#e9c46a','#a98467',1480,320); dots(g,r,1800,0,1500,W,300,['#f4d58d','#bc8a5f','#ddb892','#8d6a48'],5,16);
      for(let i=0;i<46;i++){ const x=r()*W,y=1500+r()*260,c=pick(r,['#ff595e','#ff924c','#c77dff','#f72585','#80ed99']); const br=(x,y,a,l,w)=>{ const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l; line(g,x,y,x2,y2,c,w); if(l>45){ br(x2,y2,a-.45,l*.72,w*.68); br(x2,y2,a+.5,l*.68,w*.68); } else circ(g,x2,y2,w,c); }; br(x,y,-1.57+(r()-.5)*.5,70+r()*100,20+r()*14); }
      for(let i=0;i<34;i++){ const x=r()*W; g.strokeStyle='#2d6a4f'; g.lineWidth=18; g.beginPath(); g.moveTo(x,1700); g.bezierCurveTo(x-90,1500,x+90,1350,x+(r()-.5)*120,1000+r()*300); g.stroke(); }
      for(let i=0;i<48;i++) fish(g,r()*W,150+r()*1250,35+r()*r()*140,pick(r,['#ffbe0b','#fb5607','#ff006e','#8338ec','#06d6a0','#f8f9fa']),pick(r,['#1d3557','#ffffff','#e63946']),r()<.5?1:-1);
      for(let i=0;i<190;i++){ g.strokeStyle='#ffffff99'; g.lineWidth=4; g.beginPath(); g.arc(r()*W,r()*1500,6+r()*22,0,7); g.stroke(); } },
    function desert(g,r){ sky(g,['#3d1e6d','#c8553d','#f28f3b','#ffd6a5'],1100); stars(g,r,120,350); circ(g,1200,850,260,'#fff0c2'); clouds(g,r,7,500,'rgba(255,170,130,.25)');
      for(const [y,a,c] of [[1000,200,'#b5651d'],[1180,170,'#d08c45'],[1400,160,'#e0a458'],[1620,120,'#c57b3c']]){ ridge(g,r,y,a,c,260); for(let i=0;i<260;i++){ const x=r()*W,yy=y+20+r()*180; line(g,x,yy,x+40+r()*90,yy+(r()-.5)*14,r()<.5?'#f2c57c99':'#8a4b2377',4); } }
      for(let i=0;i<7;i++){ const x=420+i*190,y=1180+Math.sin(i)*18; ell(g,x,y,62,34,'#3b1f14'); ell(g,x-8,y-30,28,28,'#3b1f14'); line(g,x+45,y-8,x+80,y-60,'#3b1f14',16); ell(g,x+90,y-66,24,15,'#3b1f14'); for(const d of [-35,-12,18,40]) line(g,x+d,y+15,x+d+(i%2?10:-10),y+95,'#3b1f14',12); }
      for(const [x,y,s] of [[200,1650,1.3],[2150,1500,1],[1900,1750,.8]]){ line(g,x,y,x,y-380*s,'#2d6a4f',70*s); line(g,x,y-180*s,x-100*s,y-200*s,'#2d6a4f',42*s); line(g,x-100*s,y-200*s,x-100*s,y-300*s,'#2d6a4f',42*s); line(g,x,y-240*s,x+100*s,y-260*s,'#2d6a4f',42*s); line(g,x+100*s,y-260*s,x+100*s,y-350*s,'#2d6a4f',42*s); circ(g,x,y-415*s,22*s,'#ff5d8f'); }
      dots(g,r,900,0,1650,W,150,['#8a4b23','#f2c57c','#a0612d'],4,13); },
    function market(g,r){ box(g,0,0,W,H,'#7f5539'); for(let x=0;x<W;x+=90) box(g,x,0,6,H,'#5e3b24');
      for(let x=0,i=0;x<W;x+=200,i++){ const c=i%2?'#f1faee':'#d62828'; box(g,x,0,200,250,c); circ(g,x+100,250,100,c); }
      const goods=[['#e63946','#a4161a'],['#ff9f1c','#e76f00'],['#8ac926','#4f772d'],['#ffd60a','#e8a800'],['#7b2cbf','#4c1d80'],['#f72585','#b5179e'],['#c1121f','#780000'],['#588157','#a3b18a']];
      let k=0; for(const y of [420,880,1340]) for(let x=40;x<W-200;x+=470,k++){ const [a,b]=goods[k%8], s=28+((k*5)%4)*9; box(g,x,y,430,350,'#c49a6c'); box(g,x+14,y+14,402,322,'#6b4226');
        for(let row=0;row*s*1.4<300;row++) for(let col=0;col*s*1.8<390;col++){ const cx=x+25+s+col*s*1.8+(r()-.5)*12-(row%2)*8, cy=y+25+s+row*s*1.4+(r()-.5)*10; circ(g,cx,cy,s,b); circ(g,cx-s*.12,cy-s*.12,s*.82,a); circ(g,cx-s*.35,cy-s*.38,s*.18,'#ffffff88'); line(g,cx,cy-s*.8,cx+5,cy-s*1.15,'#3c6b35',6); }
        box(g,x+120,y+310,190,70,'#fefae0'); circ(g,x+160,y+345,17,a); for(let t=0;t<3;t++) box(g,x+195,y+325+t*16,70+r()*30,7,'#555'); } },
    function village(g,r){ sky(g,['#0d1b2a','#1b3a5c','#5c7ea6'],1200); stars(g,r,420,700); for(let i=0;i<5;i++) poly(g,['rgba(80,255,180,.13)','rgba(120,200,255,.12)'][i%2],[[i*520,100+r()*200],[i*520+260,60],[i*520+520,620],[i*520+120,760]]); circ(g,330,300,120,'#fdf6d8');
      ridge(g,r,1050,350,'#8ea6c4',280); ridge(g,r,1150,120,'#c7d6ea',200); for(let i=0;i<90;i++) pine(g,r()*W,1140+r()*130,110+r()*130,pick(r,['#14342f','#1e463d','#0f2a28']));
      fill(g,'#dbe7f6','#8ea9cc',1250,550); for(let i=0;i<9;i++){ const x=60+i*260+r()*40,y=1330+(i%3)*110; house(g,r,x,y,170+r()*60,130+r()*50,pick(r,['#a44a3f','#c08552','#6d597a','#457b9d','#588157']),'#eef4fb',true); }
      box(g,1110,1050,150,420,'#e6d5b8'); poly(g,'#8d2f23',[[1090,1055],[1185,820],[1280,1055]]); circ(g,1185,1150,48,'#fff'); line(g,1185,1150,1185,1118,'#222',8); line(g,1185,1150,1210,1150,'#222',8);
      for(const x of [520,1750]){ for(let i=0;i<5;i++) poly(g,'#1b4d3e',[[x,1420+i*55],[x-70-i*24,1540+i*55],[x+70+i*24,1540+i*55]]); for(let i=0;i<40;i++){ const t=r(); circ(g,x+(r()-.5)*(100+t*260),1470+t*340,13,pick(r,['#ffd166','#ef476f','#4cc9f0'])); } }
      for(let i=0;i<800;i++) circ(g,r()*W,r()*H,3+r()*7,'#ffffffcc'); },
    function tulips(g,r){ sky(g,['#3a86c8','#cfeaff'],850); clouds(g,r,12,480); ridge(g,r,860,90,'#4f7a4a',100);
      const cols=['#e63946','#ffbe0b','#ff70a6','#8338ec','#fb5607','#f8f9fa','#c1121f']; fill(g,'#588157','#2d4a22',850,950);
      for(let i=0;i<14;i++){ const c=cols[i%7], xb=-1100+i*330; for(let n=0;n<260;n++){ const t=Math.pow(r(),1.2), x=1200+(xb+r()*230-1200+300)*(0.12+t*1.25), y=870+t*930, s=5+t*30; if(x<-40||x>W+40) continue; line(g,x,y,x,y+s*1.6,'#2f5d2a',s*.25); ell(g,x,y,s*.62,s*.85,c); poly(g,c,[[x-s*.62,y],[x-s*.55,y-s*1.05],[x,y-s*.4],[x+s*.55,y-s*1.05],[x+s*.62,y]]); } }
      const x=1750,y=900; poly(g,'#7f4f24',[[x-110,y],[x-65,y-340],[x+65,y-340],[x+110,y]]); ell(g,x,y-340,90,70,'#3d2b1f'); for(let i=0;i<4;i++){ g.save(); g.translate(x,y-350); g.rotate(.6+i*1.571); box(g,0,-8,330,16,'#3d2b1f'); box(g,70,8,250,70,'#f1e9d2'); for(let k=90;k<320;k+=45) box(g,k,8,6,70,'#7f4f24'); g.restore(); } box(g,x-30,y-90,60,90,'#2b1d1a'); },
    function castle(g,r){ sky(g,['#5e60ce','#80b3ff','#ffd7ba'],1150); clouds(g,r,13,550,'rgba(255,230,230,.32)'); ridge(g,r,1000,330,'#7b8cab',250); ridge(g,r,1100,150,'#5a7d5a',190);
      poly(g,'#6a7b4f',[[350,1400],[750,900],[1700,880],[2100,1400]]); const stone=(x,y,w,h)=>{ box(g,x,y,w,h,'#d9cbb0'); for(let yy=y;yy<y+h;yy+=34) for(let xx=x+((yy/34|0)%2)*30;xx<x+w-20;xx+=66) box(g,xx,yy+3,56,27,pick(r,['#cdbd9f','#e6dac2','#bfae8e','#d4c5a8'])); };
      stone(820,620,760,320); for(let x=820;x<1580;x+=90) stone(x,570,55,55); for(const [x,y,w] of [[720,420,180],[1500,380,200],[1090,300,220]]){ stone(x,y,w,940-y); poly(g,'#9d4edd',[[x-35,y],[x+w/2,y-260],[x+w+35,y]]); line(g,x+w/2,y-260,x+w/2,y-340,'#3d2b1f',9); poly(g,'#e63946',[[x+w/2,y-340],[x+w/2+110,y-310],[x+w/2,y-280]]); for(let yy=y+60;yy<860;yy+=130) ell(g,x+w/2,yy,24,40,'#2b2d42'); }
      ell(g,1200,900,95,120,'#4a2c1d'); box(g,1105,900,190,60,'#4a2c1d'); for(let i=0;i<120;i++) tree(g,r,r()*W,1330+r()*200,130+r()*170,['#386641','#6a994e','#a7c957','#bc4749']); water(g,r,1520,'#4895ef','#1d3557',['#ffd7ba88','#ffffff66','#9d4edd55']); },
    function space(g,r){ sky(g,['#03001c','#1b0a3a','#301e67','#0b0c2a'],H); for(let i=0;i<260;i++){ const t=r(); ell(g,t*W,1500-t*1200+(r()-.5)*420,40+r()*160,20+r()*80,pick(r,['rgba(247,37,133,.07)','rgba(76,201,240,.08)','rgba(114,9,183,.1)','rgba(255,190,11,.05)']),r()*3); } stars(g,r,1500,H);
      const planet=(x,y,s,c,ring)=>{ const gr=g.createRadialGradient(x-s*.4,y-s*.4,s*.1,x,y,s); gr.addColorStop(0,'#fff'); gr.addColorStop(.25,c); gr.addColorStop(1,'#0b0620'); circ(g,x,y,s,gr); g.save(); g.beginPath(); g.arc(x,y,s,0,7); g.clip(); for(let i=0;i<9;i++) ell(g,x+(r()-.5)*s,y-s+i*s*.25,s*1.2,s*(.02+r()*.06),'rgba(255,255,255,.18)',-.2); g.restore(); if(ring){ g.strokeStyle='rgba(255,214,165,.8)'; g.lineWidth=s*.11; g.beginPath(); g.ellipse(x,y,s*1.8,s*.42,-.3,-.25,3.4); g.stroke(); } };
      planet(650,560,340,'#f4a261',true); planet(1800,1300,430,'#4895ef'); planet(2000,350,160,'#e63946'); planet(380,1450,200,'#80ed99'); planet(1300,1050,100,'#c77dff',true); planet(1250,250,70,'#ffd166');
      g.save(); g.translate(1350,680); g.rotate(.7); ell(g,0,0,90,230,'#f1faee'); poly(g,'#e63946',[[-65,-160],[0,-330],[65,-160]]); circ(g,0,-60,45,'#4cc9f0'); poly(g,'#e63946',[[-75,90],[-180,270],[-50,200]]); poly(g,'#e63946',[[75,90],[180,270],[50,200]]); for(let i=0;i<60;i++) circ(g,(r()-.5)*(60+i*3),230+i*6,32-i*.4,pick(r,['#ffbe0b','#fb5607','#fff3b0'])); g.restore(); },
    function garden(g,r){ sky(g,['#bde0fe','#fefae0'],700); box(g,0,420,W,620,'#8ab17d'); dots(g,r,2600,0,380,W,640,['#588157','#3a5a40','#a3b18a','#6a994e'],14,50);
      for(let x=0;x<W;x+=130){ box(g,x+20,720,80,400,'#f8f4ea'); poly(g,'#f8f4ea',[[x+20,720],[x+60,660],[x+100,720]]); } box(g,0,820,W,45,'#e5ddc8'); box(g,0,1010,W,45,'#e5ddc8');
      fill(g,'#6a994e','#31572c',1090,710); dots(g,r,2500,0,1090,W,710,['#4f772d','#90a955','#31572c'],6,20);
      for(let i=0;i<420;i++){ const d=r(); flower(g,r,r()*W,620+d*1150,14+d*46,pick(r,['#ff006e','#ffbe0b','#fb5607','#8338ec','#ffffff','#ff99c8','#3a86ff'])); }
      for(let i=0;i<22;i++) butterfly(g,r()*W,200+r()*1100,45+r()*55,pick(r,['#ff7b00','#4361ee','#f72585','#ffd60a']),pick(r,['#3d2b1f','#ffd166','#4cc9f0'])); },
    function waterfall(g,r){ sky(g,['#90cdf4','#e0f4ff'],600); clouds(g,r,7,250); ridge(g,r,560,250,'#6b8f71',200);
      poly(g,'#6c584c',[[0,450],[900,520],[950,1400],[0,1600]]); poly(g,'#6c584c',[[1500,520],[2400,420],[2400,1600],[1450,1400]]);
      for(let i=0;i<900;i++){ const x=r()<.5?r()*900:1500+r()*900; ell(g,x,540+r()*900,18+r()*60,10+r()*28,pick(r,['#7f6a58','#544238','#99836d','#3f332b']),r()-.5); }
      box(g,900,520,600,900,'#8ecae6'); for(let i=0;i<900;i++){ const x=905+r()*590,y=520+r()*850; line(g,x,y,x+(r()-.5)*12,y+40+r()*130,pick(r,['#ffffffcc','#caf0f8','#48cae4','#e0fbfc']),4+r()*9); }
      water(g,r,1400,'#48cae4','#0a4a6e',['#ffffff99','#caf0f877','#023e8a66']); dots(g,r,420,820,1340,760,140,['#ffffff','#e0fbfc','#caf0f8'],10,45);
      for(let i=0;i<110;i++){ const x=r()<.5?r()*800:1600+r()*800; tree(g,r,x,440+r()*200,150+r()*180,['#2d6a4f','#40916c','#74c69d','#1b4332']); }
      dots(g,r,700,0,1420,700,380,['#386641','#6a994e','#a7c957'],14,45); dots(g,r,700,1750,1420,650,380,['#386641','#6a994e','#bc4749'],14,45);
      for(let i=0;i<60;i++) flower(g,r,r()<.5?r()*650:1800+r()*600,1500+r()*250,20+r()*20,pick(r,['#ff5d8f','#ffd60a','#fff'])); },
    function train(g,r){ sky(g,['#56a3e0','#d6efff'],900); clouds(g,r,10,450); ridge(g,r,750,420,'#8d99ae',300); ridge(g,r,900,200,'#588157',200); fill(g,'#90a955','#4f772d',880,920);
      for(let i=0;i<70;i++) pine(g,r()*W,900+r()*180,120+r()*150,pick(r,['#1f4d3a','#2d6a4f','#386641']));
      box(g,0,1180,W,110,'#8d7b68'); for(let x=0;x<W;x+=170){ ell(g,x+85,1400,70,120,'#31572c'); box(g,x,1280,40,190,'#a68a64'); } box(g,0,1260,W,35,'#6f5e4e'); line(g,0,1175,W,1175,'#3d3d3d',14);
      const wheel=(x,y,s)=>{ circ(g,x,y,s,'#22223b'); circ(g,x,y,s*.7,'#e63946'); for(let i=0;i<8;i++) line(g,x,y,x+Math.cos(i*.785)*s*.7,y+Math.sin(i*.785)*s*.7,'#f1faee',7); circ(g,x,y,s*.18,'#22223b'); };
      ['#e76f51','#2a9d8f','#e9c46a'].forEach((c,i)=>{ const x=60+i*490; box(g,x,850,450,270,c); box(g,x-10,810,470,55,'#3d405b'); for(let k=0;k<3;k++){ box(g,x+35+k*140,900,105,110,'#caf0f8'); circ(g,x+87+k*140,968,27,pick(r,['#8d5524','#f1c27d','#c68642'])); } box(g,x,1055,450,20,'#fefae0'); wheel(x+100,1125,55); wheel(x+350,1125,55); });
      box(g,1540,820,220,300,'#c1121f'); box(g,1520,780,260,55,'#3d405b'); box(g,1590,880,120,110,'#caf0f8'); box(g,1760,930,380,190,'#1d3557'); ell(g,2140,1025,40,95,'#457b9d'); box(g,2000,760,70,180,'#22223b'); box(g,1975,730,120,45,'#22223b'); poly(g,'#22223b',[[2140,1060],[2280,1170],[2100,1170]]); wheel(1630,1110,75); wheel(1850,1125,55); wheel(2020,1125,55);
      for(let i=0;i<46;i++) circ(g,2030-i*26+(r()-.5)*70,700-i*9+(r()-.5)*80,30+i*1.6,'rgba(255,255,255,.55)');
      for(let i=0;i<260;i++) flower(g,r,r()*W,1500+r()*260,13+r()*22,pick(r,['#ffffff','#ffbe0b','#ff5d8f','#8338ec'])); },
    function cats(g,r){ box(g,0,0,W,H,'#ffd6a5'); for(let y=40;y<1250;y+=130) for(let x=(y/130|0)%2*65+30;x<W;x+=130) circ(g,x,y,17,'#f4a261');
      box(g,560,100,1280,820,'#7f5539'); const gr=g.createLinearGradient(0,130,0,890); gr.addColorStop(0,'#1d3557'); gr.addColorStop(1,'#e76f51'); box(g,600,140,1200,740,gr); g.save(); g.beginPath(); g.rect(600,140,1200,740); g.clip(); stars(g,r,150,600); circ(g,1500,340,100,'#fff3b0'); for(let x=600;x<1800;x+=190) house(g,r,x,890,160,90+r()*110,'#3d405b','#22223b',true); g.restore(); box(g,1185,140,30,740,'#7f5539'); box(g,600,500,1200,28,'#7f5539');
      for(const x of [330,1840]) for(let k=0;k<5;k++) ell(g,x+k*55,520,48,480,k%2?'#bc4749':'#a4161a');
      fill(g,'#b08968','#7f5539',1250,550); for(let y=1330;y<H;y+=100) box(g,0,y,W,7,'#5e3b24'); ell(g,1200,1620,1000,170,'#457b9d'); for(const k of [.75,.5]) ell(g,1200,1620,1000*k,170*k,k>.6?'#f1faee':'#e63946');
      const cat=(x,y,s,c,c2)=>{ line(g,x+s*.6,y+s*.5,x+s*1.25,y-s*.2,c,s*.2); ell(g,x,y,s*.75,s,c); ell(g,x,y+s*.2,s*.4,s*.65,c2); circ(g,x,y-s*1.05,s*.62,c); for(const d of [-1,1]){ poly(g,c,[[x+d*s*.6,y-s*1.25],[x+d*s*.55,y-s*1.85],[x+d*s*.12,y-s*1.6]]); poly(g,'#ffafcc',[[x+d*s*.5,y-s*1.4],[x+d*s*.48,y-s*1.68],[x+d*s*.25,y-s*1.55]]); ell(g,x+d*s*.24,y-s*1.12,s*.13,s*.16,'#80ed99'); ell(g,x+d*s*.24,y-s*1.12,s*.04,s*.13,'#111'); for(let k=-1;k<2;k++) line(g,x+d*s*.2,y-s*.86+k*s*.04,x+d*s*.85,y-s*.9+k*s*.15,'#fff',s*.018); ell(g,x+d*s*.3,y+s*.93,s*.22,s*.13,c2); } poly(g,'#e5989b',[[x-s*.08,y-s*.93],[x+s*.08,y-s*.93],[x,y-s*.83]]); for(let k=0;k<3;k++) line(g,x+(k-1)*s*.18,y-s*1.65,x+(k-1)*s*.12,y-s*1.42,'#00000044',s*.07); };
      cat(500,1420,270,'#f4a261','#fefae0'); cat(1200,1470,230,'#6c757d','#f8f9fa'); cat(1880,1400,290,'#3d2b1f','#e6ccb2');
      for(const [x,y,c] of [[850,1690,'#e63946'],[1560,1710,'#2a9d8f'],[180,1650,'#8338ec']]){ circ(g,x,y,85,c); for(let i=0;i<14;i++){ g.strokeStyle='#ffffff66'; g.lineWidth=5; g.beginPath(); g.ellipse(x,y,80,20+r()*55,r()*3,0,7); g.stroke(); } } },
    function vineyard(g,r){ sky(g,['#f9844a','#f9c74f','#fdf0d5'],800); circ(g,1900,420,160,'#fffbe8'); clouds(g,r,8,350,'rgba(255,255,255,.3)'); ridge(g,r,780,200,'#8a7ca8',220); water(g,r,790,'#48a9c5','#1d6b8a',['#ffffff77','#f9c74f66']); ridge(g,r,1020,170,'#6a7f3f',200);
      fill(g,'#bc8a5f','#7f5539',1040,760); for(let i=-7;i<=7;i++) for(let k=0;k<34;k++){ const t=Math.pow(k/34,1.4), x=1200+i*(60+t*330)+(r()-.5)*20, y=1060+t*760, s=12+t*62; if(x<-80||x>W+80) continue; for(let n=0;n<7;n++) circ(g,x+(r()-.5)*s*1.5,y+(r()-.5)*s,s*.45,pick(r,['#386641','#6a994e','#a7c957','#283618'])); if(r()<.6) for(let n=0;n<8;n++) circ(g,x+(n%3-1)*s*.18,y+s*.2+(n/3|0)*s*.19,s*.12,pick(r,['#5a189a','#7b2cbf'])); }
      for(const [x,y] of [[330,1000],[1500,950]]){ house(g,r,x,y,340,220,'#e9d8a6','#ae2012'); for(let i=0;i<5;i++){ const cx=x-80+(i<3?i*30:430+i*25); ell(g,cx,y-150,32,170,'#2d4a22'); } } },
    function sweets(g,r){ box(g,0,0,W,H,'#fde2e4'); for(let x=0;x<W;x+=200) box(g,x,0,100,H,'#fbcfd6');
      for(let j=0;j<5;j++) for(let i=0;i<6;i++){ const x=200+i*400+(j%2)*120-60+(r()-.5)*60, y=180+j*360+(r()-.5)*50, c=pick(r,['#ff5d8f','#8338ec','#3a86ff','#fb5607','#06d6a0','#ffbe0b']), type=(i+j*2)%4;
        circ(g,x+12,y+16,150,'rgba(120,40,60,.15)');
        if(type===0){ circ(g,x,y,140,'#e0a96d'); circ(g,x,y,118,c); circ(g,x,y,45,'#fde2e4'); for(let k=0;k<45;k++){ const a=r()*7,d=60+r()*50; line(g,x+Math.cos(a)*d,y+Math.sin(a)*d,x+Math.cos(a)*d+(r()-.5)*34,y+Math.sin(a)*d+(r()-.5)*34,pick(r,['#fff','#ffd60a','#4cc9f0']),10); } }
        else if(type===1){ poly(g,'#bc6c25',[[x-100,y+20],[x+100,y+20],[x+65,y+150],[x-65,y+150]]); for(let k=-2;k<3;k++) line(g,x+k*38,y+25,x+k*27,y+145,'#8a4b16',9); for(let k=0;k<4;k++) ell(g,x,y+10-k*42,120-k*28,42,k%2?'#fff':c); circ(g,x,y-160,32,'#d00000'); }
        else if(type===2){ line(g,x,y+40,x+20,y+175,'#fff',18); circ(g,x,y-20,130,'#fff'); g.strokeStyle=c; g.lineWidth=26; g.beginPath(); for(let a=0;a<19;a+=.2) g.lineTo(x+Math.cos(a)*a*6.4,y-20+Math.sin(a)*a*6.4); g.stroke(); }
        else { for(const [dx,dy,cc] of [[-55,40,c],[55,45,'#ffd6a5'],[0,-50,'#b5e48c']]){ ell(g,x+dx,y+dy-20,78,45,cc); box(g,x+dx-78,y+dy-4,156,16,'#fff8e7'); ell(g,x+dx,y+dy+30,78,42,cc); } } }
      dots(g,r,700,0,0,W,H,['#ff5d8f','#8338ec','#3a86ff','#ffbe0b','#06d6a0'],6,15); }
  );
})();

'use strict';
/* 10 cute animal pictures (indices 21..30), vector painted so they stay sharp in 4K. */
(() => {
  const {W,H,sky,ridge,dots,cloud,water,pine}=RP.demos.kit;
  const pick=(r,a)=>a[r()*a.length|0];
  const circ=(g,x,y,s,c)=>{ g.fillStyle=c; g.beginPath(); g.arc(x,y,s,0,7); g.fill(); };
  const ell=(g,x,y,a,b,c,rot)=>{ g.fillStyle=c; g.beginPath(); g.ellipse(x,y,a,b,rot||0,0,7); g.fill(); };
  const poly=(g,c,p)=>{ g.fillStyle=c; g.beginPath(); p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])); g.fill(); };
  const line=(g,x1,y1,x2,y2,c,w)=>{ g.strokeStyle=c; g.lineWidth=w; g.lineCap='round'; g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2); g.stroke(); };
  const band=(g,c1,c2,y,h)=>{ const gr=g.createLinearGradient(0,y,0,y+h); gr.addColorStop(0,c1); gr.addColorStop(1,c2); g.fillStyle=gr; g.fillRect(0,y,W,h); };
  // Soft shaded furry blob: gradient body, then short strokes and a tufted rim.
  function fur(g,r,x,y,a,b,base,light,dark,rot){
    g.save(); g.translate(x,y); g.rotate(rot||0);
    for(let i=0;i<150;i++){ const t=i/150*6.283, px=Math.cos(t)*a, py=Math.sin(t)*b; line(g,px*.96,py*.96,px*1.045+(r()-.5)*10,py*1.045+(r()-.5)*10,t>.3&&t<2.9?dark:base,7); }
    const gr=g.createRadialGradient(-a*.35,-b*.4,Math.min(a,b)*.1,0,0,Math.max(a,b)*1.1); gr.addColorStop(0,light); gr.addColorStop(.55,base); gr.addColorStop(1,dark);
    ell(g,0,0,a,b,gr);
    g.globalAlpha=.45; for(let i=0;i<a*b/170;i++){ const t=r()*6.283, d=Math.sqrt(r())*.93, px=Math.cos(t)*a*d, py=Math.sin(t)*b*d; line(g,px,py,px+px/a*14,py+py/b*14+5,r()<.5?light:dark,3.5); } g.globalAlpha=1;
    g.restore();
  }
  function eye(g,x,y,s,iris){ ell(g,x,y,s,s*1.12,'#20140f'); ell(g,x,y+s*.12,s*.8,s*.82,iris||'#4a2a18'); circ(g,x,y+s*.05,s*.55,'#140b08'); circ(g,x-s*.34,y-s*.42,s*.33,'#fff'); circ(g,x+s*.36,y+s*.34,s*.15,'#ffffffdd'); }
  const blush=(g,x,y,s)=>{ const gr=g.createRadialGradient(x,y,1,x,y,s); gr.addColorStop(0,'rgba(255,110,140,.55)'); gr.addColorStop(1,'rgba(255,110,140,0)'); circ(g,x,y,s,gr); };
  function snout(g,x,y,s,nose){ ell(g,x,y,s,s*.7,nose||'#2a1a16'); ell(g,x-s*.3,y-s*.25,s*.28,s*.16,'#ffffff77'); g.strokeStyle='#3a221c'; g.lineWidth=s*.2; g.lineCap='round'; g.beginPath(); g.moveTo(x,y+s*.6); g.lineTo(x,y+s*1.1); g.quadraticCurveTo(x-s*.8,y+s*1.9,x-s*1.5,y+s*1.2); g.moveTo(x,y+s*1.1); g.quadraticCurveTo(x+s*.8,y+s*1.9,x+s*1.5,y+s*1.2); g.stroke(); }
  const whiskers=(g,x,y,s,c)=>{ for(const d of [-1,1]) for(let k=-1;k<2;k++) line(g,x+d*s*.5,y+k*s*.14,x+d*s*1.6,y+k*s*.42-s*.08,c,5); };
  function flower(g,r,x,y,s,c){ for(let i=0;i<6;i++){ const a=i*1.047+x; ell(g,x+Math.cos(a)*s*.6,y+Math.sin(a)*s*.6,s*.56,s*.34,c,a); } circ(g,x,y,s*.34,'#ffd23f'); circ(g,x-s*.1,y-s*.1,s*.12,'#fff3b0'); }
  const leaf=(g,x,y,s,c,a)=>{ ell(g,x,y,s,s*.32,c,a); line(g,x-Math.cos(a)*s*.8,y-Math.sin(a)*s*.8,x+Math.cos(a)*s*.8,y+Math.sin(a)*s*.8,'#ffffff44',3); };
  function bokeh(g,r,n,cols,h){ for(let i=0;i<n;i++){ const x=r()*W,y=r()*(h||H),s=14+r()*r()*90; circ(g,x,y,s,pick(r,cols)); } }
  function meadow(g,r,y,c1,c2,flowers,n){ band(g,c1,c2,y,H-y); for(let i=0;i<2600;i++){ const px=r()*W,py=y+r()*(H-y),s=14+(py-y)/(H-y)*40; line(g,px,py,px+(r()-.5)*s,py-s,pick(r,[c1,c2,'#a7d46f','#4c8a35']),4+r()*4); } for(let i=0;i<n;i++){ const py=y+40+r()*(H-y-40); flower(g,r,r()*W,py,12+(py-y)/(H-y)*30+r()*8,pick(r,flowers)); } }
  function butterfly(g,x,y,s,c){ for(const d of [-1,1]){ ell(g,x+d*s*.6,y-s*.3,s*.65,s*.46,c,d*-.5); ell(g,x+d*s*.45,y+s*.34,s*.42,s*.3,'#ffd166',d*.5); circ(g,x+d*s*.72,y-s*.34,s*.14,'#fff'); } ell(g,x,y,s*.1,s*.6,'#3d2b1f'); }
  const P=(g,r,x,y,a,b,c,rot)=>fur(g,r,x,y,a,b,c[0],c[1],c[2],rot);

  RP.demos.painters.push(
    function panda(g,r){ band(g,'#d9f2c4','#6aa567',0,H); bokeh(g,r,240,['#ffffff30','#c9f29b44','#4f8f4f33']);
      for(let i=0;i<15;i++){ const x=60+i*165+r()*70, w=26+r()*34; line(g,x,0,x+(r()-.5)*120,1700,pick(r,['#5c9e3f','#76b852','#4b8a38']),w); for(let y=120+r()*100;y<1600;y+=230){ line(g,x-w*.7,y,x+w*.7,y,'#c5e89a',10); for(let k=0;k<4;k++) leaf(g,x+(r()-.5)*260,y+(r()-.5)*150,60+r()*50,pick(r,['#3f7d2f','#5e9c3c','#8bc34a']),r()*3.1); } }
      meadow(g,r,1500,'#7cb342','#33691e',['#fff','#ffd6e7'],60);
      const B=['#2b2b30','#55555e','#0e0e12'], Wt=['#f4f1ea','#ffffff','#c9c4ba'];
      P(g,r,1200,1390,470,380,Wt); P(g,r,830,1560,200,150,B,-.3); P(g,r,1570,1560,200,150,B,.3); for(const x of [820,1580]){ ell(g,x,1580,75,62,'#8d7f86'); for(const d of [-55,0,55]) circ(g,x+d,1500,24,'#8d7f86'); }
      P(g,r,850,420,170,170,B); P(g,r,1550,420,170,170,B); P(g,r,1200,780,520,440,Wt);
      P(g,r,990,770,150,190,B,.6); P(g,r,1410,770,150,190,B,-.6); eye(g,1020,760,72); eye(g,1380,760,72); snout(g,1200,920,62); blush(g,850,940,110); blush(g,1550,940,110);
      P(g,r,930,1250,150,250,B,.7); P(g,r,1470,1250,150,250,B,-.7); line(g,780,1460,1640,1060,'#6ea843',62); for(let k=1;k<5;k++) line(g,780+k*172-14,1460-k*80-28,780+k*172+14,1460-k*80+28,'#d4f0a8',12); for(let i=0;i<7;i++) leaf(g,1640+(r()-.5)*190,1040+(r()-.5)*170,80,'#4f9a33',r()*3); P(g,r,940,1370,105,90,B); P(g,r,1440,1170,105,90,B); },
    function fox(g,r){ band(g,'#ffe0b0','#e8834a',0,H); bokeh(g,r,260,['#fff3b055','#ff8c4244','#b5332033']);
      for(const x of [130,420,1980,2290]){ line(g,x,0,x+20,1500,'#6b3f28',90); for(let k=0;k<30;k++) line(g,x-30+r()*60,r()*1400,x-30+r()*60,r()*1400,'#4a2a1a',6); }
      for(let i=0;i<520;i++) leaf(g,r()*W,Math.pow(r(),2)*700,34+r()*40,pick(r,['#d62828','#f77f00','#fcbf49','#9d0208','#e85d04']),r()*3.1);
      band(g,'#b5652a','#6b3418',1480,320); for(let i=0;i<900;i++) leaf(g,r()*W,1500+r()*300,22+r()*34,pick(r,['#d62828','#f77f00','#fcbf49','#9d0208','#8a5a2b']),r()*3.1);
      const O=['#e9711f','#ff9c45','#a8430f'], C=['#fbeedd','#ffffff','#d9c2a8'], D=['#4a2618','#6e3b24','#2a130c'];
      P(g,r,1720,1350,420,190,O,-.55); P(g,r,2000,1130,150,120,C,-.55); P(g,r,1180,1380,330,370,O); P(g,r,1180,1440,190,270,C);
      for(const d of [-1,1]){ poly(g,'#c9560f',[[1200+d*430,620],[1200+d*470,120],[1200+d*120,420]]); poly(g,'#4a2618',[[1200+d*455,280],[1200+d*470,120],[1200+d*365,235]]); poly(g,'#ffd9c2',[[1200+d*380,540],[1200+d*405,270],[1200+d*210,450]]); }
      P(g,r,1200,780,460,370,O); for(const d of [-1,1]){ P(g,r,1200+d*270,920,230,170,C,d*.45); } P(g,r,1200,960,200,170,C);
      eye(g,1010,750,68,'#8a4b12'); eye(g,1390,750,68,'#8a4b12'); snout(g,1200,920,60); blush(g,890,910,90); blush(g,1510,910,90); P(g,r,1040,1680,120,80,D); P(g,r,1320,1680,120,80,D);
      for(let i=0;i<40;i++) leaf(g,r()*W,200+r()*1500,30+r()*30,pick(r,['#f77f00','#fcbf49','#d62828']),r()*3.1); },
    function puppy(g,r){ band(g,'#8fd3ff','#e8f8ff',0,1100); for(let i=0;i<9;i++) cloud(g,r,r()*W,100+r()*500,100+r()*90,'rgba(255,255,255,.4)'); ridge(g,r,1100,230,'#79b85c',210);
      for(let i=0;i<20;i++){ const x=r()*W; line(g,x,1080,x,900,'#7a4b2a',24); for(let k=0;k<60;k++) circ(g,x+(r()-.5)*220,860+(r()-.5)*200,26+r()*30,pick(r,['#3f8a3a','#57a845','#2f6f31'])); }
      meadow(g,r,1100,'#8bcf4f','#3d7a2b',['#fff','#ffd60a','#ff70a6','#8ecaff'],240);
      const T=['#d99a4e','#f3c27a','#9c6426'], C=['#fdf1da','#ffffff','#dcc39b'], E=['#9b5a24','#bf7a3a','#673610'];
      P(g,r,1180,1360,360,380,T); P(g,r,1180,1450,200,260,C); P(g,r,860,1560,150,190,T,.3); P(g,r,1500,1560,150,190,T,-.3); P(g,r,1020,1700,130,85,C); P(g,r,1340,1700,130,85,C);
      P(g,r,1180,760,440,400,T); P(g,r,720,800,170,340,E,.35); P(g,r,1640,800,170,340,E,-.35); P(g,r,1180,940,250,200,C);
      eye(g,1000,720,74); eye(g,1360,720,74); for(const x of [990,1370]) ell(g,x,590,80,34,'#f3c27a'); ell(g,1180,1085,75,95,'#ff7b93'); line(g,1180,1040,1180,1130,'#e0506a',9); snout(g,1180,870,82); blush(g,890,900,90); blush(g,1470,900,90);
      line(g,900,1110,1460,1110,'#d62828',58); circ(g,1180,1190,58,'#ffd60a'); circ(g,1165,1172,16,'#fff6c0');
      const bx=1920,by=1530; circ(g,bx,by,190,'#e63946'); ['#ffbe0b','#3a86ff','#fff','#06d6a0'].forEach((c,i)=>{ g.fillStyle=c; g.beginPath(); g.moveTo(bx,by); g.arc(bx,by,190,i*1.57,i*1.57+.8); g.fill(); }); circ(g,bx-60,by-70,40,'#ffffffaa');
      for(let i=0;i<7;i++) butterfly(g,(r()<.5?r()*520:1900+r()*500),250+r()*700,40+r()*35,pick(r,['#ff7b00','#f72585','#4361ee'])); },
    function owl(g,r){ band(g,'#0b1036','#4b3b8f',0,H); for(let i=0;i<700;i++) circ(g,r()*W,r()*H,1+r()*r()*7,pick(r,['#fff','#ffe9b0','#bcd4ff'])); circ(g,1800,520,360,'#fff3c4'); for(const [x,y,s] of [[1700,420,70],[1920,600,100],[1850,350,45],[1680,650,40]]) circ(g,x,y,s,'#f1dfa0');
      for(let i=0;i<7;i++) cloud(g,r,r()*W,200+r()*900,110,'rgba(160,140,230,.16)');
      line(g,0,1520,2400,1380,'#5b3a26',130); for(let i=0;i<60;i++){ const x=r()*W,y=1520-x*.058; line(g,x,y+(r()-.5)*90,x+80+r()*120,y+(r()-.5)*90,'#3d2416',9); }
      for(let i=0;i<150;i++){ const x=r()<.5?r()*600:1750+r()*650; leaf(g,x,1400+r()*360-x*.03,60+r()*50,pick(r,['#2d6a4f','#40916c','#1b4332','#74c69d']),r()*3.1); }
      const owlAt=(x,y,k,C)=>{ g.save(); g.translate(x,y); g.scale(k,k);
        for(const d of [-1,1]) poly(g,C[2],[[d*330,-420],[d*330,-690],[d*90,-500]]);
        P(g,r,0,0,390,500,C); P(g,r,0,140,260,320,['#f1dcc0','#fff4e2','#c9a982']); for(let row=0;row<5;row++) for(let c=-3;c<4;c++){ const px=c*66+(row%2)*33,py=20+row*75; if(Math.abs(px)<220-row*12){ g.strokeStyle='#9c7650'; g.lineWidth=10; g.beginPath(); g.arc(px,py,26,.3,2.84); g.stroke(); } }
        P(g,r,-340,60,120,330,[C[2],C[0],'#2a1a12'],.18); P(g,r,340,60,120,330,[C[2],C[0],'#2a1a12'],-.18);
        for(const d of [-1,1]){ circ(g,d*165,-230,190,'#f6e3c8'); circ(g,d*165,-230,128,'#f4a621'); eye(g,d*165,-230,92,'#7a3b06'); }
        poly(g,'#ffb703',[[-55,-110],[55,-110],[0,20]]); poly(g,'#fb8500',[[-22,-70],[22,-70],[0,20]]);
        for(const d of [-1,1]) for(let t=-1;t<2;t++) ell(g,d*130+t*46,490,22,48,'#ffb703',t*.3); g.restore(); };
      owlAt(850,920,1.05,['#8a5a3c','#b98560','#54321f']); owlAt(1720,1100,.55,['#7d7f96','#b4b6cc','#4b4d63']);
      for(let i=0;i<60;i++){ const x=r()*W,y=900+r()*850; circ(g,x,y,22,'#fff3a033'); circ(g,x,y,7,'#fff7b8'); } },
    function penguins(g,r){ band(g,'#2a4d8f','#ffd1c1',0,1150); for(let i=0;i<5;i++) poly(g,['#7fffd422','#c39bff22'][i%2],[[i*520,0],[i*520+200,0],[i*520+520,700],[i*520+220,760]]);
      for(const [x,y,w] of [[350,500,520],[1250,650,430],[2100,420,560]]){ poly(g,'#cfe6f7',[[x-w,1200],[x,y],[x+w,1200]]); poly(g,'#9bc3e3',[[x,y],[x+w,1200],[x+w*.15,1200],[x+w*.3,y+300],[x,y+240]]); for(let i=0;i<70;i++){ const t=r(); line(g,x+(r()-.5)*w*t,y+t*(1200-y),x+(r()-.5)*w*t,y+t*(1200-y)+50,'#ffffffaa',7); } }
      water(g,r,1120,'#3f7fb5','#123a66',['#ffffff77','#ffd1c166','#9bc3e388']); for(let i=0;i<18;i++){ const x=r()*W,y=1160+r()*180; ell(g,x,y,50+r()*90,18+r()*20,'#eef8ff'); }
      band(g,'#ffffff','#b6d3ee',1420,380); dots(g,r,1400,0,1430,W,370,['#ffffff','#cfe2f5','#a9c8e8'],4,20);
      const peng=(x,y,k,hat)=>{ g.save(); g.translate(x,y); g.scale(k,k); ell(g,0,420,300,50,'#5f87b044');
        P(g,r,-300,60,80,230,['#233047','#44557a','#10182a'],.5); P(g,r,300,60,80,230,['#233047','#44557a','#10182a'],-.5);
        P(g,r,0,0,310,420,['#2b3a55','#52658c','#121a2c']); P(g,r,0,90,215,310,['#fbfdff','#ffffff','#cfdcec']);
        for(const d of [-1,1]){ ell(g,d*100,-190,120,135,'#fbfdff'); eye(g,d*95,-200,55); blush(g,d*180,-110,70); }
        poly(g,'#ff9f1c',[[-75,-130],[75,-130],[0,-40]]); poly(g,'#e76f00',[[-50,-105],[50,-105],[0,-40]]); ell(g,-120,415,110,45,'#ff9f1c'); ell(g,120,415,110,45,'#ff9f1c');
        if(hat){ poly(g,hat,[[-210,-340],[0,-640],[210,-340]]); line(g,-220,-340,220,-340,'#fff',70); circ(g,0,-650,70,'#fff'); line(g,-240,-20,240,-20,hat,80); line(g,150,-20,190,230,hat,75); for(let i=0;i<5;i++) line(g,-200+i*95,-45,-180+i*95,5,'#fff',18); } g.restore(); };
      peng(760,1150,1.05,'#e63946'); peng(1570,1190,.95,'#2a9d8f'); peng(1180,1440,.55,'#ffb703');
      for(let i=0;i<600;i++) circ(g,r()*W,r()*H,3+r()*9,'#ffffffcc'); },
    function koala(g,r){ band(g,'#cdeffd','#9fd8c0',0,H); bokeh(g,r,240,['#ffffff55','#5fb89a33','#ffe8a055']);
      line(g,1560,0,1500,1800,'#a98467',250); for(let i=0;i<130;i++){ const y=r()*H,x=1560-y*.033+(r()-.5)*200; line(g,x,y,x+(r()-.5)*40,y+60+r()*120,pick(r,['#8a6a50','#c9a98a','#6f543f']),9); } line(g,1500,500,300,260,'#a98467',80); line(g,1520,1300,2300,1050,'#a98467',90);
      for(let i=0;i<620;i++){ const z=r(), x=z<.4?r()*900:z<.7?1900+r()*500:r()*W, y=z<.7?r()*1100:r()*330; leaf(g,x,y,55+r()*55,pick(r,['#5b8c5a','#7fb285','#3e7c59','#a3c9a8','#d4a5a5']),r()*3.1); }
      meadow(g,r,1640,'#8ab17d','#4f772d',['#fff','#ffd166'],60);
      const G=['#9aa0ab','#c3c8d2','#676d7a'], Wt=['#f2f2f4','#ffffff','#c8c8d0'];
      P(g,r,1180,1330,350,400,G); P(g,r,1180,1380,200,280,Wt);
      for(const d of [-1,1]){ P(g,r,1180+d*440,560,240,240,G); P(g,r,1180+d*440,575,140,140,Wt); ell(g,1180+d*440,600,80,85,'#e8a0a8'); }
      P(g,r,1180,820,450,390,G); eye(g,975,780,60); eye(g,1385,780,60); ell(g,1180,900,100,150,'#2e2a2e'); ell(g,1145,830,34,55,'#ffffff55'); g.strokeStyle='#4a3a40'; g.lineWidth=13; g.beginPath(); g.arc(1180,1060,80,.5,2.64); g.stroke(); blush(g,890,930,100); blush(g,1470,930,100);
      P(g,r,1420,1230,260,100,G,-.25); P(g,r,1440,1520,240,110,G,.2); for(const [x,y] of [[1620,1170],[1610,1560]]) for(let k=0;k<3;k++) line(g,x+k*4,y-45+k*45,x+80,y-55+k*45,'#3a3438',20); P(g,r,850,1330,110,240,G,.3); },
    function bunny(g,r){ band(g,'#ffd6e8','#cfe8ff',0,1000); bokeh(g,r,170,['#ffffff66','#fff0a055','#ffb3d955'],900); ridge(g,r,1030,180,'#a8d5ba',230); ridge(g,r,1120,130,'#86c17c',180);
      for(let i=0;i<26;i++){ const x=r()*W,y=1000+r()*120; line(g,x,y+90,x,y,'#8a5a3b',18); for(let k=0;k<40;k++) circ(g,x+(r()-.5)*180,y-30+(r()-.5)*150,20+r()*22,pick(r,['#ffb3c6','#ff8fab','#fff0f3'])); }
      meadow(g,r,1150,'#9bd46a','#48873a',['#ff5d8f','#fff','#ffd60a','#b388ff','#8ecaff'],330);
      const C=['#f3e3d3','#fffaf3','#cdb29a'], Wt=['#fbfbfb','#ffffff','#d6d0cc'];
      for(const d of [-1,1]){ P(g,r,1200+d*230,430,135,390,C,d*.22); ell(g,1200+d*232,440,70,300,'#ffb7c5',d*.22); }
      P(g,r,1200,1400,380,340,C); P(g,r,1200,1460,220,230,Wt); P(g,r,1200,900,410,370,C); P(g,r,1070,1040,170,130,Wt); P(g,r,1330,1040,170,130,Wt);
      eye(g,1020,860,70,'#5a2d4a'); eye(g,1380,860,70,'#5a2d4a'); ell(g,1200,985,46,32,'#ff7b9c'); g.strokeStyle='#8a5560'; g.lineWidth=11; g.beginPath(); g.moveTo(1200,1015); g.lineTo(1200,1060); g.quadraticCurveTo(1150,1105,1115,1065); g.moveTo(1200,1060); g.quadraticCurveTo(1250,1105,1285,1065); g.stroke(); g.fillStyle='#fff'; g.fillRect(1172,1085,26,45); g.fillRect(1202,1085,26,45); whiskers(g,1200,1040,210,'#a08a80'); blush(g,930,1010,100); blush(g,1470,1010,100);
      poly(g,'#f77f00',[[1120,1290],[1300,1320],[1190,1660]]); for(let k=0;k<5;k++) line(g,1150+k*10,1340+k*55,1230-k*5,1352+k*55,'#c65d00',9); for(let k=-2;k<3;k++) leaf(g,1215+k*55,1235-Math.abs(k)*5,90,'#4f9a33',-1.57+k*.4); P(g,r,1070,1400,100,85,Wt); P(g,r,1340,1400,100,85,Wt); P(g,r,940,1690,170,85,Wt); P(g,r,1460,1690,170,85,Wt);
      flower(g,r,1520,620,85,'#ff5d8f'); for(let i=0;i<8;i++) butterfly(g,r()<.5?r()*700:1700+r()*700,200+r()*800,45+r()*40,pick(r,['#ff7b00','#8338ec','#3a86ff','#f72585'])); },
    function lion(g,r){ band(g,'#ff9e5e','#ffe2a8',0,1200); circ(g,450,520,230,'#fff1c4'); for(let i=0;i<8;i++) cloud(g,r,r()*W,100+r()*500,120,'rgba(255,170,130,.3)'); ridge(g,r,1150,200,'#c77b4a',260);
      for(const [x,s] of [[260,1],[2050,1.25],[1700,.6]]){ line(g,x,1300,x+20,1300-430*s,'#5a3a24',46*s); for(let k=0;k<130;k++) ell(g,x+(r()-.5)*640*s,1300-470*s+(r()-.5)*130*s,60*s,26*s,pick(r,['#5c7a32','#7a963f','#42601f'])); }
      band(g,'#e0a24a','#8a5a22',1250,550); for(let i=0;i<3000;i++){ const x=r()*W,y=1270+r()*540; line(g,x,y,x+(r()-.5)*40,y-30-r()*60,pick(r,['#f2c57c','#c98a32','#8a6a22','#ffd98e']),4+r()*4); }
      const Y=['#f0b24e','#ffd488','#b87a22'], C=['#fdebc8','#fff8e6','#d8bd8c'], M=['#b05a1c','#e08a34','#6e3008'];
      for(let i=0;i<34;i++){ const a=i/34*6.283; P(g,r,1200+Math.cos(a)*470,820+Math.sin(a)*450,190,90,M,a); }
      P(g,r,1200,1430,360,330,Y); P(g,r,1200,1500,200,220,C); P(g,r,1200,820,520,500,M);
      for(const d of [-1,1]){ P(g,r,1200+d*330,490,140,140,Y); ell(g,1200+d*330,505,72,72,'#c9785a'); }
      P(g,r,1200,860,400,370,Y); P(g,r,1090,1010,150,120,C); P(g,r,1310,1010,150,120,C); P(g,r,1200,1100,110,80,C); eye(g,1040,790,66,'#a86a10'); eye(g,1360,790,66,'#a86a10'); snout(g,1200,945,68,'#7a3b2a'); for(const d of [-1,1]) for(let k=0;k<6;k++) circ(g,1200+d*(90+(k%3)*42),1010+(k/3|0)*40,8,'#8a5a30'); whiskers(g,1200,1030,200,'#fff6dd');
      P(g,r,1010,1680,160,100,Y); P(g,r,1390,1680,160,100,Y); for(const x of [1010,1390]) for(const d of [-50,0,50]) line(g,x+d,1700,x+d,1750,'#8a5a22',11);
      line(g,1500,1550,1830,1430,'#e0a040',52); P(g,r,1860,1405,95,80,M); for(let i=0;i<6;i++) butterfly(g,(r()<.5?r()*520:1900+r()*500),200+r()*800,40+r()*30,pick(r,['#e63946','#4361ee','#2a9d8f'])); },
    function elephant(g,r){ band(g,'#aee2ff','#f3fbe0',0,1100); for(let i=0;i<7;i++) cloud(g,r,r()*W,100+r()*450,110,'rgba(255,255,255,.4)'); ridge(g,r,900,260,'#6fae7a',240);
      for(let i=0;i<300;i++){ const s=r()<.5, x=s?r()*560:1840+r()*560; leaf(g,x,r()*1400,90+r()*100,pick(r,['#1b7a46','#2d9d5c','#57b96b','#145c36']),r()*3.1); }
      water(g,r,1430,'#5bc0de','#1b6f93',['#ffffff99','#bfefff88','#14547055']);
      const G=['#98a8c4','#c2cee4','#66748f'], Pk='#f0a8b8';
      for(const d of [-1,1]){ P(g,r,1200+d*560,760,370,450,G,d*.2); ell(g,1200+d*570,770,240,320,Pk,d*.2); }
      P(g,r,1200,1340,400,330,G); for(const x of [960,1440]){ P(g,r,x,1600,150,170,G); for(const d of [-70,0,70]) ell(g,x+d,1730,38,28,'#eef0f6'); }
      P(g,r,1200,770,450,430,G); eye(g,1020,720,70,'#2a3a6a'); eye(g,1380,720,70,'#2a3a6a'); for(const d of [-1,1]){ g.strokeStyle='#45506a'; g.lineWidth=14; g.beginPath(); g.arc(1200+d*180,640,110,4.1,5.3); g.stroke(); } blush(g,940,880,110); blush(g,1460,880,110);
      const tr=[[1200,900],[1205,1050],[1230,1200],[1310,1310],[1440,1340],[1540,1260],[1575,1150]]; tr.forEach((p,i)=>{ if(i) line(g,tr[i-1][0],tr[i-1][1],p[0],p[1],'#8796b4',230-i*22); }); tr.forEach((p,i)=>{ if(i&&i<6) line(g,p[0]-70+i*8,p[1],p[0]+40-i*8,p[1]+14,'#66748f',9); }); ell(g,1578,1140,55,32,'#66748f',-.3);
      for(let i=0;i<170;i++){ const t=r(), x=1600+t*640+(r()-.5)*90*t, y=1125-t*(1-t)*950+t*t*320+(r()-.5)*80*t; ell(g,x,y,9+r()*12,14+r()*18,pick(r,['#7fd4f5','#bfeaff','#45b0e0'])); }
      for(let i=0;i<36;i++){ const x=r()<.5?r()*700:1750+r()*650; ell(g,x,1560+r()*220,80,28,'#3f9d4d'); if(r()<.5) flower(g,r,x,1550+r()*200,34,pick(r,['#ff8fab','#fff'])); }
      for(let i=0;i<8;i++) butterfly(g,r()*W,120+r()*400,40+r()*35,pick(r,['#ff7b00','#f72585','#8338ec'])); },
    function frog(g,r){ band(g,'#fff0c2','#7fd1c1',0,800); bokeh(g,r,180,['#ffffff66','#ffd16655','#52b78833'],800);
      for(let i=0;i<90;i++){ const x=r()*W,y=300+r()*500; line(g,x,850,x+(r()-.5)*120,y,'#4f772d',12+r()*12); if(r()<.5) ell(g,x,y+20,24,80,'#8a5a2b'); else leaf(g,x,y+100,110,'#6a994e',-1.3+(r()-.5)); }
      water(g,r,800,'#3fb6a8','#0f4c5c',['#ffffff77','#9ff0d866','#0b394655','#ffd16655']);
      const pad=(x,y,a,c)=>{ g.fillStyle=c; g.beginPath(); g.moveTo(x,y); g.ellipse(x,y,a,a*.38,0,.35,6.0); g.fill(); for(let i=0;i<9;i++) line(g,x,y,x+Math.cos(.5+i*.65)*a*.9,y+Math.sin(.5+i*.65)*a*.33,'#ffffff33',6); };
      for(let i=0;i<22;i++) pad(r()*W,880+r()*850,90+r()*150,pick(r,['#40916c','#52b788','#2d6a4f','#74c69d'])); pad(1200,1500,720,'#57b45c');
      const G=['#6cc24a','#a6e36e','#3b8a2a'], Y=['#e8f79a','#fbffd0','#b8d45a'];
      for(const d of [-1,1]){ P(g,r,1200+d*470,1300,230,150,G,d*-.6); for(const t of [-1,0,1]){ line(g,1200+d*520,1400,1200+d*700+t*60,1480+t*45,'#5aad3c',45); circ(g,1200+d*700+t*60,1480+t*45,34,'#8fd65c'); } }
      P(g,r,1200,1150,450,390,G); P(g,r,1200,1260,290,260,Y);
      for(const d of [-1,1]){ P(g,r,1200+d*260,690,220,220,G); circ(g,1200+d*260,690,150,'#fff'); eye(g,1200+d*245,700,100,'#7a5a06'); }
      g.strokeStyle='#245c1a'; g.lineWidth=24; g.lineCap='round'; g.beginPath(); g.moveTo(920,990); g.quadraticCurveTo(1200,1190,1480,990); g.stroke(); blush(g,890,1010,110); blush(g,1510,1010,110); circ(g,1150,900,13,'#2f6f22'); circ(g,1250,900,13,'#2f6f22');
      for(const d of [-1,1]) for(const t of [-1,0,1]){ line(g,1200+d*190,1330,1200+d*220+t*75,1540,'#5aad3c',48); circ(g,1200+d*220+t*75,1545,36,'#8fd65c'); }
      poly(g,'#ffd60a',[[1060,520],[1060,330],[1130,430],[1200,290],[1270,430],[1340,330],[1340,520]]); for(const x of [1060,1200,1340]) circ(g,x,x===1200?285:325,26,'#ff5d8f');
      for(const [x,y,s] of [[380,1450,110],[2000,1550,130],[1980,1000,80],[330,1000,70]]){ for(let i=0;i<9;i++) ell(g,x+Math.cos(i*.7)*s*.5,y+Math.sin(i*.7)*s*.28,s*.65,s*.24,i%2?'#ff8fab':'#ffc2d4',i*.7); circ(g,x,y,s*.3,'#ffd60a'); }
      for(let i=0;i<9;i++) butterfly(g,(r()<.5?r()*520:1900+r()*500),150+r()*500,35+r()*35,pick(r,['#3a86ff','#f72585','#fb5607'])); }
  );
})();

'use strict';
/* Prave fotografije v trgovini. Nova vrstica: ime datoteke v photos/, zbirka (animals, nature, places),
   privzeto število koščkov, slovensko in angleško ime. Datoteki pripravi tools/dodaj_fotografijo.py.    off:true = ni v ponudbi, pokaže se le, če je že začeta. */
// Naslov slike: navadna datoteka ali odklenjena iz zasebno/.
RP.url=async n=>RP.vault?.files[n]?RP.vault.blob(n):`photos/${n}.webp`;
RP.PHOTOS=[
  {file:"kava", theme:"animals", n:100, sl:"Zajčki na kavi", en:"Rabbits having coffee"},
  {file:"peka", theme:"animals", n:200, sl:"Zajčki pečejo piškote", en:"Rabbits baking cookies"},
  {file:"jagoda", theme:"animals", n:50, sl:"Prašiček z jagodo", en:"Guinea pig with a strawberry"},
  {file:"katamaran", theme:"nature", n:200, a:2816/1265, sl:"Katamaran v zalivu", en:"Catamaran in the bay"},
  {file:"muckolesa", fy:.75, theme:"animals", n:100, a:2048/2564, sl:"Muc in kolesa", en:"A cat and the bikes"},
  {file:"turkiz", theme:"nature", n:200, a:2816/1265, sl:"Turkizna voda", en:"Turquoise water"},
  {file:"kanalcek", theme:"nature", n:100, a:2048/2864, sl:"Kamniti kanal", en:"The stone canal"},
  {file:"zahod", fy:.6, theme:"nature", n:100, a:2048/2864, sl:"Sončni zahod", en:"Sunset"},
  {file:"bori", theme:"nature", n:300, a:2816/1265, sl:"Morje med bori", en:"The sea through the pines"},
  {file:"griva", theme:"animals", n:50, sl:"Konj z grivo", en:"Horse with a wild mane"},
  {file:"psa", theme:"animals", n:200, sl:"Igra v vodi", en:"Playing in the water"},
  {file:"konjicek", a:2700/3600, fy:.3, theme:"animals", n:100, sl:"Prijazni konj", en:"Friendly horse"},
  {file:"jelen", a:2200/2933, fy:.4, theme:"animals", n:100, sl:"Jelen na travi", en:"Deer in the grass"},
  {file:"slon", theme:"animals", n:200, sl:"Dobri slon", en:"Gentle elephant"},
  {file:"mroza", theme:"animals", n:200, sl:"Mroži na plaži", en:"Walruses on the beach"},
  {file:"medved", theme:"animals", n:300, sl:"Beli medved", en:"Polar bear"},
  {file:"veverica", theme:"animals", n:50, sl:"Veverica", en:"Squirrel"},
  {file:"leopard", theme:"animals", n:300, sl:"Leopard na drevesu", en:"Leopard in a tree"},
  {file:"antilopa", theme:"animals", n:200, sl:"Antilopa v diru", en:"Antelope on the run"},
  {file:"listi", theme:"nature", n:50, sl:"Jesenski listi", en:"Autumn leaves"},
  {file:"sopek", theme:"nature", n:50, sl:"Šopek potonik", en:"A bunch of peonies"},
  {file:"koca", theme:"nature", n:200, sl:"Kočica v snegu", en:"Cabin in the snow"},
  {file:"travnik", a:1869/2492, fy:.6, theme:"nature", n:100, sl:"Cvetoči travnik", en:"Flower meadow"},
  {file:"mavrica", theme:"nature", n:100, sl:"Slap z mavrico", en:"Waterfall with a rainbow"},
  {file:"obala", theme:"nature", n:200, sl:"Zlata obala", en:"Golden coast"},
  {file:"pomol", theme:"nature", n:200, sl:"Pomol na jezeru", en:"Jetty on the lake"},
  {file:"vrh", theme:"nature", n:200, sl:"Gora ob zori", en:"Mountain at dawn"},
  {file:"buca", theme:"nature", n:100, sl:"Bučka na odeji", en:"Little pumpkin on a blanket"},
  {file:"zora", theme:"nature", n:200, sl:"Sonce med drevesi", en:"Sun through the trees"},
  {file:"gorskapot", theme:"nature", n:500, sl:"Pot v gore", en:"Path to the mountains"},
  {file:"fjord", theme:"nature", n:500, sl:"Modri fjord", en:"Blue fjord"},
  {file:"grici", theme:"nature", n:500, sl:"Zeleni griči", en:"Green hills"},
  {file:"borovnice", theme:"nature", n:300, sl:"Borovnice", en:"Blueberries"},
  {file:"mucek", theme:"animals", n:25, sl:"Speči mucek", en:"Sleeping kitten"},
  {file:"spanjel", theme:"animals", n:50, sl:"Španjel v parku", en:"Spaniel in the park"},
  {file:"mops", theme:"animals", n:25, sl:"Mops v odejici", en:"Pug in a blanket"},
  {file:"kuza", theme:"animals", n:25, sl:"Nasmejan kuža", en:"Smiling dog"},
  {file:"lisica", theme:"animals", n:100, sl:"Lisica", en:"Fox"},
  {file:"konji", theme:"animals", n:100, sl:"Konji na paši", en:"Horses at pasture"},
  {file:"macek", theme:"animals", n:50, sl:"Leni maček", en:"Lazy cat"},
  {file:"zelva", theme:"animals", n:200, sl:"Morska želva", en:"Sea turtle"},
  {file:"papiga", theme:"animals", n:100, sl:"Papiga ara", en:"Macaw"},
  {file:"lev", theme:"animals", n:200, sl:"Lev", en:"Lion"},
  {file:"tiger", theme:"animals", n:300, sl:"Tiger", en:"Tiger"},
  {file:"tjulenj", theme:"animals", n:200, sl:"Tjulenj na skalah", en:"Seal on the rocks"},
  {file:"marjetice", theme:"nature", n:50, sl:"Marjetice", en:"Daisies"},
  {file:"javor", theme:"nature", n:200, sl:"Jesenski javor", en:"Autumn maple"},
  {file:"cesnja", theme:"nature", n:100, sl:"Cvetoča češnja", en:"Cherry blossom"},
  {file:"slap", theme:"nature", n:300, sl:"Slap v gozdu", en:"Forest waterfall"},
  {file:"islandija", theme:"nature", n:500, sl:"Slapovi in gora", en:"Waterfalls and mountain"},
  {file:"dolina", theme:"nature", n:500, sl:"Gorska dolina", en:"Mountain valley"},
  {file:"gore", theme:"nature", n:1000, sl:"Široke gore", en:"Wide mountains"},
  {file:"jezero", theme:"nature", n:200, sl:"Rdeči kanu", en:"Red canoe"},
  {file:"tukan", theme:"animals", n:50, sl:"Tukan", en:"Toucan"},
  {file:"meduza", off:true, theme:"animals", n:100, sl:"Oranžna meduza", en:"Orange jellyfish"},
  {file:"gepard", off:true, theme:"animals", n:300, sl:"Gepard", en:"Cheetah"},
  {file:"skorec", off:true, theme:"animals", n:100, sl:"Škorec", en:"Starling"},
  {file:"cvet", theme:"nature", n:100, sl:"Rumeni cvet", en:"Yellow flower"},
  {file:"balon", theme:"nature", n:50, sl:"Balon nad jezerom", en:"Balloon over a lake"},
  {file:"jagode", theme:"nature", n:200, sl:"Jagode", en:"Strawberries"},
  {file:"marelice", off:true, theme:"places", n:100, sl:"Marelice", en:"Apricots"},
  {file:"okvirji", off:true, theme:"places", n:300, sl:"Pisani okvirji", en:"Colourful frames"},
  {file:"avto", off:true, theme:"places", n:300, sl:"Rumeni avto", en:"Yellow car"},
  {file:"grad", off:true, theme:"places", n:500, sl:"Grad na hribu", en:"Castle on a hill"},
  {file:"kanal", off:true, theme:"places", n:1000, sl:"Večer ob kanalu", en:"Evening by the canal"}
];

'use strict';
/* Zaklenjena kotička: zajček (mama) in slonček (mami). V javni različici so slike zašifrirane (zasebno/*.bin), ključ pa po
   pravilni kodi vrne strežnik (puzzle_corner_open). V zasebnem predogledu se koda preveri na napravi. */
RP.CORNERS = { mama:{ico:'zajcek'}, mati:{ico:'sloncek'} };
RP.vault = (() => {
  const API='https://aruqrtbptaypfivhpoxe.supabase.co/rest/v1/rpc/puzzle_corner_open', KEY='sb_publishable_QbsHqY8PkpiXXwkLOk9oWg_0AsbT1Gp', ls=(k,v)=>{ try{ return v===undefined?localStorage.getItem(k):v===null?localStorage.removeItem(k):localStorage.setItem(k,v); }catch(e){ return null; } }, keys={}, files={};
  let bad=0, until=0;
  const hex=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  async function open(key,path){ const r=await fetch(path); if(!r.ok) throw Error('net'); const b=await r.arrayBuffer(); return crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12)); }
  async function load(c,k64){
    const key=await crypto.subtle.importKey('raw',Uint8Array.from(atob(k64),x=>x.charCodeAt(0)),'AES-GCM',false,['decrypt']), m=JSON.parse(new TextDecoder().decode(await open(key,`zasebno/${c}.bin`)));
    keys[c]=1; for(const n in m.files) files[n]={key,path:'zasebno/'+m.files[n]}; return m.pics.map(p=>Object.assign(p,{corner:c,theme:c}));
  }
  // Answers 'ok', 'bad', 'wait' (too many tries) or 'net'.
  async function enter(c,code,add){
    if(RP.PRIVATE){ if(Date.now()<until) return 'wait'; if(await hex(`raxpuzzle:${c}:${code}`)===RP.CORNERS[c].h){ bad=0; ls('rp-key-'+c,'1'); return 'ok'; } if(++bad>=5){ bad=0; until=Date.now()+30000; return 'wait'; } return 'bad'; }
    try{ const r=await fetch(API,{method:'POST',headers:{apikey:KEY,'content-type':'application/json'},body:JSON.stringify({p_corner:c,p_code:code})}); if(!r.ok) return 'net'; const d=await r.json(); if(d.status!=='ok') return d.status==='wait'?'wait':'bad'; await add(await load(c,d.key)); ls('rp-key-'+c,d.key); return 'ok'; }catch(e){ return 'net'; }
  }
  return { enter, files, has:c=>!!ls('rp-key-'+c), lock:c=>ls('rp-key-'+c,null),
    async ready(c,add){ const k=ls('rp-key-'+c); if(!k) return false; if(RP.PRIVATE||keys[c]) return true; try{ await add(await load(c,k)); return true; }catch(e){ if(e.message!=='net'&&e.name==='OperationError') ls('rp-key-'+c,null); return false; } },
    async blob(n){ const f=files[n]; return f.url=f.url||URL.createObjectURL(new Blob([await open(f.key,f.path)],{type:'image/webp'})); } };
})();

RP.corner = (() => {
  const $=id=>document.getElementById(id), t=(k,v)=>RP.i18n.t(k,v), made=new Map(), load=src=>new Promise((ok,no)=>{ const m=new Image(); m.onload=()=>ok(m); m.onerror=no; m.src=src; });
  let ui, who='mama', now=null, token=0, big=false;
  // The whole picture laid out from exactly the pieces the game will use: same count, same cut.
  async function solved(it,width){
    const c=ui.cutOf(it), key=[it.id,width,c.n,c.seed,c.cut].join(); if(made.has(key)) return made.get(key);
    const job=(async()=>{ const m=await load(await RP.url(it.file)), src=ui.el('canvas'); src.width=Math.min(width,m.width); src.height=Math.round(src.width*m.height/m.width); const s=src.getContext('2d'); s.imageSmoothingQuality='high'; s.drawImage(m,0,0,src.width,src.height);
      await new Promise(r=>setTimeout(r,30)); const P=RP.pieces.build(src,c.n,c.seed,c.cut), g=s; g.clearRect(0,0,src.width,src.height); g.fillStyle='#2a1a1e'; g.fillRect(0,0,src.width,src.height);
      for(const p of P.pieces) P.put(g,p,p.col*P.pw-P.m,p.row*P.ph-P.m,P.sw/P.res,P.sh/P.res,1/P.res); src.dataset.n=P.pieces.length; return src; })();
    job.catch(()=>made.delete(key)); for(const k of made.keys()) if(k.startsWith(it.id+',')&&(k.split(',')[1]>2100)===(width>2100)) made.delete(k); made.set(key,job); return job;
  }
  function draw(){
    const box=$('cornerList'); if(!box||$('corner').classList.contains('hidden')) return; const me=++token, wait=[];
    $('cornerTitle').textContent=t(who+'H'); $('cornerIco').innerHTML=`<img src="photos/i-${RP.CORNERS[who].ico}.webp" alt="">`; box.textContent='';
    for(const it of ui.items().filter(i=>i.name.corner===who)){
      const row=ui.el('article',(it.name.a||1.3)<1?'gift tallpic':'gift'), pic=ui.el('button','giftpic'), c=ui.el('canvas'), say=ui.el('div','gifttext'), p=ui.state(it), go=ui.el('button','btn primary big'), other=ui.el('button','btn'), count=ui.el('p','giftn'), see=ui.el('span','see');
      pic.type='button'; pic.style.aspectRatio=it.name.a||4/3; see.append(ui.el('span','',t('seePieces'))); RP.icons.set(see,'magnify'); pic.append(c,see); pic.setAttribute('aria-label',`${it.name[RP.i18n.lang]}: ${t('seePieces')}`); pic.onclick=()=>look(it,pic);
      count.append(ui.el('b','',String(ui.count(it))),' '+t('pcs')); say.append(ui.el('h2','',it.name[RP.i18n.lang]),ui.el('p','',it.name['t'+RP.i18n.lang]),count);
      if(p!==null){ const m=ui.el('div','meter'), i=ui.el('i'); i.style.width=p+'%'; m.append(i); say.append(m,ui.el('p','',t('progress',{p}))); }
      label(go,it); go.onclick=()=>open(it); other.append(ui.el('span','',t('otherSize'))); RP.icons.set(other,'large'); other.onclick=()=>ui.choose(it); say.append(go,other); row.append(pic,say); box.append(row); wait.push([it,c]);
    }
    (async()=>{ for(const [it,c] of wait){ try{ const s=await solved(it,Math.min(2000,Math.round(c.clientWidth*Math.max(2,devicePixelRatio||1)))); if(me!==token) return; c.width=s.width; c.height=s.height; c.getContext('2d').drawImage(s,0,0); c.dataset.n=s.dataset.n; c.classList.add('ready'); }catch(e){} } })();
  }
  function label(b,it){ const p=ui.state(it); b.textContent=''; b.append(ui.el('span','',t(p===null?'mamaGo':p===100?'toStudio':'cont'))); RP.icons.set(b,p===null?'box':p===100?'frame':'play'); }
  const open=it=>{ shut(); ui.state(it)===null?ui.fresh(it):ui.open(it); };

  /* ---------- the code ---------- */
  const btn=c=>$(c==='mama'?'toMama':'toMati'), marks=()=>{ for(const c in RP.CORNERS) btn(c)?.classList.toggle('locked',!RP.vault.has(c)); };
  function enter(c){ who=c; ui.show('corner'); draw(); $('corner').scrollTop=0; }
  let want='mama', typed='', busy=false;
  function ask(c){ want=c; typed=''; $('pinIco').innerHTML=`<img src="photos/i-${RP.CORNERS[c].ico}.webp" alt="">`; $('pinT').textContent=t('lockedBtn'); $('pinMsg').textContent=t('pinP'); dots(); $('pin').showModal(); }
  const dots=()=>{ [...$('pinDots').children].forEach((d,i)=>d.classList.toggle('on',i<typed.length)); };
  async function digit(d){
    if(busy) return; if(d==='<'){ typed=typed.slice(0,-1); return dots(); } if(typed.length>=4) return; typed+=d; dots(); if(typed.length<4) return;
    busy=true; const r=await RP.vault.enter(want,typed,ui.add); busy=false; typed='';
    if(r==='ok'){ RP.audio.snap(true); $('pin').close(); marks(); enter(want); return; }
    $('pinMsg').textContent=t(r==='wait'?(RP.PRIVATE?'pinWait':'pinHour'):r==='net'?'pinNet':'pinBad'); $('pinDots').classList.remove('shake'); void $('pinDots').offsetWidth; $('pinDots').classList.add('shake'); setTimeout(dots,350);
  }
  function pad(){ for(const k of ['1','2','3','4','5','6','7','8','9','','0','<']){ const b=ui.el(k?'button':'span',k==='<'?'del':''); if(k){ b.type='button'; b.textContent=k==='<'?'':k; if(k==='<'){ RP.icons.set(b,'back'); b.setAttribute('aria-label',t('pinDel')); } b.onclick=()=>digit(k); } $('pinPad').append(b); }
    $('pin').addEventListener('keydown',e=>{ if(/^\d$/.test(e.key)) digit(e.key); else if(e.key==='Backspace') digit('<'); }); }

  /* ---------- large view: blurred at first, clears in two seconds ---------- */
  async function look(it,pic){
    now=it; big=false; const d=$('look'), c=$('lookCv'), a=it.name.a||4/3, small=pic.querySelector('canvas'); size(); $('lookName').textContent=it.name[RP.i18n.lang]; $('lookN').textContent=`${ui.count(it)} ${t('pcs')}`; label($('lookGo'),it); RP.icons.set($('lookBig'),'plus');
    c.className='blur'; c.width=600; c.height=Math.round(600/a); if(small.width) c.getContext('2d').drawImage(small,0,0,c.width,c.height); c.dataset.n='';
    if(!d.open) d.showModal(); if(!RP.calm) c.animate([{transform:`scale(${pic.clientWidth/Math.max(1,c.clientWidth)})`,opacity:.3},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,.9,.3,1)'});
    try{ const [s]=await Promise.all([solved(it,RP.small?2200:3000),new Promise(r=>setTimeout(r,RP.calm?0:420))]); if(now!==it||!d.open) return; c.width=s.width; c.height=s.height; c.getContext('2d').drawImage(s,0,0); c.dataset.n=s.dataset.n; }catch(e){}
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ if(now===it) c.className='clear'; }));
  }
  function size(){ if(!now) return; const v=$('lookView'), a=now.name.a||4/3, w=innerWidth-(innerWidth<700?16:80), h=innerHeight-(innerWidth<700?250:190), fit=Math.min(w,h*a), W=big?Math.max(fit*2.4,now.name.a?1500:1300):fit; $('lookCv').style.width=W+'px'; $('lookCv').style.height=W/a+'px'; v.classList.toggle('big',big); }
  function zoom(x,y){ const v=$('lookView'); big=!big; size(); RP.icons.set($('lookBig'),big?'minus':'plus'); $('lookBig').setAttribute('aria-label',t(big?'zoomOut':'zoomIn')); if(big){ v.scrollLeft=(v.scrollWidth-v.clientWidth)*x; v.scrollTop=(v.scrollHeight-v.clientHeight)*y; } }
  function shut(){ now=null; if($('look').open) $('look').close(); }
  return { draw, _solved:(it,w)=>solved(it,w),
    init(tools){ ui=tools; for(const c in RP.CORNERS){ const b=btn(c); if(b) b.onclick=async()=>{ if(await RP.vault.ready(c,ui.add)) enter(c); else ask(c); }; } marks(); pad();
      $('cornerLock').onclick=()=>{ RP.vault.lock(who); marks(); ui.home(); };
      $('cornerBack').onclick=ui.home; $('lookGo').onclick=()=>open(now); $('lookBig').onclick=()=>zoom(.5,.4); $('look').querySelector('.close').onclick=shut; $('look').addEventListener('close',()=>{ now=null; }); addEventListener('resize',size);
      let at=null; const v=$('lookView'); v.addEventListener('pointerdown',e=>{ at=[e.clientX,e.clientY,v.scrollLeft,v.scrollTop,false]; if(e.pointerType==='mouse'&&big) v.setPointerCapture(e.pointerId); });
      v.addEventListener('pointermove',e=>{ if(!at||e.pointerType!=='mouse'||!big) return; const dx=e.clientX-at[0], dy=e.clientY-at[1]; if(Math.hypot(dx,dy)>5) at[4]=true; v.scrollLeft=at[2]-dx; v.scrollTop=at[3]-dy; });
      v.addEventListener('pointerup',e=>{ if(at&&!at[4]&&Math.hypot(e.clientX-at[0],e.clientY-at[1])<8){ const r=$('lookCv').getBoundingClientRect(); zoom(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))); } at=null; }); v.addEventListener('pointercancel',()=>{ at=null; }); }
  };
})();

'use strict';
/* Pictures: Microsoft Fluent Emoji (flat), MIT licence. Chess shapes: Material Design Icons, Apache 2.0. */
RP.PICS={"owl":"<g fill=\"none\"><path fill=\"#6d4534\" d=\"M26.714 2a4.8 4.8 0 0 1-1.146 3.122A6.12 6.12 0 0 1 27 9.062c0 1.528-.307 2.727-.86 3.666c.554 1.314.86 2.757.86 4.272a11 11 0 0 1-5.933 9.766l.12 1.234l-5.228.53l-5.15-.53l.123-1.235A11 11 0 0 1 5 17c0-1.546.319-3.017.894-4.351c-.524-.927-.814-2.102-.814-3.588c0-1.5.543-2.877 1.432-3.939A4.8 4.8 0 0 1 5.366 2h5.649c1.077 0 1.987.357 2.768 1h4.504c.78-.643 1.634-1 2.71-1z\"/><path fill=\"#ffdea7\" d=\"M7.84 14.596C9.78 15.74 12.573 16 15.67 16h.74c3.061 0 5.828-.253 7.765-1.366c.295.858.455 1.779.455 2.736C24.63 22.064 20.77 28 16 28s-8.63-5.936-8.63-10.63c0-.97.165-1.904.47-2.774\"/><path fill=\"#ff822d\" d=\"M14.545 13h2.99a1.5 1.5 0 0 0-1.49-1.5c-.827 0-1.5.673-1.5 1.5M16 28c1.83 0 3.556-.447 5.074-1.238c.47.737.783 1.582.895 2.49c.05.41-.29.748-.704.748h-10.53c-.414 0-.755-.337-.704-.748a6 6 0 0 1 .897-2.488A10.95 10.95 0 0 0 16 28\"/><path fill=\"#1c1c1c\" d=\"M14 9a4 4 0 1 1-8 0a4 4 0 0 1 8 0m12 0a4 4 0 1 1-8 0a4 4 0 0 1 8 0\"/><path fill=\"#fcd53f\" d=\"M13.748 9.514a3.305 3.305 0 1 1-6.61 0a3.305 3.305 0 0 1 6.61 0m11.093 0a3.305 3.305 0 1 1-6.61 0a3.305 3.305 0 0 1 6.61 0\"/><path fill=\"#533566\" d=\"M12.479 9.514a2.035 2.035 0 1 1-4.071 0a2.035 2.035 0 0 1 4.07 0m11.094 0a2.035 2.035 0 1 1-4.07 0a2.035 2.035 0 0 1 4.07 0\"/><\/g>",
"fox":"<g fill=\"none\"><path fill=\"#ff822d\" d=\"M17.558 5.98A12 12 0 0 0 16.86 8h-2.58c-.17-.69-.41-1.386-.715-2.057l-3.534-.92l-3.466.913a10.9 10.9 0 0 0-.985 4.484v7.77c0 .45-.36.81-.81.81H2.63c-.41 0-.71.4-.6.8q.174.616.402 1.209l13.153 4.846l13.144-4.847q.227-.592.401-1.208c.11-.4-.19-.8-.61-.8h-2.14c-.45 0-.81-.36-.81-.81v-7.77a10.9 10.9 0 0 0-.962-4.428l-3.567-.969z\"/><path fill=\"#ff6723\" d=\"M10.19 3.98a8.64 8.64 0 0 1 2.64 4.4a10 10 0 0 0-5.76 4.36V10.4c0-2.47 1.06-4.79 2.87-6.42c.07-.06.18-.06.25 0m13.88 6.44v2.31a10 10 0 0 0-5.77-4.35a8.6 8.6 0 0 1 2.63-4.39c.07-.06.18-.06.25 0a8.57 8.57 0 0 1 2.89 6.43\"/><path fill=\"#ffdea7\" d=\"M28.73 20.99h-6.46c-1.75 0-3.46.55-4.88 1.57l-1.81 1.29l-1.81-1.29a8.37 8.37 0 0 0-4.88-1.57H2.42C4.43 26.26 9.53 30 15.5 30h.14c5.98-.01 11.08-3.75 13.09-9.01\"/><path fill=\"#212121\" d=\"M13.58 5.95c-.65-1.43-1.6-2.75-2.79-3.71c-.2-.16-.45-.24-.7-.24s-.5.08-.7.24c-1.21.97-2.18 2.26-2.83 3.71zm8.18-3.71c-.2-.16-.45-.24-.7-.24s-.5.08-.7.24c-1.2.97-2.16 2.31-2.81 3.76h7.07c-.66-1.47-1.63-2.78-2.86-3.76M11 18a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0zm7 0a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0zm-2.42 7.63c.54.82 1.48 1.37 2.54 1.37c.27 0 .49-.22.49-.5s-.22-.5-.5-.5c-1.12 0-2.04-.91-2.04-2.04a.5.5 0 0 0-.052-.226a1 1 0 0 0 .172-.134l1.13-1.13a.865.865 0 0 0-.61-1.48h-2.26c-.78 0-1.17.93-.62 1.48l1.13 1.13q.076.075.165.13a.5.5 0 0 0-.055.23c0 1.12-.91 2.04-2.04 2.04c-.28 0-.5.22-.5.5s.22.5.5.5c1.06 0 2-.55 2.55-1.37\"/><\/g>",
"panda":"<g fill=\"none\"><path fill=\"#433b6b\" d=\"M3.463 12.795a4.5 4.5 0 1 1 6.64-6.027A14.4 14.4 0 0 1 16.029 5.5c2.11 0 4.116.453 5.925 1.267a4.5 4.5 0 1 1 6.642 6.027a14.56 14.56 0 0 1 1.933 7.276c0 4.049-1.65 6.7-4.345 8.308c-2.651 1.581-6.261 2.122-10.155 2.122s-7.504-.54-10.155-2.122c-2.695-1.608-4.345-4.26-4.345-8.308c0-2.649.704-5.134 1.935-7.275\"/><path fill=\"#f4f4f4\" d=\"M2.528 20.07c0-7.495 6.048-13.57 13.5-13.57s13.5 6.066 13.5 13.57c0 3.721-1.485 6.034-3.858 7.45c-2.416 1.44-5.806 1.98-9.642 1.98s-7.226-.54-9.643-1.98c-2.372-1.416-3.857-3.729-3.857-7.45\"/><path fill=\"#635994\" d=\"M7.825 18.937a3.64 3.64 0 0 0 5.14 0a3.64 3.64 0 0 0 0-5.14c-1.418-1.418-3.086-.781-4.504.636s-2.054 3.086-.636 4.504m16.405 0c1.418-1.418.782-3.086-.636-4.504c-1.417-1.417-3.085-2.054-4.503-.636a3.64 3.64 0 0 0 0 5.14a3.64 3.64 0 0 0 5.14 0\"/><path fill=\"#1c1c1c\" d=\"M11.028 16a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0zm8 0a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0zm-3.475 4.82l-1.013-.834a.714.714 0 0 1 .453-1.264h2.074a.713.713 0 0 1 .453 1.264l-1.014.833a.75.75 0 0 1-.953 0M16.028 22a.5.5 0 0 1 .487.389c.085.337.196.745.427 1.073c.213.302.527.538 1.086.538c.654 0 1-.534 1-1a.5.5 0 1 1 1 0c0 .868-.655 2-2 2c-.925 0-1.528-.43-1.903-.962a3 3 0 0 1-.097-.148q-.045.076-.097.148c-.375.532-.978.962-1.903.962c-1.346 0-2-1.132-2-2a.5.5 0 1 1 1 0c0 .466.345 1 1 1c.559 0 .873-.236 1.085-.538c.231-.328.343-.736.427-1.073a.5.5 0 0 1 .312-.357a.5.5 0 0 1 .176-.032\"/><\/g>",
"koala":"<g fill=\"none\"><path fill=\"#9b9b9b\" d=\"M5.657 15.341C3.498 14.283 2 12.061 2 9.5C2 5.93 4.93 3 8.5 3a6.49 6.49 0 0 1 4.984 2.339A9.5 9.5 0 0 1 16.01 5c.87 0 1.711.116 2.51.334A6.5 6.5 0 0 1 23.5 3C27.08 3 30 5.93 30 9.5a6.51 6.51 0 0 1-3.647 5.838l1.009 2.88A6.65 6.65 0 0 1 28 21.095C28 24.907 24.87 28 21.013 28H10.857v-.01C7.06 27.921 4 24.868 4 21.095c0-1.054.25-2.039.668-2.925z\"/><path fill=\"#636363\" d=\"M6.102 14.069A5 5 0 0 1 4 10c0-2.746 2.244-5 5-5c1.078 0 2.08.346 2.9.932a9.4 9.4 0 0 0-4.72 5.146l-.02-.03zm19.803-.009A5 5 0 0 0 28 10c0-2.756-2.254-5-5-5a4.97 4.97 0 0 0-2.892.926a9.4 9.4 0 0 1 4.732 5.152l.01-.03z\"/><path fill=\"#1c1c1c\" d=\"M9 16.969a1 1 0 0 1 2 0v1a1 1 0 0 1-2 0zm12 0a1 1 0 0 1 2 0v1a1 1 0 0 1-2 0zM16 16a4 4 0 0 0-4 4v2a4 4 0 0 0 8 0v-2a4 4 0 0 0-4-4\"/><\/g>",
"penguin":"<g fill=\"none\"><path fill=\"#533566\" d=\"M16.09 2.355c4.035 0 7.818 3.7 8.154 7.356c.033.358.214 1.199.448 2.273l.044.048c1.453 1.6 6.663 8.713 4.685 10.69c-.654.654-2.07.235-3.646-.619c-.28 1.173-.784 2.3-1.467 3.318L24 29s-5.988 1.075-8.16 1.044C13.76 30.014 8 29 8 29l-.362-3.58a10.3 10.3 0 0 1-1.442-3.3c-1.565.842-2.968 1.252-3.617.603C.653 20.796 5.544 14 7.143 12.168l.228-1.078c.138-.65.243-1.14.284-1.379c.644-3.74 3.923-7.356 8.434-7.356\"/><path fill=\"#fff\" d=\"M21.45 14.14c.589-.939.922-2.154.922-3.675c0-3.028-3.016-5.92-5.12-5.92c-.28 0-.378.302-.485.633c-.13.399-.272.839-.763.839c-.501 0-.666-.46-.811-.865c-.115-.32-.218-.608-.466-.608c-2.09 0-5.161 2.82-5.161 5.921c0 1.547.339 2.755.92 3.677a7.9 7.9 0 0 0-2.616 5.873c0 4.408 3.626 7.982 8.099 7.982s8.099-3.574 8.099-7.982a7.9 7.9 0 0 0-2.619-5.876\"/><path fill=\"#ff822d\" d=\"M13 13.016h6.017A3.027 3.027 0 0 0 16.005 10A3.01 3.01 0 0 0 13 13.016m-6.596 16.58a9.56 9.56 0 0 1 1.201-4.225c1.774 2.71 4.79 4.623 8.235 4.673c3.54.05 6.66-1.91 8.487-4.652a9.56 9.56 0 0 1 1.19 4.204a.433.433 0 0 1-.44.449H6.844a.433.433 0 0 1-.439-.449\"/><path fill=\"#1c1c1c\" d=\"M14 8.194c0 .278.222.5.5.5s.5-.222.5-.5V7.5c0-.278-.222-.5-.5-.5s-.5.222-.5.5zm3 0c0 .278.222.5.5.5s.5-.222.5-.5V7.5c0-.278-.222-.5-.5-.5s-.5.222-.5.5z\"/><\/g>",
"rabbit":"<g fill=\"none\"><path fill=\"#cdc4d6\" d=\"M27.45 21.89c0-.45-.04-.9-.12-1.33c-.26-1.73-1.05-4.82-3.49-7.32c-.55-.57-1.13-1.04-1.72-1.43l1.22-6.61c.3-1.66-.98-3.2-2.67-3.2c-1.5 0-2.71 1.21-2.71 2.71v5.4c-1.32-.26-2.23-.22-2.23-.22s-.7-.04-1.76.13V4.71c0-1.5-1.21-2.71-2.71-2.71c-1.7 0-2.98 1.54-2.67 3.2l1.17 6.34c-.73.44-1.46 1-2.15 1.7c-2.43 2.5-3.23 5.58-3.49 7.32c-.08.44-.12.88-.13 1.34v.02c0 2.88 1.67 5.36 4.08 6.55c0 0 2.62 1.53 7.64 1.53c5.03 0 7.64-1.53 7.64-1.53a7.29 7.29 0 0 0 4.08-6.55c.02 0 .02-.01.02-.03\"/><path fill=\"#ff8687\" d=\"M11.13 10.78c.06.32.33.55.66.55c.38 0 .68-.31.68-.67V4.74c0-.67-.56-1.24-1.23-1.24c-.49 0-.79.27-.93.43c-.13.16-.35.51-.26 1zm8.32-6.04v5.91c0 .37.3.68.68.68c.32 0 .6-.23.66-.55l1.08-5.84c.09-.49-.12-.84-.26-1s-.44-.44-.93-.44c-.68 0-1.23.57-1.23 1.24\"/><path fill=\"#b4acbc\" d=\"M2.5 21a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1zm7.137 2.98a.5.5 0 0 0-.274-.96l-7 2a.5.5 0 0 0 .274.96zM22 21.5a.5.5 0 0 1 .5-.5h7a.5.5 0 1 1 0 1h-7a.5.5 0 0 1-.5-.5m.638 1.52a.5.5 0 0 0-.275.96l7 2a.5.5 0 0 0 .274-.96z\"/><path fill=\"#f4f4f4\" d=\"m15.96 24.67l-1.36.74c-.08.04-.13.13-.13.22v.78c0 .24.2.44.44.44h2.12c.24 0 .44-.2.44-.44v-.78c0-.09-.05-.18-.13-.22z\"/><path fill=\"#ca0b4a\" d=\"m15.52 22.81l-.94-.77a.67.67 0 0 1-.24-.51c0-.36.3-.66.66-.66h1.92c.36 0 .66.3.66.66c0 .2-.09.38-.24.51l-.94.77c-.26.21-.63.21-.88 0\"/><path fill=\"#1c1c1c\" d=\"M11 17.969a1 1 0 0 1 2 0v1a1 1 0 0 1-2 0zm8 0a1 1 0 0 1 2 0v1a1 1 0 0 1-2 0zm-6.52 5.051a.5.5 0 0 1 .5.5a1.241 1.241 0 0 0 2.48 0a.5.5 0 0 1 .5-.5h.01a.5.5 0 0 1 .5.5a1.241 1.241 0 0 0 2.48 0a.5.5 0 1 1 1 0a2.241 2.241 0 0 1-3.985 1.404a2.241 2.241 0 0 1-3.985-1.404a.5.5 0 0 1 .5-.5\"/><\/g>",
"lion":"<g fill=\"none\"><path fill=\"#6d4534\" d=\"m28.66 12.33l.75.37c.27.14.59-.06.59-.36V8.41A3.415 3.415 0 0 0 26.59 5H26l.59-1.77c.2-.6-.25-1.23-.89-1.23H19c-.65 0-1.28.21-1.8.6A3.03 3.03 0 0 0 16 4.86h-.01c-.04-.89-.48-1.72-1.2-2.25C14.28 2.21 13.65 2 13 2H6.3c-.64 0-1.09.63-.89 1.23L6 5h-.59A3.415 3.415 0 0 0 2 8.41v3.93c0 .3.32.5.59.36l.75-.37c.28-.14.58-.01.65.29c.05.21-.05.41-.24.5l-1 .5c-.46.23-.75.7-.75 1.22v6.45c0 2.79 1.85 5.24 4.53 6.01l8.88 2.54c.38.11.79.11 1.18 0l8.88-2.54A6.255 6.255 0 0 0 30 21.29v-6.45c0-.51-.29-.98-.75-1.21l-1-.5a.46.46 0 0 1-.24-.5a.44.44 0 0 1 .65-.3\"/><path fill=\"#ffb02e\" d=\"M10.425 4a3 3 0 0 1 2.545 1.41a4.347 4.347 0 0 0 6.06 0a2.99 2.99 0 0 1 3.283-1.318a2.99 2.99 0 0 1 2.233 3.29a3 3 0 0 1-.996 1.868l2.3 3.16A6.04 6.04 0 0 1 27 15.96C27 19.3 24.3 22 20.96 22h-9.92C7.7 22 5 19.3 5 15.96c0-1.27.4-2.52 1.15-3.55l2.3-3.16a3 3 0 0 1-.935-2.964A3.03 3.03 0 0 1 9.744 4.08q.328-.08.681-.08\"/><path fill=\"#d3883e\" d=\"M9.32 8.06c-.1.12-.19.24-.28.37c-.38-.36-.61-.87-.61-1.43c0-1.1.9-2 2-2c.66 0 1.25.32 1.61.82a8.6 8.6 0 0 0-2.72 2.23zm13.451.117l-.091-.117a8.5 8.5 0 0 0-2.72-2.23c.37-.5.96-.82 1.62-.82c1.1 0 2 .9 2 2c0 .56-.24 1.07-.61 1.43a5 5 0 0 0-.199-.263\"/><path fill=\"#f3c07b\" d=\"M16 27c-3.31 0-6-2.69-6-6v-1.57h12V21c0 3.31-2.69 6-6 6\"/><path fill=\"#ffdea7\" d=\"M19.43 16.86c-.27 0-.53-.12-.71-.32l-1.99-2.3a.97.97 0 0 0-1.47 0l-1.99 2.3c-.18.21-.44.32-.71.32c-1.41 0-2.56 1.15-2.56 2.57A2.57 2.57 0 0 0 12.57 22h1.29c.89 0 1.68-.46 2.14-1.15c.46.69 1.25 1.15 2.14 1.15h1.29a2.57 2.57 0 1 0 0-5.14\"/><path fill=\"#212121\" d=\"M12 16c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1m8 0c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1m-4.56 3.72l-1.95-1.95c-.34-.34-.1-.91.39-.91h4.27c.48 0 .72.57.38.91l-1.95 1.95c-.32.31-.83.31-1.14 0\"/><\/g>",
"elephant":"<g fill=\"none\"><path fill=\"#636363\" d=\"M14 24.563c0-1.247-.98-2.258-2.25-2.258L19 16.7v11.093C19 28.46 18.43 29 17.75 29h-2.5c-.68 0-1.25-.54-1.25-1.207zm8.51-2.313L22 22h7v6.06c0 .52-.42.94-.94.94h-3.12c-.52 0-.94-.42-.94-.94v-3.39c0-1.03-.57-1.96-1.49-2.42\"/><path fill=\"#9b9b9b\" d=\"M19.35 6C25.23 6 30 10.723 29.99 16.567V27.78c0 .674-.55 1.22-1.23 1.22h-2.526c-.68 0-1.23-.546-1.23-1.22v-3.265c0-1.26-1.03-2.515-2.3-2.515H17.5c-1.01 0-1.71.957-2.18 1.79l-.27.483c-1.027 1.85-2.627 4.727-4 4.727H8.31q-.039-.001-.072-.005q-.03-.005-.058-.005c-.83-.08-1.22-1.062-.73-1.726l1.71-2.332c.72-.973.91-2.252.43-3.354c-.742-1.702-2.43-2.436-4.59-2.723V22.5c0 .278.072.395.09.415c.003.005.013.017.05.032A.9.9 0 0 0 5.5 23a1.5 1.5 0 0 1 0 3c-1.111 0-2.068-.387-2.716-1.165C2.177 24.105 2 23.222 2 22.5V10.99C2 8.234 4.25 6 7.03 6z\"/><path fill=\"#1c1c1c\" d=\"M5.5 12.5a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1a.5.5 0 0 1 .5-.5\"/><path fill=\"#d3d3d3\" d=\"M10 6c4.474 0 8.203 3.182 8.977 7.376A1.383 1.383 0 0 1 17.602 15h-6.207A1.386 1.386 0 0 1 10 13.624zM3.46 19.7c0 .5.4.9.9.9c2 0 3.62-1.6 3.63-3.6h-1.8c0 1.01-.82 1.8-1.83 1.8c-.5 0-.9.4-.9.9\"/><\/g>",
"frog":"<g fill=\"none\"><path fill=\"#00d26a\" d=\"M28 8.441c.01.86-.18 1.67-.52 2.4c-.15.33-.1.71.13.99c1.49 1.82 2.39 4.14 2.39 6.67q-.002 1.055-.2 2.05c.01-.053-.416.055-.406 0l-1.824 1.256l-11.748 3.992L4.4 21.807l-1.982-1.233c.007.04-.233-.102-.226-.062A10.6 10.6 0 0 1 2 18.502c0-2.53.9-4.85 2.39-6.67c.23-.28.28-.67.13-1c-.34-.72-.53-1.54-.52-2.4c.04-2.95 2.43-5.36 5.38-5.43a5.49 5.49 0 0 1 5.56 4.73c.02.15.15.27.31.27h1.49c.16 0 .29-.12.31-.27a5.5 5.5 0 0 1 5.57-4.73c2.95.07 5.34 2.48 5.38 5.44\"/><path fill=\"#fff478\" d=\"M13 8.5a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0m13 0a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0\"/><path fill=\"#1c1c1c\" d=\"M12 8.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0m13 .001a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0m-7.5 5.5a.5.5 0 1 0 0-1a.5.5 0 0 0 0 1m-2.5-.5a.5.5 0 1 1-1 0a.5.5 0 0 1 1 0\"/><path fill=\"#fcd53f\" d=\"M27.57 20.391c-1.18 0-2.27-.4-3.15-1.06a13.43 13.43 0 0 0-8.43-2.95c-3.22 0-6.17 1.12-8.49 3v-.01a5.2 5.2 0 0 1-3.1 1.02H2.17c.89 4.9 5.18 8.61 10.33 8.61h7c5.15 0 9.44-3.71 10.33-8.61z\"/><\/g>",
"cat":"<g fill=\"none\"><path fill=\"#ffb02e\" d=\"M4 25.942C4 28.174 5.763 30 7.918 30h16.164C26.237 30 28 28.073 28 25.84V6.43c0-1.3-1.59-1.9-2.485-1L20.975 10h-9.812L6.5 5.43c-.9-.9-2.5-.3-2.5 1z\"/><path fill=\"#ff822d\" d=\"m9 10.927l-2.8 2.6c-.5.5-1.4.1-1.4-.6v-5.2c0-.6.9-1 1.4-.5l2.8 2.6c.3.3.3.8 0 1.1m14.05 0l2.8 2.6c.5.5 1.4.1 1.4-.6v-5.2c0-.6-.9-1-1.4-.5l-2.8 2.6c-.3.3-.3.8 0 1.1\"/><path fill=\"#f70a8d\" d=\"M17.043 20h-2.086a.5.5 0 0 0-.353.854l1.043 1.042a.5.5 0 0 0 .707 0l1.043-1.042a.5.5 0 0 0-.354-.854\"/><path fill=\"#ff6723\" d=\"M2.724 20.053a.5.5 0 1 0-.448.894l4 2a.5.5 0 1 0 .448-.894zm0 6.894a.5.5 0 1 1-.448-.894l4-2a.5.5 0 1 1 .448.894zm27.223-6.671a.5.5 0 0 0-.67-.223l-4 2a.5.5 0 1 0 .447.894l4-2a.5.5 0 0 0 .223-.67m-.67 6.67a.5.5 0 1 0 .447-.894l-4-2a.5.5 0 1 0-.448.894z\"/><path fill=\"#402a32\" d=\"M12 17a1 1 0 0 0-1 1v1a1 1 0 1 0 2 0v-1a1 1 0 0 0-1-1m8 0a1 1 0 0 0-1 1v1a1 1 0 1 0 2 0v-1a1 1 0 0 0-1-1\"/><path fill=\"#bb1d80\" d=\"M16 23.106c-.537.539-1.457.894-2.5.894c-1.032 0-1.942-.347-2.482-.876c.12.724.928 4.376 4.982 4.376s4.861-3.652 4.982-4.376c-.54.529-1.45.876-2.482.876c-1.044 0-1.963-.355-2.5-.894\"/><\/g>",
"dog":"<g fill=\"none\"><path fill=\"#f3c07b\" d=\"M4 9a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z\"/><path fill=\"#ffdea7\" d=\"M24.063 21.844c0-4.475-4.313-5.875-8-5.875C11.938 15.969 8 17.53 8 21.844c0 3.95 4.313 7.343 8.063 7.343c4.5 0 8-4.656 8-7.343\"/><path fill=\"#ca0b4a\" d=\"M12.992 24.656L16 22.406l3.008 2.25V27c0 1.657-1.351 3-3.008 3a3.007 3.007 0 0 1-3.008-3z\"/><path fill=\"#6d4534\" d=\"m11.726 6.067l-7.3 10.295c-.705.994-2.27.495-2.27-.723V8.594a4.5 4.5 0 0 1 4.5-4.5h4.05a1.25 1.25 0 0 1 1.02 1.973m8.517 0l7.3 10.295c.704.994 2.27.495 2.27-.723V8.594a4.5 4.5 0 0 0-4.5-4.5h-4.05a1.25 1.25 0 0 0-1.02 1.973\"/><path fill=\"#212121\" d=\"M12 13a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0zm6 0a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0zm-.855 4h-2.317c-.584 0-1.127.816-.638 1.473c.332.446 1.166 1.338 1.841 1.338s1.467-.892 1.778-1.338c.539-.844-.185-1.461-.664-1.473m-.645 3.516a.5.5 0 0 0-.5-.5h-.011a.5.5 0 0 0-.5.5q0 .123.005.244c-.116 2.22-1.806 3.224-2.963 3.224a.5.5 0 1 0 0 1c1.211 0 2.7-.746 3.463-2.242c.764 1.496 2.253 2.242 3.463 2.242a.5.5 0 1 0 0-1c-1.156 0-2.846-1.004-2.962-3.224q.005-.12.005-.244\"/><\/g>",
"horse":"<g fill=\"none\"><path fill=\"#1c1c1c\" d=\"M11.5 6.781c1.219-1.603 6.658-2.529 3.608.431c-1.81 1.76-1.054 3.632-3.374 4.632c-3.906 1.484-5.046-1.719-4.64-2.125s1.317.463 2.422 0c.686-.288.765-1.335 1.984-2.938\"/><path fill=\"#a56953\" d=\"m5.784 23.35l8.62-1.88q.223-.054.45-.123c-3.56 4.081-4.006 8.637-4.006 8.637h15.33c2.14 0 3.82-2.082 3.62-4.222c-.598-6.318-2.785-17.951-10.829-18.03c-1.607-1.224-3.467-1.52-4.586-.402c-3.417 3.418-6.626 6.976-8.794 9.38c-.674.748-1.247 1.384-1.695 1.87c-1.89 2.049-1.45 3.73.22 4.58c.51.26 1.11.31 1.67.19\"/><path fill=\"#6d4534\" d=\"M13.469 8.25c5.094 1.063 9.156 6.625 1.437 13.031c0 0 4-1.593 6.156-3.906c1.271-3.708-.406-14.594-7.593-9.125M6.823 23.123l1.864-.406a2.8 2.8 0 0 0 .258-1.74a.512.512 0 0 0-1.008.174c.146.853-.34 1.67-1.114 1.972\"/><path fill=\"#1c1c1c\" d=\"M22.2 29.984h-6.028c-.96-4.085.626-7.345 2.111-10.398c.973-2 1.903-3.91 2.045-5.904c.4-5.73-3.74-6.79-3.74-6.79c-.566.142-.46.392-.36.631c.134.32.26.62-1.22.62l-.68-1.45l-.687-1.13c1.64-.45 3.842-.828 6.359.406c1.35.661 2.615 1.787 3.525 3.184c1.332.22 2.79 1.695 3.55 3.651c1.043.138 2.831.957 2.831 4.165v10.75c0 1.741-.846 2.195-2.957 2.27l.004.011h-4.75z\"/><path fill=\"#6d4534\" d=\"M22.797 29.984h-1.413c-.332-1-.608-2.608-.571-4.484c.056-2.898.682-4.505 2.157-8.296L23.438 16c1.45-3.75-.709-7.5-1.688-8.75l.165.024c2.158 1.934 3.608 5.064 2.773 8.257c-.257.981-.598 1.896-.945 2.824c-1.088 2.918-2.226 5.97-.946 11.63m4.578-12.704c.53-1.993.066-4.025-.82-5.562H26.5c.05.282.115.581.184.895c.304 1.39.672 3.07.035 4.855l-.004.01c-.824 2.308-2.464 6.9-2.059 9.49c.215 1.37.624 2.48.867 3.031h1.43c-1.686-4.785-.658-8.654.396-12.62z\"/><path fill=\"#a56953\" d=\"M15.578 9.016c-1.86.25-2.384-.703-2.5-2.453c-.115-1.75-.087-2.262-.087-2.262c0-.34.41-.51.65-.27c0 0 3.28 2.594 3.422 3.532c.14.937-.71 1.348-1.485 1.453\"/><path fill=\"#1c1c1c\" d=\"M12 12a1 1 0 0 0-1 1v1a1 1 0 1 0 2 0v-1a1 1 0 0 0-1-1m-8.19 8.301c.3.3.8.3 1.1 0s.3-.79 0-1.1z\"/><\/g>",
"cow":"<g fill=\"none\"><path fill=\"#ffdea7\" d=\"M13.98 2.54a3.992 3.992 0 0 0 2.52 5.546a3.992 3.992 0 0 0 2.52-5.546c-.14-.31.16-.63.47-.51c.25.1.49.22.72.38a4.01 4.01 0 0 1 1.34 5.18a3.993 3.993 0 0 1-5.05 1.855a3.993 3.993 0 0 1-5.05-1.855c-.94-1.8-.36-4.06 1.34-5.18c.23-.16.47-.28.72-.38c.31-.12.61.2.47.51\"/><path fill=\"#d3d3d3\" d=\"m20.5 7.5l-4-1.5h-4.81c-.47 0-.93.07-1.36.2c-.48.14-1.2.64-1.33 1.2v15.07h16V10.69q0-.448-.081-.873z\"/><path fill=\"#636363\" d=\"M6.09 10h.965q-.046.257-.055.53v9.64l9-1.54v-4.51c0-2.58-1.28-4.98-3.42-6.41a3.56 3.56 0 0 0-2.686-.548A4.094 4.094 0 0 0 5.9 4H2.62c-.34 0-.62.28-.62.62v1.29C2 8.17 3.83 10 6.09 10M22 10h3.91C28.17 10 30 8.17 30 5.91V4.62c0-.34-.28-.62-.63-.62h-3.28a4.09 4.09 0 0 0-3.752 2.46A4.7 4.7 0 0 0 20.31 6H16l2.38 2.38A5.54 5.54 0 0 0 22 9.992z\"/><path fill=\"#212121\" d=\"M11 15c0 .55.45 1 1 1s1-.45 1-1v-1c0-.55-.45-1-1-1s-1 .45-1 1zm9 1c.55 0 1-.45 1-1v-1c0-.55-.45-1-1-1s-1 .45-1 1v1c0 .55.45 1 1 1\"/><path fill=\"#fbb8ab\" d=\"M5.91 5.5c1.17 0 2.17.78 2.48 1.85c-.34.34-.62.73-.85 1.15H6.09A2.59 2.59 0 0 1 3.5 5.91v-.2c0-.12.09-.21.21-.21zm20.18 0c-1.17 0-2.17.78-2.48 1.85c.34.33.63.72.85 1.15h1.45a2.59 2.59 0 0 0 2.59-2.59v-.2c0-.12-.09-.21-.21-.21zM20.48 17c2.99-.01 5.48 2.41 5.52 5.42A5.5 5.5 0 0 1 20.5 28h-.309l-4.203.957L11.813 28H11.5c-3.06 0-5.54-2.5-5.5-5.58c.04-3.03 2.58-5.48 5.61-5.42z\"/><path fill=\"#ff8687\" d=\"M13 22a1 1 0 1 0 0-2a1 1 0 0 0 0 2m7.304 6A5.64 5.64 0 0 1 16 29.99A5.64 5.64 0 0 1 11.696 28zM20 21a1 1 0 1 1-2 0a1 1 0 0 1 2 0\"/><\/g>",
"sheep":"<g fill=\"none\"><path fill=\"#d3883e\" d=\"M20.02 26.54v-5.15l3.25.02v4.82c0 .36-.05.76-.34 1.01l-2.59 2.37c-.26.24-.49.4-.81.4h-1.12a.34.34 0 0 1-.3-.49l1.8-2.53c.07-.14.11-.29.11-.45M12.23 30c-.19 0-.34-.15-.34-.34v-7.2h3.12v1.99c0 .79-.32 1.56-.88 2.12c-.13.13-.13.3-.13.48v2.61c0 .19-.22.34-.41.34z\"/><path fill=\"#f3ad61\" d=\"M11.34 30c-.19 0-.34-.15-.34-.34v-7.2h3.12v1.99c0 .79-.32 1.56-.88 2.12c-.13.13-.24.3-.24.48v2.61c0 .19-.11.34-.3.34zm16.35-3.42l-2.84-1.96L27 22.5l3 2.12v5.05c0 .19-.15.34-.34.34h-1.35c-.19 0-.31-.15-.31-.34v-2.54c0-.22-.13-.42-.31-.55\"/><path fill=\"#b4acbc\" d=\"M12.02 24.62c-.56 0-1.02-.46-1.02-1.02v-1.13L13.5 21l2.52 1.47v1.13c0 .56-.46 1.02-1.02 1.02zm8-.06h3.35c.56 0 1.02-.46 1.01-1.02V21H19v2.54c0 .56.46 1.02 1.02 1.02\"/><path fill=\"#cdc4d6\" d=\"M12 6V4.243c0-1.22-.996-2.222-2.237-2.243c-.731-.01-1.389.248-1.813.734a.88.88 0 0 1-.678.3H5.597c-.774 0-1.463.537-1.58 1.292C3.88 5.225 4.59 6 5.48 6H6l-2 5.69v1.68c0 .9.73 1.63 1.63 1.63H6v4.47c0 1.65 1.34 3 3 3h1v1.13c0 .56.46 1.02 1.02 1.02H14c.56 0 1.02-.46 1.02-1.02v-1.13h7.41v1.13c0 .56.46 1.02 1.02 1.02H30v-.37c0-.45-.18-.87-.49-1.19l-1.21-1.37c-.19-.19-.3-.45-.3-.71V16c0 .61.45 1 1.07 1c.48 0 .93-.45.93-1.03v-.91c0-3.05-2.47-5.52-5.52-5.52c-.63 0-1.25.09-1.85.26l-6.05 1.73c-.84.24-1.75-.11-2.17-.87a.2.2 0 0 0-.02-.04q-.012-.018-.02-.04l-1.93-3.86a2.7 2.7 0 0 0-.527-.72z\"/><path fill=\"#f3ad61\" d=\"M8.279 7.856c0-.717.276-1.37.721-1.856H6.03c-.18 0-.35.074-.466.19L2.35 9.385c-.223.221-.35.527-.35.844C2 11.209 2.795 12 3.782 12h2.916c.87 0 1.58-.707 1.58-1.571z\"/><path fill=\"#1c1c1c\" d=\"M5.99 9c0 .3.222.54.5.54c.269 0 .5-.24.5-.54v-.81c0-.3-.222-.54-.5-.54s-.5.24-.5.54zM3 11h-.823A1.76 1.76 0 0 1 2 10.229q0-.117.022-.229H3a.5.5 0 0 1 0 1\"/><path fill=\"#f3ad61\" d=\"M10.19 6.53a.313.313 0 0 0-.48.04c-.52.78-.44 1.84.24 2.53l.01.01c.69.69 1.78.8 2.56.28c.17-.11.19-.34.05-.48z\"/><\/g>",
"bear":"<g fill=\"none\"><path fill=\"#8c5543\" d=\"M12 9.5a4.5 4.5 0 1 1-9 0a4.5 4.5 0 0 1 9 0m17 0a4.5 4.5 0 1 1-9 0a4.5 4.5 0 0 1 9 0\"/><path fill=\"#a56953\" d=\"M30.002 20.07v-.026a9 9 0 0 0-.15-1.585c-.309-2.072-1.256-5.756-4.163-8.738c-4.172-4.28-9.688-4-9.688-4s-5.516-.28-9.689 4C3.407 12.703 2.46 16.387 2.15 18.46A9 9 0 0 0 2 20.07a8.7 8.7 0 0 0 4.876 7.82S10 29.72 16 29.72s9.125-1.83 9.125-1.83a8.7 8.7 0 0 0 4.876-7.82\"/><path fill=\"#f3ad61\" d=\"M6.313 9.721a12.8 12.8 0 0 1 2.772-2.155a2.5 2.5 0 0 0-3.72 3.235q.434-.551.947-1.08m19.378 0q.511.528.946 1.078a2.5 2.5 0 0 0-3.72-3.234a12.8 12.8 0 0 1 2.773 2.156M11 21.053c0-.754.373-1.455.988-1.855a7.32 7.32 0 0 1 8.025 0c.614.4.987 1.1.987 1.855v.74C21 24.67 18.761 27 16 27s-5-2.331-5-5.207z\"/><path fill=\"#402a32\" d=\"M11 15.969a1 1 0 0 1 2 0v1a1 1 0 0 1-2 0zm8 0a1 1 0 0 1 2 0v1a1 1 0 0 1-2 0zm-3.474 4.851l-1.014-.834a.715.715 0 0 1 .453-1.264h2.074a.713.713 0 0 1 .453 1.264l-1.013.833a.75.75 0 0 1-.953 0M16 22a.5.5 0 0 1 .488.389c.084.337.196.745.427 1.073c.212.302.526.538 1.085.538c.654 0 1-.534 1-1a.5.5 0 0 1 1 0c0 .868-.654 2-2 2c-.925 0-1.528-.43-1.903-.962A3 3 0 0 1 16 23.89q-.045.076-.097.148c-.375.532-.978.962-1.903.962c-1.346 0-2-1.132-2-2a.5.5 0 0 1 1 0c0 .466.346 1 1 1c.56 0 .873-.236 1.085-.538c.231-.328.343-.736.427-1.073a.5.5 0 0 1 .313-.357A.5.5 0 0 1 16 22\"/><\/g>",
"duck":"<g fill=\"none\"><path fill=\"#44911b\" d=\"M14.668 8.32a4.52 4.52 0 1 0-8.413-.302L6 8l1 2c.27 0 .45.27.34.52L6.245 13L9 14l3.601-1l2.069-4.68z\"/><path fill=\"#f9c23c\" d=\"M7 3.68L4.79 6.15c-.5.54-1.21.85-1.95.85h-.33c-.28 0-.51.23-.51.51C2 8.88 3.12 10 4.49 10H7z\"/><path fill=\"#212121\" d=\"M10.52 7.52a1 1 0 1 0 0-2a1 1 0 0 0 0 2\"/><path fill=\"#d3d3d3\" d=\"m11.71 15l.88-2H6.24l-.88 2L8 16l3.45-.93L6.5 22l2.416 7.726A8 8 0 0 0 11 30h8c5 0 8-4.92 8-11l-3.02-4z\"/><path fill=\"#9b9b9b\" d=\"M23.98 15c1.29 0 2.53-.51 3.45-1.43c.95-.94 2.57-.27 2.57 1.07V19q0 .107-.002.213A10.994 10.994 0 0 1 19 30h-3c2.926 0 5.584-1.14 7.554-3H16.6c-4.2 0-7.319-2.831-7.319-7.031c0 0 2.169 3.906 7.319 3.906c9.15 0 7.38-8.875 7.38-8.875\"/><path fill=\"#a56953\" d=\"M5.36 15C4.25 17.51 3 19.54 3 22c0 3.73 2.55 6.86 6 7.75V22.4c0-1.41.34-2.81.99-4.06L11.71 15z\"/><\/g>",
"hedgehog":"<g fill=\"none\"><path fill=\"#d3883e\" d=\"M14.02 25.325h3l.93 4.3c.04.19-.11.375-.31.375h-2.36a.31.31 0 0 1-.31-.245zm9.92 0h-3l-.92 4.29c-.04.19.11.38.31.38h2.36c.15 0 .28-.1.31-.25z\"/><path fill=\"#f3ad61\" d=\"M20.03 9.945c-1.58 0-3.06.43-4.32 1.17l-8.04 4.46c-1.04.59-1.68 1.7-1.68 2.89v.95c0 .56-.32 1.08-.82 1.33l-2.68 1.3c-.34.17-.49.54-.49.91c0 1.5 1.11 4.04 4.85 4.04H9.7l-1.16 2.54c-.09.22.07.46.31.46h2.6c.13 0 .25-.08.31-.2l1.27-2.8h11.68c.15 0 .28.12.28.28v2.39c0 .18.15.33.33.33h2.33c.18 0 .33-.15.33-.33v-4.5l.62-6.66c0-4.73-3.84-8.56-8.57-8.56\"/><path fill=\"#d3883e\" d=\"M12.61 19.545a1.07 1.07 0 1 0 0-2.14a1.07 1.07 0 0 0 0 2.14\"/><path fill=\"#6d4534\" d=\"M29.92 19.965c.11-.26.07-.56-.1-.79l-.4-.52c-.28-.37-.35-.87-.17-1.3l.6-1.49c.14-.34.03-.74-.27-.95l-1.05-.75c-.35-.25-.56-.65-.56-1.08v-1.66c0-.44-.36-.8-.8-.8h-1.86c-.4 0-.78-.18-1.03-.49l-1.15-1.4a.804.804 0 0 0-.94-.23l-1.73.76c-.26.11-.54.14-.81.08l-1.79-.38a.8.8 0 0 0-.76.25l-1.2 1.34c-.25.28-.61.45-.99.45h-1.78c-.3 0-.58.17-.71.44l-.5.97c-.23.45-.69.73-1.19.73h-.81a.82.82 0 0 0-.73.46l-.41.9c-.2.43-.74.77-1.21.77h-.78c-.44 0-.8.36-.8.8v2.4h3.87c.32 0 .6-.21.68-.52a2.13 2.13 0 0 1 2.16-1.61c1.08.05 1.97.92 2.03 2a2.14 2.14 0 0 1-1.51 2.17c-.02.01-.04.01-.05.02c-.01 0-.02.01-.03.01c-.03.01-.06.01-.09.02c1.17 2.64 3.8 4.44 6.94 4.44H28l1.53-1.17c.16-.12.28-.3.31-.5c.02-.15 0-.31-.07-.46l-.31-.66c-.16-.34-.17-.73-.02-1.08z\"/><path fill=\"#1c1c1c\" d=\"M3.94 22.885a.96.96 0 1 1-1.92 0a.96.96 0 0 1 1.92 0m4.56-.135a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0\"/><path fill=\"#f3ad61\" d=\"M19.85 13.365a.495.495 0 0 1-.85-.35v-1.3c0-.28.22-.5.5-.5s.5.22.5.5v1.3c0 .13-.06.26-.15.35m5.14 4.485a.495.495 0 0 1 .35-.85h1.3c.28 0 .5.22.5.5s-.22.5-.5.5h-1.3a.5.5 0 0 1-.35-.15m-1.92-3.005c.09.1.22.15.35.15s.26-.04.36-.15l.92-.91c.2-.2.2-.51 0-.71s-.51-.2-.71 0l-.92.91c-.2.2-.2.51 0 .71\"/><\/g>",
"wolf":"<g fill=\"none\"><path fill=\"#9b9b9b\" d=\"m26.538 11.96l3.44 6c.25.43-.07.97-.59.97c-.44-.01-.72.48-.58.9l.446 1.24H2.818l.44-1.3a.644.644 0 0 0-.61-.85c-.5 0-.81-.53-.56-.96l3.45-6.02c.14-.25.29-.54.44-.84l.03-8.43c-.03-.59.69-.9 1.09-.47l7.07 5.4c.27.21.61.4.95.4h1.75c.34 0 .68-.19.95-.4l7.07-5.4c.4-.43 1.12-.12 1.09.47l.03 8.29c.15.29.33.61.53.98z\"/><path fill=\"#d3d3d3\" d=\"M6.998 9.77c-.01.29.29.5.57.4l4.3-1.56c.31-.11.38-.53.11-.74L7.698 4.6c-.25-.28-.71-.08-.69.29zm18.01 0c0 .29-.29.5-.57.4l-4.31-1.56a.427.427 0 0 1-.11-.74l4.28-3.27c.25-.27.71-.07.69.3zM14.098 30h3.89c1.15 0 2.17-.8 2.56-1.88l.68-3.18c.1-.46.53-.76.99-.71c1.52.19 4.68.57 5.32.57c1 0 .68-.84.68-.84l-.35-1.05c-.05-.15-.18-1.02.78-1.01c1.08.02.55-.99.55-.99l-4.76-2s-2.58-1.26-3.85.02l-2.92 2.94c-.06.07-.14.12-.22.17c-.438.24-.916.36-1.405.37a3.06 3.06 0 0 1-1.405-.37a1 1 0 0 1-.22-.17l-2.92-2.94c-1.27-1.28-3.85-.02-3.85-.02l-4.773 2s-.517 1.01.563.99c.96-.01.83.86.78 1.01l-.35 1.05s-.32.84.68.84c.64 0 3.8-.38 5.32-.57c.46-.05.89.25.99.71l.68 3.18c.39 1.08 1.41 1.88 2.56 1.88\"/><path fill=\"#1c1c1c\" d=\"M11 15a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0zm8 0a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0zm-4.269 5h2.54c1.09 0 1.645 1.521.863 2.405l-1.275 1.18c-.483.553-1.254.553-1.737 0l-1.275-1.18c-.75-.896-.205-2.405.884-2.405\"/><path fill=\"#1c1c1c\" d=\"M16.5 24.5a.5.5 0 0 0-1 0c0 .612-.224 1.254-.6 1.736c-.375.48-.866.764-1.4.764a.5.5 0 0 0 0 1c.916 0 1.675-.491 2.188-1.149q.173-.221.312-.47q.14.248.312.47C16.825 27.51 17.584 28 18.5 28a.5.5 0 0 0 0-1c-.534 0-1.025-.284-1.4-.764a2.9 2.9 0 0 1-.6-1.736\"/><\/g>",
"bee":"<g fill=\"none\"><path fill=\"#212121\" d=\"M5.43 13.36c-.28 0-.5-.22-.5-.5V12c0-.71-.4-1.35-1.04-1.67l-.67-.38a.5.5 0 1 1 .44-.9l.68.38c.98.49 1.59 1.47 1.59 2.57v.86c0 .28-.22.5-.5.5M24.3 27.001h-1.47c-1.02 0-1.84-.83-1.84-1.84v-3.36c0-.41.34-.75.75-.75s.75.34.75.75v3.35c0 .19.15.34.34.34h1.47c.41 0 .75.34.75.75s-.34.76-.75.76m-14.5 1.98c-.19 0-.38-.07-.53-.22a.754.754 0 0 1 0-1.06l.65-.65c.36-.36.56-.85.56-1.36v-1.89c0-.41.34-.75.75-.75s.75.34.75.75v1.89c0 .91-.36 1.77-1 2.42l-.65.65c-.15.15-.34.22-.53.22m8.84-.22c.15.15.34.22.53.22s.38-.07.53-.22c.29-.29.29-.77 0-1.06l-.65-.65c-.36-.36-.56-.85-.56-1.36v-1.89c0-.41-.34-.75-.75-.75s-.75.34-.75.75v1.89c0 .91.35 1.77 1 2.42zM28 16.36l1.78.38c.29.06.29.47 0 .54l-1.78.38l-1-.66z\"/><path fill=\"#ffb02e\" d=\"M17 25.001h2.11c.647 0 1.282-.09 1.89-.26L23.5 17L21 9.28a7 7 0 0 0-1.89-.259H17L15 17zM12 9.147a8 8 0 0 0-4.819 2.884L7.5 13.5v7l-.306 1.507A8 8 0 0 0 12 24.875L14.5 17zM24.5 17l1.5-3.377l2 2.755v1.267l-2 2.754z\"/><path fill=\"#533566\" d=\"M16.98 9.021h-3.77c-.42.01-.83.06-1.23.13v15.72c.4.07.81.12 1.23.13h3.77zm-8.61 4.36c0-.75-.6-1.35-1.34-1.36h-.08c-2.74 0-4.95 2.24-4.95 5s2.22 5 4.95 5h.08c.75-.02 1.34-.62 1.34-1.37zm16.67-1.08l.94 1.3v6.8l-.94 1.3c-.94 1.5-2.4 2.57-4.06 3.03V9.271c1.67.47 3.12 1.53 4.06 3.03\"/><path fill=\"#aeddff\" d=\"M14.94 4.74A4.47 4.47 0 0 1 18.57 3c2.39.04 4.35 1.99 4.41 4.38a4.49 4.49 0 0 1-4.49 4.6H10.9c-.55 0-.86-.63-.54-1.07l4.5-6.06c.02-.03.04-.05.06-.08z\"/><path fill=\"#212121\" d=\"M5.44 18.001a1 1 0 1 0 0-2a1 1 0 0 0 0 2\"/><\/g>",
"fish":"<g fill=\"none\"><path fill=\"#635994\" d=\"M3.39 18.945a1.055 1.055 0 1 0-.671 0a1.055 1.055 0 1 0 .672 0\"/><path fill=\"#f9c23c\" d=\"M23 7h-8.625v23H23a3 3 0 0 0 3-3v-8.058c.002 2.404 1.438 4.152 2.656 4.152c.975 0 1.282-.688 1.313-1.032V16.75c0-1.425-.313-1.656-.875-1.656c-1.995 0-2.983 2.013-3.094 3.363V10a3 3 0 0 0-3-3\"/><path fill=\"#00a6ed\" d=\"M14.5 30C20.851 30 26 24.851 26 18.5S20.851 7 14.5 7a11.46 11.46 0 0 0-7.8 3.05l-.073 16.833A11.46 11.46 0 0 0 14.5 30\"/><path fill=\"#8d65c5\" d=\"M6.627 26.883A11.47 11.47 0 0 1 3 18.5a11.47 11.47 0 0 1 3.7-8.45a10.8 10.8 0 0 1 3.988 8.388c0 3.417-1.586 6.464-4.06 8.445\"/><path fill=\"#f9c23c\" d=\"M18 21.452v-5.874a.7.7 0 0 0-1.174-.516l-2.997 2.754a1 1 0 0 0 .01 1.482l2.995 2.676A.7.7 0 0 0 18 21.452\"/><path fill=\"#1c1c1c\" d=\"M8.172 16.516a.625.625 0 1 1-1.25 0a.625.625 0 0 1 1.25 0\"/><\/g>",
"mouse":"<g fill=\"none\"><path fill=\"#cdc4d6\" d=\"M14.987 12.083a6.5 6.5 0 1 0-7.794 6.786a6.6 6.6 0 0 0-.1 1.131c0 5.226 4.17 8.28 7.736 9.33c.765.226 1.58.235 2.339-.008c3.373-1.08 7.8-4.499 7.8-9.322c0-.34-.042-.725-.13-1.138a6.5 6.5 0 1 0-7.825-6.785q-.49-.046-1.013-.046q-.516 0-1.013.052\"/><path fill=\"#1c1c1c\" d=\"M12 21a1 1 0 0 0-1 1v1a1 1 0 1 0 2 0v-1a1 1 0 0 0-1-1m8 0a1 1 0 0 0-1 1v1a1 1 0 1 0 2 0v-1a1 1 0 0 0-1-1\"/><path fill=\"#ff8687\" d=\"M12.977 12.513c-2.778.921-4.812 3.058-5.564 5.453a5 5 0 1 1 5.563-5.453M29 13a5 5 0 0 1-4.412 4.966c-.715-2.077-2.47-4.502-5.561-5.486A5 5 0 0 1 29 13M16.031 27.969c1.196 0 1.938-1.735 1.938-2.11S17.644 25 16.03 25c-1.828 0-2.015.422-2.015.86c0 .32.82 2.109 2.015 2.109\"/><path fill=\"#b4acbc\" d=\"M12 26.5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h5a.5.5 0 0 0 .5-.5m8.5-.5a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm-.814 1.036a.5.5 0 1 0-.372.928l5 2a.5.5 0 1 0 .372-.928zm-7.372 0a.5.5 0 1 1 .372.928l-5 2a.5.5 0 1 1-.372-.928z\"/><\/g>",
"snail":"<g fill=\"none\"><path fill=\"#d3883e\" d=\"M2.5 3.75C2.5 2.79 3.29 2 4.25 2S6 2.79 6 3.75c0 .7-.41 1.3-1 1.58v3.52H3.5V5.33c-.59-.28-1-.88-1-1.58m3.5 0c0 .7.41 1.3 1 1.58v3.52h1.5V5.33c.59-.28 1-.88 1-1.58C9.5 2.79 8.71 2 7.75 2S6 2.79 6 3.75\"/><path fill=\"#212121\" d=\"M5 3.75a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3.5 0a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0\"/><path fill=\"#6d4534\" d=\"M18 5c-4.76 0-8.87 2.77-10.81 6.78V21h-.51c1.65 4.66 6.09 8 11.32 8c6.63 0 12-5.37 12-12S24.63 5 18 5\"/><path fill=\"#f3ad61\" d=\"M11.96 23.35c-1.186-.81-1.99-2.306-1.99-3.76v-8.67c0-2.2-1.78-3.98-3.98-3.98A3.973 3.973 0 0 0 2 10.92v12.76c0 3.45 2.8 6.24 6.24 6.24l20.2.08c.86 0 1.56-.7 1.56-1.56v-.42a3.99 3.99 0 0 0-3.194-3.912A8.6 8.6 0 0 1 19.605 28a8.6 8.6 0 0 1-7.644-4.65\"/><path fill=\"#a56953\" d=\"M29 19.28a9.51 9.51 0 1 1-19.02 0a9.51 9.51 0 0 1 19.02 0m-2.78 2.5a4.75 4.75 0 1 0-9.5 0a4.75 4.75 0 0 0 9.5 0\"/><\/g>",
"butterfly":"<g fill=\"none\"><path fill=\"#533566\" d=\"M27.5 2c-.62 0-1.19.23-1.63.6L16 11L6.13 2.6C5.69 2.23 5.12 2 4.5 2A2.5 2.5 0 0 0 2 4.5v9.75C2 16.32 3.68 18 5.75 18H8c-3.31 0-6 2.69-6 6s2.69 6 6 6a6 6 0 0 0 5.67-4.04L16 20.39l2.33 5.57A6 6 0 0 0 24 30c3.31 0 6-2.69 6-6s-2.69-6-6-6h2.25c2.07 0 3.75-1.68 3.75-3.75V4.5A2.5 2.5 0 0 0 27.5 2\"/><path fill=\"#ff822d\" d=\"m10.21 13.96l-4.76-2.75c-.54-.32-1.22.08-1.22.71v2c0 1.7 1.38 3.08 3.08 3.08c.62 0 1.22-.25 1.66-.69l1.37-1.37a.62.62 0 0 0-.13-.98m11.81 0l4.76-2.75c.54-.32 1.22.08 1.22.71v2c0 1.7-1.38 3.08-3.08 3.08c-.62 0-1.22-.25-1.66-.69l-1.37-1.37a.62.62 0 0 1 .13-.98M17 16.85l2.77-1.6c.38-.21.86-.15 1.17.16l.8.8c.29.29.08.79-.33.79H17zm-4.54-1.6l2.77 1.6V17h-4.41c-.41 0-.62-.5-.33-.79l.8-.8c.31-.31.79-.37 1.17-.16\"/><path fill=\"#ff6723\" d=\"M4.23 5.98V8.2c0 .71.38 1.37.99 1.72l10.01 5.78V13L5.76 5.25c-.61-.5-1.53-.06-1.53.73m23.77 0V8.2c0 .71-.38 1.37-.99 1.72L17 15.7V13l9.47-7.75c.61-.5 1.53-.06 1.53.73M12.96 19.5H9.64c-.55 0-.82.66-.43 1.04l2.95 2.95c.31.31.83.2 1-.2l.9-2.15c.33-.77-.25-1.64-1.1-1.64m-6.94.46A4.5 4.5 0 0 0 3.5 24c0 2.47 1.95 4.46 4.41 4.5a4.47 4.47 0 0 0 4.12-2.51l.01-.02q.001-.007.005-.01q.004-.004.005-.01c.22-.47.12-1.04-.25-1.41L7.45 20.2c-.38-.38-.95-.48-1.43-.24m.62 7.05a1.64 1.64 0 1 1 0-3.28a1.64 1.64 0 0 1 0 3.28m12.44-7.51h3.32c.55 0 .82.66.43 1.04l-2.95 2.95c-.31.31-.83.2-1-.2l-.9-2.15c-.33-.77.25-1.64 1.1-1.64m6.94.46c1.49.73 2.52 2.27 2.52 4.04c0 2.47-1.95 4.46-4.41 4.5a4.47 4.47 0 0 1-4.12-2.51l-.01-.01q-.001-.007-.005-.01q-.005-.003-.005-.01c-.22-.47-.12-1.04.25-1.41l4.35-4.35c.38-.38.95-.48 1.43-.24m-.62 6.92a1.64 1.64 0 1 0 0-3.28a1.64 1.64 0 0 0 0 3.28\"/><path fill=\"#212121\" d=\"M13.305 2.193a.5.5 0 0 0-.79.614a11.87 11.87 0 0 1 2.495 7.303a.5.5 0 0 0 .99.1a.5.5 0 0 0 .99-.1c0-2.755.93-5.288 2.495-7.303a.5.5 0 0 0-.79-.614A12.86 12.86 0 0 0 16 9.596a12.86 12.86 0 0 0-2.695-7.403\"/><path fill=\"#321b41\" d=\"M16.917 10.778a2 2 0 1 0-1.84-.003a1.45 1.45 0 0 0-.587 1.165v10.61c0 .8.65 1.45 1.45 1.45h.11c.8 0 1.45-.65 1.45-1.45V11.94c0-.475-.23-.897-.583-1.162\"/><\/g>",
"apple":"<g fill=\"none\"><path fill=\"#00d26a\" d=\"M10.25 2H4.22a5.92 5.92 0 0 0 5.92 5.92h6.03C16.18 4.66 13.52 2 10.25 2\"/><path fill=\"#f8312f\" d=\"M18.09 7.38c-1.34.57-2.86.57-4.2 0c-4.2-1.77-9.04.26-10.72 4.51a16.72 16.72 0 0 0 0 12.29a9.227 9.227 0 0 0 11.06 5.49c1.15-.32 2.37-.32 3.52 0a9.203 9.203 0 0 0 11.06-5.49c1.56-3.95 1.56-8.34 0-12.29c-1.67-4.25-6.51-6.28-10.72-4.51\"/><\/g>",
"pear":"<g fill=\"none\"><path fill=\"#00d26a\" d=\"M7.12 2.291L3 3.891a4.34 4.34 0 0 0 5.62 2.48l4.12-1.6a4.355 4.355 0 0 0-5.62-2.48\"/><path fill=\"#c3ef3c\" d=\"m19.99 8.101l-.1-.25a5.557 5.557 0 0 0-7.19-3.17a5.543 5.543 0 0 0-3.17 7.18l.1.25c.63 1.62.66 3.41.1 5.06c-.75 2.18-.7 4.55.13 6.7c1.91 4.94 7.47 7.39 12.41 5.48s7.39-7.47 5.48-12.41a9.77 9.77 0 0 0-4.42-5.04a7.35 7.35 0 0 1-3.34-3.8\"/><\/g>",
"banana":"<g fill=\"none\"><path fill=\"#f3ad61\" d=\"M2 26.431c0-.73.592-1.321 1.322-1.321h.99a1.322 1.322 0 0 1 0 2.643h-.99c-.73 0-1.322-.592-1.322-1.322\"/><path fill=\"#f9c23c\" d=\"M19.783 18h9.435c.695 0 1.045-.876.55-1.392l-2.178-2.272a4.244 4.244 0 0 0-6.181 0l-2.179 2.272c-.492.514-.142 1.392.553 1.392m-15 0h9.434c.695 0 1.045-.878.553-1.392l-2.18-2.272a4.243 4.243 0 0 0-6.182 0L4.23 16.608c-.492.514-.142 1.392.553 1.392\"/><path fill=\"#feefc2\" d=\"M16.7 2.029c4.92-.708 7.96 11.897 5.745 16.99c-2.215 5.094-6.997 6.21-12.07 8.204a4.7 4.7 0 0 1-1.705.325c-1.924 0-2.97 1.582-3.7-.375c-.942-2.535.293-5.376 2.76-6.344c2.684-1.053 4.111-3.077 5.185-5.818c1.096-2.795 1.17-3.941 1.166-6.988c-.005-2.437-.165-5.594 2.619-5.994\"/><path fill=\"#fcd53f\" d=\"m22.445 19.02l-9.46-4.344c-1.086 2.498-3.053 4.411-5.54 5.39c-2.881 1.132-4.807 4.23-3.23 7.386c3.151 6.304 18.23-.066 18.23-8.433\"/><path fill=\"#f9c23c\" fill-rule=\"evenodd\" d=\"M18.24 16.482a.75.75 0 0 1 .486.942c-1.98 6.201-7.756 9.065-12.918 9.33a.75.75 0 0 1-.077-1.498c4.738-.243 9.83-2.852 11.566-8.288a.75.75 0 0 1 .943-.486\" clip-rule=\"evenodd\"/><path fill=\"#fff478\" d=\"m23.24 26.467l-10.197-11.78h9.004c2.126.107 3.794 1.91 3.794 4.097v7.552c0 1.33-1.197 1.736-2.6.131\"/><\/g>",
"lemon":"<g fill=\"none\"><path fill=\"#86d72f\" d=\"M7 2.5L2 5c.82 2.32 3.617 3.814 6.117 2.814l6-2.5C13.297 2.984 9.802 1.27 7 2.5\"/><path fill=\"#fcd53f\" d=\"M14.924 4.6C9.52 6.507 6.69 12.45 8.592 17.87l1.253 3.558a10.38 10.38 0 0 0 8.929 6.908c.742.059 1.438.384 1.994.884c.8.721 1.948.989 3.027.605a3.04 3.04 0 0 0 1.983-2.372a3.4 3.4 0 0 1 .997-1.943c2.864-2.744 4.035-7.013 2.632-11.002l-1.252-3.558c-1.902-5.432-7.828-8.27-13.231-6.35\"/><\/g>",
"strawberry":"<g fill=\"none\"><path fill=\"#008463\" d=\"M15.98 2a1 1 0 0 1 1 1v4.41a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1\"/><path fill=\"#f8312f\" d=\"m18.18 29.01l5.27-5.97c5.67-6.43 1.11-16.55-7.47-16.55S2.84 16.61 8.51 23.04l5.27 5.97a2.94 2.94 0 0 0 4.4 0\"/><path fill=\"#1c1c1c\" d=\"M9.62 13.24c-.51 0-.93.42-.93.93v.93c0 .51.42.93.93.93s.93-.42.93-.93v-.93c0-.52-.42-.93-.93-.93m2.25 5.83c0-.51.42-.93.93-.93c.52 0 .93.42.93.93V20c0 .51-.42.93-.93.93s-.93-.42-.93-.93zm6.37 0c0-.51.42-.93.93-.93c.52 0 .93.42.93.93V20c0 .51-.42.93-.93.93s-.93-.42-.93-.93zm-3.18-4.9c0-.51.42-.93.93-.93s.93.41.93.93v.93c0 .51-.42.93-.93.93s-.93-.42-.93-.93zm.93 8.52c-.51 0-.93.42-.93.93v.93c0 .51.42.93.93.93s.93-.42.93-.93v-.93c0-.51-.42-.93-.93-.93m5.45-8.52c0-.51.42-.93.93-.93s.93.41.93.93v.93c0 .51-.42.93-.93.93s-.93-.42-.93-.93z\"/><path fill=\"#00d26a\" d=\"M6.14 11.44h5.54a5.43 5.43 0 0 0 4.296-2.103a5.43 5.43 0 0 0 4.293 2.103h5.54c0-3-2.43-5.44-5.44-5.44h-8.79c-3 0-5.44 2.44-5.44 5.44\"/><\/g>",
"grapes":"<g fill=\"none\"><path fill=\"#608842\" d=\"m3.143 10.067l5.477-2.01a5.835 5.835 0 0 1 7.489 3.466l-5.478 2.01a5.835 5.835 0 0 1-7.488-3.466\"/><path fill=\"#96c34a\" d=\"M17.495 2.182a1 1 0 0 1 .543 1.306c-.673 1.63-1.488 6.038.834 10.096a1 1 0 1 1-1.736.993c-2.716-4.746-1.78-9.835-.947-11.852a1 1 0 0 1 1.306-.543\"/><path fill=\"#321b41\" d=\"M27.055 25.828a4.099 4.099 0 1 1-8.197 0a4.099 4.099 0 0 1 8.197 0\"/><path fill=\"#533566\" d=\"M28.197 19.503a4.099 4.099 0 1 1-8.197 0a4.099 4.099 0 0 1 8.197 0\"/><path fill=\"#433b6b\" d=\"M24.099 17.287a4.099 4.099 0 1 0 0-8.198a4.099 4.099 0 0 0 0 8.198m-6.165 9.303a4.099 4.099 0 1 0 0-8.197a4.099 4.099 0 0 0 0 8.197\"/><path fill=\"#533566\" d=\"M16.845 18.373a4.099 4.099 0 1 1-8.197 0a4.099 4.099 0 0 1 8.197 0\"/><path fill=\"#6b438b\" d=\"M22.439 15.405a4.099 4.099 0 1 1-8.198 0a4.099 4.099 0 0 1 8.198 0\"/><\/g>",
"carrot":"<g fill=\"none\"><path fill=\"#00d26a\" d=\"m28.902 8.361l-.01.01a3.733 3.733 0 0 1-.24 5.01a3.72 3.72 0 0 1-5.27 0a3.72 3.72 0 0 1-1.078-2.278L20.5 12.908l-1.415-1.414l1.746-1.745a3.7 3.7 0 0 1-2.139-1.058a3.72 3.72 0 0 1 0-5.27a3.73 3.73 0 0 1 4.92-.31l.02-.02c1.45-1.46 3.81-1.45 5.27 0a3.72 3.72 0 0 1 0 5.27\"/><path fill=\"#ff822d\" d=\"m4.642 29.891l15.75-5.1c4.51-1.46 5.88-7.17 2.53-10.52l-5.2-5.2c-3.35-3.35-9.06-1.97-10.52 2.53l-5.1 15.75c-.51 1.57.97 3.05 2.54 2.54\"/><path fill=\"#ff6723\" d=\"M12.373 19.411c.49-.49.49-1.28 0-1.78l-5.38-5.38l-.87 2.68l4.47 4.47c.49.5 1.29.5 1.78.01m-3.78 4.55c-.49.49-.49 1.28 0 1.78l2.17 2.17l2.68-.87l-3.08-3.08a1.25 1.25 0 0 0-1.77 0m7.66-4.98c-.49-.5-.49-1.29 0-1.78s1.28-.49 1.78.01l5.43 5.43c-.5.66-1.14 1.22-1.9 1.65z\"/><\/g>",
"mushroom":"<g fill=\"none\"><path fill=\"#ffce7c\" d=\"M10.992 25.309L13.5 18.5H18l2.831 6.724A2 2 0 0 1 18.988 28h-6.12a2 2 0 0 1-1.876-2.691\"/><path fill=\"#f8312f\" d=\"M4 16c0-2.27.63-4.394 1.727-6.205L9.5 8l3.258-3.557A12 12 0 0 1 16 4c1.626 0 3.176.323 4.59.91l2.91 5.59l4.455 4.456Q28 15.472 28 16v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"/><path fill=\"#fbb8ab\" d=\"M12.79 4.434q.079.436.08.896c0 2.74-2.23 4.96-4.97 4.97a4.9 4.9 0 0 1-2.173-.506a12.03 12.03 0 0 1 7.062-5.36m7.784.468A6.6 6.6 0 0 0 19.43 8.63a6.632 6.632 0 0 0 8.528 6.353c-.384-4.567-3.324-8.406-7.385-10.081M14.94 17.04a2.74 2.74 0 1 0 0-5.48a2.74 2.74 0 0 0 0 5.48\"/><\/g>",
"bread":"<g fill=\"none\"><path fill=\"#f3ad61\" d=\"M27.34 25.593L15 30V16.5L29 13v10.238a2.5 2.5 0 0 1-1.66 2.355\"/><path fill=\"#e19747\" d=\"M14.59 3.262L3.202 7.556L17 19l10.98-3.8A3 3 0 0 0 30 12.364v-.904a5 5 0 0 0-3.239-4.679l-9.35-3.52a4 4 0 0 0-2.821 0\"/><path fill=\"#ffdea7\" d=\"M3 13.5v9.955a3 3 0 0 0 1.903 2.793l9.366 3.679A2 2 0 0 0 17 28.065V19l.157-.235a5.02 5.02 0 0 0-2.415-7.487L4.702 7.513A2 2 0 0 0 2 9.386v1.403a4 4 0 0 0 .672 2.219z\"/><path fill=\"#e19747\" d=\"M8 13.5a.5.5 0 1 1-1 0a.5.5 0 0 1 1 0m-2 1a.5.5 0 1 1-1 0a.5.5 0 0 1 1 0M7.5 17a.5.5 0 1 0 0-1a.5.5 0 0 0 0 1m-1.5.5a.5.5 0 1 1-1 0a.5.5 0 0 1 1 0M9.5 16a.5.5 0 1 0 0-1a.5.5 0 0 0 0 1m2.5-1.5a.5.5 0 1 1-1 0a.5.5 0 0 1 1 0m1.5 3.5a.5.5 0 1 0 0-1a.5.5 0 0 0 0 1m-1.5.5a.5.5 0 1 1-1 0a.5.5 0 0 1 1 0M9.5 20a.5.5 0 1 0 0-1a.5.5 0 0 0 0 1m-1.5.5a.5.5 0 1 1-1 0a.5.5 0 0 1 1 0M5.5 22a.5.5 0 1 0 0-1a.5.5 0 0 0 0 1m4.5 1.5a.5.5 0 1 1-1 0a.5.5 0 0 1 1 0m1.5-.5a.5.5 0 1 0 0-1a.5.5 0 0 0 0 1m2.5-1.5a.5.5 0 1 1-1 0a.5.5 0 0 1 1 0m-.5 3.5a.5.5 0 1 0 0-1a.5.5 0 0 0 0 1\"/><\/g>",
"cheese":"<g fill=\"none\"><path fill=\"#fcd53f\" d=\"M29 15.075c-1.27 0-2.38-1.03-2.38-2.31c0-1.314 1.096-2.31 2.38-2.31v-2.03c0-.87-.8-1.52-1.65-1.33l-10.94-.717l-11.34 5.627c-.62.14-1.07.69-1.07 1.33v9.01a2.121 2.121 0 0 1 0 4.24v2.01c0 .87.8 1.52 1.65 1.33l22.28-4.91c.62-.14 1.07-.69 1.07-1.33z\"/><path fill=\"#ffb02e\" d=\"m15.74 2.565l-11.02 9.56l23.35-4.99l-9.78-4.89c-.84-.42-1.84-.29-2.55.32m8.74 13.87a3.67 3.67 0 1 1-7.34 0a3.67 3.67 0 0 1 7.34 0m-11.87 5.55a2.12 2.12 0 1 0 0-4.24a2.12 2.12 0 0 0 0 4.24m6.35 1.14a1.14 1.14 0 1 1-2.28 0a1.14 1.14 0 0 1 2.28 0\"/><\/g>",
"egg":"<path fill=\"#f3ad61\" d=\"M16.331 2c-2.57 0-4.98 1.28-6.42 3.4l-.13.19A21.92 21.92 0 0 0 6.101 20l.08.8c.5 5.21 4.88 9.18 10.11 9.18c5.25 0 9.63-3.99 10.11-9.22l.09-.93a21.9 21.9 0 0 0-3.78-14.48A7.77 7.77 0 0 0 16.331 2\"/>",
"cake":"<g fill=\"none\"><path fill=\"#26eafc\" d=\"M8.5 10.998v-4.04c0-.29.12-.57.32-.77l.68-.67l.68.67c.2.2.32.48.32.77v4.04zm6.5 0v-4.04c0-.29.12-.57.32-.77l.68-.67l.68.67c.2.2.32.48.32.77v4.04zm6.5-4.04v4.04h2v-4.04c0-.29-.11-.57-.32-.77l-.68-.67l-.68.67c-.2.2-.32.48-.32.77\"/><path fill=\"#fcd53f\" d=\"m10.78 3.728l-.9-1.51a.45.45 0 0 0-.77 0l-.89 1.51c-.17.28-.25.61-.21.96c.08.69.63 1.24 1.32 1.31c.9.1 1.67-.6 1.67-1.49a1.7 1.7 0 0 0-.22-.78m6.5 0l-.89-1.51a.45.45 0 0 0-.77 0l-.89 1.51c-.17.27-.25.61-.21.96c.08.68.63 1.23 1.32 1.31c.9.1 1.67-.6 1.67-1.49c-.01-.28-.09-.55-.23-.78m5.61-1.51l.89 1.51c.14.23.22.5.22.78c0 .89-.76 1.59-1.67 1.49c-.68-.07-1.23-.62-1.31-1.31c-.04-.35.04-.69.21-.96l.89-1.51c.17-.29.6-.29.77 0\"/><path fill=\"#ffb02e\" d=\"m9.5 3.137l.61.78a.849.849 0 1 1-1.46.59c0-.23.09-.43.24-.59zm7.11.78l-.61-.78l-.61.79a.85.85 0 1 0 1.46.59c0-.24-.09-.44-.24-.6m6.5 0l-.61-.78l-.61.79a.85.85 0 1 0 1.46.59c0-.24-.09-.44-.24-.6\"/><path fill=\"#d3883e\" d=\"M27.75 29.998H4.25c-.69 0-1.25-.56-1.25-1.25v-13.75h26v13.75c0 .69-.56 1.25-1.25 1.25\"/><path fill=\"#ffdea7\" d=\"M2 12a3 3 0 0 1 3-3h22.01a3 3 0 0 1 3 3v5.557c0 .82-1.04 1.2-1.56.56c-.51-.63-1.43-.73-2.06-.23l-.24.19a4.01 4.01 0 0 1-4.93 0l-.46-.36c-.54-.42-1.29-.42-1.83 0l-.46.36a4.01 4.01 0 0 1-4.93 0l-.46-.36c-.54-.42-1.29-.42-1.83 0l-.46.36a4.01 4.01 0 0 1-4.93 0l-.24-.19c-.63-.49-1.55-.39-2.06.23c-.53.63-1.56.26-1.56-.56zm1 9.997h26v2H3z\"/><path fill=\"#00a6ed\" d=\"M15.15 11.15c-.2.2-.2.51 0 .71l.74.74c.2.2.51.2.71 0s.2-.51 0-.71l-.74-.74c-.2-.2-.52-.2-.71 0\"/><path fill=\"#ff6dc6\" d=\"M6.854 11.146a.5.5 0 0 0-.708.708l1 1a.5.5 0 0 0 .708-.708zm13 3a.5.5 0 0 0-.708.708l1 1a.5.5 0 0 0 .708-.708z\"/><path fill=\"#ff822d\" d=\"M25.854 11.854a.5.5 0 0 0-.708-.708l-1 1a.5.5 0 0 0 .708.708zm-14 3a.5.5 0 0 0-.708-.708l-1 1a.5.5 0 0 0 .708.708z\"/><path fill=\"#00a6ed\" d=\"M15.146 11.146a.5.5 0 0 1 .708 0l1 1a.5.5 0 0 1-.708.708l-1-1a.5.5 0 0 1 0-.708\"/><\/g>",
"coffee":"<g fill=\"none\"><path fill=\"#d3d3d3\" d=\"M14.5 30C20.851 30 26 24.851 26 18.5S20.851 7 14.5 7S3 12.149 3 18.5S8.149 30 14.5 30\"/><path fill=\"#9b9b9b\" d=\"M14.42 27.5c-5.17 0-9.38-4.7-9.38-9.87H23.8c0 5.17-4.21 9.87-9.38 9.87\"/><path fill=\"#e6e6e6\" d=\"M21.4 12.38a9.35 9.35 0 0 0-6.98-3.13a9.37 9.37 0 0 0-6.99 3.13H5.04v5.25c0 5.17 4.21 9.38 9.38 9.38c4.378 0 8.068-3.019 9.095-7.083l1.06-1.04s-.788-.652-.779-.996q.004-.13.004-.261v-5.25z\"/><path fill=\"#f4f4f4\" d=\"M23.79 12.38a9.38 9.38 0 1 1-1.08-4.372Q22.865 8 23.02 8c3.3 0 5.98 2.68 5.98 5.98a5.984 5.984 0 0 1-5.488 5.96a9.4 9.4 0 0 0 .285-2.056A3.994 3.994 0 0 0 27 13.98c0-2.03-1.53-3.718-3.507-3.952c.194.752.297 1.54.297 2.352\"/><path fill=\"#7d4533\" d=\"M14.41 20.67a8.29 8.29 0 0 0 8.29-8.29c0-4.578-5.035-7.29-8.29-7.29c-2.786 0-8.29 2.712-8.29 7.29a8.29 8.29 0 0 0 8.29 8.29\"/><path fill=\"#9b9b9b\" d=\"M6.14 12.966c.301-3.1 3.889-6.876 8.27-6.876c4.38 0 7.967 3.827 8.27 6.88q.02-.293.02-.59a8.29 8.29 0 1 0-16.56.586\"/><\/g>",
"milk":"<g fill=\"none\"><path fill=\"#aeddff\" d=\"m4.01 3.066l3.78 26.127a.95.95 0 0 0 .937.807h14.546a.934.934 0 0 0 .937-.807l3.78-26.127A.942.942 0 0 0 27.054 2H4.947a.942.942 0 0 0-.938 1.066\"/><path fill=\"#f3eef8\" d=\"m6.51 9.295l2.461 17.167c.04.309.31.538.62.538h12.806c.31 0 .58-.229.62-.538l2.47-17.167c.1-.688-.43-1.295-1.13-1.295H7.64c-.69 0-1.22.617-1.13 1.295\"/><path fill=\"#fff\" d=\"M24.856 5.215a1 1 0 1 0-1.98-.284L19.713 27h2.02z\"/><\/g>",
"sun":"<g fill=\"none\"><path fill=\"#ff822d\" d=\"M13.638 3.202a2.936 2.936 0 0 1 4.724 0a2.94 2.94 0 0 0 3.25 1.055a2.936 2.936 0 0 1 3.822 2.778a2.94 2.94 0 0 0 2.008 2.763a2.936 2.936 0 0 1 1.46 4.494a2.94 2.94 0 0 0 0 3.416a2.936 2.936 0 0 1-1.46 4.494a2.94 2.94 0 0 0-2.008 2.763a2.936 2.936 0 0 1-3.823 2.778a2.94 2.94 0 0 0-3.249 1.055a2.936 2.936 0 0 1-4.724 0a2.94 2.94 0 0 0-3.25-1.055a2.936 2.936 0 0 1-3.822-2.778a2.94 2.94 0 0 0-2.008-2.763a2.936 2.936 0 0 1-1.46-4.494a2.94 2.94 0 0 0 0-3.416a2.936 2.936 0 0 1 1.46-4.494a2.94 2.94 0 0 0 2.008-2.763a2.936 2.936 0 0 1 3.823-2.778a2.94 2.94 0 0 0 3.249-1.055\"/><path fill=\"#fcd53f\" d=\"M25.062 21.232c-2.89 5.005-9.29 6.72-14.294 3.83s-6.72-9.29-3.83-14.294s9.29-6.72 14.294-3.83s6.72 9.29 3.83 14.294\"/><\/g>",
"moon":"<g fill=\"none\"><path fill=\"#fcd53f\" d=\"M23.41 5.632c.5 2.04.56 4.26.02 6.56c-1.26 5.33-5.64 9.51-11.02 10.48c-2.91.53-5.68.13-8.09-.92c-.56-.25-1.09.39-.8.93c2.65 4.88 8.11 8 14.22 7.19c6.23-.83 11.22-5.91 11.97-12.15c.6-5.18-1.6-9.86-5.28-12.75c-.47-.36-1.16.08-1.02.66\"/><path fill=\"#f9c23c\" d=\"M27.87 12.562a1.57 1.57 0 1 1-3.14 0a1.57 1.57 0 0 1 3.14 0m-12.92 12.88a1.57 1.57 0 1 1-3.14 0a1.57 1.57 0 0 1 3.14 0m11.85-6.47a.99.99 0 1 0 0-1.98a.99.99 0 0 0 0 1.98m-2 3.01a3 3 0 1 1-6 0a3 3 0 0 1 6 0\"/><\/g>",
"star":"<path fill=\"#fcd53f\" d=\"m18.7 4.627l2.247 4.31a2.27 2.27 0 0 0 1.686 1.189l4.746.65c2.538.35 3.522 3.479 1.645 5.219l-3.25 2.999a2.23 2.23 0 0 0-.683 2.04l.793 4.398c.441 2.45-2.108 4.36-4.345 3.24l-4.536-2.25a2.28 2.28 0 0 0-2.006 0l-4.536 2.25c-2.238 1.11-4.786-.79-4.345-3.24l.793-4.399c.14-.75-.12-1.52-.682-2.04l-3.251-2.998c-1.877-1.73-.893-4.87 1.645-5.22l4.746-.65a2.23 2.23 0 0 0 1.686-1.189l2.248-4.309c1.144-2.17 4.264-2.17 5.398 0\"/>",
"cloud":"<g fill=\"none\"><path fill=\"#b4acbc\" d=\"M27.938 8.838c-3.896-3.797-10.104-3.78-13.963.026a5.036 5.036 0 0 0-5.987 2.065A7.457 7.457 0 0 0 1 18.374a7.47 7.47 0 0 0 1.62 4.644a7.48 7.48 0 0 0 5.96 2.946h12.69a9.37 9.37 0 0 0 7.634-3.925c3.012-3.956 2.677-9.635-.965-13.2z\"/><path fill=\"#f3eef8\" d=\"M14.55 9.704c3.46-3.55 9.14-3.61 12.69-.15c3.28 3.21 3.58 8.33.86 11.89a8.37 8.37 0 0 1-6.83 3.52H8.58c-2.11 0-3.98-1-5.17-2.56A6.47 6.47 0 0 1 2 18.374a6.457 6.457 0 0 1 6.589-6.458a4.04 4.04 0 0 1 5.624-1.849q.163-.184.337-.363\"/><\/g>",
"rainbow":"<g fill=\"none\"><path fill=\"#f8312f\" d=\"M30 4c0-1.105-.897-2.007-1.998-1.929A28.02 28.02 0 0 0 10.2 10.2a28.02 28.02 0 0 0-8.129 17.802C1.993 29.103 2.895 30 4 30c0 0 .61.018 1 0c2-8.5 2.64-11.99 7.32-16.68C17.01 8.63 23.5 6 30 5z\"/><path fill=\"#ffb02e\" d=\"M30 8V5a25 25 0 0 0-17.68 7.32A25.04 25.04 0 0 0 5 30h3c1-4 3.32-10.43 7.44-14.56C19.56 11.32 23.5 9.5 30 8\"/><path fill=\"#fff478\" d=\"M30 8v3c-5 .5-8.88 3-12.44 6.56C14 21.13 12 25 11 30H8c0-5.83 2.32-11.43 6.44-15.56A22 22 0 0 1 30 8\"/><path fill=\"#00d26a\" d=\"M19.69 19.69C16.69 22.69 15 26 14 30h-3c0-5.04 2-9.87 5.56-13.44C20.12 13 24.96 11 30 11v3c-4.5 1-7.31 2.69-10.31 5.69\"/><path fill=\"#3f5fff\" d=\"M30 17v-3c-4.24 0-8.31 1.69-11.31 4.69S14 25.76 14 30h3c0-3.45 1.37-6.76 3.81-9.19C23.25 18.37 26.56 17 30 17\"/><path fill=\"#8d65c5\" d=\"M30 18c0 1.105-.904 1.98-1.987 2.198a10.01 10.01 0 0 0-7.815 7.815C19.979 29.095 19.105 30 18 30h-1c0-3.45 1.37-6.76 3.81-9.19C23.25 18.37 26.56 17 30 17z\"/><\/g>",
"umbrella":"<g fill=\"none\"><path fill=\"#433b6b\" d=\"M16.98 3a1 1 0 1 0-2 0v19.964h2z\"/><path fill=\"#8d65c5\" d=\"M5.5 14.98c1.28 0 2.4.7 3 1.73c.1.16.27.26.46.26h.06c.19 0 .36-.1.46-.26a3.49 3.49 0 0 1 3-1.73c1.28 0 2.4.7 3 1.73c.1.16.27.26.46.26H16c.19 0 .36-.1.46-.26a3.49 3.49 0 0 1 3-1.73c1.28 0 2.4.7 3 1.73c.1.16.27.26.46.26h.06c.19 0 .36-.1.46-.26a3.49 3.49 0 0 1 3-1.73c1.34 0 2.5.76 3.08 1.88c.04.07.11.12.19.12c.12 0 .22-.1.22-.22C29.83 9.14 23.62 3 15.97 3S2.12 9.14 2 16.75c0 .12.1.22.22.22c.08 0 .16-.05.19-.12a3.5 3.5 0 0 1 3.09-1.87\"/><path fill=\"#8c5543\" d=\"M15.98 21.96a1 1 0 0 1 1 1v3.54a3.463 3.463 0 0 1-3.47 3.47a3.47 3.47 0 0 1-3.47-3.47a1 1 0 0 1 2 0c0 .81.655 1.47 1.47 1.47c.818 0 1.47-.652 1.47-1.47v-3.54a1 1 0 0 1 1-1\"/><\/g>",
"snowman":"<g fill=\"none\"><path fill=\"#b4acbc\" d=\"M23.62 12.155c0 1.072-.215 1.972-.659 2.694a11.18 11.18 0 0 1 3.779 8.386c0 1.544-.314 2.852-.934 3.935c-.623 1.086-1.518 1.883-2.58 2.456c-2.08 1.122-4.845 1.409-7.686 1.409s-5.607-.287-7.686-1.409c-1.062-.573-1.957-1.37-2.58-2.457c-.62-1.082-.934-2.39-.934-3.934c0-3.33 1.456-6.32 3.762-8.372c-.441-.725-.652-1.63-.652-2.708a8.074 8.074 0 0 1 8.08-8.08c4.46 0 8.09 3.616 8.09 8.08\"/><path fill=\"#433b6b\" d=\"M6.5 13.575a.5.5 0 0 0-1 0v1.607l-1.09-.954a.5.5 0 1 0-.659.753l2.35 2.054H4.95a.5.5 0 1 0 0 1h2.24q.025 0 .05-.003l1.67 1.46a.5.5 0 0 0 .658-.754l-3.072-2.685l.003-.058zm18.52-.5a.5.5 0 0 1 .5.5v1.607l1.091-.954a.5.5 0 1 1 .658.753l-2.36 2.064h1.111a.5.5 0 0 1 0 1h-2.256L22.11 19.49a.5.5 0 0 1-.658-.753l3.072-2.685l-.003-.058v-2.42a.5.5 0 0 1 .5-.5\"/><path fill=\"#fff\" d=\"M21.535 14.984c.687-.568 1.085-1.453 1.085-2.83c0-3.91-3.18-7.08-7.09-7.08s-7.08 3.16-7.08 7.08c0 1.39.392 2.278 1.072 2.846a10.19 10.19 0 0 0-4.182 8.235c0 5.63 4.57 6.8 10.2 6.8s10.2-1.17 10.2-6.8c0-3.39-1.657-6.396-4.205-8.251\"/><path fill=\"#0074ba\" d=\"M20.54 24.035h-1.01v.5c0 .26-.22.49-.49.49a.49.49 0 0 1-.49-.49v-.5h-1.03v.49a.49.49 0 0 1-.98 0v-.944a.7.7 0 0 1-.03-.196v-5.35h5.03v5.35q0 .084-.02.161v.989c0 .26-.22.49-.49.49a.49.49 0 0 1-.49-.49z\"/><path fill=\"#0084ce\" d=\"M8.815 14.081c-.256.287-.395.793-.395 1.614c0 3.93 3.19 4.39 7.12 4.39s7.12-.46 7.12-4.39c0-.836-.145-1.345-.41-1.63c-.933 1.941-3.53 1.94-6.585 1.94h-.378c-3.035.001-5.56.002-6.472-1.924\"/><path fill=\"#321b41\" d=\"m9.548 6.359l.293-.844l-.8-.332c-.44-1.03.03-2.22 1.06-2.66l1.81-.78c1.03-.44 2.21.03 2.65 1.06l-.403.846l.912.342l.251-.108a.711.711 0 1 1 .56 1.31l-6.04 2.59a.715.715 0 0 1-.94-.37c-.15-.36.01-.79.38-.94z\"/><path fill=\"#0074ba\" d=\"m15.074 3.99l-5.53 2.37l-.503-1.177l5.53-2.37z\"/><path fill=\"#ff6723\" d=\"m19.69 11.135l-4.06-.42c-.45 0-.81.36-.81.81s.36.81.81.81l4.06-.42c.22 0 .4-.18.4-.4s-.18-.38-.4-.38\"/><path fill=\"#433b6b\" d=\"M14.5 8a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-.5-.5m3 0a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-.5-.5\"/><path fill=\"#00a6ed\" d=\"M5.28 9.705h.2c.29 0 .53.24.53.53s-.24.53-.53.53h-.2l.15.13c.2.21.2.54 0 .75c-.21.21-.55.21-.75 0l-.14-.14v.2c0 .29-.24.53-.53.53s-.53-.24-.53-.53v-.2l-.14.15c-.21.21-.55.21-.75 0a.525.525 0 0 1 0-.75l.14-.14h-.2c-.29 0-.53-.24-.53-.53s.24-.53.53-.53h.2l-.15-.14a.525.525 0 0 1 0-.75c.21-.21.55-.21.75 0l.14.15v-.2c0-.29.24-.53.53-.53s.53.24.53.53v.2l.14-.15c.21-.21.54-.21.75 0c.2.21.2.54 0 .75zm22.44.23h-.11l.08-.08c.11-.11.11-.29 0-.4a.284.284 0 0 0-.4 0l-.08.08v-.11c0-.15-.13-.28-.28-.28s-.28.13-.28.28v.11l-.08-.08a.284.284 0 0 0-.4 0c-.11.11-.11.29 0 .4l.08.08h-.11c-.15 0-.28.13-.28.28s.13.28.28.28h.11l-.08.08c-.11.11-.11.29 0 .4s.29.11.4 0l.08-.08v.11c0 .15.13.28.28.28s.28-.13.28-.28v-.11l.08.08c.11.11.29.11.4 0s.11-.29 0-.4l-.08-.08h.11c.15 0 .28-.13.28-.28c0-.16-.12-.28-.28-.28m.96 13.02h.11c.16 0 .28.13.28.28s-.13.28-.28.28h-.11l.08.08c.11.11.11.29 0 .4s-.29.11-.4 0l-.08-.08v.11c0 .15-.13.28-.28.28s-.28-.13-.28-.28v-.11l-.08.08c-.11.11-.29.11-.4 0a.284.284 0 0 1 0-.4l.08-.08h-.11c-.15 0-.28-.13-.28-.28s.13-.28.28-.28h.11l-.08-.08a.283.283 0 0 1 .4-.4l.08.08v-.11c0-.15.13-.28.28-.28s.28.13.28.28v.11l.08-.08a.283.283 0 0 1 .4.4z\"/><path fill=\"#26c9fc\" d=\"M26.28 4.705h.2c.29 0 .53.24.54.52c0 .29-.24.53-.53.53h-.2l.14.14c.2.21.2.54 0 .75c-.21.21-.55.21-.75 0l-.14-.14v.21c0 .29-.24.53-.53.53s-.53-.24-.53-.53v-.2l-.14.14c-.21.21-.55.21-.75 0a.525.525 0 0 1 0-.75l.14-.14h-.2c-.29 0-.53-.24-.53-.53s.24-.53.52-.53h.2l-.14-.14a.525.525 0 0 1 0-.75c.21-.21.55-.21.75 0l.14.14v-.2c0-.29.24-.53.53-.53s.53.24.53.53v.2l.14-.14c.21-.21.54-.21.75 0c.2.21.2.54 0 .75zm-19.59.25h.1c.16 0 .29.13.29.28s-.13.28-.28.28h-.11l.08.08c.11.11.11.29 0 .4s-.29.11-.4 0l-.08-.08v.11c0 .15-.13.28-.28.28s-.28-.13-.28-.28v-.11l-.08.08c-.11.11-.29.11-.4 0a.284.284 0 0 1 0-.4l.08-.08h-.11c-.15 0-.28-.13-.28-.28s.13-.28.28-.28h.11l-.08-.08a.284.284 0 0 1 0-.4c.11-.11.29-.11.4 0l.08.08v-.11c0-.15.13-.28.28-.28s.28.13.28.28v.11l.08-.08c.11-.11.29-.11.4 0s.11.29 0 .4zm-2.03 14.98h-.11l.08-.08c.11-.11.11-.29 0-.4a.284.284 0 0 0-.4 0l-.08.08v-.11c0-.15-.13-.28-.28-.28s-.28.13-.28.28v.11l-.08-.08a.284.284 0 0 0-.4 0c-.11.11-.11.29 0 .4l.08.08h-.11c-.15 0-.28.13-.28.28s.13.28.28.28h.11l-.08.08c-.11.11-.11.29 0 .4s.29.11.4 0l.08-.08v.11c0 .15.13.28.28.28s.28-.13.28-.28v-.11l.08.08c.11.11.29.11.4 0s.11-.29 0-.4l-.08-.07h.11c.15 0 .28-.13.28-.28c0-.16-.13-.29-.28-.29\"/><\/g>",
"rose":"<g fill=\"none\"><path fill=\"#86d72f\" d=\"M15 30h3.867c3.276 0 5.963-2.545 6.133-5.68a.297.297 0 0 0-.3-.32l-3.506.01A5.27 5.27 0 0 0 17 26.169V22l1.34-.65c.27-.13.27-.52 0-.65L17 20.03v-1.8h-2v6.73l-1.35.67c-.27.13-.27.52 0 .65l1.35.67z\"/><path fill=\"#ca0b4a\" d=\"M14.79 12.13h.86c.04 0 .08-.01.12-.02c.07.03.14.06.22.06h.87c2.13 0 3.86-1.73 3.86-3.86V2.54c0-.28-.22-.5-.5-.5h-.87c-1.57 0-2.91.94-3.52 2.28A3.82 3.82 0 0 0 12.31 2h-.86c-.29 0-.52.23-.52.51v5.76c0 2.13 1.73 3.86 3.86 3.86\"/><path fill=\"#f8312f\" d=\"M11 4.5s3 0 5 3c2-3 5-3 5-3h1.113c.682 0 1.108.646.805 1.258C22.484 6.63 22 7.712 22 9c0 .944.223 1.554.458 2.198c.263.72.542 1.482.542 2.802c0 2.5-1 5-7 5s-7-2.5-7-5c0-1.03.25-1.765.5-2.5s.5-1.47.5-2.5c0-1.201-.36-2.222-.757-3.063c-.318-.672.132-1.437.875-1.437z\"/><\/g>",
"tree":"<g fill=\"none\"><path fill=\"#6d4534\" d=\"M18 22.24h-4v7.78h4z\"/><path fill=\"#44911b\" d=\"M25.9 15.2c.38-.76.6-1.62.6-2.53c0-2.91-2.19-5.3-5-5.63V7c0-2.76-2.24-5-5-5s-5 2.24-5 5v.04a5.662 5.662 0 0 0-4.4 8.16c-1.26.94-2.1 2.43-2.1 4.12c0 2.84 2.32 5.16 5.16 5.16h12.68c2.84 0 5.16-2.32 5.16-5.16c0-1.69-.84-3.18-2.1-4.12\"/><\/g>",
"spruce":"<g fill=\"none\"><path fill=\"#6d4534\" d=\"M19.157 30h-6.311c-.536 0-.943-.608-.826-1.243L12.535 26h6.933l.514 2.757c.108.635-.289 1.243-.825 1.243\"/><path fill=\"#44911b\" d=\"m14.877 6.714l-2.699 5.127c-.504.952.12 2.159 1.128 2.159h.602C11.747 14 10 15.592 10 17.561c0 .8.71 1.439 1.579 1.439h.144C9.116 19 7 21.227 7 23.971C7 25.649 8.294 27 9.878 27h12.244C23.716 27 25 25.639 25 23.971C25.01 21.227 22.894 19 20.277 19h.144C21.3 19 22 18.352 22 17.561C22 15.601 20.253 14 18.092 14h.602c1.007 0 1.632-1.196 1.128-2.16l-2.7-5.126c-.493-.952-1.741-.952-2.245 0\"/><\/g>",
"house":"<g fill=\"none\"><path fill=\"#f3c07b\" fill-rule=\"evenodd\" d=\"M10 8.834V3.523A.53.53 0 0 0 9.467 3H6.543A.53.53 0 0 0 6 3.523v8.646l-1 .833v16h22v-15L16.07 3.772z\" clip-rule=\"evenodd\"/><path fill=\"#8c5543\" d=\"M15.92 27.003H8.08c-.04 0-.08-.04-.08-.08v-10.53c0-.75.61-1.36 1.36-1.36h5.29c.75 0 1.36.61 1.36 1.36v10.53c-.01.04-.05.08-.09.08\"/><path fill=\"#402a32\" d=\"M14.5 21.002a.5.5 0 1 0 0-1a.5.5 0 0 0 0 1\"/><path fill=\"#d3d3d3\" d=\"M15.96 28.002H8c-.55 0-1-.45-1-1s.45-1 1-1h7.96c.55 0 1 .45 1 1s-.45 1-1 1\"/><path fill=\"#00f397\" d=\"M30 29.002H2v-.09c0-1.06.85-1.91 1.91-1.91h24.18c1.05 0 1.91.85 1.91 1.91z\"/><path fill=\"#f8312f\" d=\"m16.88 2.353l12.76 12.57c.48.47.48 1.23 0 1.69c-.47.47-1.24.47-1.72 0l-11.9-11.72l-11.94 11.76c-.47.47-1.24.47-1.72 0s-.48-1.23 0-1.7l12.8-12.6c.47-.47 1.24-.47 1.72 0\"/><path fill=\"#83cbff\" d=\"M23.14 21.002h-4.28c-.48 0-.86-.38-.86-.86v-4.28c0-.47.38-.86.86-.86h4.28c.47 0 .86.38.86.86v4.28c0 .48-.38.86-.86.86\"/><\/g>",
"car":"<g fill=\"none\"><path fill=\"#f8312f\" d=\"M24.64 10h-9.66c-1.06.04-2.04.61-2.63 1.49L12 12l-1.434 2.985L7.98 18h-3.1c-1.29 0-2.38.84-2.75 2l.266 1.5L2 23v1l14 1l14-1v-4.49c0-.51-.05-1.02-.14-1.51l-1.315-2.789s-.765-3.111-.785-3.171A3.41 3.41 0 0 0 24.64 10\"/><path fill=\"#9b9b9b\" d=\"M28.61 26H3.39C2.62 26 2 25.38 2 24.61V24h28v.61c0 .77-.62 1.39-1.39 1.39\"/><path fill=\"#26c9fc\" d=\"m12 12l-4.01 6h7.04c.53 0 .96-.43.96-.96v-4.08a.96.96 0 0 0-.96-.96zm11.01 6h-4.04a.96.96 0 0 1-.96-.96v-4.08c0-.53.43-.96.96-.96h4.04c.53 0 .96.43.96.96v4.08c0 .53-.43.96-.96.96m4.82-5.79l1.64 4.37c.17.46.3.94.38 1.42h-2.91a.96.96 0 0 1-.96-.96v-4c0-.57.47-1.04 1.04-1.04h.72s.07.15.09.21\"/><path fill=\"#e6e6e6\" d=\"M3.99 22v-1c0-.55-.45-1-1-1h-.85c-.1.29-.14.6-.14 1.27V23h.99c.55 0 1-.45 1-1\"/><path fill=\"#321b41\" d=\"M12.02 25.5a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0m14.98 0a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0\"/><path fill=\"#e6e6e6\" d=\"M10 25.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0m15 0a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0\"/><path fill=\"#ca0b4a\" d=\"M29.99 20h-.5c-.85 0-1.54.71-1.5 1.57c.04.81.74 1.43 1.55 1.43h.45z\"/><path fill=\"#321b41\" d=\"M11.13 19h.39c.27 0 .48-.22.48-.48v-2.04a.48.48 0 0 0-.48-.48h-.39c-.62 0-1.13.51-1.13 1.13v.74c0 .62.51 1.13 1.13 1.13\"/><\/g>",
"train":"<g fill=\"none\"><path fill=\"#ffb02e\" d=\"M6.527 20a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3\"/><path fill=\"#1c1c1c\" d=\"M29.027 28h-21v-4h21z\"/><path fill=\"#636363\" d=\"M7.027 9.41V7h10v2.41c0 .38-.15.74-.42 1.01L15.027 12v3.004H9.004V12l-1.557-1.58c-.27-.27-.42-.63-.42-1.01\"/><path fill=\"#636363\" d=\"M7.027 6L12 7l5.027-1V4c0-.55-.45-1-1-1h-8c-.55 0-1 .45-1 1zm.78 18h15.72V14H8.777c-1.52 0-2.75 1.23-2.75 2.75v5.47c0 .98.8 1.78 1.78 1.78\"/><path fill=\"#f92f60\" d=\"M29.017 24h-9.99V7.76c0-.97.78-1.75 1.75-1.75h6.49c.97 0 1.75.78 1.75 1.75zm-2.89-10c.49 0 .9-.4.9-.9V8.9c0-.5-.4-.9-.9-.9h-4.2c-.5 0-.9.4-.9.9v4.2c0 .5.4.9.9.9zm-19.1 15h-4.3c-.65 0-.97-.78-.51-1.24L7.027 23l1 1v5z\"/><path fill=\"#d3d3d3\" d=\"M29.027 22h-23v2h23z\"/><path fill=\"#ffb02e\" d=\"M17.027 6h-10v2h10z\"/><path fill=\"#636363\" d=\"M21 29a3 3 0 0 0 3-3a3 3 0 1 0 6 0a3 3 0 0 0-6 0a3 3 0 1 0-3 3m-8-2a2 2 0 1 1-4 0a2 2 0 0 1 4 0m2 2a2 2 0 1 1 0-4a2 2 0 0 1 0 4\"/><path fill=\"#d3d3d3\" d=\"M21 28a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-6-2h-4c-.55 0-1 .45-1 1s.45 1 1 1h4c.55 0 1-.45 1-1s-.45-1-1-1m14 0a2 2 0 1 1-4 0a2 2 0 0 1 4 0\"/><\/g>",
"plane":"<g fill=\"none\"><path fill=\"#9b9b9b\" d=\"m15 5.5l1.615-.512l.051-.052a1.14 1.14 0 0 0 .01-1.6a1.126 1.126 0 0 0-1.592-.011L14.022 4.38zm13.659 12.436l-.679.676L27 17.5l.442-1.415c.41-.169.9-.087 1.227.25a1.123 1.123 0 0 1-.01 1.601\"/><path fill=\"#cdc4d6\" d=\"m14.12 28.875l-1.348-5.554a26 26 0 0 0 4.825-3.61l3.428-3.254l3.443-1.551l1.943-3.563l2.295-2.18a4.163 4.163 0 0 0 .1-5.935a4.14 4.14 0 0 0-5.924.04L20.36 5.892l-4.1 1.727l-1.037 3.618l-2.96 3.08a26.2 26.2 0 0 0-3.646 4.813l-5.525-1.404a.9.9 0 0 0-.859.23c-.44.442-.2.993.24 1.454l9.95 10.087c.49.521 1.009.692 1.448.25a.9.9 0 0 0 .25-.872\"/><path fill=\"#00a6ed\" d=\"m27.793 5.77l-1.54-1.552a.73.73 0 0 0-1.032-.01a.713.713 0 0 0-.01 1.022l1.54 1.552a.73.73 0 0 0 1.032.01a.72.72 0 0 0 .01-1.022\"/><path fill=\"#0084ce\" d=\"m15.216 11.245l5.166-5.375L8.346 3.05c-.46-.11-.95-.04-1.37.19c-1.3.73-1.3 2.59-.01 3.32zm11.213.08l-5.42 5.147L25.46 24.7c.7 1.31 2.57 1.34 3.32.06c.24-.41.32-.89.22-1.36zM8.156 22.315a1.07 1.07 0 0 1 1.527.01c.43.421.42 1.111-.01 1.533L6.84 26.685a1.07 1.07 0 0 1-1.526-.01a1.08 1.08 0 0 1 .01-1.533z\"/><\/g>",
"sailboat":"<g fill=\"none\"><path fill=\"#fcd53f\" d=\"m14 3l8 15l-4 .468L14 18l-.358-7.5zm-1 3L8 18l2.5.468L13 18l.445-6z\"/><path fill=\"#ff8257\" d=\"m9 27l-3-5l10.5-1L27 22v5z\"/><path fill=\"#fff\" d=\"M13.5 2a.5.5 0 0 0-.5.5V18H7.5a.5.5 0 0 0 0 1H13v1l.5.27l.5-.27v-1h8.5a.5.5 0 0 0 0-1H14V2.5a.5.5 0 0 0-.5-.5\"/><path fill=\"#00a6ed\" d=\"M30.01 24c-1.75 0-1.75 1-3.51 1c-1.75 0-1.75-1-3.51-1c-1.75 0-1.74 1-3.49 1s-1.76-1-3.51-1s-1.74 1-3.49 1s-1.76-1-3.51-1s-1.75 1-3.49 1c-1.75 0-1.75-1-3.5-1v6h28z\"/><path fill=\"#ff9f2e\" d=\"M4 21a1 1 0 0 1 1-1h22a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1\"/><\/g>",
"bicycle":"<g fill=\"none\"><path fill=\"#f3eef8\" fill-rule=\"evenodd\" d=\"M12.5 24.5a5 5 0 1 1-10 0a5 5 0 0 1 10 0m-1.5 0a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0m18.5 0a5 5 0 1 1-10 0a5 5 0 0 1 10 0m-1.5 0a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0\" clip-rule=\"evenodd\"/><path fill=\"#321b41\" fill-rule=\"evenodd\" d=\"M12 24.5a4.5 4.5 0 1 1-9 0a4.5 4.5 0 0 1 9 0M7.5 30a5.5 5.5 0 1 0 0-11a5.5 5.5 0 0 0 0 11M29 24.5a4.5 4.5 0 1 1-9 0a4.5 4.5 0 0 1 9 0M24.5 30a5.5 5.5 0 1 0 0-11a5.5 5.5 0 0 0 0 11\" clip-rule=\"evenodd\"/><path fill=\"#d3d3d3\" d=\"M14 9.5a.5.5 0 0 0-.5-.5h-2a2.5 2.5 0 0 0 0 5h.164l-.636 1.264a.528.528 0 0 0 .944.472L12.845 14h.655a.5.5 0 0 0 0-1h-2a1.5 1.5 0 0 1 0-3h2a.5.5 0 0 0 .5-.5m6.104 3.983a.53.53 0 0 1 .413.62l-.5 2.5a.528.528 0 0 1-1.034-.207l.5-2.5a.53.53 0 0 1 .62-.414\"/><path fill=\"#f92f60\" d=\"M12.03 15.736a.58.58 0 0 0-1.06-.472l-4 9a.58.58 0 0 0 1.06.472l2.613-5.878l6.994 5.595a.58.58 0 0 0 .935-.352l1.22-6.918l4.274 7.485a.58.58 0 1 0 1.008-.576l-5.07-8.88a.58.58 0 0 0-1.076.187l-1.33 7.537l-6.468-5.175z\"/><path fill=\"#f9c23c\" d=\"m25.096 23.401l-6.871-1.383C17.05 21.858 16 22.79 16 24s1.04 2.141 2.225 1.982l6.87-.482c.52-.074.905-.52.905-1.05s-.395-.985-.904-1.049\"/><path fill=\"#9d5044\" d=\"M18 13a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1\"/><path fill=\"#533566\" d=\"M12 9.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5\"/><path fill=\"#f4f4f4\" d=\"M18 25a1 1 0 1 0 0-2a1 1 0 0 0 0 2\"/><\/g>",
"balloon":"<g fill=\"none\"><path fill=\"#3f5fff\" d=\"m13.935 19.007l-.002.002l-.002.003l-.008.009a2 2 0 0 0-.094.117a6 6 0 0 0-.23.325a8.4 8.4 0 0 0-.661 1.236C12.463 21.785 12 23.387 12 25.5c0 1.01-.228 1.666-.525 2.1c-.296.432-.704.708-1.176.885c-.83.312-1.736.289-2.412.272q-.21-.006-.387-.007a.75.75 0 0 0 0 1.5q.105 0 .269.006c.645.02 1.917.061 3.057-.366c.694-.26 1.38-.703 1.887-1.443c.505-.738.787-1.708.787-2.947c0-1.887.412-3.285.812-4.2a7 7 0 0 1 .542-1.014A4 4 0 0 1 15.06 20l.007-.008l-.001.001l.001-.001a.75.75 0 0 0-1.132-.984\"/><path fill=\"#3f5fff\" d=\"m15.545 19.09l-1.737-.744a.81.81 0 0 0-.68 1.468l1.69.845a.865.865 0 1 0 .727-1.569\"/><path fill=\"#f8312f\" d=\"M27 11a9 9 0 1 1-18 0a9 9 0 0 1 18 0\"/><path fill=\"#ca0b4a\" d=\"m15.208 21.648l-3.055-1.358a.787.787 0 1 1 .639-1.438l3.055 1.358a.787.787 0 0 1-.639 1.438\"/><path fill=\"#ff8687\" d=\"M24.162 6.838c.898.897 1.105 2.145.463 2.787s-1.89.434-2.787-.463c-.897-.898-1.104-2.146-.463-2.787c.642-.642 1.89-.435 2.787.463\"/><\/g>",
"gift":"<g fill=\"none\"><path fill=\"#fcd53f\" d=\"M24.888 30H7.112A2.093 2.093 0 0 1 5 27.914V15l10.877-3.06L27 15v12.914C27 29.06 26.06 30 24.888 30\"/><path fill=\"#f8312f\" d=\"M27 5.847c0-3.384-4.045-5.106-6.466-2.763L16 7.479l-4.533-4.395C9.045.73 5 2.463 5 5.847C5 7.04 5.957 8 7.142 8L16 10.17L24.858 8A2.157 2.157 0 0 0 27 5.847\"/><path fill=\"#ffb02e\" d=\"M27.662 8H4.337C3.6 8 3 8.6 3 9.342v4.316C3 14.4 3.6 15 4.338 15h23.324C28.4 15 29 14.4 29 13.658V9.342C29 8.6 28.4 8 27.662 8\"/><path fill=\"#ca0b4a\" d=\"M16.005 3C14.345 3 13 4.37 13 6.06V30h6V6.06C19.01 4.37 17.666 3 16.005 3\"/><\/g>",
"key":"<path fill=\"#f9c23c\" d=\"M16.248 4.526c2.662-2.69 6.868-3.384 10.038-1.34c4.436 2.851 4.894 8.935 1.396 12.47c-2.31 2.34-5.724 2.927-8.59 1.765a751 751 0 0 0-3.592 3.604a.96.96 0 0 1-.92.22c-.41-.12-.84-.12-1.3.03c-.53.18-.89.81-.87 1.1c.04.63-.06.9-.34 1.19c-.282.296-.58.327-.893.36c-.365.038-.749.078-1.147.54c-.4.47-.47 1.18-.33 1.71c.08.31-.02.68-.3.96c-.5.5-1.86 1.84-1.86 1.84c-1.03 1.03-2.65 1.34-3.91.61a3.205 3.205 0 0 1-.7-5.05l11.69-11.68a10 10 0 0 1-.285-.785c-.848-2.659-.04-5.57 1.913-7.544m7.636 1.3a1.886 1.886 0 0 0 0 2.638a1.84 1.84 0 0 0 2.611 0a1.886 1.886 0 0 0 0-2.638a1.84 1.84 0 0 0-2.611 0\"/>",
"book":"<g fill=\"none\"><path fill=\"#b4acbc\" fill-rule=\"evenodd\" d=\"M16 8.05A3.5 3.5 0 0 1 18.5 7h8c.743 0 1.39.404 1.734 1.003c.07.121.096.26.096.4v2.294L29 25.5a2.5 2.5 0 0 1-2.5 2.5h-21A2.5 2.5 0 0 1 3 25.5l.67-14.803V8.403c0-.14.026-.279.096-.4A2 2 0 0 1 5.5 7h8c.98 0 1.865.402 2.5 1.05\" clip-rule=\"evenodd\"/><path fill=\"#0074ba\" d=\"M17.732 30H28.5c.83 0 1.501-.678 1.501-1.505V27.44c0-.827-.67-2.441-1.501-2.441h-25C2.671 25 2 26.614 2 27.441v1.064C2 29.332 2.67 30 3.501 30h10.767a2 2 0 0 0 3.464 0\"/><path fill=\"#00a6ed\" fill-rule=\"evenodd\" d=\"M3.501 10H14v1h4v-1h10.499c.83 0 1.501.668 1.501 1.495v16c0 .827-.67 1.505-1.501 1.505H17.732a2 2 0 0 1-3.464 0H3.5c-.829 0-1.5-.668-1.5-1.495v-16.01C2 10.668 2.67 10 3.501 10M17.5 27.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0\" clip-rule=\"evenodd\"/><path fill=\"#b4acbc\" d=\"M13 8H5.803a1.5 1.5 0 0 0-1.248.668L3 11v14.5A1.5 1.5 0 0 0 4.5 27h23a1.5 1.5 0 0 0 1.5-1.5V11l-1.555-2.332A1.5 1.5 0 0 0 26.197 8H19v3h-6z\"/><path fill=\"#f3eef8\" d=\"M5.5 8h8a2.5 2.5 0 0 1 2.5 2.5V27l-.447-.894A2 2 0 0 0 13.763 25H5.5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1m13 0h8a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1h-8.264a2 2 0 0 0-1.736 1.007V9c.456-.607 1.182-1 2-1\"/><\/g>",
"clock":"<g fill=\"none\"><path fill=\"#d3d3d3\" d=\"M23.207 24.58C21 25.5 19.05 26 16.5 26c-2.788 0-4.5-.5-7.203-1.86l-2.586 2.237C5.317 27.588 6.11 30 7.905 30H24.09c1.796 0 2.599-2.412 1.194-3.623z\"/><path fill=\"#f8312f\" d=\"M16.5 27C22.299 27 27 22.299 27 16.5S22.299 6 16.5 6S6 10.701 6 16.5S10.701 27 16.5 27\"/><path fill=\"#fff\" d=\"M16.5 24a7.5 7.5 0 1 0 0-15a7.5 7.5 0 0 0 0 15\"/><path fill=\"#f9c23c\" d=\"M4.273 9.228c-.735-2.284.039-4.883 2.033-6.294s4.588-1.178 6.32.396c.542.497.484 1.4-.106 1.817l-6.601 4.66c-.6.416-1.414.132-1.646-.579m24.454 0c.735-2.284-.039-4.883-2.033-6.294s-4.588-1.178-6.32.396c-.542.497-.484 1.4.106 1.817l6.601 4.66c.6.416 1.414.132 1.646-.579\"/><path fill=\"#f8312f\" d=\"M15.168 16.445a1 1 0 0 1 1.387-.277l3 2a1 1 0 1 1-1.11 1.664l-3-2a1 1 0 0 1-.277-1.387\"/><path fill=\"#212121\" d=\"M16 11a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1\"/><\/g>",
"glasses":"<g fill=\"none\"><path fill=\"#533566\" d=\"M2.99 10a.997.997 0 0 0-.99.999V11c0 .5.252.75.504 1.002c.253.251.506.503.506 1.006v.155a4 4 0 0 0-.006.217v2.24c0 2.95 2.204 5.37 4.933 5.37H9.91c2.803 0 5.09-2.48 5.09-5.52v-1.473h.004c0-.536.314-.997.999-.997c.64 0 .959.397.997.894v1.576c0 3.04 2.28 5.51 5.087 5.51h1.975c2.723 0 4.948-2.4 4.948-5.36v-1.616h.003V13c0-.499.246-.748.492-.997c.245-.249.49-.497.495-.993v-.014a.997.997 0 0 0-.99-.996h-9.02a1 1 0 0 0-.18.017a3.02 3.02 0 0 0-1.854.933q-.124.117-.24.235c-.428.428-.819.819-1.713.819c-.914 0-1.29-.38-1.728-.821a10 10 0 0 0-.261-.257a3 3 0 0 0-1.815-.908A1 1 0 0 0 12.01 10z\"/><path fill=\"#83cbff\" d=\"M24.053 20.005c2.215 0 3.95-1.995 3.95-4.395v-2.23c0-1.31-.913-2.38-2.123-2.38h-5.76c-1.21 0-2.105 1.07-2.114 2.38v2.08c0 2.49 1.782 4.545 4.071 4.545zM14.005 15.47c0 2.48-1.799 4.534-4.095 4.534H7.946c-2.213 0-3.943-1.984-3.943-4.384v-2.24c0-1.31.91-2.38 2.117-2.38h5.763c1.208 0 2.123 1.07 2.123 2.38z\"/><path fill=\"#fff\" d=\"M25.773 15.901c1.014-.345 1.499-1.473 1.072-2.518c-.427-1.056-1.603-1.63-2.617-1.286c-1.015.345-1.5 1.474-1.073 2.519s1.603 1.63 2.617 1.285m-14 .004c1.014-.345 1.499-1.474 1.072-2.52c-.427-1.055-1.603-1.63-2.618-1.285c-1.014.335-1.498 1.474-1.072 2.52c.427 1.045 1.603 1.62 2.618 1.285\"/><\/g>",
"guitar":"<g fill=\"none\"><path fill=\"#d3d3d3\" d=\"M26.585 2.056c.35-.15.75.01.9.36c.07.16.07.33.01.48c-.04.14-.05.28.01.41l.35.77l-.65.28l-.34-.78a.6.6 0 0 0-.3-.28a.66.66 0 0 1-.34-.34c-.15-.35.01-.75.36-.9m-.68 1.08a.683.683 0 0 0-.9-.36c-.35.15-.51.55-.36.9c.07.16.19.27.34.34c.13.06.24.15.3.28l.34.78l.65-.28l-.34-.78a.58.58 0 0 1-.01-.41c.04-.14.04-.31-.02-.47m-1.59.72a.683.683 0 0 0-.9-.36c-.35.15-.51.55-.36.9c.07.16.19.27.34.34c.13.06.24.15.3.28l.34.78l.65-.28l-.34-.78a.53.53 0 0 1-.01-.41a.64.64 0 0 0-.02-.47\"/><path fill=\"#ca0b4a\" d=\"M16.525 23.076a3.1 3.1 0 0 1 2.49-2.77c.55-.11 1.09-.3 1.61-.56c.76-.38 1.07-1.31.69-2.07a1.546 1.546 0 0 0-2.07-.69c-1.29.65-2.85.4-3.88-.63a3.365 3.365 0 0 1-.02-4.73c.6-.61.63-1.59.03-2.2s-1.59-.61-2.19-.01c-.93.93-1.52 2.08-1.76 3.29c-.27 1.36-1.42 2.35-2.8 2.48c-1.66.15-3.27.86-4.53 2.13c-2.83 2.86-2.79 7.57.1 10.37c2.85 2.77 7.41 2.74 10.23-.08a7.3 7.3 0 0 0 2.1-4.53\"/><path fill=\"#f4f4f4\" d=\"M15.385 18.046c-.31-.11-.6-.29-.85-.54a2.7 2.7 0 0 1-.39-.5a2.3 2.3 0 0 1-.32-.9c-.06-.39-.29-.72-.62-.91c-.14-.08-.3-.13-.46-.15c-.47-.05-.93.17-1.18.58c-.31.51-.87.84-1.52.87c-1.09.04-2.13.45-2.92 1.25l-.02.02c-.99 1.02-.97 2.65.03 3.65l2.25 2.25c.94.94.22 2.21.21 3.1c0 .16.03.33.09.48c.27.7 1.08 1.03 1.78.75c.75-.3 1.43-.74 2.01-1.33c.51-.51.91-1.09 1.21-1.73c.28-.62.4-1.29.52-1.97c.16-.89.6-1.71 1.32-2.39c.54-.59 1.12-.92 1.94-1.11c.17-.04.54-.18.69-.28c.26-.17.32-.38.25-.56c-.21-.6-.72-.42-1.11-.35c-.67.13-1.24.06-1.42.04c-.05-.01-.09-.01-.14-.02c-.25-.04-1.01-.13-1.35-.25\"/><path fill=\"#9b9b9b\" d=\"m9.365 24.766l-2.41-2.41c-.1-.1-.26-.1-.36 0l-1.07 1.05c-.1.1-.1.26 0 .36l2.41 2.41c.1.1.26.1.36 0l1.06-1.06c.11-.09.11-.25.01-.35\"/><path fill=\"#d3d3d3\" d=\"m12.205 17.966l1.53 1.53c.24.24.24.62 0 .85a.61.61 0 0 1-.85 0l-1.53-1.53a.61.61 0 0 1 0-.85a.61.61 0 0 1 .85 0m-2.01 2.02l1.53 1.53c.23.23.23.61 0 .85a.61.61 0 0 1-.85 0l-1.53-1.53a.61.61 0 0 1 0-.85a.61.61 0 0 1 .85 0\"/><path fill=\"#635994\" d=\"M25.055 8.536L24.5 7l-1.325-.344l-9.53 9.53c-.25.25-.25.65 0 .89l.99.99c.25.25.65.25.89 0z\"/><path fill=\"#ca0b4a\" d=\"m26.195 8.406l1.08-1.81c.12-.2.36-.29.58-.2c.57.22 1.24.1 1.68-.38c.54-.58.55-1.49.02-2.07c-.52-.57-1.26-.58-1.97-.26l-4.1 1.89c-.45.25-.53.86-.17 1.23l1.7 1.7c.34.33.9.29 1.18-.1\"/><\/g>",
"drum":"<g fill=\"none\"><path fill=\"#ca0b4a\" d=\"M25.659 18.239v.03c0 5.37-4.35 10.73-9.73 10.73s-9.73-5.36-9.73-10.73q0-.225.01-.445v-4.715h1.498c1.724-2.671 4.76-4.41 8.222-4.41s6.497 1.739 8.222 4.41h1.508z\"/><path fill=\"#d3d3d3\" d=\"M8.353 18.156v7.753a.876.876 0 0 0 1.752 0v-6.048a9.8 9.8 0 0 1-1.752-1.705m6.71 3.614v7.049a.876.876 0 0 0 1.752 0V21.77a10 10 0 0 1-1.752 0m6.71-1.909v6.048a.876.876 0 0 0 1.752 0v-7.753a9.7 9.7 0 0 1-1.752 1.705\"/><path fill=\"#ffb02e\" d=\"M8.353 18.156v2.323a.876.876 0 0 0 1.752 0v-.618a9.8 9.8 0 0 1-1.752-1.705m6.71 3.614v1.649a.876.876 0 0 0 1.752 0v-1.65a10 10 0 0 1-1.753 0m6.71-1.909v.618a.876.876 0 0 0 1.752 0v-2.323a9.7 9.7 0 0 1-1.752 1.705m-5.834 6.752c.484 0 .876.392.876.876v1.73a.876.876 0 1 1-1.753 0v-1.73c0-.484.393-.876.877-.876m7.586-2.154a.876.876 0 0 0-1.752 0v1.27a.876.876 0 0 0 1.752 0zM9.23 23.573c.484 0 .876.392.876.876v1.28a.876.876 0 1 1-1.752 0v-1.28c0-.484.392-.876.876-.876\"/><path fill=\"#ffe5d9\" d=\"M15.939 22.809c5.357 0 9.7-4.343 9.7-9.7s-4.343-9.7-9.7-9.7s-9.7 4.343-9.7 9.7s4.343 9.7 9.7 9.7\"/><path fill=\"#d3d3d3\" d=\"M23.879 13.099c0-4.38-3.56-7.94-7.94-7.94s-7.95 3.57-7.94 7.94c0 4.38 3.56 7.94 7.94 7.94s7.94-3.56 7.94-7.94m-17.64.01c0-5.36 4.34-9.7 9.7-9.7c5.35 0 9.7 4.34 9.7 9.7s-4.34 9.7-9.7 9.7s-9.7-4.34-9.7-9.7m.03 6.2a9.724 9.724 0 0 0 9.67 8.68c5.01 0 9.14-3.8 9.67-8.68q.06.525.06 1.05c0 5.38-4.36 9.73-9.73 9.73c-5.38 0-9.73-4.36-9.73-9.73q0-.54.06-1.05\"/><path fill=\"#f3c07b\" d=\"m12.489 13.399l.91-.91l-9.59-10.16c-.4-.43-1.08-.44-1.5-.02s-.41 1.1.02 1.5zm7.02 0l-.91-.91l9.59-10.16c.4-.43 1.08-.44 1.5-.02s.41 1.1-.02 1.5z\"/><path fill=\"#f3ad61\" d=\"M12.619 14.439c.5.5 1.32.5 1.82 0s.5-1.32 0-1.82l-1.07-1.07c-.5-.5-1.32-.5-1.82 0s-.5 1.32 0 1.82zm6.76 0c-.5.5-1.32.5-1.82 0s-.5-1.32 0-1.82l1.07-1.07c.5-.5 1.32-.5 1.82 0s.5 1.32 0 1.82z\"/><\/g>",
"ball":"<g fill=\"none\"><circle cx=\"16\" cy=\"16\" r=\"13.527\" fill=\"#f4f4f4\"/><path fill=\"#bebebe\" d=\"M10.743 5.394a.5.5 0 0 0-.566-.424l-.495.07a.5.5 0 0 0-.424.566l.5 3.5a.5.5 0 0 0 .565.425l.495-.071a.5.5 0 0 0 .425-.566zm9.093 1.659a.5.5 0 0 0-.671-.224l-5 2.5a.5.5 0 0 0-.224.671l.224.447a.5.5 0 0 0 .67.224l5-2.5a.5.5 0 0 0 .224-.67zm4.412 2.891a.5.5 0 0 0-.536-.461l-.499.037a.5.5 0 0 0-.46.537l.5 6.646a.5.5 0 0 0 .535.46l.499-.037a.5.5 0 0 0 .461-.536zM9.336 11.553a.5.5 0 0 0-.671-.224l-5.823 2.912a.5.5 0 0 0-.274.397q-.02.195-.034.393a.5.5 0 0 0 .052.259l.079.158a.5.5 0 0 0 .67.223l6-3a.5.5 0 0 0 .224-.67zm5.042 2.299a.5.5 0 0 0-.684.18l-.252.432a.5.5 0 0 0 .18.684l6 3.5a.5.5 0 0 0 .684-.18l.252-.432a.5.5 0 0 0-.18-.684zm-4.085 1.629a.5.5 0 0 0-.54.457l-.5 6a.5.5 0 0 0 .457.54l.498.041a.5.5 0 0 0 .54-.456l.5-6a.5.5 0 0 0-.457-.54zm18.543 2.072a.5.5 0 0 0-.671-.224l-3 1.5a.5.5 0 0 0-.224.671l.224.448a.5.5 0 0 0 .67.223l3-1.5a.5.5 0 0 0 .224-.67zm-24.778.946a.5.5 0 0 0-.706-.038l-.311.28a.5.5 0 0 0-.151.491l.044.177a.5.5 0 0 0 .113.208l4.396 4.885a.5.5 0 0 0 .706.037l.371-.334a.5.5 0 0 0 .038-.706zm16.792 3.065a.5.5 0 0 0-.664-.245l-6.5 3a.5.5 0 0 0-.245.664l.21.454a.5.5 0 0 0 .664.244l6.5-3a.5.5 0 0 0 .244-.663zm2.464.909a.5.5 0 0 0-.558.434l-.5 4a.5.5 0 0 0 .434.558l.19.024a.5.5 0 0 0 .33-.073q.177-.113.351-.23a.5.5 0 0 0 .216-.352l.467-3.74a.5.5 0 0 0-.434-.559zM9.677 25.97a.5.5 0 0 0-.707 0l-.51.51a.5.5 0 0 0 .076.77q.221.148.448.286a.5.5 0 0 0 .614-.073l.432-.432a.5.5 0 0 0 0-.707zm3.773.43a.5.5 0 0 0-.7.1l-.3.4a.5.5 0 0 0 .1.7c1.098.824 2.408 1.357 3.57 1.685q.345.097.674.172a.5.5 0 0 0 .146.011a13.5 13.5 0 0 0 1.785-.243a.5.5 0 0 0-.064-.989a11 11 0 0 1-2.133-.395c-1.054-.297-2.176-.764-3.078-1.44\"/><path fill=\"#3f5fff\" d=\"m7.243 6.69l2.63-.658a1 1 0 0 0 .242-.096l3.66-2.033a1 1 0 0 0 .51-.79a12.96 12.96 0 0 0-7.384 3.602a1 1 0 0 0 .342-.026m-3.738 12.91A13 13 0 0 1 3 16c0-1.427.23-2.8.655-4.084L4 14.398V19.5zm20.855 6.357a12.95 12.95 0 0 1-6.178 2.862l.318-.318l4.5-2zM28.523 12.5A13 13 0 0 1 29 16a13 13 0 0 1-.834 4.592c-.43-.629-.8-1.642-.166-2.592c.8-1.2.667-4.167.5-5.5zm-5.715-7.577q.588.364 1.134.784l1.636 2.618a1 1 0 0 1-.14 1.238l-.886.885a1 1 0 0 1-1.221.15l-3.846-2.307A1 1 0 0 1 19 7.434V5.617a1 1 0 0 1 1.11-.994zM9.629 9.057l-2.237 3.354a1 1 0 0 0 .033 1.155l2.115 2.82a1 1 0 0 0 1.172.33l3.66-1.465a1 1 0 0 0 .628-.928V10.32a1 1 0 0 0-.804-.98l-3.54-.709a1 1 0 0 0-1.027.426m4.781 16.067l-.26 1.83c-.082.568-.63.99-1.201.942c-1.17-.098-2.865-.312-3.949-1.396c-1.1-1.1-1.572-2.02-1.812-2.76c-.138-.43.092-.88.495-1.082l1.798-.899a1 1 0 0 1 1.002.063l3.493 2.328a1 1 0 0 1 .435.974M19 22.198v-4.021a1 1 0 0 1 .629-.928l3.642-1.457a1 1 0 0 1 1.185.347l1.663 2.328a1 1 0 0 1 .044 1.095l-2.292 3.82a1 1 0 0 1-1.075.462l-3.013-.67a1 1 0 0 1-.783-.976\"/><path fill=\"#1c5cd7\" fill-rule=\"evenodd\" d=\"M30 16c0 7.732-6.268 14-14 14S2 23.732 2 16S8.268 2 16 2s14 6.268 14 14M16 29c7.18 0 13-5.82 13-13S23.18 3 16 3S3 8.82 3 16s5.82 13 13 13\" clip-rule=\"evenodd\"/><\/g>",
"heart":"<g fill=\"none\"><path fill=\"#f8312f\" d=\"M6 6c4.665-2.332 8.5.5 10 2.5c1.5-2 5.335-4.832 10-2.5c6 3 4.5 10.5 0 15c-2.196 2.196-6.063 6.063-8.891 8.214a1.764 1.764 0 0 1-2.186-.041C12.33 27.08 8.165 23.165 6 21C1.5 16.5 0 9 6 6\"/><path fill=\"#ca0b4a\" d=\"M16 8.5v3.05c1.27-2.685 4.425-6.27 9.658-5.713c-4.51-2.03-8.195.712-9.658 2.663m-4.054-2.963C10.26 4.95 8.225 4.887 6 6C0 9 1.5 16.5 6 21c2.165 2.165 6.33 6.08 8.923 8.173a1.764 1.764 0 0 0 2.186.04q.381-.29.785-.618c-2.854-2.143-6.86-5.519-9.035-7.462c-4.957-4.431-6.61-11.815 0-14.769a9.7 9.7 0 0 1 3.087-.827\"/><ellipse cx=\"23.477\" cy=\"12.594\" fill=\"#f37366\" rx=\"2.836\" ry=\"4.781\" transform=\"rotate(30 23.477 12.594)\"/><\/g>",
"bell":"<g fill=\"none\"><path fill=\"#ff822d\" d=\"M12.5 27.5c.448 1.442 1.838 2.5 3.5 2.5c1.663 0 3.052-1.058 3.5-2.5z\"/><path fill=\"#ffb02e\" d=\"M16 6.55c-.69 0-1.25-.56-1.25-1.25V3.25a1.25 1.25 0 0 1 2.5 0V5.3c0 .69-.56 1.25-1.25 1.25\"/><path fill=\"#f9c23c\" d=\"M27.6 22.843c-.96-.773-1.54-1.927-1.78-3.15l-1.73-8.9C23.32 6.85 19.94 4.01 16 4c-3.94.01-7.32 2.85-8.09 6.793l-1.73 8.9c-.24 1.223-.82 2.377-1.78 3.15a3.78 3.78 0 0 0-1.4 2.95v1.234c0 .542.43.973.95.973h24.1c.53 0 .95-.431.95-.973v-1.234c0-1.204-.55-2.258-1.4-2.95\"/><\/g>",
"candle":"<g fill=\"none\"><path fill=\"#ffdea7\" d=\"M19.629 30h-7.913c-.78 0-1.412-.631-1.412-1.412V15.47c0-.78.632-1.412 1.412-1.412h7.913c.78 0 1.412.632 1.412 1.412v13.118c0 .78-.632 1.412-1.412 1.412\"/><path fill=\"#9b9b9b\" d=\"M16.479 9.732h-1.613v2.372h1.613z\"/><path fill=\"#ffce7c\" d=\"M20.54 11.45h-9.735c-.997 0-1.805.808-1.805 1.804v4.643c0 .79.634 1.433 1.42 1.448c.812.015 1.476-.674 1.476-1.486v-2.345c0-.252.204-.455.456-.455h2.94c.192 0 .348.155.348.348v.764c0 .812.665 1.501 1.476 1.486a1.447 1.447 0 0 0 1.42-1.448v-.695a.456.456 0 1 1 .912 0v4.638c0 .812.664 1.502 1.476 1.486a1.447 1.447 0 0 0 1.42-1.448v-6.935c0-.997-.807-1.806-1.803-1.806\"/><path fill=\"#ffb02e\" d=\"m18.258 5.571l-1.85-3.15a.854.854 0 0 0-1.472 0l-1.855 3.16q-.036.058-.07.12L13 5.716a3.04 3.04 0 0 0-.373 1.585a3.066 3.066 0 0 0 3.004 2.927a3.047 3.047 0 0 0 2.627-4.658\"/><path fill=\"#fcd53f\" d=\"M15.673 9.036a1.663 1.663 0 1 0 0-3.326a1.663 1.663 0 0 0 0 3.326\"/><\/g>",
"shoe":"<g fill=\"none\"><path fill=\"#635994\" d=\"M18.5 11.41L14.79 7.7l.43-.43c1.51-1.51 4.08-.9 4.75 1.12l1.71 4.5z\"/><path fill=\"#9b9b9b\" d=\"m26.32 23.53l-5.05-11.79c-.26-.61-.17-.7-.64-1.17l-.52-.52c-.41-.41-1.08-.41-1.49 0s-1.08.41-1.49 0L12.7 5.61c-.41-.41-.41-1.08 0-1.49s.41-1.08 0-1.49l-.02-.02c-.82-.82-2.16-.82-2.98 0L2.35 9.97c-.45.45-.45 1.18 0 1.63l20.82 17.24c.45.45 4.67.86 5.12.41l.82-.56c3.09-2.72-2.04-3.42-2.79-5.16\"/><path fill=\"#e6e6e6\" fill-rule=\"evenodd\" d=\"M18.74 14.1c-.19-.19-.31-.45-.31-.74c0-.58.47-1.05 1.05-1.05h2.44a1.05 1.05 0 1 1 0 2.1h-2.44c-.28 0-.55-.12-.74-.31m1.59 3.34c-.19-.19-.31-.45-.31-.74c0-.58.47-1.05 1.05-1.05h2.44a1.05 1.05 0 1 1 0 2.1h-2.44c-.28 0-.55-.12-.74-.31m1.01 2.79c0 .29.12.55.31.74s.45.3.74.31h2.44a1.05 1.05 0 1 0 0-2.1h-2.44c-.58 0-1.05.47-1.05 1.05\" clip-rule=\"evenodd\"/><path fill=\"#635994\" d=\"m7.34 4.97l5.01 5.11a6.48 6.48 0 0 1 1.84 4.53l-.01 2.93L4.2 8.07z\"/><path fill=\"#bebebe\" d=\"M26.2 29.8s-4-.4-8.93-3.73C12.94 23.16 2.35 11.6 2.35 11.6c-.46-.46-.46-1.21 0-1.67l2.91-2.91s9.05 8.56 10.46 12.95c2.54 7.96 13.52 8.69 13.52 8.69l-.7.7c-.46.46-1.09.64-2.34.44\"/><\/g>",
"socks":"<g fill=\"none\"><path fill=\"#46a4fb\" fill-rule=\"evenodd\" d=\"M26.505 7.82a2 2 0 0 0-2-2h-4.69a2 2 0 0 0-1.924 1.448l4.192.355l4.344-.355a2 2 0 0 1 .078.551v.526L22.082 8l-4.269.346v.927l4.269.383l4.421-.383v1.078l-4.421-.288l-4.269.288v6.596c0 1.011-.337 2.017-1.025 2.757l-2.61 2.899c-.264.295-.58.705-.765 1.062c.167 1.401 4.968 6.59 6.086 5.43l5.623-5.743a5 5 0 0 0 1.382-3.45zm0 11.788l-4.678.39c-1.406 0 1.517 3.683 2.764 3.911l.532-.558a5 5 0 0 0 1.382-3.45z\" clip-rule=\"evenodd\"/><path fill=\"#3f5fff\" d=\"M26.504 9.272h-8.652v1.078h8.652zm-.077-2.005q.076.264.077.551v.526h-8.652v-.526q0-.287.076-.551zm.077 12.232h-4.945c-.154 0-.282.228-.282.381c.13 1.775 1.489 3.635 3.285 4.026c1.016-1 1.942-2.353 1.942-4.006zm-13.157 4.078c-.817 1.577-.984 3.54.396 4.924c1.952 1.96 4.898 1.435 5.85.498c.1-1.849-1.304-4.117-3.023-4.872c-1.175-.462-2.09-.802-3.223-.55\"/><path fill=\"#f9c23c\" fill-rule=\"evenodd\" d=\"M19.192 4.163a2 2 0 0 0-2-2h-4.69a2 2 0 0 0-1.923 1.449l4.191.355l4.345-.355a2 2 0 0 1 .077.551v.526l-4.422-.346l-4.268.346v.927L14.77 6l4.422-.383v1.078l-4.422-.289l-4.268.289v6.596c0 1.01-.337 2.017-1.025 2.757l-2.61 2.898c-.265.296-.58.706-.765 1.063c.199 1.676 4.804 5.187 5.785 5.304c-.139-.051.248.143.248.156v.043c.221-.146.503-.267.685-.456l4.99-5.36a5 5 0 0 0 1.382-3.45zm0 11.789l-4.678.389c-1.405 0 1.517 3.683 2.764 3.912l.533-.558a5 5 0 0 0 1.381-3.45z\" clip-rule=\"evenodd\"/><path fill=\"#3f5fff\" d=\"M19.191 5.616H10.5v1.078h8.691zm-.077-2.006q.076.264.077.552v.526H10.5v-.526q.001-.287.077-.552zm.117 12.342h-4.985a.276.276 0 0 0-.281.272a4.1 4.1 0 0 0 3.353 4.03l.532-.559a5 5 0 0 0 1.381-3.45zM6.07 20.088c-.817 1.577-.86 3.62.52 5.003c1.952 1.96 5.32 1.25 6.405-.172c.099-1.848-1.659-3.856-3.378-4.611c-1.175-.463-2.414-.473-3.547-.22\"/><\/g>",
"scissors":"<g fill=\"none\"><path fill=\"#9b9b9b\" d=\"m6.44 29.66l12.637-12.637L19 15l-1-1l-2-.042L5.74 24.21a3.36 3.36 0 0 0 0 4.75z\"/><path fill=\"#d3d3d3\" d=\"m13 15l-.05 2.03l12.63 12.63l.64-.63c1.31-1.31 1.3-3.56-.02-4.88L15.98 13.93H14zm4.05 2.03a1.07 1.07 0 1 1-2.14 0a1.07 1.07 0 0 1 2.14 0\"/><path fill=\"#f8312f\" d=\"M15.02 9.53c0 .99-.24 1.95-.65 2.79l1.62 1.62l-3.03 3.1l-1.67-1.65c-.84.41-1.79.65-2.79.65c-3.6 0-6.5-2.92-6.5-6.52S4.9 3 8.5 3s6.52 2.92 6.52 6.53m-9.54-.01c0 1.67 1.36 3.03 3.03 3.03s3.03-1.35 3.03-3.03c0-1.67-1.36-3.03-3.03-3.03S5.48 7.85 5.48 9.52m15.23 5.87l-1.643 1.627l-3.068-3.068l1.631-1.639a6.36 6.36 0 0 1-.65-2.79C16.98 5.92 19.9 3 23.5 3S30 5.92 30 9.52s-2.9 6.52-6.5 6.52c-.99 0-1.95-.24-2.79-.65m-.25-5.87c0 1.68 1.36 3.03 3.03 3.03s3.03-1.36 3.03-3.03s-1.36-3.03-3.03-3.03s-3.03 1.36-3.03 3.03\"/><\/g>",
"crown":"<g fill=\"none\"><path fill=\"#00a6ed\" fill-rule=\"evenodd\" d=\"M6.94 23.5a1.58 1.58 0 1 1-3.16 0a1.58 1.58 0 0 1 3.16 0m21.26 0a1.58 1.58 0 1 1-3.16 0a1.58 1.58 0 0 1 3.16 0\" clip-rule=\"evenodd\"/><path fill=\"#e19747\" fill-rule=\"evenodd\" d=\"m10.25 13.27l3.18 4.27l-6.59.76l2.12-4.89c-.51-.2-.87-.7-.87-1.28c0-.76.62-1.38 1.38-1.38a1.383 1.383 0 0 1 .78 2.52m12.76.14l2.12 4.89l-6.59-.76l3.18-4.27c-.36-.25-.6-.67-.6-1.14c0-.76.62-1.38 1.38-1.38s1.38.62 1.38 1.38c0 .58-.36 1.08-.87 1.28\" clip-rule=\"evenodd\"/><path fill=\"#ffb02e\" d=\"M29.98 13.09c0-.76-.62-1.38-1.38-1.38s-1.38.62-1.38 1.38c0 .28.09.55.23.76c-.22 0-.44.05-.65.19l-3.93 2.54c-.52.33-1.2.21-1.57-.29l-4.37-5.93a.7.7 0 0 0-.11-.13a1.721 1.721 0 1 0-1.66 0c-.04.04-.08.08-.11.13l-4.37 5.93c-.36.5-1.05.62-1.57.29l-3.93-2.54c-.21-.14-.43-.19-.65-.19c.15-.22.23-.48.23-.76c0-.76-.62-1.38-1.38-1.38S2 12.33 2 13.09s.62 1.38 1.38 1.38c.05 0 .1 0 .14-.01c-.13.23-.18.5-.12.79L6 28.22c.19.93 1.01 1.6 1.96 1.6h16.06c.95 0 1.77-.67 1.96-1.6l2.6-12.97c.06-.29 0-.57-.12-.79c.05 0 .1.01.14.01c.76 0 1.38-.62 1.38-1.38\"/><path fill=\"#00a6ed\" d=\"M15.99 26a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5\"/><path fill=\"#f8312f\" fill-rule=\"evenodd\" d=\"M11 23.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0m13 0a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0\" clip-rule=\"evenodd\"/><\/g>",
"cherries":"<g fill=\"none\"><path fill=\"#9ad02b\" d=\"M19.702 3.259C9.847 5.12 7.508 13.87 7.594 17.164l1.867-.059c.172-3.19 1.368-5.759 2.97-7.66l.006-.007c.493-.585.834-.99 1.333-.223l5.918 9.094l1.671-.894l-6.05-9.318c-.493-.765-.325-.964.277-1.36a11.7 11.7 0 0 1 2.419-1.134c.694-.224.862.128.935.302c1.76 4.226 3.826 5.872 5.004 6.356c1.83.692 3.193.927 5.623.1c.234-.08.316-.345.129-.647c0 0-1.64-2.567-3.236-5.421c0 0-1.822-3.807-6.758-3.034\"/><path fill=\"#f8312f\" fill-rule=\"evenodd\" d=\"M15 23.5a6.5 6.5 0 1 1-13 0a6.5 6.5 0 0 1 13 0m15.03 0a6.5 6.5 0 1 1-13 0a6.5 6.5 0 0 1 13 0\" clip-rule=\"evenodd\"/><\/g>",
"tulip":"<g fill=\"none\"><path fill=\"#86d72f\" d=\"M16.83 20.16h-2v8.253c-.748-1.858-2.56-3.183-4.68-3.183H8.08a.28.28 0 0 0-.28.28v.42c0 2.4 1.95 4.35 4.26 4.37l2.88.01a.3.3 0 0 0 .097-.02h1.793v-.007a.3.3 0 0 0 .12.027h2.07c2.7 0 4.9-2.15 5.04-4.81a.253.253 0 0 0-.25-.27l-2.88.01c-1.919.017-3.59 1.365-4.1 3.197z\"/><path fill=\"#f70a8d\" d=\"M20.83 19.26H10.81v-6.02c0-3.71 1.48-7.26 4.1-9.87l.01-.01c.48-.48 1.26-.48 1.74 0c2.67 2.62 4.17 6.21 4.17 9.95z\"/><path fill=\"#ff6dc6\" d=\"M24.64 4.11c0-.58-.37-1.08-.83-1.09c-3.27-.02-6.08 4.77-7.32 9.46c-.22.83-1.12.81-1.34-.02c-1.23-4.67-4.03-9.44-7.29-9.44c-.47 0-.85.49-.85 1.09v6.21L7 10.31c0 .39.02.78.05 1.16c.08 1.1.29 3.08.62 4.05c1.32 4.09 4.47 6.03 8.16 6.03c3.41 0 6.37-1.54 7.83-5.15c.63-1.46.99-4.06.99-5.84z\"/><\/g>",
"sunflower":"<g fill=\"none\"><path fill=\"#44911b\" d=\"M17.107 19.75h-2v8.228c-.755-1.844-2.56-3.158-4.67-3.158h-2.07a.28.28 0 0 0-.28.28v.42c0 2.4 1.95 4.35 4.26 4.37l2.88.01a.3.3 0 0 0 .097-.02h1.783v-.006a.3.3 0 0 0 .12.026h2.07c2.7 0 4.9-2.15 5.04-4.81a.253.253 0 0 0-.25-.27l-2.88.01c-1.92.017-3.59 1.365-4.1 3.197z\"/><path fill=\"#fcd53f\" d=\"M23.847 11.78c1.91.53 3.23 1.6 3.1 2.67s-1.66 1.78-3.63 1.84c1.32 1.48 1.85 3.1 1.15 3.93c-.69.82-2.36.58-4.04-.45c.3 1.96-.15 3.61-1.18 3.92s-2.3-.8-3.15-2.58c-.82 1.81-2.08 2.95-3.12 2.65c-1.03-.3-1.5-1.93-1.24-3.88c-1.67 1.07-3.35 1.34-4.06.52s-.21-2.43 1.07-3.93c-1.99-.02-3.54-.71-3.69-1.78s1.15-2.15 3.04-2.71c-1.66-1.09-2.58-2.52-2.13-3.49c.47-1 2.21-1.2 4.15-.58c-.83-1.85-.84-3.61.09-4.19c.89-.56 2.38.15 3.64 1.6c.34-1.89 1.25-3.25 2.31-3.22c.98.01 1.8 1.21 2.13 2.91c1.19-1.27 2.53-1.86 3.37-1.35c.92.55.95 2.24.19 4.06c1.89-.6 3.58-.42 4.05.55c.47.96-.42 2.4-2.05 3.51\"/><path fill=\"#8c5543\" d=\"M16 19a5.861 5.861 0 1 0 0-11.722A5.861 5.861 0 0 0 16 19\"/><path fill=\"#6d4534\" d=\"m21.118 10.281l-.8.8l1.117 1.117l.295-.295a5.9 5.9 0 0 1 .071 2.076l-.366-.366l-1.114 1.114l.96.958a5.9 5.9 0 0 1-2.462 2.594l-1.027-1.023l-1.106 1.106l.515.515a5.9 5.9 0 0 1-2.437-.008l.508-.507l-1.117-1.117l-1.013 1.012a5.9 5.9 0 0 1-1.916-1.717l1.11 1.11l1.112-1.112l-1.112-1.112l-1.112 1.112a6 6 0 0 1-.523-.891l.928-.928l-1.112-1.112l-.325.325a5.9 5.9 0 0 1 .07-1.994l.255.255l1.096-1.095l-.762-.76q.245-.45.564-.85l.905.902l1.12-1.12l-.88-.877a6 6 0 0 1 .885-.53l.702.7l1.12-1.12l-.107-.105a6 6 0 0 1 1.633-.007l-.113.113l1.112 1.112l.716-.716q.47.224.89.523l-.899.9l1.112 1.111l.935-.935q.322.395.572.842m-.392 6.264l-1.113-1.111l-1.114 1.115l1.114 1.11zM11.224 12.9l1.112 1.112l1.098-1.099l-1.113-1.11zm1.804-1.804l1.114 1.11l1.118-1.118l-1.112-1.111zm1.827-1.826l1.112 1.11l1.118-1.117l-1.112-1.112zm1.82 1.817l1.113 1.11l1.116-1.115l-1.112-1.112zm-1.825 1.825l1.114 1.11l1.116-1.117l-1.112-1.11zm-1.807 1.807l1.112 1.112l1.102-1.102l-1.114-1.11zm7.685-1.814L19.61 11.79l-1.116 1.115l1.118 1.116zm-1.822 1.822l-1.118-1.116l-1.116 1.117l1.119 1.115zm-1.822 1.823l-1.12-1.115l-1.102 1.103l1.117 1.117z\"/><\/g>",
"cart":"<g fill=\"none\"><path fill=\"#9b9b9b\" d=\"M7.17 21.757L22.94 23l1.042-4h.536c1.372 0 2.494 1.34 2.494 2.885V22c0 1.608-1.203 3-2.634 3H3c-.547 0-1 .382-1 .956S2.447 27 2.994 27h21.425C26.943 27 29 24.756 29 22v-.115C29 19.192 26.993 17 24.518 17h-.015l.004-.012a.495.495 0 0 0 .393-.469v-.038a.47.47 0 0 0-.168-.359L27.37 6H5.2C3.44 6 2 7.432 2 9.253l.52 8.495c.15 2.517 2.52 3.84 4.65 4.009M21.616 16H20v-4h2.605zm1.236-5H20V8.007l1.95.002c.84 0 1.45.776 1.25 1.582zM19 8.006V11h-4.38V8zm-5.38-.007V11h-4.6V7.994zm-5.6-.006V11H4.111L4 9.193c0-.666.54-1.204 1.21-1.204zM4.173 12H8.02v4h-3.6zm.308 5H8.02v2.83l-.68-.053c-1.34-.11-2.74-.875-2.82-2.149zm4.539 2.91V17h4.6v3.272zm5.6.44V17H19v3.62q0 .039.006.076zm5.38.25V17h1.369l-.679 2.747a1.28 1.28 0 0 1-.69.853M14.62 12H19v4h-4.38zm-5.6 0h4.6v4h-4.6z\"/><path fill=\"#bebebe\" d=\"M22.804 23.97c-.562-.131-.912-.688-.774-1.225l4.884-18.977c.138-.537.721-.871 1.282-.74c.562.132.912.69.774 1.227L24.086 23.23c-.138.547-.71.871-1.282.74\"/><path fill=\"#0084ce\" d=\"M27 5h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1M5.5 30a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3m18 0a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3\"/><\/g>",
"tractor":"<g fill=\"none\"><path fill=\"#00f397\" d=\"M15 7a1 1 0 1 0 0 2h.677l5.162.995L26 9V8a1 1 0 0 0-1-1zm11 9l-7-1.5l-8 1.5H5c-1.5 0-3 1.5-3 3.03v5.974C2 26.102 2.9 27 3.998 27h21.254A2.745 2.745 0 0 0 28 24.255v-5.82a2.43 2.43 0 0 0-2-2.396z\"/><path fill=\"#d3d3d3\" d=\"M10 17H9v-3.501c0-.28.22-.499.5-.499s.5.22.5.499z\"/><path fill=\"#9b9b9b\" d=\"M10 14H9v1h1z\"/><path fill=\"#321b41\" d=\"M30 24.51a5.5 5.5 0 1 1-11 0a5.5 5.5 0 0 1 11 0m-18.98 2a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0\"/><path fill=\"#d3d3d3\" d=\"M27 24.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0m-18 2a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0\"/><path fill=\"#26c9fc\" d=\"M15.68 9L11 16h14V9z\"/><path fill=\"#008463\" d=\"M18 9h-1v7h1zm8 0h-1v7h1zm-2.01 9A5.99 5.99 0 0 0 18 24a.5.5 0 1 1-1 0c0-3.865 3.123-7 6.99-7h5.52a.5.5 0 1 1 0 1zM5.52 21.51a.5.5 0 0 1 .5-.5h2.49a4.5 4.5 0 0 1 4.5 4.5a.5.5 0 1 1-1 0c0-1.934-1.566-3.5-3.5-3.5H6.02a.5.5 0 0 1-.5-.5\"/><path fill=\"#321b41\" d=\"M3.507 20H2v-1h1.507c.276 0 .493.22.493.5s-.217.5-.493.5m0 2H2v-1h1.507c.276 0 .493.22.493.5c0 .27-.217.5-.493.5M2 24h1.507c.276 0 .493-.23.493-.5c0-.28-.217-.5-.493-.5H2z\"/><\/g>",
"bus":"<g fill=\"none\"><path fill=\"#e6e6e6\" d=\"M30 9.94V20l-14 2l-14-2V9.94C2 8.87 2.87 8 3.94 8h24.12C29.14 8 30 8.87 30 9.94\"/><path fill=\"#26c9fc\" d=\"M6 18.14v-7.28c0-.47-.42-.86-.93-.86H2v9h3.07c.51 0 .93-.39.93-.86M8.93 10h4.15c.51 0 .92.39.93.86v7.27c0 .47-.42.86-.93.86H8.93c-.51 0-.93-.38-.93-.86v-7.27c0-.47.42-.86.93-.86m11.15 0h-4.15c-.51 0-.93.39-.93.86v7.27c0 .48.42.86.93.86h4.15c.51 0 .93-.39.93-.86v-7.27c-.01-.47-.42-.86-.93-.86m2.85 0h4.15c.51 0 .92.39.93.86v7.27c0 .47-.42.86-.93.86h-4.15c-.51 0-.93-.38-.93-.86v-7.27c0-.47.42-.86.93-.86\"/><path fill=\"#ffb02e\" d=\"M30 20v5.06c0 1.07-.87 1.94-1.94 1.94H3.94C2.87 27 2 26.13 2 25.06V20z\"/><path fill=\"#212121\" d=\"M2 10h3.07c.51 0 .93.39.93.86V12H2zm4.52 7h-.39C5.51 17 5 16.5 5 15.87v-1.74c0-.62.51-1.13 1.13-1.13h.39c.26 0 .48.21.48.48v3.04c0 .26-.21.48-.48.48m5.51 9.5a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0M23.51 30a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7\"/><path fill=\"#f92f60\" d=\"M30 21h-.5c-.85 0-1.54.71-1.5 1.57c.04.81.74 1.43 1.55 1.43H30z\"/><path fill=\"#fff478\" d=\"M2.91 25H2v-4h.91c.6 0 1.09.49 1.09 1.09v1.82c0 .6-.48 1.09-1.09 1.09\"/><path fill=\"#d3d3d3\" d=\"M10 26.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0m15 0a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0\"/><\/g>",
"mountain":"<g fill=\"none\"><path fill=\"#8c5543\" d=\"M11.024 8.305c4.777 3.247 6.179-3.367 11.296 1.202l7.432 9.884l-.006.002h.006V21.5l-7.252 6L2.776 22v-2.61z\"/><path fill=\"#7d4533\" d=\"M22.838 10.196a5 5 0 0 0-.369-.08q.222.082.45.188zM3.491 22.431l1.009-.93a2.416 2.416 0 0 1-.206-3.182l6.138-7.978c.288 0 .533.005.75.015c-.602-.28-1.22-.654-1.75-1.015l-7.557 10.05l.006.002h-.006V22z\"/><path fill=\"#00d26a\" d=\"M29.752 21.4c-1.499.785-3.593 1.689-5.777 2.19c-3.75.859-7.016.734-13.047-1.532c-4.071-1.529-7.421-1.062-9.053-.552v7.448h27.877z\"/><path fill=\"#fff\" d=\"M9.909 9.95c.686.43 1.455.836 2.128 1.03c1.843.531 2.906.313 4.718-.844c1.754-1.118 3.363-1.69 5.959-.104l-4.263-5.67c-1.85-1.378-3.726-.85-4.73.486z\"/><path fill=\"#cdc4d6\" d=\"M10.473 10.286c-.42-.237-.828-.5-1.188-.75l3.891-5.173a3.3 3.3 0 0 1 5.275 0l.16.213a3.303 3.303 0 0 0-4.435.787z\"/><\/g>",
"volcano":"<g fill=\"none\"><path fill=\"#9b9b9b\" d=\"M17.17 6a2 2 0 1 0 0-4a2 2 0 0 0 0 4\"/><path fill=\"#d3d3d3\" d=\"M19.17 8a2 2 0 1 0 0-4a2 2 0 0 0 0 4\"/><path fill=\"#e6e6e6\" d=\"M19.85 6h-3.68a2 2 0 1 0-4 0H11a2 2 0 1 0 0 4h1.533c.296 0 .467.197.467.467V13h6v-2.533c0-.266.208-.467.468-.467H22a2 2 0 1 0 0-4z\"/><path fill=\"#321b41\" d=\"m19.613 14.367l-9.48.625l-5.99 12.875A1.5 1.5 0 0 0 5.502 30h20s-4.92-14.044-5.89-15.633\"/><path fill=\"#533566\" d=\"m25.111 30l-2.487-6.395A2.52 2.52 0 0 0 20.278 22c-.772 0-1.466-.47-1.753-1.187L17 17v-2.382l4.613-.25l6.25 13.502a1.5 1.5 0 0 1-1.36 2.13z\"/><path fill=\"#ff6723\" d=\"M10 16v-.556c0-.216.255-.742.255-.742s.77-1.667 1.022-2.262c.14-.33.384-.897.764-1.212c.306-.254.731-.294 1.022-.294c.389 0 3.495.024 5.937.043c.657.005.999.163 1.422.81l1.201 2.583s.377.907.377 1.383V18a1 1 0 1 1-2 0a1 1 0 1 0-2 0v2a1 1 0 1 1-2 0v-1a1 1 0 1 0-2 0v7a1 1 0 1 1-2 0v-8c0-.643-.387-1-1-1s-1-.448-1-1\"/><path fill=\"#f4f4f4\" d=\"M16 10.6a3 3 0 1 0 0-6a3 3 0 0 0 0 6\"/><\/g>",
"whale":"<g fill=\"none\"><path fill=\"#00a6ed\" d=\"M24.084 6.594c3.2 2.35 4.876 5.615 4.916 9.875c0 4.455-.939 7.73-3.083 9.96c.896.678 1.52 1.165 1.52 1.165c.532.49.844 1.422-.53 1.422c-.475 0-.903.006-1.296.012c-1.124.016-1.965.029-2.799-.122a7 7 0 0 1-.496-.108q-.09.037-.182.072c-6.203-2.21-6.358-2.98-6.634-7.87c-.164-2.911-2.578-4.39-4.5-4.5c-1.494-.085-6.708-.34-8.955-.45q-.03-.58-.014-1.16c0-2.66 3.453-4.9 5.803-4.9h6.55c3.46 0 6.27 2.81 6.27 6.27c-.17 2.412 3.373 3.406 3.82.78c.492-2.895-.388-6.212-2.232-8.54c-.195-.047-.308-.047-.445.047c-1.258 1.258-2.238 1.312-3.93.914c-.074-.048-.157-.075-.235-.101c-.219-.073-.407-.135-.304-.595c.14-.625 1.219-1.671 1.219-1.671c.773-.907 1.906-1.094 2.375-1.04c.251.03.373.07.443.092c.06.02.081.026.112.002c.065-.052-.086-.367-.086-.367c-.164-.875-.141-1.406.363-2.111c0 0 .801-1.147 1.52-1.51c.718-.363 1.007 0 1.163.363c.493 1.146.555 2.57-.353 3.625l-.005.012c-.074.176-.097.231-.085.277c.005.022.018.04.036.069q.023.032.054.088\"/><path fill=\"#00a6ed\" d=\"M7.194 25h7.02l-3.73 2.84c-.99.75-2.19 1.16-3.43 1.16H3.672c-.51 0-.73-.65-.32-.96z\"/><path fill=\"#aeddff\" d=\"M21.244 28.4c-4.398-1.501-4.484-3.041-4.728-7.4l-.016-.281c-.164-2.911-3.766-4.61-5.687-4.719c-1.922-.11-8.766 0-8.766 0l.033.572c.608 7.195 6.288 14.053 13.936 13.523c2.493-.173 4.58-.599 6.3-1.297a5.3 5.3 0 0 1-1.072-.398\"/><path fill=\"#1c1c1c\" d=\"M15.517 15a.61.61 0 0 1-.604-.604v-.758c0-.33.274-.604.604-.604s.604.274.604.604v.758a.604.604 0 0 1-.604.604\"/><path fill=\"#26eafc\" d=\"M18.096 4.125a1.217 1.217 0 1 0 0-2.434a1.217 1.217 0 0 0 0 2.434M4.004 9a1 1 0 1 0 0-2a1 1 0 0 0 0 2m7-6.17c.53-.51 1.23-.83 2-.83c1.66 0 3 1.34 3 3v.47c0 .84-.69 1.55-1.53 1.53c-.81-.02-1.47-.68-1.47-1.5c0-.27-.23-.5-.5-.5c-.26 0-.47.19-.5.43l-.43 3.07c-.04.29-.28.5-.57.5s-.53-.21-.57-.5l-.43-3.07a.5.5 0 0 0-.5-.43c-.27 0-.5.23-.5.5c0 .82-.66 1.48-1.47 1.5c-.84.02-1.53-.69-1.53-1.53V5c0-1.66 1.34-3 3-3c.77 0 1.47.32 2 .83\"/><\/g>",
"honey":"<g fill=\"none\"><path fill=\"#d3883e\" d=\"M6 8a1 1 0 0 1 1-1h2.05l.048.047H22.93L22.988 7H25a1 1 0 1 1 0 2l-9 2l-9-2a1 1 0 0 1-1-1\"/><path fill=\"#b97028\" d=\"M4 16c-1-4.5 2-7 4-7l.059-.04H23.91L24 9c2 0 5 2.5 4 7l-.288 1l-.087.055l-11.627 4l-11.627-4L4.288 17zm2.452 8.5L7.75 29S8 30 9 30h14c1 0 1.25-1 1.25-1l1.298-4.5l-.167-.113l-9.398-3l-9.398 3z\"/><path fill=\"#8c5543\" d=\"M27.712 17H4.288l2.164 7.5h19.096z\"/><path fill=\"#6d4534\" d=\"M19.683 3.273a.75.75 0 0 1 .544.91l-.998 3.96a.75.75 0 1 1-1.454-.367l.998-3.96a.75.75 0 0 1 .91-.543\"/><path fill=\"#8c5543\" d=\"M21.5 4.002a2 2 0 1 1-4 0a2 2 0 0 1 4 0\"/><path fill=\"#f9c23c\" d=\"M9.047 7c1.04 6.128 4.452 5.73 4.452 5.73c2.321 0 2.776-1.122 3.206-2.18c.127-.313.252-.62.422-.892c.657-.986 1.77-.265 2.022 0c.645.695 1.353.569 1.353.569c1.61-.033 2.332-2.603 2.484-3.227zm12.599 5.632s-.355-.987-1.408-.96c-.222.019-.919.253-.815 1.315c.038.43.136 1.695 1.741 1.287c.638-.162.772-.879.482-1.642\"/><\/g>",
"octopus":"<g fill=\"none\"><path fill=\"#f8312f\" d=\"M7.311 17.654c.116.411.194.693-.592.596c-.444-.055-.838-.12-1.154-.171a7 7 0 0 0-.69-.095c-.167.006-.412.3-.125 1s.635 1.412.828 1.72l3.594-.892l-1.61-2.453l-.296.125q.022.088.045.17m17.402 0c-.116.411-.195.693.592.596c.444-.055.838-.12 1.154-.171c.32-.053.56-.092.69-.095c.166.006.412.3.125 1c-.288.7-.636 1.412-.828 1.72l-3.594-.892l1.61-2.453l.296.125q-.022.088-.046.17\"/><path fill=\"#ff5e59\" d=\"M8.177 18.841c.161.338.365.765-.802 1.034l-4.61 1.047c-.757.203-.645.509-.523.843q.03.078.055.157C2.74 23.36 6 25.812 8.157 25.5l4.156-3.719l-3.891-3.187l-.266.203zm15.8 0c-.161.338-.365.765.802 1.034l4.61 1.047c.757.203.645.509.523.843a3 3 0 0 0-.055.157c-.443 1.438-3.703 3.89-5.859 3.578l-4.156-3.719l3.89-3.187l.266.203z\"/><path fill=\"#ff8687\" d=\"m20.963 20.728l6.025 1.398c.158-.008.428.124.25.722c-.223.746-.768 2.297-4.28 2.287c-2.81-.009-3.24-2.63-3.103-3.939zm-9.713.553l-6.125.813c-.156-.021-.437.08-.312.656c.156.719.562 2.219 4.062 2.5c2.8.225 3.458-2.198 3.438-3.438z\"/><path fill=\"#ff5e59\" d=\"M10.953 21.36c.167.192.347.706-.265 1.218c-.613.513-3.745 3.276-5.235 4.594c-.288.255-.172.425.042.736l.052.076c1.002 1.48 6.125 3.938 10.14-1.218c.115-.148.206-.248.313-.25v.012l.035-.009l.034.01v-.013c.108.002.198.102.313.25c4.015 5.156 9.138 2.698 10.14 1.218l.052-.076c.214-.311.33-.481.042-.736c-1.49-1.318-4.622-4.081-5.234-4.594s-.433-1.026-.266-1.219l-1.102-.382l-3.98 1.285l-3.98-1.285z\"/><path fill=\"#ff8257\" d=\"M6.375 12a9 9 0 0 1 9-9H17a9 9 0 0 1 9 9v1.625a9 9 0 0 1-9 9h-1.625a9 9 0 0 1-9-9z\"/><path fill=\"#1c1c1c\" d=\"M6.375 15.25a1.719 1.719 0 1 0 0-3.438a1.719 1.719 0 0 0 0 3.438m19.188 0a1.719 1.719 0 1 0 0-3.437a1.719 1.719 0 0 0 0 3.437\"/><\/g>",
"goldapple":"<g fill=\"#fcd53f\"><path d=\"m28.979 17.003l-3.108.214c-.834.06-1.178 1.079-.542 1.608l2.388 1.955c.521.428 1.314.204 1.523-.428l.709-2.127c.219-.632-.292-1.273-.97-1.222M21.75 2.691l-.72 2.9c-.2.78.66 1.41 1.34.98l2.54-1.58c.55-.34.58-1.14.05-1.52l-1.78-1.29a.912.912 0 0 0-1.43.51M6.43 4.995l2.53 1.58c.68.43 1.54-.19 1.35-.98l-.72-2.9a.92.92 0 0 0-1.43-.52l-1.78 1.29c-.53.4-.5 1.19.05 1.53M4.185 20.713l2.29-1.92c.62-.52.29-1.53-.51-1.58l-2.98-.21a.92.92 0 0 0-.94 1.2l.68 2.09c.2.62.97.84 1.46.42m13.61 7.292l-1.12-2.77c-.3-.75-1.36-.75-1.66 0l-1.12 2.77c-.24.6.2 1.26.85 1.26h2.2a.92.92 0 0 0 .85-1.26\"/><path d=\"m17.565 3.324l1.726 3.72c.326.694.967 1.18 1.717 1.29l4.056.624c1.835.278 2.575 2.53 1.293 3.859L23.268 16a2.28 2.28 0 0 0-.612 1.964l.71 4.374c.307 1.885-1.687 3.293-3.354 2.37l-3.405-1.894a2.25 2.25 0 0 0-2.21 0l-3.404 1.895c-1.668.922-3.661-.486-3.355-2.37l.71-4.375A2.28 2.28 0 0 0 7.736 16l-3.088-3.184c-1.293-1.34-.543-3.581 1.293-3.859l4.055-.625a2.3 2.3 0 0 0 1.717-1.29l1.727-3.719c.819-1.765 3.306-1.765 4.124 0\"/><\/g>",
"spider":"<path fill=\"#635994\" d=\"M26.23 3a.5.5 0 0 0-1 0a8.2 8.2 0 0 1-4.75 7.447l-1.069.497l-.1-.044a3.82 3.82 0 0 0-1.23-5.48V4.37A1.375 1.375 0 0 0 16.709 3v1.948a4 4 0 0 0-1.09.001V3c-.76 0-1.37.62-1.37 1.37v1.057a3.82 3.82 0 0 0-1.22 5.473l-.107.046l-1.072-.5A8.2 8.2 0 0 1 7.1 3a.5.5 0 0 0-1 0a9.2 9.2 0 0 0 5.33 8.353l.398.186a8.04 8.04 0 0 0-2.574 2.698a8.45 8.45 0 0 1-5.765-6.32a.5.5 0 0 0-.978.207a9.45 9.45 0 0 0 6.29 7.018a8 8 0 0 0-.616 2.632a9.45 9.45 0 0 0-5.674 6.792a.5.5 0 0 0 .978.208a8.46 8.46 0 0 1 4.703-5.913a7.96 7.96 0 0 0 1.321 3.84A9.2 9.2 0 0 0 6.1 29.86a.5.5 0 0 0 1 0a8.2 8.2 0 0 1 3.02-6.364a7.98 7.98 0 0 0 6.05 2.764a7.98 7.98 0 0 0 6.046-2.76a8.2 8.2 0 0 1 3.014 6.36a.5.5 0 1 0 1 0c0-2.816-1.28-5.43-3.407-7.154a7.96 7.96 0 0 0 1.325-3.84a8.46 8.46 0 0 1 4.693 5.908a.5.5 0 0 0 .978-.208a9.45 9.45 0 0 0-5.663-6.788a7.9 7.9 0 0 0-.62-2.638a9.45 9.45 0 0 0 6.283-7.016a.5.5 0 1 0-.978-.208a8.45 8.45 0 0 1-5.76 6.32a8.1 8.1 0 0 0-2.578-2.697l.398-.185A9.2 9.2 0 0 0 26.23 3\"/>",
"bone":"<g fill=\"none\"><path fill=\"#9b9b9b\" fill-rule=\"evenodd\" d=\"M26.706 4.222c-.195-.952-.935-2.009-2.004-2.644c-1.131-.672-2.64-.879-4.287-.079c-1.81.879-2.459 2.298-2.568 3.59c-.097 1.155.237 2.183.357 2.55l.016.05c.055.17.067.301.055.396a.4.4 0 0 1-.13.247c-.344.344-4.054 4.019-6.757 6.696l-.031.031l-2.71 2.684c-.203.202-.317.277-.37.305c-.024.012-.027.012-.03.011h-.004a2 2 0 0 1-.33-.063l-.082-.02a10 10 0 0 0-.726-.157c-.796-.135-1.818-.215-2.831.083c-1.055.31-2.027 1.01-2.704 2.286c-1.521 2.864.315 6.492 3.8 6.6q.005.06.005.142c0 .89.447 2.1 1.383 2.966c1.003.928 2.505 1.406 4.432.855l.027-.008l.026-.01c1.692-.589 2.535-1.941 2.806-3.293c.243-1.216.049-2.522-.445-3.47c.09-.109.21-.244.38-.431c.696-.768 6.76-6.669 9.642-9.461c.138-.134.244-.183.342-.201c.106-.02.304-.023.65.107c1.271.475 3.8.723 5.613-1.77c.997-1.374.885-3.067.275-4.365c-.603-1.282-1.81-2.43-3.34-2.6a.8.8 0 0 1-.253-.058l-.003-.006a1.3 1.3 0 0 1-.084-.303l-.046-.26l-.006-.034c-.019-.11-.04-.235-.068-.366M13.477 23.744l.002.003z\" clip-rule=\"evenodd\"/><path fill=\"#fff\" d=\"M9.352 18.453c.953-.945 8.984-8.898 9.5-9.414c.515-.515.485-1.14.32-1.656c-.211-.656-1.225-3.575 1.68-4.984c2.671-1.297 4.609.726 4.875 2.023c.187.917.132 1.688 1.328 1.82c2.18.243 3.82 3.383 2.367 5.383s-3.43 1.805-4.453 1.422c-.933-.349-1.547-.165-2.04.313c-2.859 2.77-8.962 8.707-9.687 9.507s-.864.991-.61 1.415c.876 1.453.86 4.609-1.718 5.507c-3.219.922-4.539-1.64-4.539-2.86c0-1.046-.43-1.13-.93-1.14c-2.726-.055-4.195-2.867-2.992-5.132c1.098-2.069 3.016-2.102 4.484-1.852c1.175.2 1.461.594 2.415-.352\"/><path fill=\"#d3d3d3\" d=\"M25.828 4.983c.11.6.258 1.069 1.002 1.224c-.058.525-.203 1.056-.491 1.49a3.4 3.4 0 0 1-1.835 1.405a3.3 3.3 0 0 1-.94.15l-.067-.001l-.021-.001h-.008l-.002-.001h-.002s-.128.003 0 0a.5.5 0 0 1 .069-.998h.004l.03.001q.045.002.137-.006a2.3 2.3 0 0 0 .5-.098c.4-.125.9-.397 1.3-1.002c.268-.404.377-1.034.357-1.698a5 5 0 0 0-.033-.465M6.668 28.101c-.199-.425-.293-.846-.293-1.171c0-1.047-.43-1.13-.93-1.14h-.004c.057-.41.174-.812.38-1.161a3.4 3.4 0 0 1 1.76-1.497a3.3 3.3 0 0 1 .931-.199l.067-.002h.031s.152.002.002 0a.5.5 0 0 1-.018 1H8.59l-.03.001q-.045.002-.137.013a2.3 2.3 0 0 0-.495.125c-.39.145-.877.442-1.246 1.067c-.246.417-.322 1.052-.268 1.714c.04.495.146.938.251 1.227L6.656 28c1.531 1.157 3.12 1.352 4.61.219c1.4-1.065.512-3.152.297-3.658l-.032-.076c-.26-.65-.256-1.194.094-1.547c1.644-1.659 4.014-4.038 6.118-6.15a944 944 0 0 0 4.694-4.725c.344-.375.72-.532 1.594-.594c.269-.02.609.095.996.225c.872.292 1.985.665 3.067-.225c1.5-1.234 1.375-3.36.578-4.406h.056c1.19 1.12 1.733 3.132.694 4.562c-1.453 2-3.43 1.805-4.453 1.422c-.933-.349-1.547-.165-2.04.313c-2.859 2.77-8.962 8.707-9.687 9.507s-.864.991-.61 1.415c.876 1.453.86 4.609-1.718 5.507c-2.36.676-3.699-.52-4.246-1.688\"/><\/g>",
"piano":"<g fill=\"none\"><path fill=\"#9b9b9b\" d=\"M2 9h29v19c0 1.105-.927 2-2.071 2H4.07C2.927 30 2 29.105 2 28z\"/><path fill=\"#f4f4f4\" d=\"M4 7a1 1 0 0 0-1 1v20a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zm7 0a1 1 0 0 0-1 1v20a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zm6 1a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v20a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1zm8-1a1 1 0 0 0-1 1v20a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1z\"/><path fill=\"#533566\" d=\"M8 8a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1zm7 0a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1zm8-1a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1z\"/><path fill=\"#321b41\" d=\"M2 3c0-.552.464-1 1.036-1h26.928C30.536 2 31 2.448 31 3v6H2z\"/><\/g>",
"medal":"<g fill=\"none\"><path fill=\"#d3883e\" d=\"M10.52 7.521a3.435 3.435 0 0 0-4.213-2.369a2 2 0 0 0-.163.046c-2.493.831-2.691 4.214-.455 5.45l4.97 2.75a.866.866 0 1 0 .838-1.516l-4.97-2.75c-.982-.543-.823-1.956.16-2.288l.005-.002l.07-.018c.899-.25 1.834.27 2.093 1.175a.866.866 0 1 0 1.666-.478m11.939.478a1.7 1.7 0 0 1 2.118-1.168l.045.011l.007.002c.981.332 1.14 1.745.158 2.288l-4.97 2.75a.866.866 0 1 0 .84 1.516l4.97-2.75c2.235-1.236 2.037-4.619-.456-5.45a2 2 0 0 0-.164-.046a3.435 3.435 0 0 0-4.213 2.37a.866.866 0 1 0 1.666.477m-5.133 9.511v-4.22h-3.34v4.22c0 .74-.33 1.45-.9 1.92l-1.92 1.6h8.98l-1.92-1.6a2.51 2.51 0 0 1-.9-1.92\"/><path fill=\"#ffb02e\" d=\"M15.658 16.54a6.97 6.97 0 0 1-6.97-6.97V2.71c0-.39.32-.71.71-.71h12.53c.39 0 .71.32.71.71v6.86c0 3.85-3.12 6.97-6.98 6.97\"/><path fill=\"#6d4534\" d=\"M22.792 21.03H8.197c-.77 0-1.423.51-1.571 1.22l-1.614 7.09c-.073.33.19.64.549.64h19.878c.359 0 .622-.31.549-.64l-1.614-7.09c-.158-.71-.812-1.22-1.582-1.22\"/><path fill=\"#ffb02e\" d=\"M18.383 23.96h-5.766a.625.625 0 0 0-.613.64v1.81c0 .35.268.64.613.64h5.766c.335 0 .613-.28.613-.64V24.6c0-.35-.268-.64-.613-.64\"/><\/g>",
"dice":"<g fill=\"none\"><path fill=\"#f3eef8\" d=\"M13.883 2.451L4.494 6.504C3.532 6.934 3 8.024 3 9.127v13.041c0 1.514.546 2.81 1.857 3.39l9.286 4.044a4.53 4.53 0 0 0 3.714 0l9.286-5.047c1.31-.582 1.857-.873 1.857-2.387V9.127c0-1.103-.43-2.192-1.393-2.623l-9.49-4.053a5.2 5.2 0 0 0-4.234 0\"/><path fill=\"#b4acbc\" d=\"M4.857 25.559C3.547 24.977 3 23.682 3 22.168h26c0 1.514-.546 1.87-1.857 2.452l-9.286 4.981a4.53 4.53 0 0 1-3.714 0z\"/><path fill=\"#b4acbc\" d=\"M3 9.234a1.5 1.5 0 0 1 2.117-1.367l9.118 4.119A3 3 0 0 1 16 14.72v13.395a1.5 1.5 0 0 1-2.102 1.374l-9.701-4.254A2 2 0 0 1 3 23.404z\"/><path fill=\"#e1d8ec\" d=\"M29 9.254a1.5 1.5 0 0 0-2.117-1.367l-9.118 4.118A3 3 0 0 0 16 14.74v13.396a1.5 1.5 0 0 0 2.102 1.373l9.701-4.253A2 2 0 0 0 29 23.423z\"/><path fill=\"#433b6b\" d=\"M6.685 15.996c.82-.065 1.407-1.018 1.303-2.119c-.103-1.109-.854-1.946-1.673-1.873c-.82.066-1.407 1.019-1.303 2.12c.103 1.1.854 1.938 1.673 1.872m20.303-1.873c.104-1.1-.483-2.054-1.302-2.12c-.82-.065-1.57.773-1.674 1.873s.483 2.054 1.302 2.12c.82.073 1.57-.764 1.674-1.873m-13 9.754c.104 1.1-.483 2.054-1.303 2.12c-.82.065-1.57-.773-1.673-1.873c-.104-1.101.483-2.054 1.303-2.12c.82-.073 1.57.764 1.673 1.873m8.698-6.873c.82.065 1.406 1.018 1.302 2.119c-.103 1.109-.854 1.946-1.674 1.872c-.82-.065-1.406-1.018-1.302-2.119c.103-1.1.854-1.938 1.674-1.872m-1.698 7.119c.104-1.1-.483-2.054-1.302-2.12c-.82-.065-1.57.773-1.674 1.873s.483 2.054 1.302 2.12c.82.073 1.57-.764 1.674-1.873\"/><path fill=\"#f8312f\" d=\"M16 7.5c1.657 0 3-.448 3-1s-1.343-1-3-1s-3 .448-3 1s1.343 1 3 1\"/><\/g>",
"ladybug":"<g fill=\"none\"><path fill=\"#212121\" d=\"M13.57 1.75a.5.5 0 0 0-.865.5l1.429 2.472a6.96 6.96 0 0 0-5.08 6.22L7.827 9.71c-.21-.21-.33-.49-.33-.79v-2a.749.749 0 1 0-1.5 0v2c0 .7.27 1.36.77 1.86l2.45 2.45q.035.031.07.059a6.96 6.96 0 0 0 5.71 5.031v11.1c.33.03.66.05 1 .05s.67-.02 1-.05v-11.1a6.96 6.96 0 0 0 5.706-5.014a1 1 0 0 0 .075-.066l2.45-2.45c.5-.5.77-1.16.77-1.86v-2c0-.41-.34-.75-.75-.75s-.75.34-.75.75v2c0 .31-.12.59-.33.8l-1.226 1.226a6.96 6.96 0 0 0-5.245-6.277L19.1 2.25a.5.5 0 1 0-.865-.5l-1.59 2.75a7 7 0 0 0-1.474.019zm15.148 14.41c.15.15.34.22.53.22s.38-.08.53-.22c.29-.29.29-.77 0-1.06l-.67-.67c-.62-.62-1.44-.96-2.32-.96h-1.75c-.41 0-.75.34-.75.75s.34.75.75.75h1.75c.47 0 .92.18 1.26.52zm-1.47 13.28c-.41 0-.75-.34-.75-.75V26.6c0-.62-.24-1.2-.68-1.64l-2.56-2.56a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l2.56 2.56c.72.72 1.12 1.68 1.12 2.7v2.09c0 .41-.34.75-.75.75m-21.75-.77c0 .41-.34.75-.75.75s-.75-.34-.75-.75v-2.09c0-1.02.4-1.98 1.12-2.7l2.56-2.56c.29-.29.77-.29 1.06 0s.29.77 0 1.06l-2.56 2.56a2.3 2.3 0 0 0-.68 1.64zm-2.22-12.53c-.15.15-.34.22-.53.22s-.38-.08-.53-.22a.754.754 0 0 1 0-1.06l.67-.67c.62-.62 1.44-.96 2.32-.96h1.75c.41 0 .75.34.75.75s-.34.75-.75.75h-1.75c-.47 0-.92.18-1.26.52z\"/><path fill=\"#f8312f\" d=\"M15.5 9.46H9.318q-.001.007-.005.01q-.005.003-.005.01c-1 .755-1.868 1.674-2.563 2.717L8 15l-2.992 1.71a11 11 0 0 0-.12 1.64c0 5.8 4.44 10.56 10.11 11.07q.25.023.502.036zm1 19.996q.25-.013.497-.036c5.67-.51 10.11-5.27 10.11-11.07q-.001-.823-.116-1.613L24 15l1.253-2.8a11.1 11.1 0 0 0-2.565-2.72v-.02H16.5z\"/><path fill=\"#212121\" d=\"M19.898 14.92a3.9 3.9 0 1 1-7.8 0a3.9 3.9 0 0 1 7.8 0m-7.01 7.15a2.64 2.64 0 1 1-5.28 0a2.64 2.64 0 0 1 5.28 0m-6.07-9.88h-.07c-.9 1.34-1.51 2.89-1.75 4.55c.47.45 1.11.72 1.82.72c1.46 0 2.64-1.18 2.64-2.64s-1.18-2.63-2.64-2.63m18.42 0c.9 1.34 1.51 2.88 1.75 4.55c-.47.45-1.11.72-1.82.73c-1.46 0-2.64-1.18-2.64-2.64s1.18-2.64 2.64-2.64zm-3.49 12.52a2.64 2.64 0 1 0 0-5.28a2.64 2.64 0 0 0 0 5.28m-4.29 1.45a1.46 1.46 0 1 1-2.92 0a1.46 1.46 0 0 1 2.92 0\"/><\/g>",
"turtle":"<g fill=\"none\"><path fill=\"#c3ef3c\" d=\"M9 23.5A3.5 3.5 0 0 1 7.95 26H13v2.5a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 5 28.5v-1.535A3.5 3.5 0 1 1 9 23.5m18.51.035s1.922 1.845 2.175 2.065s.398.637.264.936a.83.83 0 0 1-.718.464H28v1.5a1.5 1.5 0 0 1-1.5 1.5h-5a1.5 1.5 0 0 1-1.5-1.5V26h7.039z\"/><path fill=\"#008463\" d=\"M16.423 13C9.985 13 5 17.668 5 24v3h23v-3c0-6.332-5.14-11-11.577-11\"/><path fill=\"#1c1c1c\" d=\"M5 22.5a.5.5 0 1 1-1 0a.5.5 0 0 1 1 0\"/><path fill=\"#00d26a\" d=\"M10.854 16.146a.5.5 0 0 0-.708.708c.426.425 1.32 1.045 2.605 1.51l-2.12 4.404c-1.325-.57-2.302-1.216-2.806-1.648a.5.5 0 1 0-.65.76C8.416 22.944 11.96 25 16.5 25s8.084-2.056 9.325-3.12a.5.5 0 1 0-.65-.76c-.504.432-1.483 1.079-2.81 1.65l-2.12-4.405c1.288-.465 2.182-1.085 2.609-1.511a.5.5 0 0 0-.708-.708C21.576 16.717 19.57 18 16.5 18s-5.075-1.283-5.646-1.854m8.423 2.514l2.155 4.476A14.8 14.8 0 0 1 16.5 24c-1.86 0-3.541-.37-4.936-.866l2.155-4.475c.815.207 1.746.341 2.781.341c1.033 0 1.963-.133 2.777-.34\"/><\/g>"};
RP.CHESSMEN={"pawn":"M19 22H5v-2h14zm-3-4H8l2.18-8H8V8h2.72l.07-.26A2.97 2.97 0 0 1 9.25 6.2c-.67-1.52.02-3.29 1.54-3.95c1.52-.67 3.29.02 3.95 1.54a2.99 2.99 0 0 1-1.54 3.95l.07.26H16v2h-2.18z","knight":"M19 22H5v-2h14zM13 2c-1.25 0-2.42.62-3.11 1.66L7 8l2 2l2.06-1.37c.44-.31 1.08-.19 1.39.27c.02.03.05.06.05.1c.3.59.19 1.3-.28 1.77l-4.8 4.8c-.55.56-.55 1.46.01 2.01c.26.26.62.42.99.42H17V6a4 4 0 0 0-4-4","bishop":"M19 22H5v-2h14zM17.16 8.26A8.94 8.94 0 0 1 19 13c0 2.76-3.13 5-7 5s-7-2.24-7-5c0-2.38 2.33-6.61 5.46-7.73c-.3-.36-.46-.81-.46-1.27a2 2 0 0 1 2-2a2 2 0 0 1 2 2c0 .46-.16.91-.46 1.27c.86.33 1.64.83 2.3 1.47l-4.55 4.55l1.42 1.42z","rook":"M5 20h14v2H5zM17 2v3h-2V2h-2v3h-2V2H9v3H7V2H5v6h2v10h10V8h2V2z","queen":"M18 3a2 2 0 0 1 2 2c0 .81-.5 1.5-1.17 1.82L17 13.15V18H7v-4.85L5.17 6.82C4.5 6.5 4 5.81 4 5a2 2 0 0 1 2-2a2 2 0 0 1 2 2c0 .5-.18.95-.5 1.3l2.8 3.05l.53-3.73C10.33 5.26 10 4.67 10 4a2 2 0 0 1 2-2a2 2 0 0 1 2 2c0 .67-.33 1.26-.83 1.62l.53 3.73l2.77-3.06A2 2 0 0 1 16 5a2 2 0 0 1 2-2M5 20h14v2H5z","king":"M19 22H5v-2h14zm-2-12c-1.42 0-2.74.77-3.45 2H13V7h3V5h-3V2h-2v3H8v2h3v5h-.55C9.35 10.09 6.9 9.43 5 10.54A4.013 4.013 0 0 0 3.5 16c.74 1.24 2.07 2 3.5 2h10a4 4 0 0 0 4-4a4 4 0 0 0-4-4"};

'use strict';
/* Drawing helpers and pictures shared by all games. Games register themselves in RP.G. */
RP.G = {};
RP.L = (sl,en) => RP.i18n.lang==='sl'?sl:en;
RP.kit = (() => {
  const INK='#432033', CREAM='#fff9f2', RED='#b32b4e', PINE='#1f6b63', HONEY='#f6a21e', PLUM='#6b4a94';
  const rr=(g,x,y,w,h,r,c)=>{ g.fillStyle=c; g.beginPath(); g.roundRect(x,y,w,h,r); g.fill(); };
  const circ=(g,x,y,r,c)=>{ g.fillStyle=c; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); };
  const ring=(g,x,y,r,c,w)=>{ g.strokeStyle=c; g.lineWidth=w; g.beginPath(); g.arc(x,y,r,0,7); g.stroke(); };
  const line=(g,c,w,...p)=>{ g.strokeStyle=c; g.lineWidth=w; g.lineCap=g.lineJoin='round'; g.beginPath(); p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])); g.stroke(); };
  const txt=(g,s,x,y,size,c,font)=>{ g.fillStyle=c||INK; g.font=`${font||'800'} ${size}px Nunito,sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(s,x,y+size*.05); };
  // A soft raised sheet the game lies on.
  const sheet=(g,x,y,w,h,r,c)=>{ rr(g,x+3,y+9,w-2,h-2,r,'rgba(40,12,25,.28)'); rr(g,x,y,w,h,r,c||CREAM); };
  const shuffle=(a,r)=>{ r=r||Math.random; for(let i=a.length-1;i>0;i--){ const j=r()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const range=n=>Array.from({length:n},(_,i)=>i);
  // Pictures are rasterised once.
  const pics={}; let ready=null;
  function load(){ return ready=ready||Promise.all(Object.entries(RP.PICS).map(([k,b])=>new Promise(done=>{ const i=new Image();
    i.onload=()=>{ const c=document.createElement('canvas'); c.width=c.height=224; c.getContext('2d').drawImage(i,0,0,224,224); pics[k]=c; done(); }; i.onerror=done;
    i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="224" height="224" viewBox="0 0 32 32">${b}</svg>`); }))); }
  const pic=(g,k,x,y,s)=>{ if(pics[k]) g.drawImage(pics[k],x-s/2,y-s/2,s,s); };
  return { INK,CREAM,RED,PINE,HONEY,PLUM, rr,circ,ring,line,txt,sheet,shuffle,range,load,pic,pics };
})();

'use strict';
/* Every game: name, one line for the box, three levels, and how to play. */
RP.SHELVES=[['pictures',['puzzle','diff','memory','mahjong','colour','quiz']],['logic',['cross','words','sudoku','guess','sort']],['tableg',['solitaire','chess','checkers','mill','domino','home']],['classic',['snake','bricks','blocks','hedgehog','crossing','tennis']]];
RP.RULES={sl:{
puzzle:['Sestavljanke','Odpri škatlo in sestavi fotografijo.',[],['Izberi škatlo in določi število koščkov.','Dotakni se škatle, nato še vrečke, da streseš koščke.','Povleci košček k sosedu. Ko se ujameta, klikne in ostaneta skupaj.','Pomagaj si z orodji: Slika, Predloga, Robovi in Razporedi.','Končano sliko uokviri in shrani.']],
diff:['Najdi razlike','Dve sliki, ki nista čisto enaki.',['5 razlik','7 razlik','10 razlik'],['Primerjaj obe sliki.','Ko opaziš razliko, se je dotakni na katerikoli sliki.','Najdena razlika dobi zelen krog.','Napačen dotik ne šteje, zato mirno poskušaj.']],
memory:['Spomin','Obrni karte in poišči pare.',['12 kart, 6 parov','20 kart, 10 parov','30 kart, 15 parov'],['Obrni dve karti.','Če sta enaki, ostaneta odprti.','Če nista, si zapomni, kje sta, in poskusi znova.','Igra je končana, ko najdeš vse pare. Manj potez je bolje.']],
colour:['Barvanje po številkah','Pobarvaj sliko polje za poljem.',['Velika polja, malo barv','Srednja polja','Majhna polja, več barv'],['Spodaj izberi barvo s številko.','Pobarvaj polja z enako številko. Označena so rumeno.','S prstom ali miško lahko potegneš čez več polj hkrati.','Ko barvo porabiš, igra sama izbere naslednjo.']],
quiz:['Kviz s slikami','Kratka vprašanja, štirje odgovori.',['5 vprašanj','10 vprašanj','15 vprašanj'],['Preberi vprašanje pod sliko.','Izberi enega od štirih odgovorov.','Pravilni odgovor se obarva zeleno.','Na koncu vidiš, koliko odgovorov je bilo pravilnih.']],
cross:['Križanka s slikami','Namesto opisov so slike.',['Majhna, več danih črk','Več besed, manj danih črk','Velika, malo danih črk'],['Slika v polju pove, katero besedo iščeš. Puščica pokaže smer.','Dotakni se slike ali polja, da izbereš besedo.','Vpiši črke s tipkovnico na zaslonu.','Pravilna beseda se obarva zeleno.','Namig vpiše eno črko.']],
words:['Osmerosmerka','Poišči besede, skrite med črkami.',['6 besed, 8 × 8 črk','9 besed, 10 × 10 črk','12 besed, 12 × 12 črk'],['Na seznamu so besede, ki jih iščeš.','Povleci čez besedo ali se dotakni njene prve in zadnje črke.','Na lahki stopnji besede tečejo v desno in navzdol.','Na težjih stopnjah so tudi poševne in obrnjene.']],
sudoku:['Sudoku','Številke od 1 do 9.',['Veliko danih številk','Manj danih številk','Malo danih številk'],['Vsaka vrsta, vsak stolpec in vsak kvadrat 3 × 3 mora imeti številke od 1 do 9.','Dotakni se praznega polja in izberi številko.','Napačna številka je rdeča in podčrtana.','S svinčnikom si zapišeš več možnosti v isto polje.']],
guess:['Ugani besedo','Roži ne pusti odpasti listov.',['9 cvetnih listov','7 cvetnih listov','6 cvetnih listov'],['Nad črtami piše, kaj iščeš, na primer žival.','Izbiraj črke, za katere misliš, da so v besedi.','Pri vsaki napačni črki roži odpade en list.','Ugani besedo, preden odpadejo vsi listi.']],
sort:['Razvrsti barve','V vsakem kozarcu naj bo ena barva.',['5 barv','7 barv','9 barv'],['Dotakni se kozarca, nato kozarca, v katerega želiš preliti.','Prelivaš lahko samo na enako barvo ali v prazen kozarec.','Vsaka barva ima tudi svoj znak.','Če se zatakne, razveljavi potezo ali uporabi namig.']],
solitaire:['Pasjansa','Zloži karte od asa do kralja.',['Odpiraš po eno karto','Odpiraš po tri karte','Po tri karte, kup obrneš dvakrat'],['Cilj je zložiti vse štiri barve zgoraj desno, od asa do kralja.','Na mizi karte nalagaš navzdol, izmenično rdečo in črno.','Dotakni se karte in sama gre na pravo mesto, ali pa jo povleci.','Dotakni se kupa zgoraj levo za novo karto.','Na prazen stolpec lahko položiš samo kralja.']],
mahjong:['Mahjong pari','Poberi enake ploščice.',['32 ploščic','62 ploščic','82 ploščic'],['Poišči dve enaki ploščici in se dotakni obeh.','Ploščica je prosta, če na njej ni druge in ima levo ali desno stran prosto.','Temnejše ploščice še niso proste.','Če zmanjka parov, igra ploščice sama premeša.']],
chess:['Šah','Klasika proti računalniku.',['Mil nasprotnik','Srednji nasprotnik','Močan nasprotnik'],['Igraš s svetlimi figurami in začneš.','Dotakni se figure. Pike pokažejo, kam lahko gre.','Cilj je matirati nasprotnikovega kralja.','Kmet, ki pride do konca, postane dama.','Potezo lahko razveljaviš, namig pa predlaga dobro.']],
checkers:['Dama','Preskakuj nasprotnikove figure.',['Mil nasprotnik','Srednji nasprotnik','Močan nasprotnik'],['Figure se premikajo poševno naprej za eno polje.','Nasprotnikovo figuro vzameš tako, da jo preskočiš. Jemanje je obvezno.','Figure, ki se lahko premaknejo, so označene.','Figura, ki pride do konca, dobi krono in gre lahko tudi nazaj.','Zmagaš, ko nasprotnik nima več poteze.']],
mill:['Mlin','Trije kamni v vrsti.',['Mil nasprotnik','Srednji nasprotnik','Močan nasprotnik'],['Najprej izmenično postavita po devet kamnov.','Trije tvoji kamni v isti črti so mlin. Takrat vzameš nasprotnikov kamen.','Ko so vsi kamni na plošči, jih premikaš po črtah.','Kdor ima samo še tri kamne, lahko skače kamorkoli.','Zmagaš, ko ima nasprotnik manj kot tri kamne ali nima poteze.']],
domino:['Domine','Ujemi število pik.',['Mil nasprotnik','Srednji nasprotnik','Močan nasprotnik'],['Dotakni se ploščice, ki se ujema z enim od koncev vrste.','Če ustreza obema koncema, se dotakni še konca, kamor jo želiš dati.','Če nimaš ustrezne, vzemi ploščico s kupa.','Zmaga, kdor prvi porabi vse. Če se igra zapre, zmaga manj pik v roki.']],
home:['Kdo bo prej doma','Kocka, figurice in malo sreče.',['1 nasprotnik','2 nasprotnika','3 nasprotniki'],['Vrzi kocko. S šestico pripelješ lisičko na začetek.','Izberi figuro, ki jo želiš premakniti. Prave poskakujejo.','Če pristaneš na nasprotniku, mora nazaj na začetek.','Po šestici mečeš še enkrat.','Zmaga, kdor prvi pripelje vse štiri figure domov.']],
snake:['Kača','Jej, rasti in ne ugrizni se.',['Počasna kača','Zmerna hitrost','Hitra kača'],['Kačo usmerjaš s potegom, puščicami na zaslonu ali tipkovnico.','Skozi steno pride na drugi strani nazaj. Pred začetkom lahko izbereš trdne stene.','Vsak sadež te podaljša in prinese točko.','Zvezda da pet točk, polžek te upočasni, škarje te skrajšajo.','Igra se konča, če se kača ugrizne.']],
bricks:['Razbijanje opek','Žogica, lopatica in barvni zid.',['Široka lopatica, počasna žogica','Srednje široka lopatica','Ozka lopatica, hitra žogica'],['Premikaj lopatico s prstom, miško ali puščicama.','Dotakni se zaslona, da izstreliš žogico.','Odbijaj jo in podri vse opeke.','Darilo razširi lopatico, srce da življenje, polžek upočasni žogico.','Podreti moraš tri zidove.']],
blocks:['Padajoče kocke','Zapolni cele vrste.',['Počasno padanje','Zmerna hitrost','Hitro padanje'],['Lik premikaš s potegom levo ali desno, dotik ga obrne.','Poteg navzdol ga spusti hitreje.','Polna vrsta izgine in prinese točke.','Igra se konča, ko kocke dosežejo vrh.']],
hedgehog:['Skriti ježki','Preišči vrt, ne zbudi ježkov.',['8 ježkov, 3 poskusi','14 ježkov, 2 poskusa','24 ježkov, 1 poskus'],['Dotakni se trave, da odkriješ polje.','Številka pove, koliko ježkov spi na sosednjih poljih.','Kjer sumiš, da je ježek, izberi Označi in posadi tulipan.','Odkrij vsa polja brez ježkov.']],
crossing:['Žabica čez cesto','Pripelji princa do kraljestva.',['Počasen promet, 5 življenj','Srednji promet, 4 življenja','Hiter promet, 3 življenja'],['Žabico premikaš s potegom, puščicami ali dotikom v želeno smer.','Na cesti se izogibaj vozilom.','Čez vodo skači po lokvanjih, ki te nosijo s seboj.','Na varno pripelji pet žabic.']],
tennis:['Namizni tenis','Odbijaj žogico proti računalniku.',['Počasna žogica','Srednja žogica','Hitra žogica'],['Tvoj lopar je spodaj. Premikaj ga s prstom, miško ali puščicama.','Rob loparja odbije žogico bolj postrani.','Z vsakim odbojem je žogica malo hitrejša.','Zmaga, kdor prvi doseže sedem točk.']]
},en:{
puzzle:['Jigsaw puzzles','Open a box and build the photo.',[],['Choose a box and the number of pieces.','Tap the box, then the bag, to pour out the pieces.','Drag a piece to its neighbour. When they fit, they click and stay together.','The tools help you: Picture, Guide, Edges and Tidy up.','Frame the finished picture and save it.']],
diff:['Spot the difference','Two pictures that are not quite the same.',['5 differences','7 differences','10 differences'],['Compare the two pictures.','When you see a difference, tap it in either picture.','A found difference gets a green ring.','A wrong tap does not count, so feel free to try.']],
memory:['Memory','Turn the cards and find the pairs.',['12 cards, 6 pairs','20 cards, 10 pairs','30 cards, 15 pairs'],['Turn two cards.','If they match, they stay open.','If not, remember where they are and try again.','The game ends when you find all pairs. Fewer moves are better.']],
colour:['Colour by numbers','Colour the picture square by square.',['Large squares, few colours','Medium squares','Small squares, more colours'],['Choose a numbered colour below.','Fill the squares with the same number. They are marked yellow.','Drag to fill several squares at once.','When a colour is finished, the next one is chosen for you.']],
quiz:['Picture quiz','Short questions, four answers.',['5 questions','10 questions','15 questions'],['Read the question under the picture.','Choose one of the four answers.','The right answer turns green.','At the end you see how many were right.']],
cross:['Picture crossword','Pictures instead of clues.',['Small, more letters given','More words, fewer letters given','Large, few letters given'],['The picture shows which word to find. The arrow shows the direction.','Tap a picture or a square to choose a word.','Type the letters with the on-screen keyboard.','A correct word turns green.','A hint fills in one letter.']],
words:['Word search','Find the words hidden in the letters.',['6 words, 8 × 8 letters','9 words, 10 × 10 letters','12 words, 12 × 12 letters'],['The list shows the words to find.','Drag across a word, or tap its first and last letter.','On the easy level words run right and down.','Harder levels also have diagonal and reversed words.']],
sudoku:['Sudoku','Numbers from 1 to 9.',['Many numbers given','Fewer numbers given','Few numbers given'],['Every row, column and 3 × 3 square must hold the numbers 1 to 9.','Tap an empty cell and choose a number.','A wrong number is red and underlined.','Use the pencil to note several options in one cell.']],
guess:['Guess the word','Do not let the flower lose its petals.',['9 petals','7 petals','6 petals'],['Above the lines you see what to look for, such as an animal.','Choose letters you think are in the word.','Each wrong letter costs the flower one petal.','Guess the word before all petals fall.']],
sort:['Sort the colours','One colour in every glass.',['5 colours','7 colours','9 colours'],['Tap a glass, then the glass to pour into.','You can pour only onto the same colour or into an empty glass.','Every colour also has its own sign.','If you get stuck, undo a move or use a hint.']],
solitaire:['Solitaire','Build the cards from ace to king.',['Turn one card','Turn three cards','Three cards, two turns of the pile'],['The goal is to build all four suits at the top right, from ace to king.','On the table, build downwards in alternating red and black.','Tap a card and it moves to the right place, or drag it.','Tap the pile at the top left for a new card.','Only a king may go to an empty column.']],
mahjong:['Mahjong pairs','Clear the matching tiles.',['32 tiles','62 tiles','82 tiles'],['Find two matching tiles and tap both.','A tile is free if nothing lies on it and its left or right side is open.','Darker tiles are not free yet.','If no pairs are left, the tiles are shuffled for you.']],
chess:['Chess','The classic against the computer.',['Gentle opponent','Medium opponent','Strong opponent'],['You play the light pieces and move first.','Tap a piece. Dots show where it can go.','The goal is to checkmate the other king.','A pawn that reaches the end becomes a queen.','You can undo a move, and a hint suggests a good one.']],
checkers:['Draughts','Jump over the other pieces.',['Gentle opponent','Medium opponent','Strong opponent'],['Pieces move diagonally forward by one square.','You capture by jumping over a piece. Capturing is compulsory.','Pieces that can move are marked.','A piece that reaches the end gets a crown and can also move back.','You win when the opponent has no move left.']],
mill:['Nine men\'s morris','Three stones in a row.',['Gentle opponent','Medium opponent','Strong opponent'],['First you take turns placing nine stones each.','Three of your stones on one line make a mill. Then you take an opponent\'s stone.','When all stones are placed, move them along the lines.','With only three stones left you may jump anywhere.','You win when the opponent has fewer than three stones or no move.']],
domino:['Dominoes','Match the number of pips.',['Gentle opponent','Medium opponent','Strong opponent'],['Tap a tile that matches one end of the row.','If it fits both ends, tap the end where you want it.','If nothing fits, draw a tile from the pile.','The first to use all tiles wins. In a blocked game, fewer pips win.']],
home:['First one home','A dice, tokens and a little luck.',['1 opponent','2 opponents','3 opponents'],['Roll the dice. A six brings a fox to the start.','Choose the token to move. The ones that can move bounce.','If you land on an opponent, it goes back to the start.','After a six you roll again.','The first to bring all four tokens home wins.']],
snake:['Snake','Eat, grow and do not bite yourself.',['Slow snake','Steady pace','Fast snake'],['Steer by swiping, with the on-screen arrows or the keyboard.','The snake goes through a wall and returns on the other side. You can choose solid walls before the start.','Each fruit makes you longer and gives a point.','The star gives five points, the snail slows you down, the scissors make you shorter.','The game ends if the snake bites itself.']],
bricks:['Brick breaker','A ball, a paddle and a colourful wall.',['Wide paddle, slow ball','Medium paddle','Narrow paddle, fast ball'],['Move the paddle with a finger, the mouse or the arrows.','Tap the screen to launch the ball.','Keep it in play and break all the bricks.','A gift widens the paddle, a heart gives a life, a snail slows the ball.','There are three walls to break.']],
blocks:['Falling blocks','Fill whole rows.',['Slow fall','Steady pace','Fast fall'],['Swipe left or right to move a shape, tap to turn it.','Swipe down to drop it faster.','A full row disappears and gives points.','The game ends when the blocks reach the top.']],
hedgehog:['Hidden hedgehogs','Search the garden, let them sleep.',['8 hedgehogs, 3 tries','14 hedgehogs, 2 tries','24 hedgehogs, 1 try'],['Tap the grass to uncover a square.','The number shows how many hedgehogs sleep next to it.','Where you suspect one, choose Mark and plant a tulip.','Uncover every square without a hedgehog.']],
crossing:['Frog crossing','Bring the prince to his kingdom.',['Slow traffic, 5 lives','Medium traffic, 4 lives','Fast traffic, 3 lives'],['Move the frog by swiping, with the arrows, or by tapping in a direction.','Avoid the vehicles on the road.','Cross the water on lily pads, which carry you along.','Bring five frogs to safety.']],
tennis:['Table tennis','Return the ball to the computer.',['Slow ball','Medium ball','Fast ball'],['Your bat is at the bottom. Move it with a finger, the mouse or the arrows.','The edge of the bat sends the ball off at an angle.','The ball gets a little faster with every hit.','The first to seven points wins.']]
}};

'use strict';
/* Canvas view: zoom/pan, dragging, magnetic snapping into groups.
   A group has an origin (x,y) and quarter turns (rot): world = origin + R(rot) * picture position. */
RP.board = (() => {
  let lensAt=null, lensTouch=false;
  let cv, g, P, groups=[], byPiece=[], view={x:0,y:0,z:1}, dpr=1, mode='free';
  let drag=null, pan=null, pinch=null, pointers=new Map(), dirty=true, raf=0, flash=null, reveal=null, pouring=null, anim=null, lastPointer=[0,0];
  const opts={ghost:false, edges:false, big:true, loupe:false, table:'light', inset:{t:84,r:76,b:104,l:14}};
  const hooks={change(){}, snap(){}, done(){}, turn(){}, grab(){}, past(){}};
  // Table surfaces: a puzzle mat of soft felt, or a wooden table with a felt mat.
  const TABLES={ cream:{bg:'#ead9bf',line:'#8a6a4a'}, sky:{bg:'#a9c6d6',line:'#456a80'}, light:{bg:'#5b8a7f',line:'#2f5a50'}, navy:{bg:'#2c3b57',line:'#5a6f96'}, wood:{bg:'#a86f41',line:'#7a4a24'}, rose:{bg:'#8e3b56',line:'#6f2a42'}, night:{bg:'#2e1a30',line:'#8a5f80'} };
  const PAPER='#fffaf1';
  // The table colour that differs most from the picture, so that loose pieces stand out on it.
  function bestTable(image,dark){
    const c=document.createElement('canvas'); c.width=c.height=40; const q=c.getContext('2d',{willReadFrequently:true}); q.drawImage(image,0,0,40,40); const d=q.getImageData(0,0,40,40).data;
    const lab=(r,g,b)=>{ const f=v=>{ v/=255; return v<=.04045?v/12.92:((v+.055)/1.055)**2.4; }, R=f(r),G=f(g),B=f(b), t=v=>v>.008856?Math.cbrt(v):7.787*v+.1379, X=t((.4124*R+.3576*G+.1805*B)/.9505), Y=t(.2126*R+.7152*G+.0722*B), Z=t((.0193*R+.1192*G+.9505*B)/1.089); return [116*Y-16,500*(X-Y),200*(Y-Z)]; };
    const px=[]; for(let i=0;i<d.length;i+=16) px.push(lab(d[i],d[i+1],d[i+2]));
    // Dark pieces vanish on a dark table, so that one is only for pale pictures.
    const Ls=px.map(p=>p[0]).sort((a,b)=>a-b), pale=Ls[Ls.length*.1|0]>38&&Ls[Ls.length>>1]>66;
    let best='cream', top=-1; for(const id of dark?['light','navy']:['cream','sky','light',...(pale?['navy']:[])]){ const h=TABLES[id].bg, L=lab(...[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))), v=px.map(p=>Math.hypot(p[0]-L[0],p[1]-L[1],p[2]-L[2])).sort((a,b)=>a-b), k=v[v.length*.12|0]*1.4+v[v.length*.35|0]; if(k>top){ top=k; best=id; } }
    return best;
  }

  const turn=(r,x,y)=>r===1?[-y,x]:r===2?[-x,-y]:r===3?[y,-x]:[x,y];
  // Centre of a piece in world coordinates.
  function centre(gr,p){ const [x,y]=turn(gr.rot,(p.col+.5)*P.pw,(p.row+.5)*P.ph); return [gr.x+x, gr.y+y]; }
  function placeAt(gr,p,cx,cy){ const [x,y]=turn(gr.rot,(p.col+.5)*P.pw,(p.row+.5)*P.ph); gr.x=cx-x; gr.y=cy-y; }
  // Pieces that already lie in their place on the faint picture stay there; the table can be moved over them.
  const fixed = gr => gr.locked || opts.ghost&&mode!=='board'&&!gr.x&&!gr.y&&!gr.rot;
  const visible = gr => !opts.edges || gr.ids.length>1 || gr.locked || P.pieces[gr.ids[0]].edge;
  // Two kinds of change: the view moved (cheap), or pieces changed (their picture is drawn again).
  const moved=()=>{ dirty=true; seen=performance.now(); };
  const invalidate=()=>{ dirty=true; job=null; front.stale=over.stale=true; };

  /* Smooth motion: loose pieces are painted once onto a layer somewhat larger than the screen. While the
     player zooms or pans, that layer is only moved and scaled, so every frame costs the same however many
     pieces there are. A coarse overview of the whole table fills whatever the layer does not cover.
     Afterwards a sharp layer is painted a few pieces per frame and swapped in. */
  const mk=()=>{ const c=document.createElement('canvas'); return {cv:c,c:c.getContext('2d'),s:1,x:0,y:0,stale:true,ready:false}; };
  let front=mk(), back=mk(), over=mk(), job=null, seen=0, vw=0, vh=0, margin=.3, zt=null, slide=null, last=0;
  const T=()=>({s:view.z*dpr, x:Math.round(view.x*dpr), y:Math.round(view.y*dpr)});
  const off=()=>Math.max(3, Math.min(P.pw,P.ph)*0.045), reach=()=>Math.max(P.pw,P.ph)/2+P.m;
  // Paint one piece (or its shadow) with transform t, unless it lies outside box (device pixels).
  function stamp(c,t,p,gr,shadow,box,lift){
    const [x,y]=centre(gr,p), o=shadow?off()*(lift||1):0, sx=(x+o)*t.s+t.x, sy=(y+o)*t.s+t.y, r=reach()*t.s+4;
    if(sx-r>box[2]||sy-r>box[3]||sx+r<box[0]||sy+r<box[1]) return false;
    if(c){ c.setTransform(t.s,0,0,t.s,sx,sy); if(gr.rot) c.rotate(gr.rot*Math.PI/2); if(shadow) P.shadow(c,p); else P.put(c,p,-P.pw/2-P.m,-P.ph/2-P.m,P.sw/P.res,P.sh/P.res,t.s/P.res); }
    return true;
  }
  // Everything to paint inside a box, in order; shadows of a block come first so none falls on its own seams.
  function plan(t,box){
    const out=[]; for(const gr of groups){ if(!visible(gr)||drag&&drag.gr===gr) continue; const ps=[]; for(const i of gr.ids) if(stamp(null,t,P.pieces[i],gr,false,box)||!gr.locked&&stamp(null,t,P.pieces[i],gr,true,box)) ps.push(P.pieces[i]); if(!gr.locked) for(const p of ps) out.push([p,gr,true]); for(const p of ps) out.push([p,gr,false]); } return out;
  }
  function startJob(L,t){ Object.assign(L,t); L.c.setTransform(1,0,0,1,0,0); L.c.clearRect(0,0,L.cv.width,L.cv.height); const box=[0,0,L.cv.width,L.cv.height]; job={L,box,ops:plan(t,box),i:0}; }
  function runJob(n,ms){ const {L,ops,box}=job, end=Math.min(ops.length,job.i+n), t0=performance.now(); for(;job.i<end;job.i++){ if(ms&&job.i%8===0&&performance.now()-t0>ms) return; const [p,gr,sh]=ops[job.i]; stamp(L.c,L,p,gr,sh,box); } if(job.i<ops.length) return; L.stale=false; L.ready=true; if(L===back){ [front,back]=[back,front]; } job=null; dirty=true; }
  const frontT=()=>{ const t=T(); return {s:t.s, x:t.x+Math.round(margin*vw*dpr), y:t.y+Math.round(margin*vh*dpr)}; };
  function overT(){ const [a,b,c,d]=bounds(), px=(c-a)*.1, py=(d-b)*.1, size=RP.small?1536:2048, s=Math.min(size/(c-a+2*px),size/(d-b+2*py)), w=Math.ceil((c-a+2*px)*s), h=Math.ceil((d-b+2*py)*s); if(over.cv.width!==w||over.cv.height!==h){ over.cv.width=w; over.cv.height=h; } return {s,x:-(a-px)*s,y:-(b-py)*s}; }
  function paintAll(){ job=null; startJob(over,overT()); runJob(1e9); startJob(back,frontT()); runJob(1e9); dirty=true; }
  // Decide whether a sharper or better placed layer is needed, and work on it in small steps.
  function upkeep(now){
    if(!job){
      const t=T(), r=t.s/front.s, x=t.x-front.x*r, y=t.y-front.y*r, w=front.cv.width*r, h=front.cv.height*r, W=cv.width, H=cv.height, busy=now-seen<110, sharp=Math.abs(r-1)<1e-4;
      const [a,b,c,d]=box_, L=Math.max(0,a*t.s+t.x),U=Math.max(0,b*t.s+t.y),R=Math.min(W,c*t.s+t.x),D=Math.min(H,d*t.s+t.y), bare=R>L&&D>U&&(x>L||y>U||x+w<R||y+h<D);
      if(front.stale||bare&&(!busy||sharp)||!sharp&&!busy||(r>2.2||bare)&&now-(upkeep.at||0)>260){ upkeep.at=now; startJob(back,frontT()); }
      else if(over.stale&&!busy) startJob(over,overT());
    }
    if(job) runJob(now-seen<110||drag?110:260, now-seen<110||drag?4:9);
  }
  let box_=[0,0,1,1];
  // Repaint only one spot of the finished layers, e.g. where a piece was lifted or put down.
  function area(gr,ids){ const r=reach()+off()*2+P.m*.3; let a=1e9,b=1e9,c=-1e9,d=-1e9; for(const i of ids||gr.ids){ const [x,y]=centre(byPiece[i],P.pieces[i]); a=Math.min(a,x-r); b=Math.min(b,y-r); c=Math.max(c,x+r); d=Math.max(d,y+r); } return [a,b,c,d]; }
  function patch(R){
    box_=[Math.min(box_[0],R[0]),Math.min(box_[1],R[1]),Math.max(box_[2],R[2]),Math.max(box_[3],R[3])];
    for(const L of [front,over]){ if(!L.ready||L.stale) continue; const x0=Math.max(0,Math.floor(R[0]*L.s+L.x)),y0=Math.max(0,Math.floor(R[1]*L.s+L.y)),x1=Math.min(L.cv.width,Math.ceil(R[2]*L.s+L.x)),y1=Math.min(L.cv.height,Math.ceil(R[3]*L.s+L.y));
      if(L===over&&(R[0]*L.s+L.x<0||R[1]*L.s+L.y<0||R[2]*L.s+L.x>L.cv.width||R[3]*L.s+L.y>L.cv.height)) L.stale=true;
      if(x1<=x0||y1<=y0) continue; const c=L.c, box=[x0,y0,x1,y1]; c.save(); c.setTransform(1,0,0,1,0,0); c.beginPath(); c.rect(x0,y0,x1-x0,y1-y0); c.clip(); c.clearRect(x0,y0,x1-x0,y1-y0); for(const [p,gr,sh] of plan(L,box)) stamp(c,L,p,gr,sh,box); c.restore(); }
    if(job){ if(job.L===over) over.stale=true; job=null; } dirty=true;
  }

  function init(canvas){
    cv=canvas; g=cv.getContext('2d');
    cv.addEventListener('pointerdown',down); cv.addEventListener('pointermove',move);
    cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',up);
    cv.addEventListener('contextmenu',e=>e.preventDefault());
    // The table never moves on a click. The wheel walks left and right (Shift: up and down), Ctrl + wheel zooms.
    cv.addEventListener('wheel',e=>{ e.preventDefault(); const u=e.deltaMode===1?34:e.deltaMode===2?400:1, cl=v=>Math.max(-160,Math.min(160,v*u));
      if(e.ctrlKey||e.metaKey) return zoomTo(e.clientX,e.clientY,Math.exp(-cl(e.deltaY)*.011));
      let dx=cl(e.deltaX), dy=cl(e.deltaY); if(!dx||!dy){ const v=dy||dx; if(e.shiftKey){ dx=0; dy=v; } else { dx=v; dy=0; } }
      walk(dx*1.2,dy*1.2); },{passive:false});
    cv.addEventListener('pointerleave',()=>{ if(!pointers.size){ lensAt=hov=null; dirty=true; } });
    window.addEventListener('resize',resize);
    addEventListener('keydown',e=>{
      if(!P||!cv.clientWidth||/INPUT|SELECT/.test(e.target.tagName)) return;
      const step=60;
      if(e.key==='+'||e.key==='=') zoomBy(1.2); else if(e.key==='-') zoomBy(1/1.2); else if(e.key==='0') show();
      else if(e.key.startsWith('Arrow')){ e.preventDefault(); if(e.key==='ArrowLeft') view.x+=step; if(e.key==='ArrowRight') view.x-=step; if(e.key==='ArrowUp') view.y+=step; if(e.key==='ArrowDown') view.y-=step; moved(); }
    });
  }
  function resize(){
    if(!cv.clientWidth) return;
    vw=cv.clientWidth; vh=cv.clientHeight; dpr=Math.min(2.5, window.devicePixelRatio||1, Math.sqrt(5.5e6/(vw*vh)));
    cv.width=Math.round(vw*dpr); cv.height=Math.round(vh*dpr); margin=Math.max(.06,Math.min(.3,(Math.sqrt(8.5e6/(cv.width*cv.height))-1)/2));
    for(const L of [front,back]){ L.cv.width=cv.width+2*Math.round(margin*vw*dpr); L.cv.height=cv.height+2*Math.round(margin*vh*dpr); L.ready=false; } job=null; invalidate(); if(P&&groups.length) paintAll();
  }

  function load(puzzle, saved, playMode){
    P=puzzle; mode=playMode||'free'; drag=pan=pinch=flash=reveal=pouring=anim=zt=slide=job=sel=hov=null; pointers.clear(); groups=[]; past=[]; last=0;
    resize();
    groups = saved ? saved.map(s=>({ids:s.ids.slice(), x:s.x, y:s.y, rot:s.rot||0, locked:!!s.locked})) : scatter();
    byPiece=[]; groups.forEach(gr=>gr.ids.forEach(i=>byPiece[i]=gr));
    order(); fit(); paintAll(); cancelAnimationFrame(raf); loop();
  }
  // Locked blocks lie at the bottom, then larger blocks, single pieces on top.
  function order(){ const k=gr=>gr.locked?0:gr.ids.length>1?1e6-gr.ids.length:2e6; groups.sort((a,b)=>k(a)-k(b)); }

  // Free slots in rings around the board; pieces never start on top of each other.
  function slots(n){
    const side=mode==='rotate'?Math.max(P.pw,P.ph):0, cw=(side||P.pw)*1.5, ch=(side||P.ph)*1.5, out=[];
    const aspect=Math.min(2.2, Math.max(.5, cv.clientWidth/Math.max(1,cv.clientHeight)));
    for(let ring=1; out.length<n; ring++){
      const ex=ring*cw*aspect, ey=ring*ch;
      out.length=0;
      for(let x=-ex; x<=P.W+ex-cw; x+=cw) for(let y=-ey; y<=P.H+ey-ch; y+=ch)
        if(x+cw<-P.m*.3||x>P.W+P.m*.3||y+ch<-P.m*.3||y>P.H+P.m*.3) out.push([x+cw/2, y+ch/2]);
    }
    const d=s=>Math.max(Math.abs(s[0]-P.W/2)/(P.W/2), Math.abs(s[1]-P.H/2)/(P.H/2));
    return out.sort((a,b)=>d(a)-d(b)).slice(0,n);
  }
  function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; }
  function scatter(){
    const s=shuffle(slots(P.pieces.length));
    return P.pieces.map((p,i)=>{ const gr={ids:[p.id], x:0, y:0, rot:mode==='rotate'?Math.random()*4|0:0, locked:false}; placeAt(gr,p,s[i][0],s[i][1]); return gr; });
  }
  function tidy(){
    sel=hov=null; mark(); const loose=groups.filter(gr=>gr.ids.length===1&&!fixed(gr)&&visible(gr)), s=shuffle(slots(loose.length));
    loose.forEach((gr,i)=>placeAt(gr,P.pieces[gr.ids[0]],s[i][0],s[i][1]));
    invalidate(); show(); hooks.change();
  }

  function bounds(){
    let a=0,b=0,c=P.W,d=P.H; const rx=Math.max(P.pw,P.ph)/2+P.m;
    for(const gr of groups){ if(!visible(gr)) continue; for(const i of gr.ids){ const [x,y]=centre(gr,P.pieces[i]); a=Math.min(a,x-rx); b=Math.min(b,y-rx); c=Math.max(c,x+rx); d=Math.max(d,y+rx); } }
    return box_=[a,b,c,d];
  }
  function fitView(){
    // Keep clear of the bars around the table, so no piece hides under a button.
    const [a,b,c,d]=bounds(), {t,r,b:bot,l}=opts.inset, w=cv.clientWidth-l-r, h=cv.clientHeight-t-bot, z=Math.min(w/(c-a), h/(d-b));
    return {z, x:l+(w-(c-a)*z)/2-a*z, y:t+(h-(d-b)*z)/2-b*z};
  }
  function fit(){ zt=slide=anim=null; view=fitView(); moved(); }
  const glide=(to,ms)=>{ zt=slide=null; if(RP.calm){ view=to; moved(); } else anim={from:{...view}, to, t:performance.now(), ms:ms||900}; };
  const show=()=>glide(fitView(),450);
  // Zoom at which the short side of a piece is comfortably large on this screen.
  function bigView(){
    const w=cv.clientWidth, h=cv.clientHeight, all=fitView().z;
    const z=Math.max(all, Math.min(w<600?w*.36:210, h*.27)/Math.min(P.pw,P.ph));
    if(z<=all*1.02) return null;
    // The nearest row of loose pieces stands just above the buttons, with as much of the board as fits over it.
    const loose=groups.filter(gr=>gr.ids.length===1&&!fixed(gr)&&visible(gr)).map(gr=>centre(gr,P.pieces[gr.ids[0]])), low=h-opts.inset.b-10-(P.ph/2+P.m)*z;
    let x=P.W/2, y=Math.min(...loose.filter(c=>c[1]>P.H&&Math.abs(c[0]-P.W/2)<Math.max(P.W/2,w/2/z)).map(c=>c[1]));
    if(!isFinite(y)){ const d=c=>Math.hypot(c[0]-P.W/2,c[1]-P.H/2), near=loose.sort((a,b)=>d(a)-d(b))[0]; if(!near) return {z, x:w/2-P.W/2*z, y:h/2-P.H/2*z}; [x,y]=near; return {z, x:w/2-x*z, y:h/2-y*z}; }
    return {z, x:w/2-x*z, y:low-y*z};
  }
  function setBig(on, smooth){
    opts.big=on; const to=(on&&bigView())||fitView();
    if(smooth) glide(to); else { zt=slide=anim=null; view=to; moved(); }
  }
  // Loose pieces tumble out of the bag from the top of the screen.
  function pour(done){
    if(RP.calm){ done(); return; }
    fit(); const [ox,oy]=world(cv.clientWidth/2, -40), n=groups.length, spread=cv.clientWidth*.12/view.z;
    pouring={t:performance.now(), done, dur:Math.min(3200,1500+n*2), items:groups.map(gr=>{ const p=P.pieces[gr.ids[0]], [tx,ty]=centre(gr,p);
      return {p, rot:gr.rot*Math.PI/2, sx:ox+(Math.random()-.5)*spread, sy:oy+Math.random()*P.ph, tx, ty, delay:Math.random()*.55, spin:(Math.random()-.5)*7}; })};
    invalidate();
  }
  /* ---------- one step back ---------- */
  // Every step (a moved, turned or tidied piece, or the helper) can be taken back. A step is the whole table as plain numbers.
  let past=[];
  function snapshot(){ const a=[]; for(const q of groups) a.push(q.ids.length,Math.round(q.x*10),Math.round(q.y*10),q.rot|(q.locked?4:0),...q.ids); return Int32Array.from(a); }
  function mark(note,at){ past.push({a:at||snapshot(),note:note??null}); if(past.length>200) past.shift(); hooks.past(); }
  function undo(){
    if(!P||pouring||!past.length) return null; const s=past.pop(), was=new Map(groups.flatMap(q=>q.ids.map(i=>[i,q.ids.length+(q.locked?.5:0)]))), changed=[]; drag=pan=flash=reveal=sel=hov=null; groups=[];
    for(let i=0;i<s.a.length;){ const n=s.a[i], f=s.a[i+3], ids=Array.from(s.a.subarray(i+4,i+4+n)), q={ids,x:s.a[i+1]/10,y:s.a[i+2]/10,rot:f&3,locked:!!(f&4)}; groups.push(q); for(const k of ids){ byPiece[k]=q; if(was.get(k)!==n+(q.locked?.5:0)&&n<4) changed.push(k); } i+=4+n; }
    order(); bounds(); if(changed.length) flash={ids:changed.slice(0,24),t:performance.now()}; invalidate(); hooks.past(); hooks.change(); return s;
  }
  function endPour(){ const d=pouring.done; pouring=null; invalidate(); if(d) d(); }
  const sprite=(c,p)=>P.put(c,p,-P.pw/2-P.m,-P.ph/2-P.m,P.sw/P.res,P.sh/P.res,view.z*dpr/P.res);
  function drawPour(now){
    const k=(now-pouring.t)/pouring.dur;
    table(g);
    for(const it of pouring.items){ const u=Math.min(1,Math.max(0,(k-it.delay)/.45)); if(!u) continue;
      const e=1-Math.pow(1-u,3), hop=u>.7?Math.sin((u-.7)/.3*Math.PI)*P.ph*.18:0;
      g.save(); g.translate(it.sx+(it.tx-it.sx)*e, it.sy+(it.ty-it.sy)*e-hop); g.rotate(it.rot+it.spin*(1-e)); sprite(g,it.p); g.restore(); }
    if(k>=1) endPour();
  }
  // Dragging near the screen edge scrolls the table.
  // Walk the view by a number of screen pixels, gently; a piece in the hand stays under the pointer, and the table cannot be lost off screen.
  function hold(){ const [a,b,c,d]=bounds(), z=view.z; view.x=Math.min(vw*.62-a*z,Math.max(vw*.38-c*z,view.x)); view.y=Math.min(vh*.62-b*z,Math.max(vh*.38-d*z,view.y)); if(drag&&drag.moved){ const [wx,wy]=world(...lastPointer); drag.gr.x=wx+drag.dx; drag.gr.y=wy+drag.dy; } }
  function walk(dx,dy){ if(!P||reveal||pouring) return; anim=zt=null; if(RP.calm){ view.x-=dx; view.y-=dy; hold(); moved(); return; } slide={vx:(slide?slide.vx:0)-dx/260, vy:(slide?slide.vy:0)-dy/260}; dirty=true; }
  const nudge=s=>walk(s*vw*.3,0);
  function edgeScroll(){
    if(!drag||!drag.moved||!drag.touch) return;
    const [sx,sy]=lastPointer, m=46, v=11; let dx=sx<m?v:sx>cv.clientWidth-m?-v:0, dy=sy<m+20?v:sy>cv.clientHeight-m?-v:0;
    // A piece picked up near the edge must not send the table sliding: a side works only once the hand has left it, or clearly pushes further out.
    { const q=drag.free=drag.free||{}, [x,y]=lastPointer, side=(name,on,push)=>{ if(!on) q[name]=1; return on&&(q[name]||push>34); };
      if(!side('l',dx>0,drag.sx-x)&&dx>0) dx=0; if(!side('r',dx<0,x-drag.sx)&&dx<0) dx=0; if(!side('u',dy>0,drag.sy-y)&&dy>0) dy=0; if(!side('d',dy<0,y-drag.sy)&&dy<0) dy=0; }
    if(!dx&&!dy) return;
    view.x+=dx; view.y+=dy; drag.gr.x-=dx/view.z; drag.gr.y-=dy/view.z; moved();
  }
  // No smaller than a little under "everything", no larger than one piece across the screen.
  function limit(z){ const low=Math.min(vw/(box_[2]-box_[0]),vh/(box_[3]-box_[1]))*.7; return Math.min(Math.max(1,.85*Math.min(vw,vh)/Math.min(P.pw,P.ph)), Math.max(low,z)); }
  function zoomAt(sx,sy,f){
    const z=limit(view.z*f); f=z/view.z;
    view.x=sx-(sx-view.x)*f; view.y=sy-(sy-view.y)*f; view.z=z; moved();
  }
  // Wheel and buttons set a goal; the view eases towards it frame by frame.
  function zoomTo(sx,sy,f){ if(RP.calm) return zoomAt(sx,sy,f); anim=slide=null; zt={z:limit((zt?zt.z:view.z)*f),sx,sy}; dirty=true; }
  const zoomBy=f=>zoomTo(vw/2,vh/2,f);
  const world=(sx,sy)=>[(sx-view.x)/view.z,(sy-view.y)/view.z];

  function hit(wx,wy){
    for(let k=groups.length-1;k>=0;k--){ const gr=groups[k]; if(fixed(gr)||!visible(gr)) continue;
      const [ix,iy]=turn((4-gr.rot)%4, wx-gr.x, wy-gr.y);
      for(const i of gr.ids){ const p=P.pieces[i], lx=ix-p.col*P.pw, ly=iy-p.row*P.ph;
        if(lx<-P.m||ly<-P.m||lx>P.pw+P.m||ly>P.ph+P.m) continue;
        g.save(); g.setTransform(1,0,0,1,0,0); const ok=g.isPointInPath(p.path,lx,ly); g.restore();
        if(ok) return {gr,p}; } }
    return null;
  }
  // Generous grip: a tap between the pieces takes the nearest one, so the table does not slide away by mistake.
  function grip(sx,sy,touch){
    const [wx,wy]=world(sx,sy), h=hit(wx,wy); if(h) return h; if(sel&&inPicture(wx,wy)) return null;
    let best=null, bd=Math.max(touch?50:38,Math.min(P.pw,P.ph)*view.z*.6)/view.z;
    for(const gr of groups){ if(fixed(gr)||!visible(gr)) continue; const odd=gr.rot%2, rx=(odd?P.ph:P.pw)/2, ry=(odd?P.pw:P.ph)/2; for(const i of gr.ids){ const [x,y]=centre(gr,P.pieces[i]), d=Math.hypot(Math.max(0,Math.abs(wx-x)-rx),Math.max(0,Math.abs(wy-y)-ry)); if(d<bd){ bd=d; best={gr,p:P.pieces[i]}; } } }
    return best;
  }
  const inPicture=(x,y)=>x>-P.pw/2&&y>-P.ph/2&&x<P.W+P.pw/2&&y<P.H+P.ph/2;
  // A tap marks a piece; the next tap on the table puts it there.
  let sel=null, hov=null;
  const marked=()=>sel&&groups.includes(sel.gr)&&!fixed(sel.gr)?sel:sel=null;
  function putSel(sx,sy){
    const {gr,p}=sel, [wx,wy]=world(sx,sy), old=area(gr); sel=null; mark(); groups.splice(groups.indexOf(gr),1); groups.push(gr); placeAt(gr,p,wx,wy);
    if(opts.ghost&&!gr.rot&&Math.hypot(gr.x,gr.y)<Math.min(P.pw,P.ph)*.8) gr.x=gr.y=.01;
    const n=snap(gr); patch(old); patch(area(null,n.length?n:gr.ids)); if(!n.length) hooks.grab(); hooks.change();
  }
  function down(e){
    try{ cv.setPointerCapture(e.pointerId); }catch(_){}
    pointers.set(e.pointerId,[e.clientX,e.clientY]);
    if(pointers.size===2){ if(drag) drop(true); pan=null; const [a,b]=[...pointers.values()]; pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]), cx:(a[0]+b[0])/2, cy:(a[1]+b[1])/2}; return; }
    if(pointers.size>2) return;
    if(pouring){ endPour(); return; }
    anim=zt=slide=null; lastPointer=lensAt=[e.clientX,e.clientY]; lensTouch=e.pointerType==='touch'; dirty=true;
    const [wx,wy]=world(e.clientX,e.clientY), usable=(e.button===0||e.button===2)&&!reveal;
    const h=usable?grip(e.clientX,e.clientY,e.pointerType==='touch'):null; hov=null;
    if(h&&e.button===2){ rotate(h.gr,h.p); return; }
    if(h){ const before=snapshot(); groups.splice(groups.indexOf(h.gr),1); groups.push(h.gr); drag={gr:h.gr, p:h.p, id:e.pointerId, sx:e.clientX, sy:e.clientY, dx:h.gr.x-wx, dy:h.gr.y-wy, moved:false, touch:e.pointerType==='touch', before, was:marked()?.gr===h.gr}; sel=null; hooks.grab(); patch(area(h.gr)); }
    else pan={id:e.pointerId, sx:e.clientX, sy:e.clientY, x:e.clientX-view.x, y:e.clientY-view.y, vx:0, vy:0, t:performance.now(), lx:e.clientX, ly:e.clientY};
  }
  function move(e){
    lensTouch=e.pointerType==='touch'; lensAt=[e.clientX,e.clientY]; if(opts.loupe) dirty=true;
    if(!pointers.has(e.pointerId)){ if(e.pointerType==='mouse'&&!e.buttons&&!reveal&&!pouring){ const h=grip(e.clientX,e.clientY); if(h?.gr!==hov?.gr||h?.p!==hov?.p){ hov=h; dirty=true; cv.style.cursor=h?'grab':sel?'pointer':'default'; } } return; }
    pointers.set(e.pointerId,[e.clientX,e.clientY]); lastPointer=[e.clientX,e.clientY];
    if(pinch&&pointers.size>=2){ const [a,b]=[...pointers.values()], d=Math.hypot(a[0]-b[0],a[1]-b[1]), cx=(a[0]+b[0])/2, cy=(a[1]+b[1])/2;
      view.x+=cx-pinch.cx; view.y+=cy-pinch.cy; zoomAt(cx,cy,d/(pinch.d||d)); pinch={d,cx,cy}; return; }
    if(drag&&e.pointerId===drag.id){
      if(!drag.moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<7) return;
      const [wx,wy]=world(e.clientX,e.clientY); drag.gr.x=wx+drag.dx; drag.gr.y=wy+drag.dy; drag.moved=true; dirty=true; }
    // A press on the bare table moves nothing: the table stays still.
  }
  function up(e){
    pointers.delete(e.pointerId); if(e.pointerType==='touch'){ lensAt=null; dirty=true; }
    if(pointers.size<2) pinch=null;
    if(drag&&e.pointerId===drag.id) drop(e.type==='pointercancel');
    if(pan&&e.pointerId===pan.id){ if(e.type==='pointerup'&&marked()&&Math.hypot(e.clientX-pan.sx,e.clientY-pan.sy)<9){ pan=null; putSel(e.clientX,e.clientY); return; } pan=null; }
  }
  function drop(cancelled){
    const d=drag; drag=null;
    if(d.moved){ mark(null,d.before); const old=area(d.gr), n=snap(d.gr); patch(old); if(n.length) patch(area(null,n)); hooks.change(); }
    else { patch(area(d.gr)); if(!cancelled){ if(mode==='rotate') rotate(d.gr,d.p); else if(!d.was) sel={gr:d.gr,p:d.p}; } }
  }
  // A tap turns the block a quarter around the tapped piece.
  function rotate(gr,p){
    if(mode!=='rotate'||gr.locked||reveal) return;
    mark(); const old=area(gr), [cx,cy]=centre(gr,p); gr.rot=(gr.rot+1)%4; placeAt(gr,p,cx,cy);
    hooks.turn(); const fresh=area(gr), n=snap(gr); patch(old); patch(fresh); if(n.length) patch(area(null,n)); hooks.change();
  }
  // Only the four grid neighbours of each piece are checked.
  function snap(gr){
    const tol=Math.max(Math.min(P.pw,P.ph)*0.4, 26/view.z), added=[];
    let again=true, cur=gr;
    while(again){ again=false;
      search: for(const i of cur.ids){ const p=P.pieces[i];
        for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){
          const c=p.col+dc, r=p.row+dr; if(c<0||r<0||c>=P.cols||r>=P.rows) continue;
          const o=byPiece[r*P.cols+c]; if(o===cur||o.rot!==cur.rot) continue;
          if(Math.hypot(o.x-cur.x,o.y-cur.y)<=tol){
            const few=o.ids.length<cur.ids.length?o.ids:cur.ids; added.push(...few, ...cur.ids);
            o.ids.push(...cur.ids); cur.ids.forEach(k=>byPiece[k]=o);
            groups.splice(groups.indexOf(cur),1); cur=o; again=true; break search;
          }
        } } }
    // "On the board" mode: a block dropped on its true place stays there.
    if(mode==='board'&&!cur.locked&&Math.hypot(cur.x,cur.y)<=tol){ cur.x=cur.y=0; cur.locked=true; added.push(...cur.ids); }
    // With the faint picture on the table, a piece also settles on its true place in the free mode; it stays movable.
    if(mode!=='board'&&opts.ghost&&!cur.rot&&(cur.x||cur.y)&&Math.hypot(cur.x,cur.y)<=tol){ cur.x=cur.y=0; added.push(...cur.ids); }
    if(!added.length) return added;
    order();
    flash={ids:[...new Set(added)].slice(0,24), t:performance.now()};
    hooks.snap(cur.ids.length);
    if(isComplete()) complete();
    return added;
  }
  // The helper: puts up to n pieces where they belong, next to what is already built.
  function help(n,note){
    if(!P||isComplete()||pouring||reveal) return 0; drag=sel=hov=null; mark(note); const put=[], say=hooks.snap, near=p=>[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[p.col+a,p.row+b]).filter(([c,r])=>c>=0&&r>=0&&c<P.cols&&r<P.rows).map(([c,r])=>r*P.cols+c); hooks.snap=()=>{};
    while(put.length<n&&!isComplete()){
      let gr, x=0, y=0, rot=0;
      if(mode==='board'){ const free=groups.filter(q=>!q.locked).sort((a,b)=>a.ids.length-b.ids.length); gr=free.find(q=>q.ids.some(i=>near(P.pieces[i]).some(j=>byPiece[j].locked)))||free.find(q=>P.pieces[q.ids[0]].edge)||free[0]; }
      else {
        // With the faint picture on the table the helper builds on it, from the middle outwards; otherwise it adds to the largest block.
        let ref=groups.reduce((a,b)=>b.ids.length>a.ids.length?b:a);
        if(opts.ghost&&(ref.ids.length===1||(!ref.x&&!ref.y&&!ref.rot))){ const there=groups.filter(q=>!q.x&&!q.y&&!q.rot); if(!there.length){ gr=byPiece[(P.rows>>1)*P.cols+(P.cols>>1)]; put.push(...gr.ids); gr.x=gr.y=gr.rot=0; continue; } ref=there.reduce((a,b)=>b.ids.length>a.ids.length?b:a); }
        for(const i of ref.ids){ const j=near(P.pieces[i]).find(j=>byPiece[j]!==ref); if(j!==undefined){ gr=byPiece[j]; break; } } x=ref.x; y=ref.y; rot=ref.rot; }
      if(!gr) break; put.push(...gr.ids); gr.x=x; gr.y=y; gr.rot=rot; snap(gr);
    }
    hooks.snap=say; if(put.length){ flash={ids:put.slice(0,24),t:performance.now()}; invalidate(); put.slice(0,n).forEach((_,i)=>setTimeout(()=>hooks.snap(1),i*170)); hooks.change(); } return put.length;
  }
  const isComplete=()=>groups.length===1&&(mode!=='board'||groups[0].locked);
  function complete(){
    opts.edges=false; reveal={t:performance.now(), told:false};
    const gr=groups[0];
    // Turn upright and glide the finished picture to the middle of the screen.
    if(gr.rot){ const [ox,oy]=turn(gr.rot,P.W/2,P.H/2); gr.x+=ox-P.W/2; gr.y+=oy-P.H/2; gr.rot=0; }
    const w=cv.clientWidth,h=cv.clientHeight,z=Math.min(w/P.W,(h-150)/P.H)*0.92;
    glide({z, x:(w-P.W*z)/2-gr.x*z, y:(h-P.H*z)/2-gr.y*z},1200); invalidate();
  }

  // A golden rim around the whole block that is held, marked or under the pointer.
  function rim(gr,power){
    const ids=gr.ids.length<60?gr.ids:gr.ids.filter(i=>{ const p=P.pieces[i]; return [[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>byPiece[(p.row+b)*P.cols+p.col+a]!==gr||p.col+a<0||p.col+a>=P.cols); }), px=Math.min(P.pw,P.ph)*view.z, k=Math.max(4,Math.min(11,px*.075))*power;
    g.lineJoin='round'; for(const [w,c] of [[k*4.2,`rgba(255,176,32,${.28*power})`],[k*2.5,`rgba(255,190,50,${.55*power})`],[k*1.5+3,'#4a1f33'],[k*1.5,'#ffc93d']]){ g.strokeStyle=c; g.lineWidth=w/view.z; for(const i of ids){ const p=P.pieces[i], [x,y]=centre(gr,p); g.save(); g.translate(x,y); g.rotate(gr.rot*Math.PI/2); g.translate(-P.pw/2,-P.ph/2); g.stroke(p.path); g.restore(); } }
  }
  const glow=(gr,power,lift)=>{ if(lift) drawGroup(g,gr,true,lift); rim(gr,power); drawGroup(g,gr,false); };
  // Small pieces: the one in the hand is also shown large at the side.
  function inHand(){
    const p=drag.p, z=view.z, now=Math.max(P.pw,P.ph)*z; if(now>74||drag.gr.ids.length>1) return; const r=vw<600?58:76, x=vw-r-18, y=(vw<600?142:166)+r, k=r*1.02/Math.max(P.pw,P.ph);
    g.setTransform(dpr,0,0,dpr,x*dpr,y*dpr); g.fillStyle=PAPER; g.strokeStyle='#ffc93d'; g.lineWidth=5; g.shadowColor='rgba(40,20,10,.4)'; g.shadowBlur=14*dpr; g.beginPath(); g.arc(0,0,r,0,7); g.fill(); g.shadowColor='transparent'; g.stroke(); g.rotate(drag.gr.rot*Math.PI/2); g.scale(k,k); P.put(g,p,-P.pw/2-P.m,-P.ph/2-P.m,P.sw/P.res,P.sh/P.res,k*dpr/P.res); world2d(g);
  }
  function drawGroup(c, gr, shadow, lift, box, t){ for(const i of gr.ids) stamp(c,t||T(),P.pieces[i],gr,shadow,box||[0,0,cv.width,cv.height],lift); world2d(c); }
  const world2d=c=>{ const t=T(); c.setTransform(t.s,0,0,t.s,t.x,t.y); };
  const textures={}, patterns={};
  function texture(c){
    const id=opts.table;
    if(!textures[id]){ const e=textures[id]=document.createElement('canvas'); e.width=e.height=512; const w=e.getContext('2d'), r=RP.pieces.rng(7);
      w.fillStyle=TABLES[id].bg; w.fillRect(0,0,512,512);
      if(id==='wood'){
        for(let b=0;b<4;b++){ w.fillStyle=['#fff1','#0001','#ffffff0a','#00000014'][b]; w.fillRect(0,b*128,512,128); }
        for(let i=0;i<260;i++){ w.strokeStyle=r()<.6?'rgba(70,32,8,.13)':'rgba(255,225,180,.13)'; w.lineWidth=.5+r()*2; const y=r()*512, d=r()*8-4; w.beginPath(); w.moveTo(0,y); w.bezierCurveTo(170,y+d,340,y-d,512,y); w.stroke(); }
        w.fillStyle='rgba(50,20,0,.35)'; for(let b=0;b<4;b++) w.fillRect(0,b*128,512,2);
      } else for(let i=0;i<9000;i++){ const x=r()*512,y=r()*512,a=r()*7; w.strokeStyle=r()<.5?'rgba(255,255,255,.045)':'rgba(0,0,0,.055)'; w.lineWidth=1.2; w.beginPath(); w.moveTo(x,y); w.lineTo(x+Math.cos(a)*7,y+Math.sin(a)*7); w.stroke(); }
    }
    return patterns[id]=patterns[id]||c.createPattern(textures[id],'repeat');
  }
  function table(c){
    const look=TABLES[opts.table], w=cv.width/dpr, h=cv.height/dpr;
    // The surface moves with the view, so panning feels like sliding a real table.
    const ox=((view.x%512)+512)%512, oy=((view.y%512)+512)%512; c.setTransform(dpr,0,0,dpr,ox*dpr,oy*dpr); c.fillStyle=texture(c); c.fillRect(-ox,-oy,w,h);
    world2d(c);
    if(!reveal){ const pad=Math.min(P.W,P.H)*.018;
      c.save(); c.shadowColor='rgba(40,20,10,.38)'; c.shadowBlur=16*dpr; c.shadowOffsetY=5*dpr; c.fillStyle=PAPER; c.beginPath(); c.roundRect(-pad,-pad,P.W+2*pad,P.H+2*pad,pad*1.4); c.fill(); c.restore();
      if(opts.ghost){ c.globalAlpha=.52; c.drawImage(P.pic(P.W*view.z*dpr),0,0,P.W,P.H); c.globalAlpha=1; }
      c.strokeStyle=look.line; c.globalAlpha=.85; c.lineWidth=2.5/view.z; c.setLineDash([9/view.z,7/view.z]); c.strokeRect(0,0,P.W,P.H); c.setLineDash([]); c.globalAlpha=1; }
  }
  // One frame of loose pieces: overview outside, ready layer inside.
  function layers(){
    const t=T(), r=t.s/front.s, x=t.x-front.x*r, y=t.y-front.y*r, w=front.cv.width*r, h=front.cv.height*r, W=cv.width, H=cv.height; g.setTransform(1,0,0,1,0,0);
    const [a,b,c,d]=box_, l=Math.max(0,a*t.s+t.x), u=Math.max(0,b*t.s+t.y), e=Math.min(W,c*t.s+t.x), f=Math.min(H,d*t.s+t.y);
    if(over.ready&&e>l&&f>u&&(x>l||y>u||x+w<e||y+h<f)){ const q=t.s/over.s; g.save(); g.beginPath(); g.rect(0,0,W,H); g.rect(x,y,w,h); g.clip('evenodd'); g.drawImage(over.cv,t.x-over.x*q,t.y-over.y*q,over.cv.width*q,over.cv.height*q); g.restore(); }
    if(Math.abs(r-1)<1e-4) g.drawImage(front.cv,Math.round(x),Math.round(y)); else g.drawImage(front.cv,x,y,w,h);
  }
  // The loupe draws the table again, enlarged, so pieces stay sharp.
  function lens(){
    const R=Math.min(150,cv.clientWidth*.27), e=R+14, [lx,ly]=lensAt, px=Math.min(cv.clientWidth-e,Math.max(e,lx)), cy=Math.min(cv.clientHeight-e,Math.max(e,ly-(lensTouch?R+26:0))), keep=view, z=view.z*2.3, [wx,wy]=world(lx,ly);
    g.save(); g.setTransform(dpr,0,0,dpr,0,0); g.beginPath(); g.arc(px,cy,R,0,7); g.save(); g.clip();
    view={z,x:px-wx*z,y:cy-wy*z}; const box=[(px-R)*dpr,(cy-R)*dpr,(px+R)*dpr,(cy+R)*dpr];
    table(g); const t=T(), lifted=drag; drag=null; for(const [p,gr,sh] of plan(t,box)) stamp(g,t,p,gr,sh,box); drag=lifted;
    view=keep; g.restore(); RP.lensRim(g,dpr,px,cy,R); g.restore();
  }
  function loop(){
    raf=requestAnimationFrame(loop);
    const now=performance.now(), dt=Math.min(50,now-(last||now)); last=now;
    if(!vw||!cv.offsetParent&&!cv.getClientRects().length) return;
    if(pouring){ drawPour(now); return; }
    if(anim){ const k=Math.min(1,(now-anim.t)/anim.ms), e=k*k*(3-2*k), a=anim.from, b=anim.to;
      view={z:a.z+(b.z-a.z)*e, x:a.x+(b.x-a.x)*e, y:a.y+(b.y-a.y)*e}; if(k===1) anim=null; moved(); }
    if(zt){ const k=1-Math.exp(-dt/70), near=Math.abs(Math.log(zt.z/view.z))<.002, q=zt; zoomAt(q.sx,q.sy,near?q.z/view.z:Math.pow(q.z/view.z,k)); if(near) zt=null; }
    if(slide){ view.x+=slide.vx*dt; view.y+=slide.vy*dt; const k=Math.exp(-dt/260); slide.vx*=k; slide.vy*=k; hold(); moved(); if(Math.hypot(slide.vx,slide.vy)<.02) slide=null; }
    edgeScroll(); upkeep(now);
    if(!(dirty||flash||reveal)) return;
    table(g); layers();
    world2d(g);
    dirty=false;
    if(!drag&&!reveal){ if(hov&&hov.gr!==sel?.gr&&groups.includes(hov.gr)&&!fixed(hov.gr)) glow(hov.gr,.55); if(marked()){ glow(sel.gr,RP.calm?1:.85+.25*Math.sin(now/260),1.8); if(!RP.calm) dirty=true; } }
    if(drag){ glow(drag.gr,1,2.6); inHand(); }
    if(flash){ const k=(now-flash.t)/(opts.gold?1100:520);
      if(k>=1){ flash=null; dirty=true; } else { g.strokeStyle=`rgba(255,214,140,${(1-k)*.9})`; g.lineWidth=(2+4*(1-k))/view.z;
        for(const i of flash.ids){ const p=P.pieces[i], gr=byPiece[i], [x,y]=centre(gr,p); g.save(); g.translate(x,y); g.rotate(gr.rot*Math.PI/2); g.translate(-P.pw/2,-P.ph/2); g.stroke(p.path); g.restore();
          if(opts.gold) for(let n=0;n<9;n++){ const a=n*.7+i, u=1-Math.pow(1-k,3), r=Math.min(P.pw,P.ph)*(.35+u*(.5+(n*37%10)*.04)), s=Math.min(P.pw,P.ph)*.075*(1-k)*(1+n%3*.4), X=x+Math.cos(a)*r, Y=y+Math.sin(a)*r+k*k*P.ph*.3; g.fillStyle=n%2?`rgba(255,226,130,${1-k})`:`rgba(255,250,225,${1-k})`; g.beginPath(); g.moveTo(X,Y-s*2); g.quadraticCurveTo(X,Y,X+s*2,Y); g.quadraticCurveTo(X,Y,X,Y+s*2); g.quadraticCurveTo(X,Y,X-s*2,Y); g.quadraticCurveTo(X,Y,X,Y-s*2); g.fill(); } } } }
    if(reveal){ const k=Math.min(1,(now-reveal.t)/1800), gr=groups[0];
      g.globalAlpha=k; g.drawImage(P.pic(P.W*view.z*dpr),gr.x,gr.y,P.W,P.H); g.globalAlpha=1;
      if(k===1&&!reveal.told){ reveal.told=true; hooks.done(); } }
    if(opts.loupe&&lensAt&&!reveal&&!pinch) lens();
  }

  // Which sides have more pieces beyond the screen, and a gentle move towards them.
  function beyond(){ if(!P||reveal||pouring) return [0,0,0,0]; const [a,b,c,d]=bounds(), {t,r,b:bot,l}=opts.inset, z=view.z, m=Math.min(P.pw,P.ph)*z*.35; return [a*z+view.x<l-m, b*z+view.y<t-m, c*z+view.x>vw-r+m, d*z+view.y>vh-bot+m]; }
  function step(dx,dy){ const v=anim?anim.to:view; glide({z:v.z,x:v.x-dx*vw*.6,y:v.y-dy*vh*.42},420); }
  // Where the player was looking, independent of screen and picture size.
  const spot=()=>({x:(vw/2-view.x)/view.z/P.W, y:(vh/2-view.y)/view.z/P.H, px:view.z*Math.min(P.pw,P.ph)});
  function look(s){ if(!s||!(s.px>0)) return false; bounds(); zt=slide=anim=null; const z=limit(s.px/Math.min(P.pw,P.ph)); view={z,x:vw/2-s.x*P.W*z,y:vh/2-s.y*P.H*z}; moved(); return true; }
  return { bestTable, beyond, step, help, undo, steps:()=>past.length, past:()=>past.slice(-30), setPast(list,k){ past=(list||[]).map(s=>{ const a=Int32Array.from(s.a); if(k!==1) for(let i=0;i<a.length;i+=4+a[i]){ a[i+1]*=k; a[i+2]*=k; } return {a,note:s.note}; }); hooks.past(); }, spot, look, show, init, load, resize, fit, tidy, zoomBy, nudge, walk, view:()=>({...view}), pour, setBig, hooks, opts, invalidate, centre,
    stop(){ cancelAnimationFrame(raf); },
    state:()=>groups.map(gr=>({ids:gr.ids.slice(), x:Math.round(gr.x*10)/10, y:Math.round(gr.y*10)/10, rot:gr.rot, locked:gr.locked})),
    progress(){ const n=P.pieces.length; if(n<2) return 1;
      return mode==='board' ? groups.reduce((a,gr)=>a+(gr.locked?gr.ids.length:0),0)/n : (n-groups.length)/(n-1); },
    complete:()=>isComplete(),
    // For automated tests.
    _debug:()=>({groups,P,view}), _layers:()=>({front,over,job}) };
})();

'use strict';
/* All sound is synthesised with the Web Audio API; no files. */
RP.audio = (() => {
  let ac, master, bus, timers=[], nodes=[], noise;
  const st={music:true, mood:'pad', vol:.45, sfx:true};
  function ctx(){
    if(!ac){ const A=window.AudioContext||window.webkitAudioContext; if(!A) return null; ac=new A(); try{ if(navigator.audioSession) navigator.audioSession.type='playback'; }catch(e){}
      master=ac.createGain(); master.gain.value=1; master.connect(ac.destination);
      bus=ac.createGain(); bus.gain.value=st.vol; bus.connect(master);
      noise=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate);
      const d=noise.getChannelData(0); let last=0;
      for(let i=0;i<d.length;i++){ const w=Math.random()*2-1; last=(last+0.04*w)/1.04; d[i]=last*2.6+w*.18; }
    }
    if(ac.state==='suspended') ac.resume();
    return ac;
  }
  function env(gain,t,peak,a,len){ gain.setValueAtTime(0.0001,t); gain.linearRampToValueAtTime(peak,t+a); gain.exponentialRampToValueAtTime(0.0001,t+len); }
  function tone(freq,t,len,peak,type,out,a){ const o=ac.createOscillator(), g=ac.createGain(); o.type=type; o.frequency.value=freq; env(g.gain,t,peak,a||.01,len); o.connect(g).connect(out); o.start(t); o.stop(t+len+.05); }
  function burst(t,freq,q,len,peak,out){ const s=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain(); s.buffer=noise; f.type='bandpass'; f.frequency.value=freq; f.Q.value=q; env(g.gain,t,peak,.003,len); s.connect(f).connect(g).connect(out); s.start(t,Math.random()*3); s.stop(t+len+.05); }
  function snap(big){ if(!st.sfx||!ctx()) return; const t=ac.currentTime+.005;
    if(st.music){ const g=bus.gain; g.cancelScheduledValues(t); g.setTargetAtTime(st.vol*.25,t,.01); g.setTargetAtTime(st.vol,t+.28,.25); }
    burst(t,3400,1.6,.04,2.3,master); tone(1250,t,.05,.3,'triangle',master); burst(t+.055,1500,1.4,.075,2.4,master); tone(2100,t+.055,.03,.22,'square',master); tone(230,t+.055,.13,.5,'sine',master); tone(720,t+.055,.07,.28,'triangle',master);
    if(big){ tone(660,t+.12,.4,.1,'triangle',master); tone(990,t+.2,.5,.08,'triangle',master); } }
  function pick(){ if(!st.sfx||!ctx()) return; const t=ac.currentTime; burst(t,2200,2,.03,.35,master); }
  function tap(){ if(!st.sfx||!ctx()) return; tone(420,ac.currentTime,.09,.07,'sine',master); }
  function turn(){ if(!st.sfx||!ctx()) return; burst(ac.currentTime,1100,2,.06,.45,master); }
  function pop(){ if(!st.sfx||!ctx()) return; const t=ac.currentTime; burst(t,500,.6,.35,.8,master); tone(110,t,.3,.4,'sine',master);
    [784,988,1175,1568,2093].forEach((f,i)=>tone(f,t+.12+i*.07,1.1,.09,'triangle',master)); }
  function rustle(len){ if(!st.sfx||!ctx()) return; const t=ac.currentTime; for(let i=0;i<len*45;i++) burst(t+Math.random()*len,2500+Math.random()*4500,1.5,.03,.08+Math.random()*.22,master); }
  function rattle(len){ if(!st.sfx||!ctx()) return; const t=ac.currentTime; for(let i=0;i<len*55;i++) burst(t+Math.pow(Math.random(),.8)*len,600+Math.random()*1700,3,.05,.15+Math.random()*.4,master); }
  function bell(){ if(!st.sfx||!ctx()) return; const t=ac.currentTime; [[1568,0,.16],[2093,.13,.13],[3136,.13,.05]].forEach(([f,d,v])=>tone(f,t+d,1.3,v,'sine',master)); }
  function chime(){ if(!st.sfx||!ctx()) return; const t=ac.currentTime; [523,659,784,1047].forEach((f,i)=>tone(f,t+i*.16,1.6,.14,'triangle',master)); }
  function loopNoise(type,freq,level,lfoRate){
    const s=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain(); s.buffer=noise; s.loop=true; f.type=type; f.frequency.value=freq; g.gain.value=level; s.connect(f).connect(g).connect(bus); s.start(); nodes.push(s);
    if(lfoRate){ const l=ac.createOscillator(), lg=ac.createGain(); l.frequency.value=lfoRate; lg.gain.value=level*.55; l.connect(lg).connect(g.gain); l.start(); nodes.push(l); }
  }
  const every=(fn,ms)=>{ fn(); timers.push(setInterval(fn,ms)); };
  function start(){
    stop(); if(!st.music||!ctx()) return;
    if(st.mood==='pad'){ let i=0; const chords=[[130.8,196,261.6,329.6],[110,164.8,261.6,329.6],[87.3,174.6,261.6,349.2],[98,196,246.9,293.7]];
      every(()=>{ const t=ac.currentTime; chords[i++%4].forEach(f=>{ for(const d of [-.6,.6]) tone(f+d,t,11,.045,'sine',bus,3.5); }); if(Math.random()<.8) tone([523,587,659,784][Math.random()*4|0],t+2+Math.random()*4,3.5,.03,'sine',bus,.05); },8000);
    } else if(st.mood==='rain'){ loopNoise('lowpass',1800,.45); loopNoise('highpass',3500,.12,.13);
      every(()=>{ for(let k=0;k<8;k++) burst(ac.currentTime+Math.random(),2000+Math.random()*4000,9,.04,.12+Math.random()*.18,bus); },1000);
    } else { loopNoise('lowpass',420,.55,.08); loopNoise('bandpass',1300,.07,.17);
      every(()=>{ if(Math.random()<.7){ const t=ac.currentTime+Math.random(), f=2200+Math.random()*1800; for(let k=0;k<2+Math.random()*4;k++){ const o=ac.createOscillator(), g=ac.createGain(), s=t+k*.13; o.frequency.setValueAtTime(f,s); o.frequency.exponentialRampToValueAtTime(f*1.3,s+.08); env(g.gain,s,.05,.01,.1); o.connect(g).connect(bus); o.start(s); o.stop(s+.15); } } },2400);
    }
  }
  function stop(){
    timers.forEach(clearInterval); timers=[]; nodes.forEach(n=>{try{n.stop();}catch(e){}}); nodes=[];
    if(!ac) return;
    // Replace the music bus so already scheduled notes fall silent too.
    const old=bus; old.gain.setTargetAtTime(0,ac.currentTime,.2); setTimeout(()=>old.disconnect(),900);
    bus=ac.createGain(); bus.gain.value=st.vol; bus.connect(master);
  }
  return { st, pick, _ctx:()=>[ac,master,bus], tap, turn, pop, rustle, rattle, snap, bell, chime, start, stop, setVolume(v){ st.vol=v; if(bus) bus.gain.value=v; } };
})();

'use strict';
/* One saved puzzle in IndexedDB: the cropped picture once, the positions after every move. */
RP.storage = (() => {
  let db=null, ok=true;
  const open=()=>db?Promise.resolve(db):new Promise((res,rej)=>{ const r=indexedDB.open('raxpuzzle',1); r.onupgradeneeded=()=>r.result.createObjectStore('kv'); r.onsuccess=()=>res(db=r.result); r.onerror=()=>rej(r.error); });
  async function run(mode, fn){
    try{ const d=await open(); return await new Promise((res,rej)=>{ const tx=d.transaction('kv',mode), rq=fn(tx.objectStore('kv')); tx.oncomplete=()=>res(rq&&rq.result); tx.onerror=tx.onabort=()=>rej(tx.error); }); }
    catch(e){ ok=false; return undefined; }
  }
  return { get ok(){ return ok; }, get:k=>run('readonly',s=>s.get(k)), set:(k,v)=>run('readwrite',s=>s.put(v,k)) };
})();

'use strict';
/* What the player has solved and what is still open, in localStorage so that RAXDEV Cloud can carry it to every device.
   rp-album: {id:{n:{times,best,at}}}; rp-st-<id>: a compact copy of each unfinished or finished puzzle (the 14 latest). */
RP.album = (() => {
  const KEY='rp-album', ST='rp-st-', KEEP=14, read=(k,d)=>{ try{ return JSON.parse(localStorage.getItem(k))||d; }catch(e){ return d; } }, write=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); return true; }catch(e){ return false; } };
  const later={}; let timer=0;
  function done(id,n,secs){ const a=read(KEY,{}), x=a[id]=a[id]||{}, r=x[n]=x[n]||{times:0,best:0,at:0}; r.times++; r.best=r.best?Math.min(r.best,Math.round(secs)):Math.round(secs); r.at=Date.now(); write(KEY,a); }
  const pack=s=>({n:s.n,s:s.seed,c:s.cut,m:s.mode,W:s.W,e:Math.round(s.elapsed),k:s.count,at:s.at,pd:s.paid,fn:s.fin,v:s.spot&&{x:+s.spot.x.toFixed(4),y:+s.spot.y.toFixed(4),px:+s.spot.px.toFixed(1)},g:s.groups.map(g=>[Math.round(g.x),Math.round(g.y),g.rot|(g.locked?4:0),...g.ids])});
  const unpack=p=>({n:p.n,seed:p.s,cut:p.c,mode:p.m,W:p.W,elapsed:p.e,count:p.k,at:p.at,paid:p.pd,fin:p.fn,spot:p.v,groups:p.g.map(([x,y,f,...ids])=>({x,y,rot:f&3,locked:!!(f&4),ids}))});
  const ids=()=>{ const out=[]; try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k.startsWith(ST)) out.push(k.slice(ST.length)); } }catch(e){} return out; };
  function flush(){ clearTimeout(timer); timer=0; for(const id in later){ write(ST+id,pack(later[id])); delete later[id]; }
    const all=ids(); if(all.length>KEEP) all.map(id=>[id,read(ST+id,{}).at||0]).sort((a,b)=>b[1]-a[1]).slice(KEEP).forEach(([id])=>{ try{ localStorage.removeItem(ST+id); }catch(e){} }); }
  // Writing is grouped, so that saving never disturbs dragging.
  function keep(id,sv){ if(id==='own') return; later[id]=sv; if(!timer) timer=setTimeout(flush,4000); }
  addEventListener('pagehide',flush); document.addEventListener('visibilitychange',()=>{ if(document.hidden) flush(); });
  return { done, keep, flush, all:()=>read(KEY,{}), best:id=>Object.entries(read(KEY,{})[id]||{}).sort((a,b)=>b[0]-a[0])[0],
    saved(){ const o={}; for(const id of ids()){ try{ const p=read(ST+id,null); if(p) o[id]=unpack(p); }catch(e){} } return o; },
    describe(snap,lang){ try{ const a=JSON.parse(snap[KEY]||'{}'), n=Object.keys(a).length, open=Object.keys(snap).filter(k=>k.startsWith(ST)).length; return lang==='en'?`${n} pictures solved, ${open} saved`:`Sestavljenih slik: ${n}, shranjenih: ${open}`; }catch(e){ return ''; } } };
})();

'use strict';
/* Google sign-in and saving through the shared RAXDEV Cloud (assets/rx-cloud/rx-cloud.js, the RX portal).
   It works only on raxdevlab.com (and the old raxdev-apps.github.io), where Google may return the player; elsewhere progress stays on the device. */
RP.cloud = (() => {
  const $=id=>document.getElementById(id), live=/^((www\.)?raxdevlab\.com|raxdev-apps\.github\.io)$/.test(location.hostname); let ui=null;
  const X=()=>window.RXCloud, user=()=>{ try{ return X()?.user?.()||null; }catch(e){ return null; } };
  function init(tools){
    ui=tools; $('accOk').onclick=()=>$('account').close();
    if(live){ const add=n=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='/assets/rx-cloud/'+n+'.js'; s.onload=ok; s.onerror=no; document.head.append(s); }); add('rx-cloud').then(()=>add('rx-shop').catch(()=>{})).then(boot,stand); } else { stand(); RP.rx.start(true); }
  }
  function boot(){
    X().init({ app:'puzzlestudio', compact:true, size:52, slot:'[data-rx-slot]', theme:()=>'light', every:30, keys:/^rp-(album|rx1|helper|activity|known|st-.+|game-.+|best-.+)$/,
      isEmpty:s=>{ window.RXShop?.cloudSeen(RP.rx.KEY,s); return !s['rp-album']&&!Object.keys(s).some(k=>k.startsWith('rp-st-'))&&!(JSON.parse(s[RP.rx.KEY]||'{}').mrx>0); },
      unpack:(cloud,local)=>window.RXShop?RXShop.cloudJoin(RP.rx.KEY,cloud,local):cloud, describe:s=>RP.album.describe(s,RP.i18n.lang), onRestore(){ window.RXShop?.reread(RP.rx.KEY); ui.merge(); } });
    X().onChange(()=>ui.changed()); RP.rx.start(false);
  }
  // Without the library: the same round G opens a short explanation.
  function stand(){ for(const s of document.querySelectorAll('[data-rx-slot]')){ const b=document.createElement('button'); b.className='ib gee'; b.setAttribute('aria-label',RP.i18n.t('signIn')); b.innerHTML=G; b.onclick=()=>$('account').showModal(); s.replaceChildren(b); } }
  const G='<svg viewBox="0 0 48 48" width="25" height="25" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.150-3.090-.380-4.550H24v9.020h12.940c-.580 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.480-1.450-.760-2.990-.760-4.590s.270-3.140.760-4.590l-7.980-6.190C.920 16.460 0 20.120 0 24c0 3.880.920 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>';
  return { init, user, live, G, signIn(){ X()?X().signIn():$('account').showModal(); }, progress(){ try{ X()?.progress?.(); }catch(e){} } };
})();

'use strict';
/* Povezava z RX ekonomijo: skupna trgovina in menjalnica RXShop (assets/rx-cloud/rx-shop.js), aplikacija 'puzzlestudio'.
   Cene veljajo iz tabele rx_shop_items, nagrada iz rx_rewards (glej priklop RX v README). V predogledu teče testna denarnica. */
RP.rx = (() => {
  const KEY='rp-rx1'; let S=null, ui=null;
  const art=(bg,b)=>`<svg viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" rx="16" fill="${bg}"/>${b}</svg>`;
  const ITEMS=()=>[
    { id:'pomocnik', gem:1, icon:art('#1f6b63','<path d="M12 52L38 26" stroke="#ffe2ab" stroke-width="6" stroke-linecap="round"/><path d="M44 8l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffcf6b"/><path d="M22 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>'),
      t:{sl:['Zvonček: 5 koščkov','Pokliči pomočnika, da postavi 5 koščkov. Porabiš jih, kadar želiš.'],en:['The bell: 5 pieces','Call the helper to place 5 pieces. Use them whenever you like.']}, wait:{sl:'postavi jih sam',en:'place them yourself'}, ready:()=>true, give:()=>ui.help() },
    { id:'zlat_okvir', gem:30, once:true, days:14, toggle:true, icon:art('#7d1833','<rect x="11" y="13" width="42" height="38" fill="#fff6cf" stroke="#e0a93a" stroke-width="7"/><path d="M18 44l9-12 7 8 5-6 8 10z" fill="#1f6b63"/>'),
      t:{sl:['Kraljevi okvir','Bogat zlat okvir za slike v albumu in studiu.'],en:['Royal frame','A rich golden frame for your album and studio.']}, give(){} },
    { id:'zametna_miza', gem:40, once:true, days:21, toggle:true, icon:art('#8e3b56','<rect x="12" y="16" width="40" height="32" rx="4" fill="#6f2a42" stroke="#ffd3c2" stroke-width="2" stroke-dasharray="4 3"/><circle cx="32" cy="32" r="7" fill="#ffd3c2"/>'),
      t:{sl:['Žametna miza','Mehka miza v barvi vrtnice.'],en:['Velvet table','A soft table in the colour of roses.']}, give(){} },
    { id:'zlat_prah', gem:50, once:true, days:28, toggle:true, icon:art('#4b2743','<path d="M32 8l5 16 16 5-16 5-5 16-5-16-16-5 16-5z" fill="#ffcf6b"/><circle cx="50" cy="50" r="4" fill="#fff3bd"/><circle cx="14" cy="48" r="3" fill="#fff3bd"/>'),
      t:{sl:['Zlat prah','Ko košček najde svoje mesto, se zaiskri.'],en:['Golden dust','Sparkles when a piece finds its place.']}, give(){} }];
  function start(test){
    if(!window.RXShop||S) return;
    if(test){ const w={rxCoins:250,raxDiamonds:60}, subs=[], say=()=>subs.forEach(f=>f()); window.RAXDEV_BRIDGE={ getState:()=>({...w}), addDelta(d){ for(const k in d) w[k]+=d[k]; say(); }, recordForge(r,g){ w.rxCoins-=r; w.raxDiamonds+=g; say(); }, subscribe(f){ subs.push(f); return ()=>{}; } }; }
    S=RXShop.init({ app:'puzzlestudio', key:KEY, lang:ui.lang, items:ITEMS(), onChange:()=>ui.changed(), toast:ui.toast, preload:!test&&undefined,
      theme:{bg:'#ffe3d0',head:'#ffc9a8',card:'#fff7f1',dim:'#f6dccb',ink:'#432033',soft:'#7a5261',acc:'#b32b4e',acci:'#fff',accd:'#861a37',ok:'#1f6b63',font:'Nunito,system-ui,sans-serif'},
      sound:k=>k==='tap'?RP.audio.tap():k==='win'?RP.audio.chime():RP.audio.snap(false),
      ...(test?{test:[{t:{sl:'+100 RX',en:'+100 RX'},run(){ RAXDEV_BRIDGE.addDelta({rxCoins:100}); }},{t:{sl:'+50 💎',en:'+50 💎'},run(){ RAXDEV_BRIDGE.addDelta({raxDiamonds:50}); }}]}:{}) });
    ui.changed();
  }
  return { KEY, init(o){ ui=o; }, start, has:id=>!!S&&S.has(id), on:id=>!!S&&S.active(id), earn:n=>S&&n>0?S.earn(n):0, big:k=>S&&S.big(k),
    mrx(){ try{ return Math.floor(S?S.state().mrx:JSON.parse(localStorage.getItem(KEY)||'{}').mrx||0); }catch(e){ return 0; } },
    open(k){ if(S) S.open(k||'shop'); else ui.toast(RP.i18n.t('rxWait'),4000); } };
})();

'use strict';
/* Framing Studio: renders picture + passepartout + frame to one canvas. */
RP.studio = (() => {
  const MATS=['#f2ede0','#fdfdfb','#2b2d31','#9aa792','#27364f'];
  const FRAMES=['oak','black','gold','white','royal'];
  const st={frame:'oak', mat:MATS[0], width:6, caption:'', date:''};
  function material(g,id,len,fw){
    // Paints one side of the moulding in local coordinates: x along the side, y from outer (0) to inner (fw).
    const stops={oak:['#8a5a2e','#b98550','#a97543','#8d5d31','#5f3b1c'],black:['#4a4d53','#17181b','#222428','#0d0e10','#55585e'],gold:['#7d5a17','#f7dc86','#a9791f','#fff0b0','#6e4c10'],royal:['#5e3a08','#ffe9a0','#c8962a','#fff6cf','#b07a18','#ffe08a','#5e3a08'],white:['#ffffff','#f4f4f2','#e9e9e6','#fbfbfa','#c9c9c5']}[id];
    const gr=g.createLinearGradient(0,0,0,fw); stops.forEach((c,i)=>gr.addColorStop(i/(stops.length-1),c)); g.fillStyle=gr; g.fillRect(0,0,len,fw);
    const r=RP.pieces.rng(len|0);
    if(id==='oak') for(let i=0;i<fw*2.2;i++){ const y=r()*fw, x=r()*len; g.strokeStyle=r()<.6?'rgba(60,32,10,.32)':'rgba(255,215,160,.2)'; g.lineWidth=.5+r()*2; g.beginPath(); g.moveTo(x-len*.3,y); g.bezierCurveTo(x,y+(r()-.5)*9,x+len*.1,y+(r()-.5)*9,x+len*(.1+r()*.3),y); g.stroke(); }
    if(id==='black') for(let i=0;i<fw*3;i++){ g.fillStyle='rgba(255,255,255,.05)'; g.fillRect(r()*len-200,r()*fw,100+r()*500,1); }
    if(id==='royal'){ g.fillStyle='rgba(120,20,45,.85)'; g.fillRect(0,fw*.42,len,fw*.2); g.fillStyle='rgba(60,35,0,.5)'; for(const y of [.16,.4,.63,.86]) g.fillRect(0,fw*y,len,fw*.025);
      const step=fw*.62, n=Math.max(1,Math.round(len/step)); for(let k=0;k<=n;k++){ const x=k*len/n, c=fw*.52, r=fw*.17; for(let q=0;q<4;q++){ const a=q*Math.PI/2+Math.PI/4, b=g.createRadialGradient(x+Math.cos(a)*r*.8,c+Math.sin(a)*r*.8-r*.2,1,x+Math.cos(a)*r*.8,c+Math.sin(a)*r*.8,r*.8); b.addColorStop(0,'#fffbe0'); b.addColorStop(1,'#a8751a'); g.fillStyle=b; g.beginPath(); g.ellipse(x+Math.cos(a)*r*.8,c+Math.sin(a)*r*.8,r*.75,r*.42,a,0,7); g.fill(); } g.fillStyle='#fff3bd'; g.beginPath(); g.arc(x,c,r*.35,0,7); g.fill(); } }
    if(id==='gold'){ g.fillStyle='rgba(60,35,0,.55)'; g.fillRect(0,fw*.24,len,fw*.04); g.fillRect(0,fw*.72,len,fw*.04);
      for(let x=0;x<len;x+=fw*.22){ const b=g.createRadialGradient(x-fw*.03,fw*.45,1,x,fw*.48,fw*.11); b.addColorStop(0,'#fff6c8'); b.addColorStop(1,'#8a6116'); g.fillStyle=b; g.beginPath(); g.arc(x,fw*.48,fw*.09,0,7); g.fill(); } }
  }
  function render(canvas, image){
    const u=Math.max(image.width,image.height)/100;
    const fw=Math.round(u*(st.frame==='gold'?6.5:st.frame==='royal'?8:st.frame==='oak'?5:st.frame==='black'?3:4)), mw=Math.round(u*st.width);
    const date=st.date?new Date(st.date+'T12:00').toLocaleDateString(RP.i18n.lang==='sl'?'sl-SI':'en-GB'):'';
    const text=[st.caption.trim(),date].filter(Boolean).join('  ·  ');
    const bottom=text?Math.max(mw,Math.round(u*7)):mw;
    const W=image.width+2*(mw+fw), H=image.height+mw+bottom+2*fw;
    canvas.width=W; canvas.height=H; const g=canvas.getContext('2d');
    g.fillStyle=st.mat; g.fillRect(fw,fw,W-2*fw,H-2*fw);
    g.drawImage(image,fw+mw,fw+mw);
    if(mw){ g.strokeStyle='rgba(0,0,0,.35)'; g.lineWidth=u*.2; g.strokeRect(fw+mw,fw+mw,image.width,image.height); g.strokeStyle='rgba(255,255,255,.55)'; g.strokeRect(fw+mw-u*.3,fw+mw-u*.3,image.width+u*.6,image.height+u*.6); }
    if(text){ const dark=['#2b2d31','#27364f'].includes(st.mat); g.fillStyle=dark?'#f0e9da':'#3a342b'; g.textAlign='center'; g.textBaseline='middle';
      let size=u*2.8; do{ g.font=`italic ${size}px Georgia,serif`; size*=.95; }while(g.measureText(text).width>image.width);
      g.fillText(text,W/2,H-fw-bottom/2); }
    // Four mitred sides.
    for(const [rot,tx,ty,len] of [[0,0,0,W],[Math.PI/2,W,0,H],[Math.PI,W,H,W],[-Math.PI/2,0,H,H]]){
      g.save(); g.translate(tx,ty); g.rotate(rot); g.beginPath(); g.moveTo(0,0); g.lineTo(len,0); g.lineTo(len-fw,fw); g.lineTo(fw,fw); g.closePath(); g.clip();
      material(g,st.frame,len,fw);
      if(rot===Math.PI||rot===Math.PI/2){ g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(0,0,len,fw); }
      g.restore();
    }
    g.strokeStyle='rgba(0,0,0,.45)'; g.lineWidth=u*.25; g.strokeRect(fw,fw,W-2*fw,H-2*fw); g.strokeRect(0,0,W,H);
    g.beginPath(); for(const [a,b,c,d] of [[0,0,fw,fw],[W,0,W-fw,fw],[W,H,W-fw,H-fw],[0,H,fw,H-fw]]){ g.moveTo(a,b); g.lineTo(c,d); } g.lineWidth=u*.1; g.stroke();
  }
  function swatch(id){ const c=document.createElement('canvas'); c.width=200; c.height=60; material(c.getContext('2d'),id,200,60); return c; }
  return {st, MATS, FRAMES, render, swatch};
})();

'use strict';
/* Box arrives → lid flies off → bag of pieces rises → bag is shaken out. */
RP.unbox = (() => {
  const $=id=>document.getElementById(id), t=k=>RP.i18n.t(k);
  let run=0, puzzle=null, finish=null, raf=0;
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const confetti=RP.confetti=c=>{
    const g=c.getContext('2d'); c.width=c.clientWidth; c.height=c.clientHeight;
    const cols=['#f6b042','#b32b4e','#1f6b63','#ff8fa3','#6b4a94','#fff7f1'];
    const ps=Array.from({length:170},()=>({x:c.width/2,y:c.height*.62,vx:(Math.random()-.5)*16,vy:-6-Math.random()*16,a:Math.random()*7,s:5+Math.random()*8,c:cols[Math.random()*6|0]}));
    let n=0; cancelAnimationFrame(raf);
    (function step(){ g.clearRect(0,0,c.width,c.height); for(const p of ps){ p.x+=p.vx; p.y+=p.vy; p.vy+=.42; p.vx*=.98; p.a+=.2; g.save(); g.translate(p.x,p.y); g.rotate(p.a); g.fillStyle=p.c; g.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); g.restore(); }
      if(++n<130) raf=requestAnimationFrame(step); else g.clearRect(0,0,c.width,c.height); })();
  };
  // A clear plastic bag filled with real pieces of this puzzle.
  function drawBag(P){
    const c=$('bagCv'), g=c.getContext('2d'); g.clearRect(0,0,c.width,c.height);
    const shape=()=>{ g.beginPath(); g.moveTo(70,60); g.lineTo(390,60); g.bezierCurveTo(400,160,450,300,438,455); g.quadraticCurveTo(430,510,370,505); g.quadraticCurveTo(230,520,90,505); g.quadraticCurveTo(28,510,22,455); g.bezierCurveTo(10,300,60,160,70,60); g.closePath(); };
    shape(); g.fillStyle='rgba(255,255,255,.34)'; g.fill();
    g.save(); shape(); g.clip();
    const size=Math.max(64, Math.min(150, 560/Math.sqrt(P.pieces.length)));
    const k=size/Math.max(P.sw,P.sh);
    for(let i=0;i<150;i++){ const p=P.pieces[Math.random()*P.pieces.length|0];
      const y=500-Math.pow(Math.random(),1.5)*300; g.save(); g.translate(40+Math.random()*380,y); g.rotate(Math.random()*7); g.shadowColor='#0007'; g.shadowBlur=6; P.put(g,p,-P.sw*k/2,-P.sh*k/2,P.sw*k,P.sh*k,k); g.restore(); }
    g.restore();
    shape(); g.strokeStyle='rgba(255,255,255,.95)'; g.lineWidth=4; g.stroke();
    g.strokeStyle='rgba(255,255,255,.35)'; g.lineWidth=14; g.lineCap='round'; g.beginPath(); g.moveTo(78,130); g.quadraticCurveTo(48,280,52,420); g.stroke();
    g.lineWidth=5; g.beginPath(); g.moveTo(385,170); g.quadraticCurveTo(408,260,406,330); g.stroke();
    g.fillStyle='rgba(255,255,255,.8)'; g.beginPath(); g.moveTo(62,14); for(let x=62;x<=398;x+=24){ g.lineTo(x+12,4); g.lineTo(x+24,14); } g.lineTo(390,62); g.lineTo(70,62); g.fill();
    g.strokeStyle='rgba(120,60,70,.3)'; g.lineWidth=2; for(const y of [34,46]){ g.beginPath(); g.moveTo(72,y); g.lineTo(388,y); g.stroke(); }
  }
  function reset(){
    $('bigbox').className='wait'; $('bag').className='hidden'; $('rays').className=''; $('uText').textContent=t('tapBox');
    cancelAnimationFrame(raf); $('confetti').getContext('2d').clearRect(0,0,4000,4000);
  }
  // lid: element for the box top; build: () => puzzle; done(puzzle) once the bag is emptied or skipped.
  function start(lid, build, done){
    $('unbox').dataset.box=lid.dataset.box;
    const me=++run; puzzle=null; finish=()=>{ run++; $('unbox').classList.add('hidden'); const P=puzzle||build(); finish=null; done(P); };
    reset(); $('bigbox').querySelector('.lid').replaceChildren(lid); $('unbox').classList.remove('hidden'); $('bigbox').setAttribute('aria-label',t('tapBox')); $('bag').setAttribute('aria-label',t('tapBag')); $('bigbox').focus({preventScroll:true});
    $('bigbox').onclick=async()=>{
      if(!$('bigbox').classList.contains('wait')) return;
      $('bigbox').className='open'; $('rays').className='on'; $('uText').textContent=t('wait'); RP.audio.pop(); if(!RP.calm) confetti($('confetti'));
      await wait(900); if(me!==run) return;
      puzzle=build(); drawBag(puzzle); $('bag').className=''; RP.audio.rustle(.8); $('uText').textContent=t('tapBag'); $('bag').focus({preventScroll:true});
    };
    $('bag').onclick=async()=>{
      if($('bag').classList.contains('shake')) return;
      $('bag').className='shake'; $('bigbox').className='gone'; RP.audio.rustle(.9);
      await wait(850); if(me===run) finish();
    };
    $('bag').onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); $('bag').click(); } };
    $('skip').onclick=()=>finish&&finish();
  }
  return { start };
})();

'use strict';
/* Shared canvas for the smaller games: fit, zoom, pan, pinch, tap and a loupe.
   A game offers layout(cw,ch) -> [W,H], draw(g,now) -> true while animating, tap(x,y),
   and optionally grab/drag/release (own dragging), zoomAt/panBy/reset (own zoom), twin(x,y) (second loupe). */
RP.stage = (() => {
  let cv, g, game=null, W=1, H=1, view={x:0,y:0,z:1}, fitZ=1, dpr=1, dirty=true, raf=0, ptr=null, touch=false, loupe=false, frozen=false;
  const pts=new Map(); let act=null, pinch=null;
  const world=(x,y)=>[(x-view.x)/view.z,(y-view.y)/view.z];
  const at=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
  function mount(c){
    cv=c; g=c.getContext('2d');
    c.addEventListener('pointerdown',down); c.addEventListener('pointermove',move); c.addEventListener('pointerup',up); c.addEventListener('pointercancel',up);
    c.addEventListener('pointerleave',()=>{ if(!pts.size){ ptr=null; dirty=true; } });
    c.addEventListener('wheel',e=>{ e.preventDefault(); zoomAt(...at(e),Math.exp(-e.deltaY*.0015)); },{passive:false});
    new ResizeObserver(()=>{ if(game) resize(); }).observe(c.parentElement);
  }
  function resize(){
    const w=cv.clientWidth, h=cv.clientHeight; if(!w||!h) return;
    dpr=Math.min(2.5,devicePixelRatio||1); cv.width=w*dpr; cv.height=h*dpr; [W,H]=game.layout(w,h); fit();
  }
  function fit(){ const w=cv.clientWidth,h=cv.clientHeight; fitZ=Math.min(w/W,h/H); view={z:fitZ,x:(w-W*fitZ)/2,y:(h-H*fitZ)/2}; game.reset?.(); dirty=true; }
  function clamp(){
    const w=cv.clientWidth,h=cv.clientHeight, c=(p,size,room)=>size<=room?(room-size)/2:Math.min(room*.15,Math.max(room*.85-size,p));
    view.x=c(view.x,W*view.z,w); view.y=c(view.y,H*view.z,h); dirty=true;
  }
  function zoomAt(x,y,f){
    if(!game) return;
    if(game.zoomAt){ game.zoomAt(...world(x,y),f); dirty=true; return; }
    const z=Math.min(fitZ*6,Math.max(fitZ,view.z*f)); f=z/view.z; view={z,x:x-(x-view.x)*f,y:y-(y-view.y)*f}; clamp();
  }
  function panBy(dx,dy){ if(game.panBy){ game.panBy(dx/view.z,dy/view.z); dirty=true; } else { view.x+=dx; view.y+=dy; clamp(); } }
  function middle(){ const [a,b]=[...pts.values()]; return {d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,x:(a[0]+b[0])/2,y:(a[1]+b[1])/2}; }
  function down(e){
    if(!game||e.button||frozen) return; try{ cv.setPointerCapture(e.pointerId); }catch(_){}
    const p=at(e); ptr=p; touch=e.pointerType==='touch'; pts.set(e.pointerId,p); dirty=true;
    if(pts.size===2){ if(act?.own) game.release?.(true); act=null; pinch=middle(); return; }
    if(pts.size>2) return;
    act={x:p[0],y:p[1],lx:p[0],ly:p[1],moved:false,own:!!game.grab&&game.grab(...world(...p))};
  }
  function move(e){
    if(!game) return; const p=at(e); ptr=p; touch=e.pointerType==='touch'; if(loupe) dirty=true;
    if(!pts.has(e.pointerId)) return; pts.set(e.pointerId,p);
    if(pinch&&pts.size===2){ const m=middle(); panBy(m.x-pinch.x,m.y-pinch.y); zoomAt(m.x,m.y,m.d/pinch.d); pinch=m; return; }
    if(!act) return;
    if(!act.moved&&Math.hypot(p[0]-act.x,p[1]-act.y)<9) return; act.moved=true;
    if(act.own) game.drag(...world(...p)); else if(!(loupe&&touch)) panBy(p[0]-act.lx,p[1]-act.ly);
    act.lx=p[0]; act.ly=p[1]; dirty=true;
  }
  function up(e){
    pts.delete(e.pointerId); if(pts.size<2) pinch=null;
    if(act&&!pts.size){ const a=act; act=null;
      if(a.own&&a.moved) game.release(e.type==='pointercancel');
      else { if(a.own) game.release(true); if(!a.moved&&e.type==='pointerup') game.tap(...world(a.x,a.y),view.z); } }
    if(touch) ptr=null; dirty=true;
  }
  function paint(v,now){ g.setTransform(v.z*dpr,0,0,v.z*dpr,v.x*dpr,v.y*dpr); return game.draw(g,now); }
  // The loupe redraws the game enlarged, so letters and pictures stay sharp.
  function lens(wx,wy,cx,cy,now){
    const w=cv.clientWidth, R=Math.min(125,w*.24,cv.clientHeight*.24), z=view.z*2.3, e=R+14; cx=Math.min(w-e,Math.max(e,cx)); cy=Math.min(cv.clientHeight-e,Math.max(e,cy));
    g.save(); g.setTransform(dpr,0,0,dpr,0,0); g.beginPath(); g.arc(cx,cy,R,0,7); g.fillStyle=back(); g.fill(); g.save(); g.clip();
    paint({z,x:cx-wx*z,y:cy-wy*z},now); g.restore();
    RP.lensRim(g,dpr,cx,cy,R); g.restore();
  }
  const back=()=>getComputedStyle(cv).getPropertyValue('--felt').trim()||'#5b8a7f';
  function loop(now){
    raf=requestAnimationFrame(loop); if(!game||!dirty||!cv.clientWidth) return;
    g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,cv.width,cv.height);
    dirty=!!paint(view,now);
    if(loupe&&ptr&&!pinch){ const lift=touch?Math.min(125,cv.clientWidth*.24)+26:0, [wx,wy]=world(...ptr), tw=game.twin?.(wx,wy);
      lens(wx,wy,ptr[0],ptr[1]-lift,now); if(tw) lens(tw[0],tw[1],tw[0]*view.z+view.x,tw[1]*view.z+view.y-lift,now); }
  }
  return { mount, fit, redraw(){ dirty=true; }, relayout:()=>resize(), scale:()=>view.z,
    zoomBy:f=>zoomAt(cv.clientWidth/2,cv.clientHeight/2,f),
    set frozen(v){ frozen=v; }, set(x){ game=x; frozen=false; act=pinch=null; pts.clear(); cancelAnimationFrame(raf); if(x){ resize(); raf=requestAnimationFrame(loop); } },
    get loupe(){ return loupe; }, set loupe(v){ loupe=v; dirty=true; cv.style.cursor=v?'none':''; },
    _toScreen(x,y){ const r=cv.getBoundingClientRect(); return [x*view.z+view.x+r.left,y*view.z+view.y+r.top]; } };
})();
RP.lensRim=(g,dpr,x,y,R)=>{
  g.setTransform(dpr,0,0,dpr,0,0); g.save(); g.shadowColor='rgba(50,10,25,.5)'; g.shadowBlur=18*dpr; g.shadowOffsetY=7*dpr;
  g.lineWidth=9; g.strokeStyle='#fff3e6'; g.beginPath(); g.arc(x,y,R+3,0,7); g.stroke(); g.restore();
  g.lineWidth=2.5; g.strokeStyle='#b32b4e'; g.beginPath(); g.arc(x,y,R+7.5,0,7); g.stroke();
};

'use strict';
/* Spomin: find the pairs. */
RP.memory = (() => {
  const LEVELS=[{n:6},{n:10},{n:15}], S=200, GAP=22, POOL=[21,22,23,24,25,26,27,28,29,30,18,7,17,13,5,0,2,14,20,12];
  let st, api, cards, cols, imgs, open=[], timer=0, peekUntil=0, backCv=null;
  function start(state, tools){
    st=state; api=tools; open=[]; clearTimeout(timer); peekUntil=0;
    const r=RP.pieces.rng(st.seed), mix=a=>{ for(let i=a.length-1;i>0;i--){ const j=r()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; };
    const n=LEVELS[st.level].n, arts=[...mix(POOL.slice(0,11)),...mix(POOL.slice(11))].slice(0,n);
    imgs={}; arts.forEach(a=>imgs[a]=RP.demos.make(a,640));
    cards=mix([...arts,...arts]).map(a=>({a,up:0,want:0,done:st.done.includes(a)})); cards.forEach(c=>{ if(c.done) c.up=c.want=1; });
    drawBack();
  }
  function drawBack(){
    backCv=document.createElement('canvas'); backCv.width=backCv.height=400; const g=backCv.getContext('2d'); g.scale(2,2);
    g.fillStyle='#b32b4e'; g.fillRect(0,0,S,S);
    g.fillStyle='#ffffff14'; for(let y=-1;y<5;y++) for(let x=-1;x<5;x++) if((x+y)&1){ g.save(); g.translate(x*50,y*50); g.fill(RP.pieces.sample('classic',50)); g.restore(); }
    g.setLineDash([7,6]); g.strokeStyle='#ffd9a0aa'; g.lineWidth=2.5; g.beginPath(); g.roundRect(12,12,S-24,S-24,16); g.stroke();
    g.save(); g.translate(68,68); g.fillStyle='#ffd9a0'; g.fill(RP.pieces.sample('classic',64)); g.restore();
  }
  function layout(w,h){
    const n=cards.length; let best=0;
    for(let c=2;c<=n;c++){ const rows=Math.ceil(n/c), s=Math.min(w/c,h/rows)*(n%c?.78:1); if(s>best){ best=s; cols=c; } }
    return [cols*(S+GAP)+GAP, Math.ceil(n/cols)*(S+GAP)+GAP];
  }
  const pos=i=>[GAP+(i%cols)*(S+GAP), GAP+(i/cols|0)*(S+GAP)];
  let prev=0;
  function draw(g,now){
    const step=Math.min(.12,(now-prev)/330); if(now!==prev) prev=now; let busy=false; const peek=now<peekUntil; if(peek) busy=true;
    cards.forEach((c,i)=>{
      const want=c.done||peek?1:c.want; if(c.up!==want){ c.up=RP.calm?want:want>c.up?Math.min(1,c.up+step):Math.max(0,c.up-step); busy=true; }
      const [x,y]=pos(i), k=Math.max(.02,Math.abs(Math.cos(c.up*Math.PI))), face=c.up>.5;
      g.save(); g.translate(x+S/2,y+S/2); g.scale(k,1);
      g.fillStyle='rgba(40,12,25,.28)'; g.beginPath(); g.roundRect(-S/2+4,-S/2+9,S,S,24); g.fill();
      g.fillStyle=face?'#fff7f1':'#b32b4e'; g.beginPath(); g.roundRect(-S/2,-S/2,S,S,24); g.fill();
      g.save(); g.beginPath(); const p=face?9:0; g.roundRect(-S/2+p,-S/2+p,S-2*p,S-2*p,face?17:24); g.clip();
      if(face) g.drawImage(imgs[c.a],80,0,480,480,-S/2+p,-S/2+p,S-2*p,S-2*p); else g.drawImage(backCv,-S/2,-S/2,S,S);
      g.restore();
      if(c.done){ g.lineWidth=7; g.strokeStyle='#1f6b63'; g.beginPath(); g.roundRect(-S/2+3,-S/2+3,S-6,S-6,21); g.stroke(); g.fillStyle='#1f6b63'; g.beginPath(); g.arc(S/2-25,-S/2+25,20,0,7); g.fill(); g.strokeStyle='#fff'; g.lineWidth=5; g.lineCap=g.lineJoin='round'; g.beginPath(); g.moveTo(S/2-34,-S/2+26); g.lineTo(S/2-27,-S/2+33); g.lineTo(S/2-15,-S/2+18); g.stroke(); }
      g.restore();
    });
    return busy;
  }
  function closeOpen(){ clearTimeout(timer); open.forEach(c=>c.want=0); open=[]; api.redraw(); }
  function tap(x,y){
    const i=cards.findIndex((c,k)=>{ const [cx,cy]=pos(k); return x>=cx-GAP/2&&x<cx+S+GAP/2&&y>=cy-GAP/2&&y<cy+S+GAP/2; }), c=cards[i];
    if(!c||c.done||open.includes(c)&&open.length<2||performance.now()<peekUntil) return;
    if(open.length===2) closeOpen();
    c.want=1; open.push(c); RP.audio.turn(); api.redraw();
    if(open.length<2) return;
    st.moves++;
    if(open[0].a===open[1].a){ const pair=open; open=[]; st.done.push(c.a); setTimeout(()=>{ pair.forEach(k=>k.done=true); RP.audio.snap(true); api.redraw(); api.changed(); },RP.calm?0:420); }
    else { timer=setTimeout(closeOpen,1700); api.changed(); }
  }
  return { id:'memory', LEVELS, start, layout, draw, tap,
    hint(){ closeOpen(); peekUntil=performance.now()+2600; st.moves++; api.redraw(); api.changed(); },
    total:()=>LEVELS[st.level].n, stop(){ clearTimeout(timer); }, _cards:()=>cards.map((c,i)=>({a:c.a,done:c.done,x:pos(i)[0]+S/2,y:pos(i)[1]+S/2})) };
})();

'use strict';
/* Najdi razlike: the same picture twice, with small drawn objects that differ. Both pictures zoom together. */
RP.diff = (() => {
  const LEVELS=[{n:5,s:62,same:4},{n:7,s:50,same:7},{n:10,s:40,same:10}], PW=1200, PH=900, GAP=36, PAD=14;
  const PICS=[21,23,27,22,28,25,26,29,30,24,3,7,17,5,13,10,2,18,12,19,0,16,11,14,8];
  const PAIRS=[['#e63946','#ffd60a'],['#2455d6','#ff9fc0'],['#7b2cbf','#ff9d2e'],['#fb6a07','#25b7e8'],['#e6247a','#8bdc3c']];
  let st, api, items, cvs=[], side=true, iv={z:1,x:0,y:0}, hintAt=0, hinted=null, miss=null;
  const circ=(g,x,y,r,c)=>{ g.fillStyle=c; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }, ell=(g,x,y,a,b,c,rot)=>{ g.fillStyle=c; g.beginPath(); g.ellipse(x,y,a,b,rot||0,0,7); g.fill(); };
  const line=(g,w,c,...p)=>{ g.strokeStyle=c; g.lineWidth=w; g.lineCap=g.lineJoin='round'; g.beginPath(); p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])); g.stroke(); };
  const poly=(g,c,...p)=>{ g.fillStyle=c; g.beginPath(); p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])); g.closePath(); g.fill(); };
  // Unit drawings, about -1..1.
  const OBJ={
    butterfly(g,c){ for(const d of [-1,1]){ ell(g,d*.52,-.3,.5,.42,c,d*-.5); ell(g,d*.4,.4,.36,.3,c,d*.5); circ(g,d*.6,-.32,.15,'#ffffffcc'); } ell(g,0,.02,.1,.6,'#3d2030'); line(g,.05,'#3d2030',[-.25,-.85],[0,-.5],[.25,-.85]); },
    balloon(g,c){ line(g,.05,'#5a3a45',[0,.5],[.1,.8],[-.05,1.05]); ell(g,0,-.2,.6,.72,c); poly(g,c,[-.13,.62],[.13,.62],[0,.45]); ell(g,-.22,-.45,.13,.22,'#ffffffaa',.4); },
    flower(g,c){ for(let i=0;i<7;i++) ell(g,Math.cos(i*.9)*.55,Math.sin(i*.9)*.55,.42,.27,c,i*.9); circ(g,0,0,.3,'#f6a21e'); circ(g,-.08,-.08,.1,'#fff2b8'); },
    bird(g,c){ poly(g,c,[-.5,.1],[-1,-.25],[-.95,.3]); ell(g,0,.1,.65,.45,c); circ(g,.5,-.28,.34,c); poly(g,'#f6a21e',[.78,-.36],[1.08,-.22],[.78,-.12]); circ(g,.58,-.34,.08,'#fff'); circ(g,.6,-.34,.05,'#201018'); ell(g,-.1,.08,.36,.2,'#ffffff77',.3); line(g,.06,'#8a4a10',[-.05,.5],[-.05,.8]); line(g,.06,'#8a4a10',[.17,.5],[.17,.8]); },
    ladybird(g,c){ circ(g,.62,0,.32,'#2a1620'); ell(g,-.05,0,.72,.6,c); line(g,.06,'#2a1620',[-.75,0],[.6,0]); for(const [x,y] of [[-.35,-.28],[.1,-.32],[-.35,.28],[.1,.32]]) circ(g,x,y,.12,'#2a1620'); circ(g,.72,-.12,.07,'#fff'); circ(g,.72,.12,.07,'#fff'); },
    star(g,c){ const p=[]; for(let i=0;i<10;i++){ const r=i%2?.42:.95,a=i*.6283-1.571; p.push([Math.cos(a)*r,Math.sin(a)*r]); } g.lineJoin='round'; poly(g,c,...p); g.strokeStyle=c; g.lineWidth=.14; g.stroke(); },
    heart(g,c){ g.fillStyle=c; g.beginPath(); g.moveTo(0,.85); g.bezierCurveTo(-1.35,-.1,-.7,-1.05,0,-.4); g.bezierCurveTo(.7,-1.05,1.35,-.1,0,.85); g.fill(); ell(g,-.4,-.32,.14,.2,'#ffffff88',.6); },
    mushroom(g,c){ g.fillStyle='#fff2df'; g.beginPath(); g.roundRect(-.27,0,.54,.85,.2); g.fill(); g.fillStyle=c; g.beginPath(); g.arc(0,.1,.85,3.14,6.283); g.fill(); for(const [x,y,r] of [[-.4,-.2,.15],[.1,-.45,.17],[.48,-.12,.12]]) circ(g,x,y,r,'#fffaf0'); }
  };
  function start(state, tools){
    st=state; api=tools; hintAt=0; miss=null; iv={z:1,x:0,y:0};
    const L=LEVELS[st.level], r=RP.pieces.rng(st.seed), kinds=Object.keys(OBJ), pick=a=>a[r()*a.length|0], art=st.pic%PICS.length;
    items=[];
    for(let tries=0; items.length<L.n+L.same&&tries<4000; tries++){
      const s=L.s*(.88+r()*.3), x=s*1.4+r()*(PW-s*2.8), y=s*1.4+r()*(PH-s*2.8), room=tries<2500?1.45:1.15;
      // Leave the face in the middle free, keep objects apart.
      if(((x-PW/2)/310)**2+((y-PH*.47)/310)**2<1||items.some(o=>Math.hypot(o.x-x,o.y-y)<(o.s+s)*room)) continue;
      const diff=items.length<L.n, two=pick(PAIRS), k=pick(kinds), way=!diff?0:r()<.55?(r()<.5?1:2):3;
      items.push({k,x,y,s,rot:(r()-.5)*.5,diff,a:way===2?null:two[0],b:way===1?null:way===3?two[1]:two[0]});
    }
    const base=RP.demos.make(PICS[art],RP.small?1200:1800);
    cvs=['a','b'].map(side=>{ const c=document.createElement('canvas'); c.width=base.width; c.height=base.height; const g=c.getContext('2d'), q=base.width/PW; g.drawImage(base,0,0); g.scale(q,q);
      for(const o of items) if(o[side]){ g.save(); g.translate(o.x,o.y); g.rotate(o.rot); g.scale(o.s,o.s); const own=document.createElement('canvas'); own.width=own.height=Math.ceil(o.s*2.8*q); const w=own.getContext('2d'); w.translate(own.width/2,own.width/2); w.scale(o.s*q,o.s*q); OBJ[o.k](w,o[side]);
        g.shadowColor='rgba(40,10,25,.55)'; g.shadowBlur=o.s*.16*q; g.shadowOffsetY=o.s*.06*q; g.drawImage(own,-1.4,-1.4,2.8,2.8); g.restore(); }
      return c; });
  }
  function layout(w,h){ side=Math.min(w/(2*PW),h/PH)>Math.min(w/PW,h/(2*PH)); return side?[2*PW+GAP+2*PAD,PH+2*PAD]:[PW+2*PAD,2*PH+GAP+2*PAD]; }
  const off=i=>[PAD+(side&&i?PW+GAP:0), PAD+(!side&&i?PH+GAP:0)];
  const which=(x,y)=>[0,1].find(i=>{ const [ox,oy]=off(i); return x>=ox-GAP/2&&x<=ox+PW+GAP/2&&y>=oy-GAP/2&&y<=oy+PH+GAP/2; });
  const clamp=()=>{ iv.x=Math.min(0,Math.max(PW-PW*iv.z,iv.x)); iv.y=Math.min(0,Math.max(PH-PH*iv.z,iv.y)); };
  function ring(g,o,c,w,r){ g.lineWidth=w+7; g.strokeStyle='#ffffffdd'; g.beginPath(); g.arc(o.x,o.y,r,0,7); g.stroke(); g.lineWidth=w; g.strokeStyle=c; g.beginPath(); g.arc(o.x,o.y,r,0,7); g.stroke(); }
  function draw(g,now){
    const hint=hinted&&now-hintAt<3500, bad=miss&&now-miss.t<700;
    for(const i of [0,1]){ const [ox,oy]=off(i);
      g.save(); g.translate(ox,oy); g.fillStyle='rgba(40,12,25,.3)'; g.beginPath(); g.roundRect(-4,4,PW+16,PH+16,26); g.fill(); g.fillStyle='#fff7f1'; g.beginPath(); g.roundRect(-12,-12,PW+24,PH+24,26); g.fill();
      g.beginPath(); g.roundRect(0,0,PW,PH,16); g.clip(); g.translate(iv.x,iv.y); g.scale(iv.z,iv.z); g.imageSmoothingQuality='high'; g.drawImage(cvs[i],0,0,PW,PH);
      items.forEach((o,k)=>{ if(st.done.includes(k)) ring(g,o,'#1f6b63',9,o.s*1.35); });
      if(hint) ring(g,hinted,'#f6a21e',12,hinted.s*(2.1+Math.sin(now/170)*.35));
      if(bad){ const s=20; line(g,11,'#ffffffcc',[miss.x-s,miss.y-s],[miss.x+s,miss.y+s]); line(g,11,'#ffffffcc',[miss.x+s,miss.y-s],[miss.x-s,miss.y+s]); line(g,6,'#b32b4e',[miss.x-s,miss.y-s],[miss.x+s,miss.y+s]); line(g,6,'#b32b4e',[miss.x+s,miss.y-s],[miss.x-s,miss.y+s]); }
      g.restore(); }
    return hint||bad;
  }
  function tap(x,y,scale){
    const i=which(x,y); if(i===undefined) return; const [ox,oy]=off(i), px=(x-ox-iv.x)/iv.z, py=(y-oy-iv.y)/iv.z, slack=26/(scale*iv.z);
    let best=-1,bd=1e9; items.forEach((o,k)=>{ const d=Math.hypot(o.x-px,o.y-py); if(o.diff&&!st.done.includes(k)&&d<Math.max(o.s*1.35,slack)&&d<bd){ bd=d; best=k; } });
    if(best>=0){ st.done.push(best); if(items[best]===hinted) hinted=null; RP.audio.snap(true); api.changed(); }
    else if(!items.some((o,k)=>st.done.includes(k)&&Math.hypot(o.x-px,o.y-py)<o.s*1.4)){ miss={x:px,y:py,t:performance.now()}; RP.audio.turn(); }
    api.redraw();
  }
  return { id:'diff', LEVELS, start, layout, draw, tap, PICS,
    zoomAt(x,y,f){ const i=which(x,y)||0, [ox,oy]=off(i), cx=side||which(x,y)!==undefined?Math.min(PW,Math.max(0,x-ox)):PW/2, cy=Math.min(PH,Math.max(0,y-oy)), z=Math.min(5,Math.max(1,iv.z*f)); f=z/iv.z; iv={z,x:cx-(cx-iv.x)*f,y:cy-(cy-iv.y)*f}; clamp(); },
    centreZoom(f){ const [ox,oy]=off(0); this.zoomAt(ox+PW/2,oy+PH/2,f); },
    panBy(dx,dy){ iv.x+=dx; iv.y+=dy; clamp(); }, reset(){ iv={z:1,x:0,y:0}; },
    twin(x,y){ const i=which(x,y); if(i===undefined) return null; const a=off(i), b=off(1-i); return [x-a[0]+b[0],y-a[1]+b[1]]; },
    hint(){ hinted=items.find((o,k)=>o.diff&&!st.done.includes(k)); hintAt=performance.now(); iv={z:1,x:0,y:0}; api.redraw(); },
    total:()=>items.filter(o=>o.diff).length, stop(){}, _items:()=>items.map((o,k)=>({k,diff:o.diff,x:o.x+off(0)[0],y:o.y+off(0)[1]})) };
})();

'use strict';
/* Osmerosmerka: find hidden words by dragging, or by tapping the first and the last letter. */
RP.words = (() => {
  const LEVELS=[{size:8,n:6,dirs:[[1,0],[0,1]]},{size:10,n:9,dirs:[[1,0],[0,1],[1,1],[1,-1]]},{size:12,n:12,dirs:[[1,0],[0,1],[1,1],[1,-1],[-1,0],[0,-1]]}];
  const slo='BLED BOHINJ TRIGLAV PIRAN KRANJ CELJE PTUJ SOČA SAVA KRAS LIPICA KOPER MARIBOR IZOLA TOLMIN BOVEC POSTOJNA DRAVA KRVAVEC LJUBLJANA';
  const LISTS={ sl:{ animals:'PANDA LISICA KUŽA SOVA PINGVIN KOALA ZAJEC LEV SLON ŽABA MAČKA KONJ KRAVA OVCA MEDVED JELEN RACA JEŽ VOLK ČEBELA', nature:'GORA REKA JEZERO MORJE GOZD TRAVNIK OBLAK SONCE LUNA ZVEZDA DEŽ SNEG VETER ROŽA LIST DREVO SLAP OTOK MAVRICA KAMEN', kitchen:'KRUH MLEKO JUHA POTICA ŽLICA VILICA NOŽ KROŽNIK LONEC SKODELICA JABOLKO SOL MED SIR MASLO ČAJ KAVA MOKA ŠTRUKLJI PEČICA', slovenia:slo },
    en:{ animals:'PANDA FOX PUPPY OWL PENGUIN KOALA RABBIT LION ELEPHANT FROG CAT HORSE COW SHEEP BEAR DEER DUCK HEDGEHOG WOLF BEE', nature:'MOUNTAIN RIVER LAKE SEA FOREST MEADOW CLOUD SUN MOON STAR RAIN SNOW WIND ROSE LEAF TREE WATERFALL ISLAND RAINBOW STONE', kitchen:'BREAD MILK SOUP CAKE SPOON FORK KNIFE PLATE POT CUP APPLE SALT HONEY CHEESE BUTTER TEA COFFEE FLOUR PASTRY OVEN', slovenia:slo } };
  const FILL={ sl:'AAAEEEIIIOOONNRRSSLLTTVKDPMJZBUGČHŠŽC', en:'AAAEEEEIIIOOONNRRSSLLTTDHCUMGPBFYWKV' }, COLORS=['#f6b042','#ff8fa3','#7fd0b8','#a8c7f5','#cfaef0','#ffc7a1'], C=100, PAD=26;
  let st, api, N, grid, words, from=null, to=null, first=null, hintCell=null, hintAt=0;
  function start(state, tools){
    st=state; api=tools; from=to=first=hintCell=null; st.lang=st.lang||RP.i18n.lang; st.found=st.found||[];
    const L=LEVELS[st.level], r=RP.pieces.rng(st.seed); N=L.size;
    const pool=LISTS[st.lang][st.theme].split(' ').filter(w=>w.length<=N).map(w=>[r(),w]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
    grid=Array.from({length:N},()=>Array(N).fill('')); words=[];
    for(const w of pool){ if(words.length>=L.n) break; if(words.some(v=>v.includes(w)||w.includes(v))) continue;
      for(let k=0;k<250;k++){ const [dx,dy]=L.dirs[r()*L.dirs.length|0], x=r()*N|0, y=r()*N|0, ex=x+dx*(w.length-1), ey=y+dy*(w.length-1); if(ex<0||ey<0||ex>=N||ey>=N) continue;
        if([...w].every((ch,i)=>{ const c=grid[y+dy*i][x+dx*i]; return !c||c===ch; })){ [...w].forEach((ch,i)=>grid[y+dy*i][x+dx*i]=ch); words.push(w); break; } } }
    const f=FILL[st.lang]; for(let y=0;y<N;y++) for(let x=0;x<N;x++) if(!grid[y][x]) grid[y][x]=f[r()*f.length|0];
    words.sort((a,b)=>a.localeCompare(b,st.lang));
  }
  const cell=(x,y)=>{ const cx=Math.floor((x-PAD)/C), cy=Math.floor((y-PAD)/C); return cx<0||cy<0||cx>=N||cy>=N?null:[cx,cy]; }, mid=c=>[PAD+c[0]*C+C/2,PAD+c[1]*C+C/2];
  // Snap the end of a line to one of the eight directions.
  function snapTo(a,x,y){ const [ax,ay]=mid(a), ang=Math.round(Math.atan2(y-ay,x-ax)/(Math.PI/4)), dx=Math.round(Math.cos(ang*Math.PI/4)), dy=Math.round(Math.sin(ang*Math.PI/4)); let n=Math.round(((x-ax)*dx+(y-ay)*dy)/(C*(dx*dx+dy*dy)));
    while(n>0&&(a[0]+dx*n<0||a[1]+dy*n<0||a[0]+dx*n>=N||a[1]+dy*n>=N)) n--; return [a[0]+dx*Math.max(0,n),a[1]+dy*Math.max(0,n)]; }
  function read(a,b){ const n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])), dx=Math.sign(b[0]-a[0]), dy=Math.sign(b[1]-a[1]); if(dx&&dy&&Math.abs(b[0]-a[0])!==Math.abs(b[1]-a[1])) return ''; let s=''; for(let i=0;i<=n;i++) s+=grid[a[1]+dy*i][a[0]+dx*i]; return s; }
  function check(a,b){
    const s=read(a,b), back=[...s].reverse().join(''), w=words.find(v=>(v===s||v===back)&&!st.done.includes(v)); if(!w) return false;
    st.done.push(w); st.found.push([a,b]); hintCell=null; RP.audio.snap(true); api.changed(); return true;
  }
  function band(g,a,b,c){ const [x,y]=mid(a),[u,v]=mid(b); g.strokeStyle=c; g.lineWidth=C*.74; g.lineCap='round'; g.beginPath(); g.moveTo(x,y); g.lineTo(u+.01,v); g.stroke(); }
  function draw(g,now){
    const S=N*C+2*PAD, hint=hintCell&&now-hintAt<3500;
    g.fillStyle='rgba(40,12,25,.28)'; g.beginPath(); g.roundRect(6,12,S-8,S-8,40); g.fill(); g.fillStyle='#fff9f2'; g.beginPath(); g.roundRect(4,4,S-8,S-8,40); g.fill();
    st.found.forEach((f,i)=>band(g,f[0],f[1],COLORS[i%COLORS.length]));
    if(from&&to) band(g,from,to,'#1f6b6388'); else if(first) band(g,first,first,'#1f6b6388');
    if(hint){ const [x,y]=mid(hintCell); g.strokeStyle='#b32b4e'; g.lineWidth=9; g.beginPath(); g.arc(x,y,C*(.46+Math.sin(now/170)*.05),0,7); g.stroke(); }
    g.fillStyle='#432033'; g.font='800 62px Nunito,sans-serif'; g.textAlign='center'; g.textBaseline='middle';
    for(let y=0;y<N;y++) for(let x=0;x<N;x++) g.fillText(grid[y][x],PAD+x*C+C/2,PAD+y*C+C/2+3);
    return hint;
  }
  return { id:'words', LEVELS, THEMES:['animals','nature','kitchen','slovenia'], start, draw, layout:()=>[N*C+2*PAD,N*C+2*PAD],
    grab(x,y){ const c=cell(x,y); if(!c) return false; from=c; to=null; return true; },
    drag(x,y){ first=null; to=snapTo(from,x,y); },
    release(cancel){ if(!cancel&&from&&to&&!check(from,to)) RP.audio.turn(); from=to=null; api.redraw(); },
    tap(x,y){ const c=cell(x,y); if(!c) return; if(first&&(c[0]!==first[0]||c[1]!==first[1])&&check(first,c)) first=null; else { first=first&&c[0]===first[0]&&c[1]===first[1]?null:c; RP.audio.turn(); } api.redraw(); },
    hint(){ const w=words.find(v=>!st.done.includes(v)); if(!w) return;
      for(let y=0;y<N;y++) for(let x=0;x<N;x++) for(let d=0;d<8;d++){ const dx=[1,1,0,-1,-1,-1,0,1][d],dy=[0,1,1,1,0,-1,-1,-1][d], ex=x+dx*(w.length-1),ey=y+dy*(w.length-1); if(ex<0||ey<0||ex>=N||ey>=N) continue; if([...w].every((ch,i)=>grid[y+dy*i][x+dx*i]===ch)){ hintCell=[x,y]; hintAt=performance.now(); api.redraw(); return w; } } },
    total:()=>words.length, list:()=>words.map(w=>[w,st.done.includes(w)]), stop(){}, _find(w){ for(let y=0;y<N;y++) for(let x=0;x<N;x++) for(const [dx,dy] of [[1,0],[0,1],[1,1],[1,-1],[-1,0],[0,-1]]){ const ex=x+dx*(w.length-1),ey=y+dy*(w.length-1); if(ex<0||ey<0||ex>=N||ey>=N) continue; if([...w].every((ch,i)=>grid[y+dy*i][x+dx*i]===ch)) return [mid([x,y]),mid([ex,ey])]; } } };
})();

'use strict';
/* Križanke s slikami, sudoku, ugani besedo, kviz, barvanje po številkah, razvrsti barve. */
(() => {
const K=RP.kit, L=RP.L, {INK,CREAM,RED,PINE,HONEY,rr,circ,ring,line,txt,sheet,pic,shuffle,range}=K, rng=s=>RP.pieces.rng(s);
const WORDS={owl:'SOVA OWL',fox:'LISICA FOX',panda:'PANDA PANDA',koala:'KOALA KOALA',penguin:'PINGVIN PENGUIN',rabbit:'ZAJEC RABBIT',lion:'LEV LION',elephant:'SLON ELEPHANT',frog:'ŽABA FROG',cat:'MAČKA CAT',dog:'PES DOG',horse:'KONJ HORSE',cow:'KRAVA COW',sheep:'OVCA SHEEP',bear:'MEDVED BEAR',duck:'RACA DUCK',hedgehog:'JEŽ HEDGEHOG',wolf:'VOLK WOLF',bee:'ČEBELA BEE',fish:'RIBA FISH',mouse:'MIŠ MOUSE',snail:'POLŽ SNAIL',butterfly:'METULJ BUTTERFLY',apple:'JABOLKO APPLE',pear:'HRUŠKA PEAR',banana:'BANANA BANANA',lemon:'LIMONA LEMON',strawberry:'JAGODA STRAWBERRY',grapes:'GROZDJE GRAPES',carrot:'KORENJE CARROT',mushroom:'GOBA MUSHROOM',bread:'KRUH BREAD',cheese:'SIR CHEESE',egg:'JAJCE EGG',cake:'TORTA CAKE',coffee:'KAVA COFFEE',milk:'MLEKO MILK',sun:'SONCE SUN',moon:'LUNA MOON',star:'ZVEZDA STAR',cloud:'OBLAK CLOUD',rainbow:'MAVRICA RAINBOW',umbrella:'DEŽNIK UMBRELLA',snowman:'SNEŽAK SNOWMAN',rose:'VRTNICA ROSE',tree:'DREVO TREE',spruce:'SMREKA SPRUCE',house:'HIŠA HOUSE',car:'AVTO CAR',train:'VLAK TRAIN',plane:'LETALO PLANE',sailboat:'JADRNICA SAILBOAT',bicycle:'KOLO BICYCLE',balloon:'BALON BALLOON',gift:'DARILO GIFT',key:'KLJUČ KEY',book:'KNJIGA BOOK',clock:'BUDILKA CLOCK',glasses:'OČALA GLASSES',guitar:'KITARA GUITAR',drum:'BOBEN DRUM',ball:'ŽOGA BALL',heart:'SRCE HEART',bell:'ZVONEC BELL',candle:'SVEČA CANDLE',shoe:'ČEVELJ SHOE',socks:'NOGAVICE SOCKS',scissors:'ŠKARJE SCISSORS',crown:'KRONA CROWN',cherries:'ČEŠNJE CHERRIES',tulip:'TULIPAN TULIP',sunflower:'SONČNICA SUNFLOWER',tractor:'TRAKTOR TRACTOR',bus:'AVTOBUS BUS',mountain:'GORA MOUNTAIN',whale:'KIT WHALE',honey:'MED HONEY',spider:'PAJEK SPIDER',bone:'KOST BONE'};
const ABC={sl:'ABCČDEFGHIJKLMNOPRSŠTUVZŽ',en:'ABCDEFGHIJKLMNOPQRSTUVWXYZ'}, wordOf=(k,lang)=>WORDS[k].split(' ')[lang==='sl'?0:1];
const keyboard=(api,lang,look)=>api.buttons([...ABC[lang]].map(c=>({t:c,k:c,...look(c)})),'abc');

/* ---------- picture crossword ---------- */
RP.G.cross=(()=>{
  let st,api,d,sel=null; const C=100,P=14, SZ=[9,11,13], NW=[7,12,18];
  function build(level,seed,lang){
    let best=null; const N=SZ[level];
    for(let a=0;a<14;a++){ const r=rng(seed+a), cells={}, words=[], key=(x,y)=>y*N+x;
      const fit=(w,x,y,dx,dy)=>{ // the picture stands in the cell before the first letter
        const px=x-dx,py=y-dy,ex=x+dx*w.length,ey=y+dy*w.length; if(px<0||py<0||ex-dx>=N||ey-dy>=N||cells[key(px,py)]) return -1; if(ex<N&&ey<N&&cells[key(ex,ey)]?.ch) return -1;
        let cross=0; for(let i=0;i<w.length;i++){ const cx=x+dx*i,cy=y+dy*i,c=cells[key(cx,cy)]; if(c){ if(c.ch!==w[i]) return -1; if(c.dirs.includes(dx?'h':'v')) return -1; cross++; } else for(const s of [-1,1]){ const nx=cx+dy*s,ny=cy+dx*s; if(nx>=0&&ny>=0&&nx<N&&ny<N&&cells[key(nx,ny)]?.ch) return -1; } } return cross; };
      const put=(k,w,x,y,dx,dy)=>{ cells[key(x-dx,y-dy)]={pic:k,dir:dx?'h':'v'}; const ids=[]; [...w].forEach((ch,i)=>{ const q=key(x+dx*i,y+dy*i); ids.push(q); (cells[q]=cells[q]||{ch,dirs:[]}).dirs.push(dx?'h':'v'); }); words.push({k,ids}); };
      const pool=shuffle(Object.keys(WORDS),r).map(k=>[k,wordOf(k,lang)]).filter(w=>w[1].length<N-1); const first=pool.findIndex(w=>w[1].length>=5); const [f]=pool.splice(first,1); put(f[0],f[1],1+(r()*(N-f[1].length)|0),N>>1,1,0);
      for(let pass=0;pass<3;pass++) for(const [k,w] of pool){ if(words.length>=NW[level]) break; if(words.some(o=>o.k===k)) continue; let b=null; for(let y=0;y<N;y++) for(let x=0;x<N;x++) for(const [dx,dy] of [[1,0],[0,1]]){ const c=fit(w,x,y,dx,dy); if(c>0){ const s=c*3+r(); if(!b||s>b[0]) b=[s,x,y,dx,dy]; } } if(b) put(k,w,...b.slice(1)); }
      if(!best||words.length>best.words.length) best={N,cells,words}; if(words.length>=NW[level]) break; }
    const r=rng(seed^77), ids=[...new Set(best.words.flatMap(w=>w.ids))], g={}, give=[.3,.15,.06][level]; ids.forEach(i=>{ if(r()<give) g[i]=best.cells[i].ch; });
    return {...best,given:{...g},put:g,lang};
  }
  const right=w=>w.ids.every(i=>d.put[i]===d.cells[i].ch), word=()=>sel&&d.words[sel.w];
  const next=()=>{ const w=word(); const j=w.ids.findIndex((i,n)=>n>sel.i&&d.put[i]!==d.cells[i].ch); if(j>=0) sel.i=j; else { const m=w.ids.findIndex(i=>d.put[i]!==d.cells[i].ch); if(m>=0) sel.i=m; else { const n=d.words.findIndex(v=>!right(v)); if(n>=0) sel={w:n,i:d.words[n].ids.findIndex(i=>d.put[i]!==d.cells[i].ch)}; } } };
  function set(ch,free){ const w=word(); if(!w) return; const id=w.ids[sel.i]; if(d.given[id]) return next(); const before=d.words.filter(right).length; d.put[id]=ch; if(free) d.given[id]=ch;
    const now=d.words.filter(right).length; if(now>before) RP.audio.snap(true); else RP.audio.turn(); next(); api.save(); api.status(); api.redraw(); if(now===d.words.length) api.over(true,L('Križanka je rešena.','The crossword is solved.')); }
  return { LEVELS:3, start(s,a){ st=s; api=a; d=st.data=st.data||build(st.level,st.seed,RP.i18n.lang); const n=d.words.findIndex(v=>!right(v)); sel=n<0?null:{w:n,i:0}; if(sel&&d.given[word().ids[0]]) next(); },
    layout:()=>[d.N*C+2*P,d.N*C+2*P],
    draw(g){ const S=d.N*C+2*P; sheet(g,0,0,S,S,34,'#ffe9db'); const cur=word();
      for(const [q,c] of Object.entries(d.cells)){ const x=P+(q%d.N)*C,y=P+(q/d.N|0)*C;
        if(c.pic){ rr(g,x+3,y+3,C-6,C-6,14,'#ffd3a8'); const h=c.dir==='h'; pic(g,c.pic,x+C/2-(h?6:0),y+C/2-(h?0:6),C*.74); g.fillStyle=RED; g.beginPath(); if(h){ g.moveTo(x+C-15,y+C/2-11); g.lineTo(x+C-3,y+C/2); g.lineTo(x+C-15,y+C/2+11); } else { g.moveTo(x+C/2-11,y+C-15); g.lineTo(x+C/2,y+C-3); g.lineTo(x+C/2+11,y+C-15); } g.fill(); }
        else { const id=+q, ok=d.words.some(w=>w.ids.includes(id)&&right(w)), on=cur?.ids.includes(id), here=on&&cur.ids[sel.i]===id; rr(g,x+3,y+3,C-6,C-6,14,here?'#f6b042':on?'#ffe08f':ok?'#cfeadd':'#fff'); if(here){ g.strokeStyle=RED; g.lineWidth=5; g.stroke(); } const v=d.put[id]; if(v) txt(g,v,x+C/2,y+C/2,62,ok?'#134a45':v===c.ch||!cur||d.given[id]?INK:INK); } } },
    tap(x,y){ const cx=Math.floor((x-P)/C),cy=Math.floor((y-P)/C),id=cy*d.N+cx,c=d.cells[id]; if(!c) return; if(c.pic){ const w=d.words.findIndex(v=>v.k===c.pic); sel={w,i:0}; if(d.given[word().ids[0]]) next(); } else { const ws=d.words.map((w,n)=>n).filter(n=>d.words[n].ids.includes(id)), n=ws.length>1&&sel&&d.words[sel.w].ids[sel.i]===id?ws.find(k=>k!==sel.w):ws.includes(sel?.w)?sel.w:ws[0]; sel={w:n,i:d.words[n].ids.indexOf(id)}; } api.redraw(); },
    key(e){ const k=e.key.toUpperCase(); if(k==='BACKSPACE'){ const w=word(); if(!w) return true; const id=w.ids[sel.i]; if(d.put[id]&&!d.given[id]) delete d.put[id]; else if(sel.i>0){ sel.i--; if(!d.given[w.ids[sel.i]]) delete d.put[w.ids[sel.i]]; } api.save(); api.redraw(); return true; } if(ABC[d.lang].includes(k)&&k.length===1){ set(k); return true; } },
    panel(){ api.buttons([...ABC[d.lang]].map(c=>({t:c,k:c})).concat({i:'erase',k:'Backspace',wide:1,al:L('Briši','Delete')}),'abc'); },
    hint(){ if(sel){ if(d.put[word().ids[sel.i]]===d.cells[word().ids[sel.i]].ch) next(); set(d.cells[word().ids[sel.i]].ch,true); } }, status:()=>[d.words.filter(right).length+' / '+d.words.length,'',d.words.filter(right).length/d.words.length], _solve(){ for(let n=0;n<300&&!api.done();n++) if(sel) set(d.cells[word().ids[sel.i]].ch); } };
})();

/* ---------- sudoku ---------- */
RP.G.sudoku=(()=>{
  let st,api,d,sel=-1,note=false; const C=100,P=20;
  const ok=(b,i,v)=>{ const r=i/9|0,c=i%9; for(let k=0;k<9;k++) if(b[r*9+k]===v||b[k*9+c]===v||b[((r/3|0)*3+(k/3|0))*9+(c/3|0)*3+k%3]===v) return false; return true; };
  function count(b,limit){ let bi=-1,bo=null; for(let i=0;i<81;i++) if(!b[i]){ const o=[]; for(let v=1;v<10;v++) if(ok(b,i,v)) o.push(v); if(!o.length) return 0; if(!bo||o.length<bo.length){ bi=i; bo=o; if(o.length===1) break; } } if(bi<0) return 1; let n=0; for(const v of bo){ b[bi]=v; n+=count(b,limit-n); b[bi]=0; if(n>=limit) break; } return n; }
  function build(level,seed){ const r=rng(seed), perm=()=>shuffle([0,1,2],r).flatMap(b=>shuffle([0,1,2],r).map(k=>b*3+k)), R=perm(),Q=perm(),D=shuffle([1,2,3,4,5,6,7,8,9],r), sol=[]; for(const y of R) for(const x of Q) sol.push(D[(y*3+(y/3|0)+x)%9]);
    const b=sol.slice(); let left=81; for(const i of shuffle(range(81),r)){ if(left<=[46,37,30][level]) break; const v=b[i]; b[i]=0; if(count(b.slice(),2)!==1) b[i]=v; else left--; } return {sol,fix:b.map(v=>!!v),b,notes:{}}; }
  const bad=i=>d.b[i]&&!d.fix[i]&&d.b[i]!==d.sol[i];
  function put(v){ if(sel<0||d.fix[sel]) return; if(note&&v){ const n=d.notes[sel]=d.notes[sel]||[]; const k=n.indexOf(v); k<0?n.push(v):n.splice(k,1); d.b[sel]=0; } else { d.b[sel]=d.b[sel]===v?0:v; delete d.notes[sel]; if(d.b[sel]&&!bad(sel)) RP.audio.snap(false); else RP.audio.turn(); } done(); }
  function done(){ api.save(); api.status(); api.panel(); api.redraw(); if(d.b.every((v,i)=>v===d.sol[i])) api.over(true,L('Vsa polja so pravilna.','Every cell is right.')); }
  return { LEVELS:3, start(s,a){ st=s; api=a; d=st.data=st.data||build(st.level,st.seed); sel=-1; note=false; }, layout:()=>[9*C+2*P,9*C+2*P],
    draw(g){ const S=9*C+2*P; sheet(g,0,0,S,S,34); const v=sel>=0?d.b[sel]:0;
      for(let i=0;i<81;i++){ const r=i/9|0,c=i%9,x=P+c*C,y=P+r*C, same=v&&d.b[i]===v, line=sel>=0&&((sel/9|0)===r||sel%9===c), dark=((r/3|0)+(c/3|0))%2; g.fillStyle=i===sel?'#f6b042':same?'#ffd98f':line?'#ffeccd':dark?'#fdeee3':'#fff'; g.fillRect(x+1,y+1,C-2,C-2);
        if(d.b[i]) txt(g,d.b[i],x+C/2,y+C/2,64,bad(i)?RED:d.fix[i]?INK:PINE); if(bad(i)) line_(g,x,y); for(const n of d.notes[i]||[]) txt(g,n,x+18+((n-1)%3)*32,y+20+((n-1)/3|0)*30,27,'#7a5261'); }
      for(let k=0;k<=9;k++){ const w=k%3?2:6; g.fillStyle=k%3?'#e2c3b2':'#7a4a5b'; g.fillRect(P+k*C-w/2,P,w,9*C); g.fillRect(P,P+k*C-w/2,9*C,w); } },
    tap(x,y){ const c=Math.floor((x-P)/C),r=Math.floor((y-P)/C); if(c<0||r<0||c>8||r>8) return; sel=r*9+c; RP.audio.turn(); api.redraw(); },
    key(e){ if(/^[1-9]$/.test(e.key)){ put(+e.key); return true; } if(e.key==='Backspace'||e.key==='Delete'){ if(sel>=0&&!d.fix[sel]){ d.b[sel]=0; delete d.notes[sel]; done(); } return true; } if(e.key==='n'){ note=!note; api.panel(); return true; } const m={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9}[e.key]; if(m){ sel=sel<0?40:(sel+m+81)%81; api.redraw(); return true; } },
    panel(){ api.buttons([...range(9).map(i=>({t:String(i+1),k:String(i+1),dis:d.b.filter((v,j)=>v===i+1&&v===d.sol[j]).length===9})),{i:'erase',k:'Backspace',al:L('Briši','Delete')},{i:'pencil',k:'n',on:note,al:L('Zapiski','Notes')}],'digits'); },
    hint(){ if(sel<0||d.b[sel]===d.sol[sel]) sel=d.b.findIndex((v,i)=>v!==d.sol[i]); if(sel<0) return; d.b[sel]=d.sol[sel]; d.fix[sel]=true; delete d.notes[sel]; RP.audio.snap(true); done(); },
    status:()=>{ const n=d.b.filter((v,i)=>v===d.sol[i]).length; return [L('Prosto: ','Left: ')+(81-n),'',n/81]; }, _count:()=>count(d.b.slice(),2), _solve(){ note=false; for(let i=0;i<81&&!api.done();i++) if(!d.fix[i]){ sel=i; d.b[i]=0; put(d.sol[i]); } } };
  function line_(g,x,y){ g.fillStyle=RED; g.beginPath(); g.roundRect(x+22,y+C-15,C-44,6,3); g.fill(); }
})();

/* ---------- guess the word: a flower loses its petals ---------- */
RP.G.guess=(()=>{
  let st,api,d; const W=1000,H=760,MAX=[9,7,6];
  const groups=[['owl fox panda koala penguin rabbit lion elephant frog cat dog horse cow sheep bear duck hedgehog wolf bee snail butterfly whale spider','Žival','Animal'],['apple pear banana lemon strawberry grapes carrot mushroom bread cheese cake coffee milk cherries honey','Hrana in pijača','Food and drink'],['sun moon star cloud rainbow snowman rose tree spruce tulip sunflower mountain','Narava','Nature'],['umbrella house car train plane sailboat bicycle balloon gift key book clock glasses guitar drum scissors crown candle bell tractor bus','Predmeti in vozila','Things and vehicles']];
  const miss=()=>d.used.filter(c=>!d.w.includes(c)).length, left=()=>MAX[st.level]-miss(), solved=()=>[...d.w].every(c=>d.used.includes(c));
  return { LEVELS:3, start(s,a){ st=s; api=a; if(!st.data){ const r=rng(st.seed), gi=r()*4|0, ks=groups[gi][0].split(' '), k=ks[r()*ks.length|0], lang=RP.i18n.lang; st.data={k,gi,w:wordOf(k,lang),lang,used:[]}; } d=st.data; }, layout:()=>[W,H],
    draw(g){ sheet(g,0,0,W,H,44); const n=MAX[st.level], m=left(), cx=230, cy=250; line(g,'#4c8a35',20,[cx,cy],[cx+10,630]); g.fillStyle='#5fa544'; for(const s of [-1,1]){ g.beginPath(); g.ellipse(cx+s*62,520,66,25,s*-.5,0,7); g.fill(); } rr(g,cx-88,600,196,105,18,'#c8741a'); rr(g,cx-102,585,224,36,12,'#e39238');
      for(let i=0;i<n;i++){ const a=i/n*6.283-1.57, gone=i>=m; g.save(); if(gone){ g.translate(430+((i*67)%190),650-((i*31)%40)); g.rotate(i); g.scale(.6,.6); g.globalAlpha=.75; } else { g.translate(cx+Math.cos(a)*110,cy+Math.sin(a)*110); g.rotate(a); } g.fillStyle=i%2?'#ff8fa3':'#f0698a'; g.beginPath(); g.ellipse(0,0,86,48,0,0,7); g.fill(); g.restore(); }
      circ(g,cx,cy,66,'#f6b042'); circ(g,cx-24,cy-12,8,INK); circ(g,cx+24,cy-12,8,INK); g.strokeStyle=INK; g.lineWidth=6; g.beginPath(); if(m>2) g.arc(cx,cy+6,24,.35,2.8); else g.arc(cx,cy+38,22,3.6,5.8); g.stroke();
      txt(g,L(groups[d.gi][1],groups[d.gi][2]),690,105,46,'#7a5261','700'); const over=api.done(), sz=Math.min(92,560/d.w.length); [...d.w].forEach((c,i)=>{ const x=690+(i-(d.w.length-1)/2)*sz, on=d.used.includes(c); rr(g,x-sz*.42,350,sz*.84,9,4,'#7a5261'); if(on||over) txt(g,c,x,305,sz*.82,on?INK:RED); });
      if(over||solved()) pic(g,d.k,690,500,190); else txt(g,L('Še ','Left: ')+m,690,470,54,m<3?RED:PINE); },
    tap(){}, guess(c){ if(d.used.includes(c)||api.done()) return; d.used.push(c); if(d.w.includes(c)) RP.audio.snap(true); else RP.audio.turn(); api.save(); api.status(); api.panel(); api.redraw(); if(solved()) api.over(true,L('Beseda je ','The word is ')+d.w+'.'); else if(left()<=0) api.over(false,L('Iskana beseda je bila ','The word was ')+d.w+'.'); },
    key(e){ const c=e.key.toUpperCase(); if(c.length===1&&ABC[d.lang].includes(c)){ this.guess(c); return true; } }, panel(){ keyboard(api,d.lang,c=>({dis:d.used.includes(c),good:d.used.includes(c)&&d.w.includes(c)})); },
    hint(){ const c=[...d.w].find(x=>!d.used.includes(x)); if(c) this.guess(c); }, status:()=>[L('Cvetni listi: ','Petals: ')+left(),'',[...d.w].filter(c=>d.used.includes(c)).length/d.w.length], _solve(){ for(const c of new Set(d.w)) this.guess(c); } };
})();

/* ---------- picture quiz ---------- */
RP.G.quiz=(()=>{
  // [picture, Slovenian question, English question, answers with the right one first (sl), (en)]
  const Q=[['spider','Koliko nog ima pajek?','How many legs does a spider have?','8|6|10|4'],['octopus','Koliko lovk ima hobotnica?','How many arms does an octopus have?','8|6|10|12'],['bee','Kaj izdelujejo čebele?','What do bees make?','Med|Sir|Svila|Mleko','Honey|Cheese|Silk|Milk'],['panda','Kaj panda najraje jé?','What does a panda mostly eat?','Bambus|Ribe|Med|Korenje','Bamboo|Fish|Honey|Carrots'],['koala','V kateri državi živijo koale?','In which country do koalas live?','Avstralija|Kanada|Indija|Brazilija','Australia|Canada|India|Brazil'],['penguin','Katera ptica ne leti, odlično pa plava?','Which bird cannot fly but swims very well?','Pingvin|Orel|Sova|Lastovka','Penguin|Eagle|Owl|Swallow'],['mountain','Kako se imenuje najvišja gora v Sloveniji?','What is the highest mountain in Slovenia?','Triglav|Krn|Storžič|Nanos'],['cake','Kateri kraj je znan po kremni rezini?','Which Slovenian town is known for its cream cake?','Bled|Ptuj|Koper|Celje'],['mountain','Katera gora je najvišja na svetu?','Which mountain is the highest in the world?','Mount Everest|Mont Blanc|Kilimandžaro|Matterhorn','Mount Everest|Mont Blanc|Kilimanjaro|Matterhorn'],['sun','Kateri planet je Soncu najbližji?','Which planet is closest to the Sun?','Merkur|Venera|Mars|Jupiter','Mercury|Venus|Mars|Jupiter'],['rainbow','Katera barva je na zunanji strani mavrice?','Which colour is on the outside of a rainbow?','Rdeča|Modra|Zelena|Vijolična','Red|Blue|Green|Violet'],['piano','Koliko tipk ima običajen klavir?','How many keys does a standard piano have?','88|66|100|52'],['guitar','Koliko strun ima običajna kitara?','How many strings does a standard guitar have?','6|4|8|5'],['ball','Koliko igralcev ima nogometna ekipa na igrišču?','How many players does a football team have on the pitch?','11|9|10|12'],['clock','Koliko minut ima ena ura?','How many minutes are in an hour?','60|100|50|90'],['whale','Katera žival je največja na svetu?','Which animal is the largest in the world?','Sinji kit|Slon|Žirafa|Nosorog','Blue whale|Elephant|Giraffe|Rhinoceros'],['frog','Kako se imenuje mladič žabe?','What is a young frog called?','Paglavec|Gosenica|Žrebe|Pišče','Tadpole|Caterpillar|Foal|Chick'],['butterfly','Iz česa se razvije metulj?','What does a butterfly develop from?','Iz gosenice|Iz paglavca|Iz polža|Iz deževnika','A caterpillar|A tadpole|A snail|An earthworm'],['grapes','Kaj dobimo, če posušimo grozdje?','What do we get when we dry grapes?','Rozine|Suhe slive|Orehe|Fige','Raisins|Prunes|Walnuts|Figs'],['cheese','Iz česa je narejen sir?','What is cheese made from?','Iz mleka|Iz moke|Iz medu|Iz riža','Milk|Flour|Honey|Rice'],['snowman','Pri kateri temperaturi zmrzne voda?','At what temperature does water freeze?','0 °C|10 °C|−10 °C|4 °C'],['house','Katera reka teče skozi središče Ljubljane?','Which river runs through the centre of Ljubljana?','Ljubljanica|Drava|Soča|Mura'],['sailboat','Ob katerem morju leži Piran?','On which sea does Piran lie?','Ob Jadranskem|Ob Črnem|Ob Baltskem|Ob Severnem','The Adriatic|The Black Sea|The Baltic|The North Sea'],['horse','Kje v Sloveniji je znana kobilarna belih konj?','Where in Slovenia is the famous stud farm of white horses?','Lipica|Bovec|Kranj|Izola'],['tree','Katero drevo odvrže liste jeseni?','Which tree drops its leaves in autumn?','Bukev|Smreka|Bor|Jelka','Beech|Spruce|Pine|Fir'],['cow','Kako se imenuje mladič krave?','What is a young cow called?','Tele|Jagnje|Žrebe|Pujsek','Calf|Lamb|Foal|Piglet'],['star','Koliko krakov ima zvezda na sliki?','How many points does the star in the picture have?','5|4|6|7'],['bear','Kaj dela rjavi medved pozimi?','What does a brown bear do in winter?','Miruje v brlogu|Se seli na jug|Plava v morju|Gradi gnezdo','Rests in its den|Flies south|Swims in the sea|Builds a nest']];
  let st,api,d,picked=null,tm=0; const W=1000,H=620,N=[5,10,15];
  const cur=()=>Q[d.qs[d.i]], ans=()=>(L(cur()[3],cur()[4]||cur()[3])).split('|');
  const order=()=>shuffle(range(4),rng(st.seed+d.i*13));
  function wrap(g,s,x,y,size,w){ g.font=`800 ${size}px Nunito,sans-serif`; const ls=['']; for(const p of s.split(' ')){ const t=ls[ls.length-1]+(ls[ls.length-1]?' ':'')+p; if(g.measureText(t).width>w) ls.push(p); else ls[ls.length-1]=t; } ls.forEach((l,i)=>txt(g,l,x,y+(i-(ls.length-1)/2)*size*1.2,size)); }
  return { LEVELS:3, start(s,a){ st=s; api=a; clearTimeout(tm); picked=null; d=st.data=st.data||{qs:shuffle(range(Q.length),rng(st.seed)).slice(0,N[st.level]),i:0,ok:0}; }, layout:()=>[W,H],
    draw(g){ sheet(g,0,0,W,H,44); circ(g,W/2,215,165,'#ffe3cc'); pic(g,cur()[0],W/2,215,240); wrap(g,L(cur()[1],cur()[2]),W/2,488,52,W-90); }, tap(){},
    panel(){ api.buttons(order().map((o,i)=>({t:ans()[o],k:String(i+1),good:picked!==null&&o===0,bad:picked===o&&o!==0,dis:picked!==null})),'answers'); },
    key(e){ const i=+e.key-1; if(!(i>=0&&i<4)||picked!==null) return; picked=order()[i]; const ok=picked===0; if(ok){ d.ok++; RP.audio.snap(true); } else RP.audio.turn(); api.panel(); api.status(); tm=setTimeout(()=>{ if(d.i+1>=d.qs.length){ api.over(d.ok>d.qs.length/2,L(`Pravilnih odgovorov: ${d.ok} od ${d.qs.length}.`,`Right answers: ${d.ok} of ${d.qs.length}.`)); return; } d.i++; picked=null; api.save(); api.status(); api.panel(); api.redraw(); },ok?1100:2600); return true; },
    status:()=>[L('Pravilno: ','Right: ')+d.ok,(d.i+1)+' / '+d.qs.length,d.i/d.qs.length], stop(){ clearTimeout(tm); }, _right:()=>order().indexOf(0)+1 };
})();

/* ---------- colour by numbers ---------- */
RP.G.colour=(()=>{
  let st,api,d,cur=0,wrong=null; const N=[14,20,28],KC=[5,7,9],C=100,P=30,PICS=['cherries','strawberry','ladybug','mushroom','apple','fox','frog','balloon','cake','owl','butterfly','penguin','rose','duck','rainbow','snowman','house','cat','sunflower','fish'];
  function build(level,seed){ const r=rng(seed),n=N[level],k=PICS[r()*PICS.length|0], c=document.createElement('canvas'); c.width=c.height=n; const g=c.getContext('2d',{willReadFrequently:true}); g.imageSmoothingQuality='high'; if(K.pics[k]) g.drawImage(K.pics[k],0,0,n,n); const a=g.getImageData(0,0,n,n).data, px=[]; for(let i=0;i<n*n;i++) if(a[i*4+3]>120) px.push([i,a[i*4],a[i*4+1],a[i*4+2]]);
    const dist=(p,q)=>(p[1]-q[1])**2+(p[2]-q[2])**2+(p[3]-q[3])**2; let cs=[px[0]||[0,200,60,60]]; while(cs.length<KC[level]){ let b=null,bd=200; for(const p of px){ const m=Math.min(...cs.map(q=>dist(p,q))); if(m>bd){ bd=m; b=p; } } if(!b) break; cs.push(b); }
    let lab=[]; for(let t=0;t<6;t++){ lab=px.map(p=>{ let b=0; cs.forEach((q,i)=>{ if(dist(p,q)<dist(p,cs[b])) b=i; }); return b; }); cs=cs.map((q,i)=>{ const m=px.filter((_,j)=>lab[j]===i); return m.length?[0,1,2,3].map(z=>m.reduce((s,p)=>s+p[z],0)/m.length):q; }); }
    const cells=Array(n*n).fill(-1); px.forEach((p,j)=>cells[p[0]]=lab[j]); const used=[...new Set(lab)].sort((x,y)=>x-y); return {n,k,cells:cells.map(v=>v<0?-1:used.indexOf(v)),pal:used.map(i=>'#'+[1,2,3].map(z=>Math.round(cs[i][z]).toString(16).padStart(2,'0')).join('')),on:Array(n*n).fill(0)}; }
  const lum=c=>{ const v=parseInt(c.slice(1),16); return (v>>16)*.3+(v>>8&255)*.59+(v&255)*.11; }, left=i=>d.cells.filter((c,j)=>c===i&&!d.on[j]).length;
  function paint(x,y,drag){ const c=Math.floor((x-P)/C),r=Math.floor((y-P)/C); if(c<0||r<0||c>=d.n||r>=d.n) return; const i=r*d.n+c; if(d.on[i]||d.cells[i]<0) return; if(d.cells[i]!==cur){ if(!drag){ wrong=[i,performance.now()]; RP.audio.turn(); api.redraw(); } return; }
    d.on[i]=1; api.redraw(); if(!left(cur)){ RP.audio.snap(true); const n=d.pal.findIndex((_,k)=>left(k)); if(n>=0) cur=n; api.panel(); } else if(!drag) RP.audio.turn(); api.status(); if(d.cells.every((v,j)=>v<0||d.on[j])){ api.save(); api.over(true,L('Slika je pobarvana.','The picture is coloured in.')); } }
  return { LEVELS:3, start(s,a){ st=s; api=a; d=st.data=st.data||build(st.level,st.seed); cur=Math.max(0,d.pal.findIndex((_,k)=>left(k))); }, layout:()=>[d.n*C+2*P,d.n*C+2*P],
    draw(g,now){ const S=d.n*C+2*P; sheet(g,0,0,S,S,60); const bad=wrong&&now-wrong[1]<500; for(let i=0;i<d.cells.length;i++){ const v=d.cells[i]; if(v<0) continue; const x=P+(i%d.n)*C,y=P+(i/d.n|0)*C; if(d.on[i]){ g.fillStyle=d.pal[v]; g.fillRect(x-.6,y-.6,C+1.2,C+1.2); } else { g.fillStyle=v===cur?'#ffe08f':'#f3e6dc'; g.fillRect(x+2,y+2,C-4,C-4); txt(g,v+1,x+C/2,y+C/2,56,v===cur?INK:'#8d7480'); } } if(bad){ const i=wrong[0]; ring(g,P+(i%d.n+.5)*C,P+((i/d.n|0)+.5)*C,46,RED,10); } return bad; },
    tap:(x,y)=>paint(x,y,false), grab(x,y){ const c=Math.floor((x-P)/C),r=Math.floor((y-P)/C); return d.cells[r*d.n+c]===cur&&c>=0&&c<d.n; }, drag:(x,y)=>paint(x,y,true), release(){ api.save(); },
    panel(){ api.buttons(d.pal.map((c,i)=>({t:String(i+1),k:String(i+1),bg:c,ink:lum(c)>140?INK:'#fff',sel:i===cur,dis:!left(i)})),'colours'); }, key(e){ const i=+e.key-1; if(i>=0&&i<d.pal.length){ cur=i; api.panel(); api.redraw(); return true; } },
    hint(){ const i=d.cells.findIndex((v,j)=>v===cur&&!d.on[j]); if(i>=0) paint(P+(i%d.n+.5)*C,P+((i/d.n|0)+.5)*C,false); }, status:()=>{ const a=d.cells.filter(v=>v>=0).length,b=d.on.filter(v=>v).length; return [Math.round(b/a*100)+' %','',b/a]; }, _solve(){ d.pal.forEach((_,k)=>{ cur=k; d.cells.forEach((v,i)=>{ if(v===k) paint(P+(i%d.n+.5)*C,P+((i/d.n|0)+.5)*C,true); }); }); } };
})();

/* ---------- colour sorting ---------- */
RP.G.sort=(()=>{
  let st,api,d,sel=-1,cols=5; const COL=['#d8315b','#f6b042','#2a9d8f','#3f6fd8','#8e5bc4','#f58fb0','#6fae3a','#8a5a3a','#48c4e0'],SIGN='●▲■◆★✚♥▬☾',CAP=4,TW=130,TH=440,GX=34,N=[5,7,9];
  const top=t=>t[t.length-1], run=t=>{ let n=0; while(n<t.length&&t[t.length-1-n]===top(t)) n++; return n; }, can=(a,b)=>a.length&&b.length<CAP&&(!b.length||top(a)===top(b)), full=t=>!t.length||t.length===CAP&&run(t)===CAP;
  function solve(T){ const seen=new Set(); let steps=0; const key=t=>t.map(x=>x.join('')).sort().join('|'), path=[]; const go=t=>{ if(t.every(full)) return true; if(++steps>9000) return false; const k=key(t); if(seen.has(k)) return false; seen.add(k); for(let i=0;i<t.length;i++){ if(!t[i].length||t[i].length===CAP&&full(t[i])) continue; let empt=false; for(let j=0;j<t.length;j++){ if(i===j||!can(t[i],t[j])) continue; if(!t[j].length){ if(empt||run(t[i])===t[i].length) continue; empt=true; } const u=t.map(x=>x.slice()); pour(u,i,j); path.push([i,j]); if(go(u)) return true; path.pop(); } } return false; }; return go(T)?path:null; }
  function pour(t,a,b){ let n=Math.min(run(t[a]),CAP-t[b].length); while(n--) t[b].push(t[a].pop()); }
  const at=i=>{ const n=d.t.length,rows=Math.ceil(n/cols),r=i/cols|0,inRow=r===rows-1?n-r*cols:cols; return [GX+(i%cols)*(TW+GX)+(cols-inRow)*(TW+GX)/2, 60+r*(TH+80)]; };
  return { LEVELS:3, start(s,a){ st=s; api=a; sel=-1; if(!st.data){ const r=rng(st.seed); let t,tries=0; do{ const all=shuffle(range(N[st.level]).flatMap(c=>[c,c,c,c]),r); t=range(N[st.level]).map(i=>all.slice(i*4,i*4+4)).concat([[],[]]); }while(!solve(t)&&++tries<40); st.data={t,old:[]}; } d=st.data; },
    layout(w,h){ const n=d.t.length; let best=0; for(let c=3;c<=n;c++){ const W=c*(TW+GX)+GX,H=Math.ceil(n/c)*(TH+80)+30,z=Math.min(w/W,h/H); if(z>best){ best=z; cols=c; } } return [cols*(TW+GX)+GX,Math.ceil(n/cols)*(TH+80)+30]; },
    draw(g){ d.t.forEach((t,i)=>{ let [x,y]=at(i); if(i===sel) y-=34; rr(g,x+4,y+10,TW,TH,[14,14,60,60],'rgba(40,12,25,.25)'); rr(g,x,y,TW,TH,[14,14,60,60],'#fff8f0'); g.save(); g.beginPath(); g.roundRect(x+10,y+10,TW-20,TH-20,[8,8,52,52]); g.clip(); g.fillStyle='#ecdcd0'; g.fillRect(x,y,TW,TH); t.forEach((c,k)=>{ const h=(TH-50)/CAP,yy=y+TH-10-(k+1)*h; g.fillStyle=COL[c]; g.fillRect(x,yy,TW,h+1); g.fillStyle='#ffffff22'; g.fillRect(x+18,yy,16,h+1); txt(g,SIGN[c],x+TW/2,yy+h/2,44,'#ffffffd9'); }); g.restore(); if(t.length===CAP&&full(t)){ circ(g,x+TW/2,y,26,PINE); line(g,'#fff',6,[x+TW/2-11,y+1],[x+TW/2-3,y+9],[x+TW/2+12,y-8]); } }); },
    tap(x,y){ const i=d.t.findIndex((_,k)=>{ const [a,b]=at(k); return x>a-GX/2&&x<a+TW+GX/2&&y>b-50&&y<b+TH+30; }); if(i<0) return; if(sel<0){ if(d.t[i].length) sel=i; } else if(sel===i) sel=-1; else if(can(d.t[sel],d.t[i])){ d.old.push(JSON.stringify(d.t)); if(d.old.length>60) d.old.shift(); pour(d.t,sel,i); sel=-1; st.moves++; RP.audio.snap(full(d.t[i])); api.save(); api.status(); if(d.t.every(full)) api.over(true,L('Vse barve so na svojem mestu.','Every colour is in its place.')); } else { sel=d.t[i].length?i:-1; RP.audio.turn(); } api.redraw(); },
    undo(){ if(d.old.length){ d.t=JSON.parse(d.old.pop()); sel=-1; api.save(); api.status(); api.redraw(); } }, hint(){ const p=solve(d.t); if(!p) return api.toast(L('Od tu ne gre naprej. Razveljavi nekaj potez.','No way on from here. Undo a few moves.')); sel=-1; const c=i=>{ const [x,y]=at(i); return [x+TW/2,y+TH/2]; }; this.tap(...c(p[0][0])); setTimeout(()=>{ if(sel>=0) this.tap(...c(p[0][1])); },450); },
    status:()=>{ const k=d.t.filter(t=>t.length===CAP&&full(t)).length,n=N[st.level]; return [L('Poteze: ','Moves: ')+st.moves,k+' / '+n,k/n]; }, _path:()=>solve(d.t), _at:i=>{ const [x,y]=at(i); return [x+TW/2,y+TH/2]; } };
})();
})();

'use strict';
/* Šah, dama, mlin, domine in kdo bo prej doma, all against the computer. */
(() => {
const K=RP.kit, L=RP.L, {INK,CREAM,RED,PINE,HONEY,rr,circ,ring,line,txt,sheet,pic,shuffle,range}=K;
const THINK=()=>L('Računalnik razmišlja','Computer is thinking'), YOU=()=>L('Na potezi si ti','Your turn'), LOST=()=>L('Tokrat je boljši računalnik.','This time the computer was better.'), WON=()=>L('Računalnik je premagan.','You beat the computer.');
const C=100,P=34;
function boardArt(g){ const S=8*C+2*P; sheet(g,0,0,S,S,30,'#8a5a3a'); for(let i=0;i<64;i++){ g.fillStyle=((i/8|0)+i%8)%2?'#b98a5e':'#fbe8d0'; g.fillRect(P+i%8*C,P+(i/8|0)*C,C,C); } }
const cellAt=(x,y)=>{ const c=Math.floor((x-P)/C),r=Math.floor((y-P)/C); return c<0||r<0||c>7||r>7?-1:r*8+c; }, mid=i=>[P+(i%8+.5)*C,P+((i/8|0)+.5)*C];
const tint=(g,i,c)=>{ g.fillStyle=c; g.fillRect(P+i%8*C,P+(i/8|0)*C,C,C); };

/* ---------- chess ---------- */
const Chess=RP.Chess=(()=>{
  const N=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],D=[[-1,-1],[-1,1],[1,-1],[1,1]],O=[[-1,0],[1,0],[0,-1],[0,1]],A=[...D,...O];
  // Pieces 1..6 = P N B R Q K, negative for black. Row 0 is black's back row.
  const init=()=>({b:[-4,-2,-3,-5,-6,-3,-2,-4,-1,-1,-1,-1,-1,-1,-1,-1,...Array(32).fill(0),1,1,1,1,1,1,1,1,4,2,3,5,6,3,2,4],s:1,c:[1,1,1,1],ep:-1});
  function attacked(b,q,by){ const r=q>>3,c=q&7,at=(y,x)=>y<0||x<0||y>7||x>7?0:b[y*8+x]*by; if(at(r+by,c-1)===1||at(r+by,c+1)===1) return true; for(const [y,x] of N) if(at(r+y,c+x)===2) return true; for(const [y,x] of A) if(at(r+y,c+x)===6) return true;
    for(let k=0;k<8;k++){ const [y,x]=A[k]; let yy=r+y,xx=c+x; while(yy>=0&&xx>=0&&yy<8&&xx<8){ const p=b[yy*8+xx]*by; if(p){ if(p===5||p===(k<4?3:4)) return true; break; } yy+=y; xx+=x; } } return false; }
  function pseudo(S,caps){ const {b,s}=S,m=[]; for(let f=0;f<64;f++){ const p=b[f]*s; if(p<=0) continue; const r=f>>3,c=f&7;
      if(p===1){ const t=f-8*s, last=(t>>3)===(s>0?0:7), add=(to,e)=>{ if(last) for(const q of [5,2,4,3]) m.push({f,t:to,p:q}); else m.push({f,t:to,e}); }; if(!b[t]&&(!caps||last)){ add(t); if(!caps&&r===(s>0?6:1)&&!b[t-8*s]) m.push({f,t:t-8*s,d:1}); } for(const x of [-1,1]) if(c+x>=0&&c+x<8){ const q=t+x; if(b[q]*s<0) add(q); else if(q===S.ep) add(q,1); } }
      else for(const [y,x] of p===2?N:p===3?D:p===4?O:A){ let yy=r+y,xx=c+x; while(yy>=0&&xx>=0&&yy<8&&xx<8){ const t=yy*8+xx,q=b[t]*s; if(q>0) break; if(q<0||!caps) m.push({f,t}); if(q<0||p===2||p===6) break; yy+=y; xx+=x; } }
      if(p===6&&!caps){ const i=s>0?0:2; if(S.c[i]&&!b[f+1]&&!b[f+2]&&!attacked(b,f,-s)&&!attacked(b,f+1,-s)) m.push({f,t:f+2,k:1}); if(S.c[i+1]&&!b[f-1]&&!b[f-2]&&!b[f-3]&&!attacked(b,f,-s)&&!attacked(b,f-1,-s)) m.push({f,t:f-2,k:2}); } } return m; }
  function make(S,m){ const b=S.b.slice(),s=S.s,c=S.c.slice(); b[m.t]=m.p?m.p*s:b[m.f]; b[m.f]=0; if(m.e) b[m.t+8*s]=0; if(m.k===1){ b[m.f+1]=4*s; b[m.f+3]=0; } if(m.k===2){ b[m.f-1]=4*s; b[m.f-4]=0; } for(const q of [m.f,m.t]){ if(q===60) c[0]=c[1]=0; if(q===4) c[2]=c[3]=0; if(q===63) c[0]=0; if(q===56) c[1]=0; if(q===7) c[2]=0; if(q===0) c[3]=0; } return {b,s:-s,c,ep:m.d?(m.f+m.t)/2:-1}; }
  const check=(S,s)=>attacked(S.b,S.b.indexOf(6*s),-s), moves=S=>pseudo(S).filter(m=>!check(make(S,m),S.s));
  const V=[0,100,320,330,500,900,20000];
  function score(S){ let v=0,mat=0; for(let i=0;i<64;i++){ const q=S.b[i]; if(!q) continue; const s=q>0?1:-1,p=q*s,r=s>0?7-(i>>3):i>>3,c=i&7,ce=3.5-Math.max(Math.abs(c-3.5),Math.abs((i>>3)-3.5)); if(p<6) mat+=V[p]; v+=s*(V[p]+(p===1?r*r*1.6+(c>1&&c<6?r*3:0):p===2?ce*12-(r===0?12:0):p===3?ce*7-(r===0?10:0):p===4?(r===6?18:0):p===5?ce*3:0)); if(p===6) v+=s*(mat>3000||true?(r===0?(c>5||c<3?28:0):-r*12):0); } return v*S.s; }
  function search(S,d,a,z,q){ if(d<=0){ const e=score(S); if(q<=0) return e; if(e>=z) return e; if(e>a) a=e; }
    const ms=pseudo(S,d<=0); for(const m of ms) m.o=(S.b[m.t]?V[Math.abs(S.b[m.t])]*10-V[Math.abs(S.b[m.f])]:0)+(m.p?m.p*900:0); ms.sort((x,y)=>y.o-x.o); let best=d<=0?a:-1e6;
    for(const m of ms){ if(Math.abs(S.b[m.t])===6) return 5e4+d; const v=-search(make(S,m),d-1,-z,-a,d<=0?q-1:q); if(v>best) best=v; if(v>a) a=v; if(a>=z) break; }
    if(d>0&&best<=-5e4&&!check(S,S.s)&&!moves(S).length) return 0; return best; }
  function best(S,level){ const ms=shuffle(moves(S)),dep=[1,2,3][level]; let b=null,bv=-1e9; for(const m of ms){ const v=-search(make(S,m),dep-1,-1e6,level?-bv+1:1e6,level?3:0)+(level?0:Math.random()*160); if(v>bv){ bv=v; b=m; } } return b; }
  return {init,moves,make,check,best};
})();
const shapes={}; const chessman=(g,q,x,y,s)=>{ const n=['','pawn','knight','bishop','rook','queen','king'][Math.abs(q)], p=shapes[n]=shapes[n]||new Path2D(RP.CHESSMEN[n]); g.save(); g.translate(x-s/2,y-s/2); g.scale(s/24,s/24); g.lineJoin='round'; g.translate(.3,.7); g.fillStyle='rgba(40,12,25,.3)'; g.fill(p); g.translate(-.3,-.7); g.strokeStyle=q>0?'#6b3a2a':'#2a1220'; g.lineWidth=1.5; g.stroke(p); g.fillStyle=q>0?'#fff8ee':'#7b2f4c'; g.fill(p); g.restore(); };
RP.G.chess=(()=>{
  let st,api,d,sel=-1,ms=[],tm=0,busy=false;
  function end(){ const m=Chess.moves(d.S), key=[d.S.b,d.S.s,d.S.c,d.S.ep].join(); d.seen=d.seen||{}; d.seen[key]=(d.seen[key]||0)+1; if(m.length&&(d.seen[key]>=3||d.quiet>=100)){ api.over(false,d.quiet>=100?L('Neodločeno: 50 potez brez jemanja.','A draw: 50 moves without a capture.'):L('Neodločeno: položaj se je trikrat ponovil.','A draw: the position repeated three times.')); return true; } if(m.length&&d.S.b.filter(v=>v).length>2) return false; const ch=Chess.check(d.S,d.S.s); if(!m.length&&ch) api.over(d.S.s<0,d.S.s<0?L('Šah mat! ','Checkmate! ')+WON():L('Šah mat. ','Checkmate. ')+LOST()); else api.over(false,L('Neodločeno.','A draw.')); return true; }
  function play(m){ if(d.S.b[m.t]||m.e||Math.abs(d.S.b[m.f])===1){ d.quiet=0; d.seen={}; } else d.quiet=(d.quiet||0)+1; d.S=Chess.make(d.S,m); d.last=[m.f,m.t]; sel=-1; ms=[]; st.moves++; RP.audio.snap(false); api.redraw(); }
  function reply(){ busy=true; api.status(); tm=setTimeout(()=>{ play(Chess.best(d.S,st.level)); busy=false; api.save(); api.status(); if(!end()&&Chess.check(d.S,1)) api.toast(L('Šah! Zaščiti kralja.','Check! Protect your king.')); },500); }
  return { LEVELS:3, start(s,a){ st=s; api=a; sel=-1; ms=[]; busy=false; clearTimeout(tm); d=st.data=st.data||{S:Chess.init(),old:[],last:null}; if(d.S.s<0) reply(); }, stop(){ clearTimeout(tm); }, layout:()=>[8*C+2*P,8*C+2*P],
    draw(g){ boardArt(g); if(d.last) d.last.forEach(i=>tint(g,i,'#f6b04277')); if(sel>=0) tint(g,sel,'#1f6b6399'); const k=d.S.b.indexOf(6*d.S.s); if(Chess.check(d.S,d.S.s)) tint(g,k,'#d8315baa'); d.S.b.forEach((q,i)=>{ if(q) chessman(g,q,...mid(i),86); }); for(const m of ms){ const [x,y]=mid(m.t); if(d.S.b[m.t]) ring(g,x,y,43,PINE,8); else circ(g,x,y,17,'#1f6b63cc'); } range(8).forEach(i=>{ txt(g,'abcdefgh'[i],P+(i+.5)*C,8*C+P*1.5,24,'#fbe8d0'); txt(g,8-i,P/2,P+(i+.5)*C,24,'#fbe8d0'); }); },
    tap(x,y){ if(busy) return; const i=cellAt(x,y); if(i<0) return; const m=ms.find(m=>m.t===i&&(!m.p||m.p===5)); if(m){ d.old.push(JSON.stringify([d.S,d.last,d.seen,d.quiet])); if(d.old.length>40) d.old.shift(); play(m); api.save(); if(!end()) reply(); return; } if(d.S.b[i]>0){ sel=i; ms=Chess.moves(d.S).filter(m=>m.f===i); if(!ms.length) api.toast(L('Ta figura se zdaj ne more premakniti.','This piece cannot move now.')); RP.audio.turn(); } else { sel=-1; ms=[]; } api.redraw(); },
    undo(){ if(busy||!d.old.length) return; [d.S,d.last,d.seen,d.quiet]=JSON.parse(d.old.pop()); sel=-1; ms=[]; api.save(); api.status(); api.redraw(); }, hint(){ if(busy) return; const m=Chess.best(d.S,2); sel=m.f; ms=[m]; api.redraw(); }, status:()=>[busy?THINK():YOU(),'',null], _me:()=>{ const m=Chess.best(d.S,1); return [mid(m.f),mid(m.t)]; }, _busy:()=>busy };
})();

/* ---------- draughts: compulsory capture, kings move one step ---------- */
RP.G.checkers=(()=>{
  let st,api,d,sel=-1,busy=false,tm=0;
  const init=()=>range(64).map(i=>{ const r=i>>3; return (r+i)%2===0?0:r<3?-1:r>4?1:0; });
  function gen(b,s){ const jumps=[],steps=[]; for(let i=0;i<64;i++) if(b[i]*s>0){ const king=Math.abs(b[i])===2, dirs=king?[[-1,-1],[-1,1],[1,-1],[1,1]]:[[-s,-1],[-s,1]];
      const go=(q,path,cap)=>{ let more=false; for(const [y,x] of dirs){ const r=(q>>3)+y,c=(q&7)+x,r2=r+y,c2=c+x; if(r2<0||c2<0||r2>7||c2>7) continue; const o=r*8+c,t=r2*8+c2; if(b[o]*s<0&&!cap.includes(o)&&(!b[t]||t===i)){ more=true; go(t,[...path,t],[...cap,o]); } } if(!more&&cap.length) jumps.push({f:i,path,cap}); }; go(i,[],[]);
      if(!jumps.length) for(const [y,x] of dirs){ const r=(i>>3)+y,c=(i&7)+x; if(r>=0&&c>=0&&r<8&&c<8&&!b[r*8+c]) steps.push({f:i,path:[r*8+c],cap:[]}); } } return jumps.length?jumps:steps; }
  function make(b,m){ b=b.slice(); const t=m.path[m.path.length-1],p=b[m.f]; b[m.f]=0; m.cap.forEach(c=>b[c]=0); b[t]=Math.abs(p)===1&&(t>>3)===(p>0?0:7)?p*2:p; return b; }
  const score=(b,s)=>{ let v=0; b.forEach((p,i)=>{ if(p) v+=(p>0?1:-1)*(Math.abs(p)===2?175:100+(p>0?7-(i>>3):i>>3)*3+((i&7)>1&&(i&7)<6?3:0)); }); return v*s; };
  function search(b,s,n,a,z){ const ms=gen(b,s); if(!ms.length) return -9000-n; if(n<=0&&!ms[0].cap.length||n<-6) return score(b,s); for(const m of ms){ const v=-search(make(b,m),-s,n-1,-z,-a); if(v>a) a=v; if(a>=z) break; } return a; }
  function best(b,s,level){ let r=null,rv=-1e9; for(const m of shuffle(gen(b,s))){ const v=-search(make(b,m),-s,[1,3,6][level],-1e6,1e6)+(level?0:Math.random()*90); if(v>rv){ rv=v; r=m; } } return r; }
  const mine=()=>gen(d.b,1);
  function play(m){ d.b=make(d.b,m); d.last=[m.f,...m.path]; sel=-1; st.moves++; RP.audio.snap(m.cap.length>0); api.redraw(); }
  function reply(){ busy=true; api.status(); tm=setTimeout(()=>{ busy=false; if(!gen(d.b,-1).length) return api.over(true,WON()); play(best(d.b,-1,st.level)); d.me=true; api.save(); api.status(); if(!mine().length) api.over(false,LOST()); else if(++d.quiet>120) api.over(false,L('Neodločeno.','A draw.')); },650); }
  const man=(g,p,x,y)=>{ const c=p>0?['#fff4e4','#d9b48e']:['#a22a4d','#6d1230']; circ(g,x+2,y+7,40,'rgba(40,12,25,.35)'); circ(g,x,y+3,40,c[1]); circ(g,x,y-2,39,c[0]); ring(g,x,y-2,28,c[1],4); if(Math.abs(p)===2) pic(g,'crown',x,y-4,46); };
  return { LEVELS:3, start(s,a){ st=s; api=a; sel=-1; busy=false; clearTimeout(tm); d=st.data=st.data||{b:init(),old:[],last:null,me:true,quiet:0}; if(!d.me) reply(); }, stop(){ clearTimeout(tm); }, layout:()=>[8*C+2*P,8*C+2*P],
    draw(g){ boardArt(g); if(d.last) d.last.forEach(i=>tint(g,i,'#f6b04277')); if(!busy&&!api.done()&&sel<0) new Set(mine().map(m=>m.f)).forEach(i=>tint(g,i,'#1f6b6355')); if(sel>=0) tint(g,sel,'#1f6b63aa'); d.b.forEach((p,i)=>{ if(p) man(g,p,...mid(i)); }); if(sel>=0) for(const m of mine()) if(m.f===sel) circ(g,...mid(m.path[m.path.length-1]),18,'#ffe08f'); },
    tap(x,y){ if(busy) return; const i=cellAt(x,y); if(i<0) return; const m=mine().find(m=>m.f===sel&&m.path[m.path.length-1]===i); if(m){ d.old.push(JSON.stringify([d.b,d.last])); if(d.old.length>40) d.old.shift(); d.quiet=m.cap.length?0:d.quiet; play(m); d.me=false; api.save(); reply(); return; } if(d.b[i]>0){ if(mine().some(m=>m.f===i)) sel=i; else { sel=-1; api.toast(mine()[0]?.cap.length?L('Jemanje je obvezno. Izberi označeno figuro.','You must capture. Choose a marked piece.'):L('Ta figura nima prostega polja.','This piece has no free square.')); } RP.audio.turn(); } else sel=-1; api.redraw(); },
    undo(){ if(busy||!d.old.length) return; [d.b,d.last]=JSON.parse(d.old.pop()); sel=-1; api.save(); api.redraw(); }, hint(){ if(busy) return; const m=best(d.b,1,2); if(m){ sel=m.f; api.redraw(); } }, status:()=>[busy?THINK():YOU(),d.b.filter(p=>p>0).length+' : '+d.b.filter(p=>p<0).length,null], _me:()=>{ const m=best(d.b,1,1); return m&&[mid(m.f),mid(m.path[m.path.length-1])]; }, _busy:()=>busy };
})();

/* ---------- nine men's morris ---------- */
RP.G.mill=(()=>{
  const PT=[[0,0],[3,0],[6,0],[1,1],[3,1],[5,1],[2,2],[3,2],[4,2],[0,3],[1,3],[2,3],[4,3],[5,3],[6,3],[2,4],[3,4],[4,4],[1,5],[3,5],[5,5],[0,6],[3,6],[6,6]], ML=[[0,1,2],[3,4,5],[6,7,8],[9,10,11],[12,13,14],[15,16,17],[18,19,20],[21,22,23],[0,9,21],[3,10,18],[6,11,15],[1,4,7],[16,19,22],[8,12,17],[5,13,20],[2,14,23]];
  const AD=PT.map((_,i)=>[...new Set(ML.flatMap(m=>{ const k=m.indexOf(i); return k<0?[]:k===1?[m[0],m[2]]:[m[1]]; }))]), U=130,Q=90, at=i=>[Q+PT[i][0]*U,Q+PT[i][1]*U], ix=s=>s>0?0:1;
  let st,api,d,sel=-1,rem=null,busy=false,tm=0;
  const inMill=(b,i,s)=>ML.some(m=>m.includes(i)&&m.every(k=>b[k]===s)), cnt=(b,s)=>b.filter(v=>v===s).length;
  const takes=(b,s)=>{ const a=range(24).filter(i=>b[i]===-s), f=a.filter(i=>!inMill(b,i,-s)); return f.length?f:a; };
  function base(S,s){ const o=[]; if(S.h[ix(s)]) for(let t=0;t<24;t++){ if(!S.b[t]) o.push({f:-1,t}); } else { const fly=cnt(S.b,s)===3; for(let f=0;f<24;f++) if(S.b[f]===s) for(const t of fly?range(24):AD[f]) if(!S.b[t]) o.push({f,t}); } return o; }
  function put(S,m,s){ const b=S.b.slice(),h=S.h.slice(); if(m.f<0) h[ix(s)]--; else b[m.f]=0; b[m.t]=s; if(m.x>=0) b[m.x]=0; return {b,h}; }
  function gen(S,s){ const o=[]; for(const m of base(S,s)){ const T=put(S,m,s); if(inMill(T.b,m.t,s)) for(const x of takes(T.b,s)) o.push({...m,x}); else o.push(m); } return o; }
  const lost=(S,s)=>S.h[ix(s)]+cnt(S.b,s)<3||!base(S,s).length;
  function score(S,s){ let v=(cnt(S.b,s)+S.h[ix(s)]-cnt(S.b,-s)-S.h[ix(-s)])*100; for(const m of ML){ const a=m.filter(i=>S.b[i]===s).length,e=m.filter(i=>S.b[i]===-s).length; if(!e) v+=[0,2,14,22][a]; if(!a) v-=[0,2,14,22][e]; } for(let i=0;i<24;i++) if(S.b[i]) for(const k of AD[i]) if(!S.b[k]) v+=S.b[i]===s?2:-2; return v; }
  function search(S,s,n,a,z){ if(lost(S,s)) return -9000-n; if(!n) return score(S,s); for(const m of gen(S,s)){ const v=-search(put(S,m,s),-s,n-1,-z,-a); if(v>a) a=v; if(a>=z) break; } return a; }
  function best(S,s,level){ let r=null,rv=-1e9; for(const m of shuffle(gen(S,s))){ const v=-search(put(S,m,s),-s,[0,1,2][level],-1e6,level?-rv+1:1e6)+(level?0:Math.random()*70); if(v>rv){ rv=v; r=m; } } return r; }
  function after(){ const n=cnt(d.S.b,1)+cnt(d.S.b,-1)+d.S.h[0]+d.S.h[1]; d.q=n===d.n?(d.q||0)+1:0; d.n=n; sel=-1; rem=null; st.moves++; api.save(); api.redraw(); if(lost(d.S,-1)) return api.over(true,WON()); if(d.q>=50) return api.over(false,L('Neodločeno: 50 potez brez jemanja.','A draw: 50 moves without a capture.')); reply(); }
  function reply(){ busy=true; d.me=false; api.status(); tm=setTimeout(()=>{ const m=best(d.S,-1,st.level); d.S=put(d.S,m,-1); d.last=[m.f,m.t].filter(v=>v>=0); busy=false; d.me=true; RP.audio.snap(m.x>=0); if(m.x>=0) api.toast(L('Računalnik je sestavil mlin in vzel tvoj kamen.','The computer made a mill and took one of your stones.')); api.save(); api.status(); api.redraw(); if(lost(d.S,1)) api.over(false,LOST()); },650); }
  const stone=(g,x,y,s,r)=>{ const c=s>0?['#fff4e4','#cfa27a']:['#a22a4d','#6d1230']; circ(g,x+2,y+7,r,'rgba(40,12,25,.35)'); circ(g,x,y+3,r,c[1]); circ(g,x,y-2,r-1,c[0]); circ(g,x-r*.3,y-r*.38,r*.2,'#ffffff88'); };
  return { LEVELS:3, start(s,a){ st=s; api=a; sel=-1; rem=null; busy=false; clearTimeout(tm); d=st.data=st.data||{S:{b:Array(24).fill(0),h:[9,9]},me:true,last:[]}; if(!d.me) reply(); }, stop(){ clearTimeout(tm); }, layout:()=>[6*U+2*Q,6*U+2*Q+80],
    draw(g){ const S=6*U+2*Q; sheet(g,0,0,S,S+80,40,'#f0cfa2'); for(const m of ML) line(g,'#7a4a2c',9,at(m[0]),at(m[2])); for(let i=0;i<24;i++){ const [x,y]=at(i); circ(g,x,y,13,'#7a4a2c'); if(d.last.includes(i)) ring(g,x,y,53,HONEY,9); if(i===sel) ring(g,x,y,53,PINE,10); if(d.S.b[i]) stone(g,x,y,d.S.b[i],42); if(rem&&rem.includes(i)) ring(g,x,y,53,RED,10); }
      if(!busy&&!rem&&!api.done()) for(const m of base(d.S,1)) if(m.f>=0&&m.f===sel) circ(g,...at(m.t),20,PINE); for(let k=0;k<d.S.h[0];k++) stone(g,60+k*44,S+22,1,26); for(let k=0;k<d.S.h[1];k++) stone(g,S-60-k*44,S+22,-1,26); },
    tap(x,y){ if(busy) return; const i=range(24).find(k=>Math.hypot(at(k)[0]-x,at(k)[1]-y)<64); if(i===undefined) return; if(rem){ if(rem.includes(i)){ d.S.b[i]=0; RP.audio.snap(true); after(); } return; } const s=d.S; let m; if(s.h[0]) m=base(s,1).find(m=>m.t===i); else if(s.b[i]===1){ sel=i; RP.audio.turn(); api.redraw(); return; } else m=base(s,1).find(m=>m.f===sel&&m.t===i); if(!m) return; d.S=put(s,m,1); d.last=[]; RP.audio.snap(false); if(inMill(d.S.b,m.t,1)){ rem=takes(d.S.b,1); sel=-1; api.status(); api.redraw(); api.toast(L('Mlin! Vzemi en nasprotnikov kamen.','A mill! Take one of the opponent\'s stones.')); } else after(); },
    hint(){ if(busy||rem) return; const m=best(d.S,1,2); if(m.f>=0) sel=m.f; d.last=[m.t]; api.redraw(); }, status:()=>[rem?L('Vzemi kamen','Take a stone'):busy?THINK():YOU(),(cnt(d.S.b,1)+d.S.h[0])+' : '+(cnt(d.S.b,-1)+d.S.h[1]),null], _me:()=>{ if(rem) return [at(rem[0])]; const m=best(d.S,1,1); return m.f>=0?[at(m.f),at(m.t)]:[at(m.t)]; }, _busy:()=>busy };
})();

/* ---------- dominoes ---------- */
RP.G.domino=(()=>{
  let st,api,d,sel=-1,busy=false,tm=0,PER=6; const W0=150,H0=76,PIP=[[],[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]], PC=['','#b32b4e','#1f6b63','#c8741a','#3f6fd8','#6b4a94','#432033'];
  const ends=()=>d.line.length?[d.line[0][0],d.line[d.line.length-1][1]]:null, sides=t=>{ const e=ends(); return !e?['r']:[t.includes(e[0])&&'l',t.includes(e[1])&&'r'].filter(Boolean); };
  function lay(t,s){ const e=ends(); if(!e) d.line.push(t); else if(s==='l') d.line.unshift(t[1]===e[0]?t:[t[1],t[0]]); else d.line.push(t[0]===e[1]?t:[t[1],t[0]]); d.lastL=s==='l'?0:d.line.length-1; }
  const sum=h=>h.reduce((a,t)=>a+t[0]+t[1],0), playable=h=>h.filter(t=>sides(t).length);
  function tile(g,t,x,y,w,vert,mark){ const h=w*H0/W0; g.save(); g.translate(x,y); if(vert) g.rotate(Math.PI/2); rr(g,-w/2+3,-h/2+6,w,h,h*.2,'rgba(40,12,25,.32)'); rr(g,-w/2,-h/2,w,h,h*.2,'#fffaf2'); if(mark){ g.strokeStyle=mark; g.lineWidth=7; g.stroke(); } line(g,'#d9b9a5',3,[0,-h*.34],[0,h*.34]); t.forEach((n,i)=>{ for(const [a,b] of PIP[n]) circ(g,(i?1:-1)*w/4+a*h*.25,b*h*.25,h*.1,PC[n]); }); g.restore(); }
  const W=1000, handY=()=>H()-125, H=()=>PER===6?920:1250; const spot=i=>{ const row=i/PER|0,k=i%PER,x=(row%2?PER-1-k:k); return [W/2+(x-(PER-1)/2)*(W0+4),205+row*96,row%2]; }, hx=i=>{ const n=d.me.length,w=Math.min(105,(W-60)/n); return W/2+(i-(n-1)/2)*w; };
  function over(){ if(!d.me.length) return api.over(true,WON()),true; if(!d.pc.length) return api.over(false,LOST()),true; if(!d.stock.length&&!playable(d.me).length&&!playable(d.pc).length){ const a=sum(d.me),b=sum(d.pc); api.over(a<b,L(`Igra je zaprta. Pike v roki: ti ${a}, računalnik ${b}.`,`The game is blocked. Pips in hand: you ${a}, computer ${b}.`)); return true; } return false; }
  function reply(){ busy=true; d.turn=-1; api.status(); api.panel(); tm=setTimeout(()=>{ let p=playable(d.pc); while(!p.length&&d.stock.length){ d.pc.push(d.stock.pop()); p=playable(d.pc); } if(p.length){ const val=t=>st.level===0?Math.random():t[0]+t[1]+(t[0]===t[1]?5:0)+(st.level===2?d.pc.filter(o=>o!==t&&(o.includes(t[0])||o.includes(t[1]))).length*2.5:0); const t=p.sort((a,b)=>val(b)-val(a))[0]; d.pc.splice(d.pc.indexOf(t),1); lay(t,sides(t)[0]); RP.audio.snap(false); } else api.toast(L('Računalnik izpusti potezo.','The computer passes.')); d.turn=1; busy=false; api.save(); api.status(); api.panel(); api.redraw(); if(!over()&&!playable(d.me).length&&!d.stock.length){ api.toast(L('Nimaš ustrezne ploščice, zato izpustiš potezo.','You have no matching tile, so you pass.')); reply(); } },900); }
  function place(i,s){ const t=d.me[i]; d.me.splice(i,1); lay(t,s); sel=-1; RP.audio.snap(true); api.save(); api.redraw(); if(!over()) reply(); }
  return { LEVELS:3, start(s,a){ st=s; api=a; sel=-1; busy=false; clearTimeout(tm); if(!st.data){ const all=[]; for(let i=0;i<7;i++) for(let j=i;j<7;j++) all.push([i,j]); shuffle(all,RP.pieces.rng(st.seed)); st.data={me:all.splice(0,7),pc:all.splice(0,7),stock:all,line:[],turn:1}; } d=st.data; if(d.turn<0) reply(); }, stop(){ clearTimeout(tm); },
    layout(w,h){ PER=w>h?6:5; return [W,H()]; },
    draw(g){ sheet(g,0,0,W,H(),44,'#dcb98f'); for(let i=0;i<d.pc.length;i++) rr(g,W/2+(i-d.pc.length/2)*46,28,40,72,9,'#8a4a34'); txt(g,L('Kup: ','Pile: ')+d.stock.length,W-110,66,34); d.line.forEach((t,i)=>{ const [x,y,rev]=spot(i); tile(g,rev?[t[1],t[0]]:t,x,y,W0,false,i===d.lastL&&HONEY); }); if(!d.line.length) txt(g,L('Položi prvo ploščico','Place the first tile'),W/2,260,42,'#7a4a2c');
      rr(g,20,handY()-100,W-40,205,34,'#fff7f1aa'); d.me.forEach((t,i)=>{ const can=!busy&&sides(t).length; g.globalAlpha=can||busy?1:.5; tile(g,t,hx(i),handY()-(i===sel?22:0),160,true,i===sel&&PINE); g.globalAlpha=1; }); if(sel>=0&&sides(d.me[sel]).length>1) for(const s of ['l','r']){ const [x,y]=spot(s==='l'?0:d.line.length-1); ring(g,x,y,56,PINE,9); } },
    tap(x,y){ if(busy) return; if(y>handY()-100){ const i=d.me.findIndex((_,k)=>Math.abs(hx(k)-x)<Math.min(52,(W-60)/d.me.length/2)); if(i<0) return; const s=sides(d.me[i]); if(!s.length){ api.toast(L('Ta ploščica se ne ujema z nobenim koncem.','This tile matches neither end.')); return; } if(s.length===1||ends()[0]===ends()[1]) return place(i,s[0]); sel=i; RP.audio.turn(); api.toast(L('Dotakni se konca, na katerega jo želiš položiti.','Tap the end where you want to place it.')); } else if(sel>=0){ const [a,b]=[spot(0),spot(d.line.length-1)]; place(sel,Math.hypot(a[0]-x,a[1]-y)<Math.hypot(b[0]-x,b[1]-y)?'l':'r'); } api.redraw(); },
    panel(){ const none=!busy&&!playable(d.me).length&&d.stock.length; api.buttons([{t:L('Vzemi s kupa','Draw from pile'),k:'d',dis:!none,sel:!!none}],'one'); }, key(e){ if(e.key==='d'&&!busy&&!playable(d.me).length&&d.stock.length){ d.me.push(d.stock.pop()); RP.audio.turn(); api.save(); api.panel(); api.redraw(); if(!playable(d.me).length&&!d.stock.length&&!over()) reply(); return true; } },
    hint(){ if(busy) return; const p=playable(d.me).sort((a,b)=>sum([b])-sum([a]))[0]; if(p){ sel=d.me.indexOf(p); api.redraw(); } else api.toast(L('Vzemi ploščico s kupa.','Draw a tile from the pile.')); }, status:()=>[busy?THINK():YOU(),d.me.length+' : '+d.pc.length,null], _me(){ const p=playable(d.me)[0]; if(p) place(d.me.indexOf(p),sides(p)[0]); else this.key({key:'d'}); }, _busy:()=>busy };
})();

/* ---------- who gets home first ---------- */
RP.G.home=(()=>{
  const TR=[[4,10],[4,9],[4,8],[4,7],[4,6],[3,6],[2,6],[1,6],[0,6],[0,5],[0,4],[1,4],[2,4],[3,4],[4,4],[4,3],[4,2],[4,1],[4,0],[5,0],[6,0],[6,1],[6,2],[6,3],[6,4],[7,4],[8,4],[9,4],[10,4],[10,5],[10,6],[9,6],[8,6],[7,6],[6,6],[6,7],[6,8],[6,9],[6,10],[5,10]], GO=[range(4).map(i=>[5,9-i]),range(4).map(i=>[1+i,5]),range(4).map(i=>[5,1+i]),range(4).map(i=>[9-i,5])], BA=[[0,9],[0,0],[9,0],[9,9]], COL=['#b32b4e','#1f6b63','#e39a1c','#6b4a94'], AN=['fox','frog','bee','owl'];
  let st,api,d,busy=false,tm=0,roll=0,Q=60; const seats=()=>[[0,2],[0,1,2],[0,1,2,3]][st.level], xy=(c)=>[Q+c[0]*C+50,Q+c[1]*C+50];
  const cell=(p,k)=>{ const v=d.p[p][k]; return v<0?[BA[p][0]+k%2,BA[p][1]+(k>>1)]:v<40?TR[(v+p*10)%40]:GO[p][v-40]; };
  function can(p,k){ const v=d.p[p][k],n=d.die; if(v<0) return n===6&&!d.p[p].includes(0); const t=v+n; if(t>43||d.p[p].includes(t)) return false; if(t>=40) for(let q=Math.max(40,v+1);q<t;q++) if(d.p[p].includes(q)) return false; return true; }
  const opts=p=>range(4).filter(k=>can(p,k));
  function move(p,k){ const v=d.p[p][k],t=v<0?0:v+d.die; d.p[p][k]=t; let hit=false; if(t<40){ const s=(t+p*10)%40; for(const q of seats()) if(q!==p) d.p[q].forEach((w,i)=>{ if(w>=0&&w<40&&(w+q*10)%40===s){ d.p[q][i]=-1; hit=true; } }); } RP.audio.snap(hit); if(hit) api.toast(p?L('Ena figura mora nazaj na začetek.','One token goes back to the start.'):L('Nasprotnik gre nazaj na začetek!','The opponent goes back to the start!')); if(d.p[p].every(x=>x>=40)){ api.save(); api.redraw(); api.over(!p,p?LOST():WON()); return; } next(d.die===6); }
  function next(again){ const s=seats(); if(!again){ d.turn=s[(s.indexOf(d.turn)+1)%s.length]; d.tries=0; } d.die=0; api.save(); api.status(); api.panel(); api.redraw(); if(d.turn) auto(); }
  function throwDie(then){ roll=performance.now(); RP.audio.rattle(.35); busy=true; api.panel(); api.redraw(); tm=setTimeout(()=>{ d.die=1+(Math.random()*6|0); busy=false; d.tries++; api.redraw(); then(); },550); }
  function resolve(){ const p=d.turn,o=opts(p); if(o.length) return p?pick(o):(api.status(),api.panel(),api.redraw()); const stuck=d.p[p].every(v=>v<0||v>=40); busy=true; api.status(); api.panel(); tm=setTimeout(()=>{ busy=false; next(d.die===6||stuck&&d.tries<3); },850); }
  function pick(o){ busy=true; api.status(); tm=setTimeout(()=>{ busy=false; const val=k=>{ const v=d.p[d.turn][k],t=v<0?0:v+d.die,s=(t+d.turn*10)%40; return (t<40&&seats().some(q=>q!==d.turn&&d.p[q].some(w=>w>=0&&w<40&&(w+q*10)%40===s))?100:0)+(t>=40?60:0)+(v<0?50:0)+v; }; move(d.turn,o.sort((a,b)=>val(b)-val(a))[0]); },650); }
  function auto(){ busy=true; api.panel(); tm=setTimeout(()=>throwDie(resolve),700); }
  return { LEVELS:3, start(s,a){ st=s; api=a; busy=false; clearTimeout(tm); d=st.data=st.data||{p:range(4).map(()=>[-1,-1,-1,-1]),turn:0,die:0,tries:0}; if(d.turn) auto(); }, stop(){ clearTimeout(tm); }, layout:()=>[11*C+2*Q,11*C+2*Q],
    draw(g,now){ const S=11*C+2*Q, spin=now-roll<550; sheet(g,0,0,S,S,50,'#fff3e3'); range(4).forEach(p=>{ const [x,y]=xy(BA[p]); rr(g,x-62,y-62,224,224,46,COL[p]+(seats().includes(p)?'':'44')); range(4).forEach(k=>circ(g,x+k%2*C,y+(k>>1)*C,41,'#ffffffcc')); GO[p].forEach(c=>{ const [a,b]=xy(c); circ(g,a,b,43,COL[p]); circ(g,a,b,34,'#ffffffcc'); }); });
      TR.forEach((c,i)=>{ const [x,y]=xy(c); circ(g,x,y+4,45,'#d7b69b'); circ(g,x,y,44,'#fff'); if(i%10===0) circ(g,x,y,44,COL[i/10]+'88'); }); const o=!busy&&d.turn===0&&d.die?opts(0):[];
      for(const p of seats()) range(4).forEach(k=>{ const [x,y]=xy(cell(p,k)), on=p===0&&o.includes(k), b=on?Math.abs(Math.sin(now/260))*9:0; circ(g,x+2,y+8,38,'rgba(40,12,25,.3)'); circ(g,x,y-b,38,COL[p]); circ(g,x,y-b,30,'#fff7ec'); pic(g,AN[p],x,y-b,48); if(on) ring(g,x,y-b,43,HONEY,8); });
      const n=spin?1+(now/70|0)%6:d.die, [cx,cy]=xy([5,5]); g.save(); g.translate(cx,cy); if(spin) g.rotate(now/90); rr(g,-44,-38,88,88,20,'rgba(40,12,25,.35)'); rr(g,-44,-44,88,88,20,n?COL[d.turn]:'#cdb4a4'); const D=[[],[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]][n]; for(const [a,b] of D) circ(g,a*24,b*24,9,'#fff'); if(!n) txt(g,'?',0,0,58,'#fff'); g.restore(); return spin||o.length>0; },
    tap(x,y){ if(busy||d.turn) return; if(!d.die){ if(Math.hypot(x-xy([5,5])[0],y-xy([5,5])[1])<75) this.key({key:' '}); return; } const k=opts(0).find(k=>{ const [a,b]=xy(cell(0,k)); return Math.hypot(a-x,b-y)<60; }); if(k!==undefined) move(0,k); },
    panel(){ api.buttons([{t:L('Vrzi kocko','Roll the dice'),k:' ',dis:busy||d.turn||d.die,sel:!(busy||d.turn||d.die)}],'one'); }, key(e){ if(e.key===' '&&!busy&&!d.turn&&!d.die){ throwDie(resolve); return true; } }, status:()=>[d.turn?L('Na vrsti je računalnik','Computer\'s turn'):d.die&&!busy?L('Izberi figuro','Choose a token'):YOU(),d.p[0].filter(v=>v>=40).length+' / 4',d.p[0].reduce((a,v)=>a+Math.max(0,v+1),0)/170], _me(){ if(busy||d.turn) return; if(!d.die) this.key({key:' '}); else { const o=opts(0); if(o.length) move(0,o[0]); } }, _busy:()=>busy };
})();
})();

'use strict';
/* Pasjansa (Klondike) in mahjong pari. */
(() => {
const K=RP.kit, L=RP.L, {INK,RED,PINE,HONEY,rr,circ,ring,line,txt,pic,shuffle,range}=K;
RP.G.solitaire=(()=>{
  // Card c: suit c/13 (spade, heart, club, diamond), rank c%13.
  const W=130,H=184,GX=22,M=26,TOP=30,TY=TOP+H+44; let st,api,d,drag=null,pos={},prev=0; const rank=c=>c%13,suit=c=>c/13|0,red=c=>suit(c)%2===1, last=a=>a[a.length-1], px=i=>M+i*(W+GX);
  function mark(g,s,x,y,z){ g.save(); g.translate(x,y); g.scale(z/2,z/2); g.fillStyle=s%2?'#c4203f':'#33202b'; g.beginPath(); if(s===3){ g.moveTo(0,-1); g.lineTo(.72,0); g.lineTo(0,1); g.lineTo(-.72,0); } else if(s===2){ g.arc(0,-.45,.43,0,7); g.moveTo(-.02,.2); g.arc(-.45,.2,.43,0,7); g.moveTo(.88,.2); g.arc(.45,.2,.43,0,7); g.rect(-.12,-.1,.24,.6); } else { if(s===0) g.scale(1,-1); g.moveTo(0,s?.95:.62); g.bezierCurveTo(-1.5,-.05,-.75,-1.05,0,-.42); g.bezierCurveTo(.75,-1.05,1.5,-.05,0,s?.95:.62); if(s===0){ g.closePath(); } } g.fill(); if(s===0||s===2){ if(s===0) g.scale(1,-1); g.beginPath(); g.moveTo(0,.15); g.lineTo(.32,.98); g.lineTo(-.32,.98); g.fill(); } g.restore(); }
  function card(g,c,up,x,y,lift){ rr(g,x+2+lift,y+5+lift*2,W,H,14,'rgba(20,40,34,.35)'); if(!up){ rr(g,x,y,W,H,14,'#fff7f1'); rr(g,x+7,y+7,W-14,H-14,10,'#b32b4e'); g.save(); g.translate(x+W/2-26,y+H/2-26); g.fillStyle='#ffd9a0'; g.fill(RP.pieces.sample('classic',52)); g.restore(); return; }
    rr(g,x,y,W,H,14,'#fffdf9'); g.strokeStyle='#e2c9ba'; g.lineWidth=2; g.stroke(); const s=suit(c),r=rank(c),t=['A','2','3','4','5','6','7','8','9','10','J','Q','K'][r]; txt(g,t,x+(r===9?36:30),y+34,54,red(c)?'#c4203f':'#33202b'); mark(g,s,x+W-32,y+33,42); if(r>9) pic(g,['fox','cat','lion'][r-10],x+W/2,y+H*.66,96); else mark(g,s,x+W/2,y+H*.66,82); }
  const gap=p=>{ const dn=p.filter(k=>!k.u).length,up=p.length-dn; return [24,Math.min(56,(760-H-dn*24)/Math.max(1,up-1))]; }, ty=(p,i)=>{ const [a,b]=gap(p); let y=TY; for(let k=0;k<i;k++) y+=p[k].u?b:a; return y; };
  const fitsF=(c,f)=>d.f[f].length?suit(last(d.f[f]))===suit(c)&&rank(c)===rank(last(d.f[f]))+1:rank(c)===0, fitsT=(c,p)=>p.length?last(p).u&&red(last(p).c)!==red(c)&&rank(last(p).c)===rank(c)+1:rank(c)===12;
  const keep=()=>{ d.old.push(JSON.stringify([d.stock,d.waste,d.f,d.t,d.pass])); if(d.old.length>150) d.old.shift(); };
  function done(){ d.t.forEach(p=>{ if(p.length&&!last(p).u) last(p).u=true; }); st.moves++; api.save(); api.status(); api.redraw(); if(d.f.every(f=>f.length===13)) api.over(true,L('Vse karte so zložene.','All the cards are in order.')); }
  function draw3(){ const n=st.level?3:1; if(!d.stock.length){ if(!d.waste.length) return; if(st.level===2&&d.pass>=2){ api.toast(L('Kup lahko obrneš samo dvakrat.','You can turn the pile over only twice.')); return; } keep(); d.pass++; d.stock=d.waste.reverse(); d.waste=[]; } else { keep(); for(let i=0;i<n&&d.stock.length;i++) d.waste.push(d.stock.pop()); } RP.audio.turn(); done(); }
  // Where a point is: {from, i} of the card under it.
  function find(x,y){ const c=Math.floor((x-M+GX/2)/(W+GX)); if(y<TOP+H+20){ if(c===0) return {from:'s'}; if(c>=1&&c<=2) return d.waste.length?{from:'w',cards:[last(d.waste)]}:null; if(c>=3&&c<=6) return {from:'f',k:c-3,cards:d.f[c-3].length?[last(d.f[c-3])]:[]}; return null; } if(c<0||c>6) return null; const p=d.t[c]; for(let i=p.length-1;i>=0;i--) if(y>=ty(p,i)-4&&y<ty(p,i)+H+30) return {from:'t',k:c,i,cards:p[i].u?p.slice(i).map(v=>v.c):[]}; return {from:'t',k:c,i:0,cards:[]}; }
  function take(h){ if(h.from==='w') d.waste.pop(); if(h.from==='f') d.f[h.k].pop(); if(h.from==='t') d.t[h.k].splice(h.i); }
  function to(h,kind,k){ keep(); take(h); if(kind==='f') d.f[k].push(h.cards[0]); else d.t[k].push(...h.cards.map(c=>({c,u:true}))); RP.audio.snap(kind==='f'); done(); }
  function target(h){ const c=h.cards[0]; if(h.cards.length===1&&h.from!=='f') for(let k=0;k<4;k++) if(fitsF(c,k)) return ['f',k]; const o=range(7).filter(k=>!(h.from==='t'&&h.k===k)&&fitsT(c,d.t[k])).sort((a,b)=>d.t[b].length-d.t[a].length); if(o.length&&!(rank(c)===12&&h.from==='t'&&h.i===0)) return ['t',o[0]]; return null; }
  return { LEVELS:3, start(s,a){ st=s; api=a; drag=null; pos={}; if(!st.data){ const k=shuffle(range(52),RP.pieces.rng(st.seed)), t=range(7).map(i=>k.splice(0,i+1).map((c,j)=>({c,u:j===i}))); st.data={stock:k,waste:[],f:[[],[],[],[]],t,old:[],pass:0}; } d=st.data; }, layout:()=>[7*W+6*GX+2*M,TY+770],
    draw(g,now){ const e=Math.min(1,(now-prev)/110); if(now!==prev) prev=now; let busy=false; const slot=(x,y)=>{ g.strokeStyle='#ffffff66'; g.lineWidth=4; g.fillStyle='#ffffff1c'; g.beginPath(); g.roundRect(x,y,W,H,14); g.fill(); g.stroke(); };
      slot(px(0),TOP); if(!d.stock.length){ g.strokeStyle='#ffffffaa'; g.lineWidth=9; g.beginPath(); g.arc(px(0)+W/2,TOP+H/2,30,.6,5.9); g.stroke(); } range(4).forEach(k=>{ slot(px(3+k),TOP); txt(g,'A',px(3+k)+W/2,TOP+H/2,64,'#ffffff77'); }); range(7).forEach(k=>slot(px(k),TY));
      const list=[]; d.stock.slice(-3).forEach((c,i)=>list.push([c,false,px(0)-i*2,TOP-i*3])); d.waste.slice(-3).forEach((c,i)=>list.push([c,true,px(1)+i*30,TOP])); d.f.forEach((f,k)=>f.slice(-2).forEach(c=>list.push([c,true,px(3+k),TOP]))); d.t.forEach((p,k)=>p.forEach((v,i)=>list.push([v.c,v.u,px(k),ty(p,i)])));
      const move=[]; for(const [c,u,x,y] of list){ const j=drag?drag.cards.indexOf(c):-1; if(j>=0){ pos[c]=[drag.x,drag.y+j*50]; move.push([c,u,1]); continue; } let q=pos[c]=pos[c]||[x,y]; const far=Math.hypot(q[0]-x,q[1]-y); if(far>1.5&&!RP.calm){ q[0]+=(x-q[0])*e; q[1]+=(y-q[1])*e; busy=true; if(far>40){ move.push([c,u,1]); continue; } } else pos[c]=[x,y]; card(g,c,u,pos[c][0],pos[c][1],0); } for(const [c,u] of move) card(g,c,u,pos[c][0],pos[c][1],3); return busy; },
    grab(x,y){ const h=find(x,y); if(!h?.cards?.length) return false; const q=pos[h.cards[0]]||[x,y]; drag=null; this._h={...h,dx:q[0]-x,dy:q[1]-y}; return true; }, drag(x,y){ const h=this._h; drag={cards:h.cards,x:x+h.dx,y:y+h.dy}; },
    release(cancel){ const h=this._h,g=drag; drag=null; if(!cancel&&g){ const cx=g.x+W/2,cy=g.y+50,c=Math.floor((cx-M+GX/2)/(W+GX)); if(cy<TOP+H+20&&c>=3&&c<=6&&h.cards.length===1&&fitsF(h.cards[0],c-3)) to(h,'f',c-3); else if(c>=0&&c<7&&cy>=TOP+H-30&&!(h.from==='t'&&h.k===c)&&fitsT(h.cards[0],d.t[c])) to(h,'t',c); else RP.audio.turn(); } api.redraw(); },
    tap(x,y){ const h=find(x,y); if(!h) return; if(h.from==='s') return draw3(); if(!h.cards.length) return; const t=target(h); if(t) to(h,...t); else RP.audio.turn(); }, undo(){ if(!d.old.length) return; [d.stock,d.waste,d.f,d.t,d.pass]=JSON.parse(d.old.pop()); api.save(); api.status(); api.redraw(); },
    hint(){ const hs=[...d.t.flatMap((p,k)=>{ const i=p.findIndex(v=>v.u); return i<0?[]:[{from:'t',k,i,cards:p.slice(i).map(v=>v.c)},...(i<p.length-1?[{from:'t',k,i:p.length-1,cards:[last(p).c]}]:[])]; }),...(d.waste.length?[{from:'w',cards:[last(d.waste)]}]:[])]; const N=c=>['A','2','3','4','5','6','7','8','9','10','J','Q','K'][rank(c)], name=c=>L(['pik','srce','križ','karo'][suit(c)]+' '+N(c),N(c)+' '+['of spades','of hearts','of clubs','of diamonds'][suit(c)]); for(const h of hs){ const t=target(h); if(t){ api.toast(L('Premakni karto ','Move the ')+name(h.cards[0])+'.',4000); return; } } api.toast(d.stock.length||d.waste.length?L('Odpri novo karto s kupa.','Turn a new card from the pile.'):L('Potez ni več. Razveljavi ali začni novo igro.','No moves left. Undo or start a new game.'),4000); },
    status:()=>{ const n=d.f.reduce((a,f)=>a+f.length,0); return [L('Poteze: ','Moves: ')+st.moves,n+' / 52',n/52]; }, _count:()=>d.stock.length+d.waste.length+d.f.flat().length+d.t.flat().length };
})();

RP.G.mahjong=(()=>{
  const LAY=[[[6,4],[4,2]],[[8,5],[6,3],[4,1]],[[8,6],[6,4],[4,2],[2,1]]], W=100,H=128,D=13; let st,api,d,sel=-1,shake=null,hint=null,cols,rows; const KIN=['panda','fox','frog','owl','bee','rose','sun','apple','cherries','heart','star','moon','butterfly','snail','mushroom','cat','lion','rabbit','penguin','ladybug','sunflower','carrot','banana','grapes','umbrella','balloon','house','key','bell','crown','fish','duck','tree','cake','guitar','elephant'];
  function build(level,seed){ const lay=LAY[level],[mc,mr]=lay[0]; for(let a=0;;a++){ const r=RP.pieces.rng(seed+a), T=[]; lay.forEach(([c,w],z)=>{ const ox=(mc-c)/2,oy=(mr-w)/2; for(let y=0;y<w;y++) for(let x=0;x<c;x++) T.push({x:x+ox,y:y+oy,z,k:null,on:true}); });
      const kinds=shuffle(KIN.slice(),r); let n=0,ok=true; while(T.some(t=>t.on)){ const f=shuffle(range(T.length).filter(i=>free(T,i)),r); if(f.length<2){ ok=false; break; } const k=kinds[n++%kinds.length]; for(const i of f.slice(0,2)){ T[i].k=k; T[i].on=false; } } if(ok){ T.forEach(t=>t.on=true); return {T,mc,mr,old:[]}; } } }
  function free(T,i){ const t=T[i]; if(!t.on) return false; let l=false,r=false; for(const o of T){ if(!o.on||o===t) continue; if(o.z===t.z+1&&Math.abs(o.x-t.x)<1&&Math.abs(o.y-t.y)<1) return false; if(o.z===t.z&&Math.abs(o.y-t.y)<1){ if(o.x===t.x-1) l=true; if(o.x===t.x+1) r=true; } } return !(l&&r); }
  const pos=t=>[40+t.x*W-t.z*D,60+t.y*H-t.z*D], pair=()=>{ const f=range(d.T.length).filter(i=>free(d.T,i)); for(const a of f) for(const b of f) if(a<b&&d.T[a].k===d.T[b].k) return [a,b]; return null; };
  function mix(){ const on=d.T.filter(t=>t.on), n=on.length; for(let a=0;a<60;a++){ const ks=shuffle(on.map(t=>t.k)); on.forEach((t,i)=>t.k=ks[i]); if(pair()) break; } d.old=[]; }
  return { LEVELS:3, start(s,a){ st=s; api=a; sel=-1; hint=null; d=st.data=st.data||build(st.level,st.seed); }, layout:()=>[d.mc*W+90,d.mr*H+100],
    draw(g,now){ const bad=shake&&now-shake[1]<350, lit=hint&&now-hint[1]<3000; range(d.T.length).filter(i=>d.T[i].on).sort((a,b)=>d.T[a].z-d.T[b].z||d.T[a].y-d.T[b].y||d.T[b].x-d.T[a].x).forEach(i=>{ const t=d.T[i]; let [x,y]=pos(t); if(bad&&shake[0]===i) x+=Math.sin(now/22)*6; const f=free(d.T,i); rr(g,x+D,y+D+6,W-2,H-2,14,'rgba(20,40,34,.3)'); rr(g,x+D*.8,y+D*.8,W-3,H-3,14,'#a8622c'); rr(g,x+D*.4,y+D*.4,W-3,H-3,14,'#f0c98f'); rr(g,x,y,W-3,H-3,14,i===sel?'#ffd98f':f?'#fffaf1':'#d9cabb'); if(i===sel||lit&&hint[0].includes(i)){ g.strokeStyle=i===sel?PINE:HONEY; g.lineWidth=7; g.stroke(); } if(!f) g.globalAlpha=.62; pic(g,t.k,x+W/2-1,y+H/2-1,78); g.globalAlpha=1; }); return bad||lit; },
    tap(x,y){ const c=range(d.T.length).filter(i=>d.T[i].on).sort((a,b)=>d.T[b].z-d.T[a].z), i=c.find(i=>{ const [a,b]=pos(d.T[i]); return x>=a&&x<a+W&&y>=b&&y<b+H; }); if(i===undefined){ sel=-1; api.redraw(); return; } if(!free(d.T,i)){ shake=[i,performance.now()]; RP.audio.turn(); } else if(sel===i) sel=-1; else if(sel>=0&&d.T[sel].k===d.T[i].k){ d.T[sel].on=d.T[i].on=false; d.old.push([sel,i]); sel=-1; hint=null; RP.audio.snap(true); api.save(); api.status(); const n=d.T.filter(t=>t.on).length; if(!n) api.over(true,L('Vse ploščice so pobrane.','All the tiles are cleared.')); else if(!pair()){ mix(); api.toast(L('Ni več parov, zato sem ploščice premešal.','No pairs were left, so the tiles were shuffled.'),4000); api.save(); } } else { sel=i; RP.audio.turn(); } api.redraw(); },
    undo(){ const p=d.old.pop(); if(p){ p.forEach(i=>d.T[i].on=true); sel=-1; api.save(); api.status(); api.redraw(); } }, hint(){ const p=pair(); if(p) hint=[p,performance.now()]; api.redraw(); }, status:()=>{ const n=d.T.filter(t=>t.on).length; return [L('Ploščice: ','Tiles: ')+n,'',1-n/d.T.length]; }, _pair:()=>{ const p=pair(); return p&&p.map(i=>{ const [x,y]=pos(d.T[i]); return [x+W/2-8,y+H/2]; }); } };
})();
})();

'use strict';
/* Stare klasike: kača, opeke, kocke, ježki, žabica, tenis. */
(() => {
const K=RP.kit, L=RP.L, {INK,CREAM,RED,PINE,HONEY,rr,circ,ring,line,txt,sheet,pic,shuffle,range}=K;
// Shared clock: waits for the first tap, stops while a window is open.
function clock(){ let prev=0; const k={run:false, api:null, reset(a){ k.api=a; k.run=false; prev=0; }, dt(now){ const v=prev?Math.min(45,now-prev):0; prev=now; return k.run&&!k.api.done()&&!k.api.paused()?v:0; }, go(){ if(!k.run&&!k.api.done()){ k.run=true; k.api.redraw(); return true; } return false; },
  veil(g,W,H){ if(k.run||k.api.done()) return; rr(g,W/2-300,H/2-60,600,120,60,'#432033e8'); txt(g,L('Dotakni se za začetek','Tap to start'),W/2,H/2,46,'#fff1e4'); } }; return k; }
const pts=n=>L('Točke: ','Points: ')+n, arrows=api=>api.buttons([['left','ArrowLeft'],['up','ArrowUp'],['down','ArrowDown'],['right','ArrowRight']].map(([i,k])=>({i,k,now:1,al:{left:L('Levo','Left'),right:L('Desno','Right'),up:L('Gor','Up'),down:L('Dol','Down')}[i]})),'arrows');
const DIR={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
// Swipe anywhere: each 45 units of movement in a new direction counts.
const swipe=f=>{ let o=null; return {grab(x,y){ o=[x,y]; return true; },drag(x,y){ const dx=x-o[0],dy=y-o[1]; if(Math.max(Math.abs(dx),Math.abs(dy))<55) return; f(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]); o=[x,y]; },release(){}}; };

/* ---------- snake ---------- */
RP.G.snake=(()=>{
  const C=80,ck=clock(),SP=[270,185,125],GOOD=['apple','strawberry','cherries','pear','grapes','carrot']; let st,api,nx=15,ny=15,b,dir,q,tail,t,food,extra,score,slow,grow,walls=false,eaten,dead;
  const freeCell=()=>{ let c; do c=[Math.random()*nx|0,Math.random()*ny|0]; while(b.some(p=>p[0]===c[0]&&p[1]===c[1])||food&&food[0]===c[0]&&food[1]===c[1]); return c; };
  function turn(v){ ck.go(); const l=q.length?q[q.length-1]:dir; if(v[0]===-l[0]&&v[1]===-l[1]||v[0]===l[0]&&v[1]===l[1]) return; if(q.length<3) q.push(v); }
  function finish(){ dead=true; RP.audio.rattle(.4); api.over(false,pts(score)+'.',score); }
  function step(){ if(q.length) dir=q.shift(); let x=b[0][0]+dir[0],y=b[0][1]+dir[1]; if(walls&&(x<0||y<0||x>=nx||y>=ny)) return finish(); x=(x+nx)%nx; y=(y+ny)%ny; if(b.some((p,i)=>i<b.length-(grow?0:1)&&p[0]===x&&p[1]===y)) return finish(); b.unshift([x,y]); if(grow) grow--; else tail=b.pop(); if(grow&&b.length) tail=b[b.length-1];
    if(food[0]===x&&food[1]===y){ score++; eaten++; grow++; RP.audio.snap(false); food=null; food=[...freeCell(),GOOD[Math.random()*GOOD.length|0]]; if(eaten%5===0&&!extra) extra=[...freeCell(),['goldapple','snail','scissors'][Math.random()*3|0],7000]; api.status(); }
    if(extra&&extra[0]===x&&extra[1]===y){ const k=extra[2]; extra=null; RP.audio.snap(true); if(k==='goldapple'){ score+=5; api.toast(L('Zlata zvezda: 5 točk!','Gold star: 5 points!'),1400); } if(k==='snail'){ slow=8000; api.toast(L('Polžek te upočasni.','The snail slows you down.'),1400); } if(k==='scissors'){ b.splice(Math.max(3,Math.ceil(b.length*.65))); tail=b[b.length-1]; api.toast(L('Kača je krajša.','The snake is shorter.'),1400); } api.status(); } }
  return { LEVELS:3, live:true, start(s,a){ st=s; api=a; ck.reset(a); const c=[nx>>1,ny>>1]; b=range(4).map(i=>[c[0]-i,c[1]]); tail=[c[0]-4,c[1]]; dir=[1,0]; q=[]; t=0; score=eaten=slow=grow=0; dead=false; extra=null; food=null; food=[...freeCell(),'apple']; walls=api.pref('walls',false); }, layout(w,h){ if(!ck.run){ const a=w/h, n=a>1.15?[19,13]:a<.85?[13,17]:[15,15]; if(n[0]!==nx||n[1]!==ny){ [nx,ny]=n; if(st) this.start(st,api); } } return [nx*C+40,ny*C+40]; },
    draw(g,now){ const dt=ck.dt(now); if(extra&&dt&&(extra[3]-=dt)<0) extra=null; if(slow>0) slow-=dt; t+=dt/(SP[st.level]*(slow>0?1.7:1)*(1-Math.min(.25,score*.004))); while(t>=1&&!dead){ t-=1; step(); } const f=dead||!ck.run?1:Math.min(1,t), W=nx*C,H=ny*C;
      sheet(g,0,0,W+40,H+40,46,walls?'#8a5a3a':'#fff3e3'); g.save(); g.beginPath(); g.roundRect(20,20,W,H,28); g.clip(); g.translate(20,20); for(let y=0;y<ny;y++) for(let x=0;x<nx;x++){ g.fillStyle=(x+y)%2?'#b9dc8c':'#c6e59b'; g.fillRect(x*C,y*C,C+1,C+1); }
      const bob=Math.sin(now/260)*4; if(food) pic(g,food[2],(food[0]+.5)*C,(food[1]+.5)*C+bob,74); if(extra&&(extra[3]>1800||now%300<190)){ circ(g,(extra[0]+.5)*C,(extra[1]+.5)*C,46,'#fff6c8bb'); pic(g,extra[2],(extra[0]+.5)*C,(extra[1]+.5)*C-bob,72); }
      // Unwrap the body from the head so it can be drawn as one smooth line, then repeat it across the edges.
      const u=[[b[0][0],b[0][1]]], all=[...b,tail]; for(let i=1;i<all.length;i++){ let dx=all[i][0]-all[i-1][0],dy=all[i][1]-all[i-1][1]; if(dx>1) dx-=nx; if(dx<-1) dx+=nx; if(dy>1) dy-=ny; if(dy<-1) dy+=ny; u.push([u[i-1][0]+dx,u[i-1][1]+dy]); } const mix=(p,r)=>[p[0]+(r[0]-p[0])*f,p[1]+(r[1]-p[1])*f], z=u.length-1, line_=[mix(u[1],u[0]),...u.slice(1,z),mix(u[z],u[z-1])].map(p=>[(p[0]+.5)*C,(p[1]+.5)*C]);
      for(let ox=-1;ox<2;ox++) for(let oy=-1;oy<2;oy++){ g.save(); g.translate(ox*W,oy*H); line(g,'rgba(40,60,20,.28)',56,...line_.map(p=>[p[0]+3,p[1]+9])); line(g,'#17554e',58,...line_); line(g,'#2a9d8f',48,...line_); g.setLineDash([2,44]); line(g,'#ffe08f',17,...line_); g.setLineDash([]); const [hx,hy]=line_[0],a=Math.atan2(dir[1],dir[0]); g.translate(hx,hy); g.rotate(a); if(now%2600<260) { line(g,RED,6,[30,0],[52,0]); line(g,RED,5,[52,0],[60,-7]); line(g,RED,5,[52,0],[60,7]); } g.fillStyle='#17554e'; g.beginPath(); g.ellipse(2,0,41,37,0,0,7); g.fill(); g.fillStyle='#2a9d8f'; g.beginPath(); g.ellipse(2,0,36,32,0,0,7); g.fill(); for(const s of [-1,1]){ circ(g,12,s*17,12,'#fff'); if(dead) line(g,INK,4,[6,s*17],[18,s*17]); else circ(g,16,s*17,6.5,INK); circ(g,-2,s*24,6,'#ff9aa8aa'); } g.restore(); }
      g.restore(); ck.veil(g,W+40,H+40); return !api.done(); },
    tap(x,y){ if(ck.go()) return; const h=[(b[0][0]+.5)*C+20,(b[0][1]+.5)*C+20],dx=x-h[0],dy=y-h[1]; turn(dir[0]?[0,Math.sign(dy)||1]:[Math.sign(dx)||1,0]); }, ...swipe(v=>turn(v)), key(e){ const v=DIR[e.key]; if(v){ turn(v); return true; } if(e.key===' '){ ck.go(); return true; } if(e.key==='w'&&!ck.run){ walls=!walls; api.setPref('walls',walls); api.panel(); api.redraw(); return true; } },
    panel(){ arrows(api); if(!ck.run) api.buttons([{t:walls?L('Stene: trdne','Walls: solid'):L('Stene: kača gre skozi','Walls: snake passes through'),k:'w'}],'one',true); }, status:()=>[pts(score),L('Dolžina: ','Length: ')+b.length,null], _dbg:()=>({b,nx,ny,dir,food,run:ck.run}) };
})();

/* ---------- bricks ---------- */
RP.G.bricks=(()=>{
  const W=1000,H=1100,ck=clock(),COL=['#d8315b','#f28c28','#f6c042','#2a9d8f','#3f6fd8','#8e5bc4'],PW=[250,200,160],SP=[.5,.66,.84]; let st,api,px,ball,br,lives,score,wall,wide,fast,drops,held;
  function build(){ br=[]; const rows=5+wall; for(let y=0;y<rows;y++) for(let x=0;x<8;x++){ if(wall===1&&(x+y)%4===3||wall===2&&(x===y%4||x===7-y%4)) continue; br.push({x:40+x*116,y:110+y*56,c:COL[y%6],gift:Math.random()<.14}); } drops=[]; serve(); } function serve(){ ball={x:px,y:H-118,vx:0,vy:0,on:true}; }
  const pw=()=>PW[st.level]*(wide>0?1.5:1), sp=()=>SP[st.level]*(1+wall*.08)*(fast>0?.7:1); function launch(){ if(ball.on){ ball.on=false; const a=-1.57+(Math.random()-.5)*.7; ball.vx=Math.cos(a); ball.vy=Math.sin(a); } }
  function step(dt){ if(held) px+=held*dt*.95; px=Math.max(pw()/2+20,Math.min(W-pw()/2-20,px)); if(wide>0) wide-=dt; if(fast>0) fast-=dt; if(ball.on){ ball.x=px; return; } const n=Math.ceil(dt*sp()/9); for(let i=0;i<n;i++){ const v=dt*sp()/n; ball.x+=ball.vx*v; ball.y+=ball.vy*v; if(ball.x<34){ ball.x=34; ball.vx=Math.abs(ball.vx); } if(ball.x>W-34){ ball.x=W-34; ball.vx=-Math.abs(ball.vx); } if(ball.y<34){ ball.y=34; ball.vy=Math.abs(ball.vy); }
        if(ball.vy>0&&ball.y>H-112&&ball.y<H-78&&Math.abs(ball.x-px)<pw()/2+14){ const a=-1.571+(ball.x-px)/(pw()/2)*1.02; ball.vx=Math.cos(a); ball.vy=Math.sin(a); ball.y=H-113; RP.audio.turn(); }
        const k=br.findIndex(b=>ball.x>b.x-18&&ball.x<b.x+126&&ball.y>b.y-18&&ball.y<b.y+64); if(k>=0){ const b=br[k],ix=Math.min(ball.x-b.x+18,b.x+126-ball.x),iy=Math.min(ball.y-b.y+18,b.y+64-ball.y); if(ix<iy) ball.vx=ball.x<b.x+54?-Math.abs(ball.vx):Math.abs(ball.vx); else ball.vy=ball.y<b.y+23?-Math.abs(ball.vy):Math.abs(ball.vy); br.splice(k,1); score+=10; if(b.gift) drops.push({x:b.x+54,y:b.y+23,k:['gift','heart','snail'][Math.random()*3|0]}); RP.audio.snap(false); api.status(); if(!br.length){ if(wall===2) return api.over(true,L('Vsi trije zidovi so podrti. ','All three walls are down. ')+pts(score)+'.',score); wall++; api.toast(L('Naslednji zid!','Next wall!')); build(); return; } }
        if(ball.y>H+30){ lives--; api.status(); if(lives<=0) return api.over(false,pts(score)+'.',score); serve(); return; } }
      drops=drops.filter(o=>{ o.y+=dt*.22; if(o.y>H-125&&o.y<H-70&&Math.abs(o.x-px)<pw()/2+30){ RP.audio.snap(true); if(o.k==='gift'){ wide=12000; api.toast(L('Širša lopatica','Wider paddle'),1200); } if(o.k==='heart'){ lives=Math.min(5,lives+1); } if(o.k==='snail'){ fast=9000; api.toast(L('Počasnejša žogica','Slower ball'),1200); } api.status(); return false; } return o.y<H+40; }); }
  return { LEVELS:3, live:true, start(s,a){ st=s; api=a; ck.reset(a); px=W/2; lives=3; score=0; wall=0; wide=fast=held=0; build(); }, layout:()=>[W,H], draw(g,now){ const dt=ck.dt(now); if(dt) step(dt); sheet(g,0,0,W,H,46,'#fff3e3'); g.save(); g.beginPath(); g.roundRect(16,16,W-32,H-32,34); g.clip(); const s=g.createLinearGradient(0,0,0,H); s.addColorStop(0,'#5a3466'); s.addColorStop(1,'#c9627a'); g.fillStyle=s; g.fillRect(0,0,W,H); for(const b of br){ rr(g,b.x,b.y+5,108,46,14,'#0003'); rr(g,b.x,b.y,108,46,14,b.c); rr(g,b.x+9,b.y+7,90,9,5,'#ffffff55'); if(b.gift) pic(g,'gift',b.x+54,b.y+23,38); } for(const o of drops) pic(g,o.k,o.x,o.y,62); const w=pw(); rr(g,px-w/2,H-88,w,34,17,'#0004'); rr(g,px-w/2,H-96,w,34,17,'#ffd98a'); rr(g,px-w/2+14,H-90,w-28,8,4,'#fff9'); circ(g,ball.x+2,ball.y+6,19,'#0003'); circ(g,ball.x,ball.y,19,'#fff7ec'); circ(g,ball.x-6,ball.y-7,5,'#fff'); g.restore(); if(ck.run&&ball.on) txt(g,L('Dotakni se, da izstreliš žogico','Tap to launch the ball'),W/2,H*.7,42,'#fff'); ck.veil(g,W,H); return !api.done(); },
    grab(x){ this._o=x-px; return true; }, drag(x){ if(ck.go()) return; px=x-this._o; }, release(){}, tap(){ if(!ck.go()) launch(); else launch(); }, key(e,up){ if(e.key==='ArrowLeft'||e.key==='ArrowRight'){ held=up?0:e.key==='ArrowLeft'?-1:1; ck.go(); return true; } if((e.key===' '||e.key==='ArrowUp')&&!up){ ck.go(); launch(); return true; } }, panel(){ api.buttons([{i:'left',k:'ArrowLeft',hold:1,al:L('Levo','Left')},{i:'up',k:'ArrowUp',now:1,al:L('Izstreli','Launch')},{i:'right',k:'ArrowRight',hold:1,al:L('Desno','Right')}],'arrows'); }, status:()=>[pts(score),'♥ '.repeat(lives).trim(),null], _auto(){ px=ball.x; launch(); } };
})();

/* ---------- falling blocks (own board size, shapes include two small ones) ---------- */
RP.G.blocks=(()=>{
  const NX=9,NY=16,C=70,ck=clock(),SH=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[2,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0],[2,0]],[[0,0],[1,0],[0,1]]],COL=['#f58fb0','#f6c042','#8e5bc4','#f28c28','#3f6fd8','#6fae3a','#d8315b','#2a9d8f','#48b8d8'],SP=[950,650,420]; let st,api,b,p,nxt,t,score,rows;
  const mk=()=>{ const k=Math.random()*SH.length|0; return {k,c:SH[k].map(v=>v.slice()),x:3,y:0}; }, ok=(q,dx,dy,c)=>(c||q.c).every(([a,e])=>{ const x=a+q.x+dx,y=e+q.y+dy; return x>=0&&x<NX&&y<NY&&(y<0||!b[y][x]); });
  function rot(){ const m=Math.max(...p.c.map(c=>c[1])),c=p.c.map(([a,e])=>[m-e,a]); for(const dx of [0,-1,1,-2,2]) if(ok(p,dx,0,c)){ p.c=c; p.x+=dx; RP.audio.turn(); return; } }
  function lock(){ p.c.forEach(([a,e])=>{ if(p.y+e>=0) b[p.y+e][p.x+a]=p.k+1; }); const full=b.filter(r=>r.every(v=>v)).length; b=b.filter(r=>!r.every(v=>v)); while(b.length<NY) b.unshift(Array(NX).fill(0)); score+=[0,10,30,60,100][full]+2; rows+=full; RP.audio.snap(full>0); p=nxt; nxt=mk(); t=0; api.status(); if(!ok(p,0,0)) api.over(rows>=10,L(`Polnih vrst: ${rows}. `,`Full rows: ${rows}. `)+pts(score)+'.',score); }
  const down=()=>{ if(ok(p,0,1)) p.y++; else lock(); t=0; }, block=(g,x,y,k,gh)=>{ const X=20+x*C,Y=20+y*C; if(gh){ g.strokeStyle='#ffffff88'; g.lineWidth=5; g.beginPath(); g.roundRect(X+6,Y+6,C-12,C-12,16); g.stroke(); return; } rr(g,X+2,Y+2,C-4,C-4,17,COL[k]); rr(g,X+11,Y+9,C-22,11,6,'#ffffff66'); circ(g,X+C/2,Y+C/2+6,10,'#ffffff33'); };
  return { LEVELS:3, live:true, start(s,a){ st=s; api=a; ck.reset(a); b=range(NY).map(()=>Array(NX).fill(0)); p=mk(); nxt=mk(); t=score=rows=0; }, layout:()=>[NX*C+290,NY*C+40], draw(g,now){ t+=ck.dt(now); if(t>SP[st.level]*Math.pow(.93,rows/5|0)) down(); const W=NX*C,H=NY*C; sheet(g,0,0,W+290,H+40,46,'#fff3e3'); rr(g,14,14,W+12,H+12,24,'#46324f'); for(let y=0;y<NY;y++) for(let x=0;x<NX;x++){ rr(g,22+x*C,22+y*C,C-4,C-4,14,'#ffffff0c'); if(b[y][x]) block(g,x,y,b[y][x]-1); } if(!api.done()){ let q=0; while(ok(p,0,q+1)) q++; p.c.forEach(([a,e])=>block(g,p.x+a,p.y+e+q,p.k,true)); p.c.forEach(([a,e])=>block(g,p.x+a,p.y+e,p.k)); } txt(g,L('Naslednja','Next'),W+155,60,40); g.save(); g.translate(W+60,90); g.scale(.75,.75); nxt.c.forEach(([a,e])=>block(g,a,e,nxt.k)); g.restore(); txt(g,L('Vrste','Rows'),W+155,370,40); txt(g,rows,W+155,430,70,RED); ck.veil(g,W+290,H+40); return !api.done(); },
    tap(){ if(!ck.go()) rot(); }, grab(x,y){ this._o=[x,y]; return true; }, drag(x,y){ if(ck.go()) return; const o=this._o; while(x-o[0]>C){ if(ok(p,1,0)) p.x++; o[0]+=C; } while(o[0]-x>C){ if(ok(p,-1,0)) p.x--; o[0]-=C; } while(y-o[1]>C){ down(); o[1]+=C; } }, release(){}, key(e){ if(api.done()) return; if(ck.go()) return true; if(e.key==='ArrowLeft'){ if(ok(p,-1,0)) p.x--; return true; } if(e.key==='ArrowRight'){ if(ok(p,1,0)) p.x++; return true; } if(e.key==='ArrowUp'){ rot(); return true; } if(e.key==='ArrowDown'){ down(); return true; } if(e.key===' '){ while(ok(p,0,1)) p.y++; lock(); return true; } },
    panel(){ api.buttons([{i:'left',k:'ArrowLeft',rep:1,al:L('Levo','Left')},{i:'rotate',k:'ArrowUp',now:1,al:L('Obrni','Rotate')},{i:'down',k:'ArrowDown',rep:1,al:L('Dol','Down')},{i:'right',k:'ArrowRight',rep:1,al:L('Desno','Right')},{i:'drop',k:' ',now:1,al:L('Spusti','Drop')}],'arrows'); }, status:()=>[pts(score),L('Vrste: ','Rows: ')+rows,null] };
})();

/* ---------- hidden hedgehogs ---------- */
RP.G.hedgehog=(()=>{
  const N=[8,10,12],M=[8,14,24],LV=[3,2,1],C=100,P=24,NC=['','#2455a8','#1f6b63','#b32b4e','#6b4a94','#a8431c','#17777f','#432033','#7a5261']; let st,api,d,flag=false; const n=()=>N[st.level], near=i=>{ const x=i%n(),y=i/n()|0,o=[]; for(let a=-1;a<2;a++) for(let b=-1;b<2;b++) if((a||b)&&x+a>=0&&y+b>=0&&x+a<n()&&y+b<n()) o.push((y+b)*n()+x+a); return o; }, num=i=>near(i).filter(k=>d.m[k]).length;
  function plant(i){ const ban=[i,...near(i)]; d.m=Array(n()**2).fill(0); shuffle(range(n()**2).filter(k=>!ban.includes(k))).slice(0,M[st.level]).forEach(k=>d.m[k]=1); }
  function open(i){ if(d.o[i]||d.f[i]) return; if(!d.m) plant(i); if(d.m[i]){ d.o[i]=2; d.lives--; RP.audio.rattle(.4); api.status(); if(d.lives<=0) return api.over(false,L('Ježki so se zbudili.','The hedgehogs woke up.')); api.toast(L('Ups, ježek! Previdno naprej.','Oops, a hedgehog! Carefully on.')); } else { const q=[i]; while(q.length){ const k=q.pop(); if(d.o[k]||d.f[k]) continue; d.o[k]=1; if(!num(k)) q.push(...near(k)); } RP.audio.turn(); } check(); }
  function check(){ api.save(); api.status(); api.redraw(); if(d.o.every((v,i)=>v||d.m?.[i])) api.over(true,L('Ves vrt je pregledan, ježki mirno spijo.','The whole garden is searched and the hedgehogs sleep on.')); }
  const at=(x,y)=>{ const c=Math.floor((x-P)/C),r=Math.floor((y-P)/C); return c<0||r<0||c>=n()||r>=n()?-1:r*n()+c; };
  return { LEVELS:3, start(s,a){ st=s; api=a; flag=false; d=st.data=st.data||{m:null,o:Array(n()**2).fill(0),f:Array(n()**2).fill(0),lives:LV[st.level]}; }, layout:()=>[n()*C+2*P,n()*C+2*P], draw(g){ const S=n()*C+2*P; sheet(g,0,0,S,S,36,'#fff3e3'); const end=api.done(); for(let i=0;i<n()**2;i++){ const x=P+i%n()*C,y=P+(i/n()|0)*C; if(d.o[i]===1||end&&d.o[i]){ rr(g,x+2,y+2,C-4,C-4,14,'#f1dcc3'); } else { rr(g,x+2,y+4,C-4,C-5,16,'#5b9440'); rr(g,x+2,y+2,C-4,C-10,16,(i+(i/n()|0))%2?'#8fcb62':'#9dd670'); } if(d.o[i]===2||end&&d.m?.[i]) pic(g,'hedgehog',x+C/2,y+C/2,74); else if(d.o[i]===1){ const k=num(i); if(k) txt(g,k,x+C/2,y+C/2,60,NC[k]); } else if(d.f[i]) pic(g,'tulip',x+C/2,y+C/2-3,72); } },
    tap(x,y){ const i=at(x,y); if(i<0||d.o[i]) return; if(flag){ d.f[i]^=1; RP.audio.turn(); check(); } else open(i); }, panel(){ api.buttons([{t:L('Odkrij','Uncover'),k:'o',on:!flag},{pic:'tulip',t:L('Označi','Mark'),k:'f',on:flag}],'one'); }, key(e){ if(e.key==='o'||e.key==='f'){ flag=e.key==='f'; api.panel(); return true; } },
    hint(){ if(!d.m) return open(n()*(n()>>1)+(n()>>1)); const i=range(n()**2).filter(i=>!d.o[i]&&!d.m[i]).sort((a,b)=>near(b).filter(k=>d.o[k]).length-near(a).filter(k=>d.o[k]).length)[0]; if(i!==undefined){ d.f[i]=0; open(i); } }, status:()=>[L('Ježki: ','Hedgehogs: ')+(M[st.level]-d.f.filter(v=>v).length-d.o.filter(v=>v===2).length),'♥ '.repeat(d.lives).trim(),d.o.filter(v=>v===1).length/(n()**2-M[st.level])], _solve(){ if(!d.m) open(0); range(n()**2).forEach(i=>{ if(!api.done()&&!d.m[i]) open(i); }); } };
})();

/* ---------- frog crossing ---------- */
RP.G.crossing=(()=>{
  const NX=9,NY=11,C=100,ck=clock(),MUL=[.55,.8,1.1]; let st,api,f,lanes,lives,home,hop,best; const CAR=['car','tractor','bus','cart'];
  function make(){ lanes=range(NY).map(y=>{ if(y>=1&&y<=4){ const w=[2,3,2,3][y-1],s=[.05,-.045,.065,-.055][y-1]; return {w,s,k:'pad',o:range(3).map(i=>i*4.0+y)}; } if(y>=6&&y<=9){ return {w:1,s:[-.07,.055,-.09,.06][y-6],k:CAR[y-6],o:range(y%2?3:2).map(i=>i*(y%2?4:5.5)+y)}; } return null; }); } const LEN=12, back=()=>{ f={x:4,y:NY-1}; hop=0; };
  function hit(){ lives--; RP.audio.rattle(.3); api.status(); if(lives<=0) api.over(false,L(`Žabjih princev doma: ${home}.`,`Frog princes home: ${home}.`),home); else back(); }
  function go(v){ if(ck.go()||api.done()) return; const x=f.x+v[0],y=f.y+v[1]; if(x<-.4||x>NX-.6||y>=NY) return; f.x=x; f.y=y; hop=1; RP.audio.turn(); if(y<=0){ home++; RP.audio.snap(true); api.status(); if(home>=5) api.over(true,L('Vseh pet žabic je na varnem.','All five frogs are safe.'),home); else { api.toast(L('Doma! Naslednja žabica.','Home! Next frog.'),1300); back(); } } else if(!lanes[y]||lanes[y].k!=='pad') f.x=Math.round(f.x); }
  function step(dt){ if(hop>0) hop=Math.max(0,hop-dt/140); lanes.forEach((l,y)=>{ if(!l) return; const v=l.s*MUL[st.level]*dt/45; l.o=l.o.map(o=>{ o+=v; return o>LEN-1?o-LEN:o<-3?o+LEN:o; }); if(f.y===y&&l.k==='pad') f.x+=v; }); const l=lanes[f.y]; if(!l) return; const on=l.o.some(o=>l.k==='pad'?f.x>o-.45&&f.x<o+l.w-.55:Math.abs(f.x-o)<.72); if(l.k==='pad'?(!on||f.x<-.6||f.x>NX-.4):on) hit(); }
  return { LEVELS:3, live:true, start(s,a){ st=s; api=a; ck.reset(a); lives=[5,4,3][st.level]; home=0; make(); back(); }, layout:()=>[NX*C+40,NY*C+40], draw(g,now){ const dt=ck.dt(now); if(dt) step(dt); const W=NX*C,H=NY*C; sheet(g,0,0,W+40,H+40,46); g.save(); g.beginPath(); g.roundRect(20,20,W,H,28); g.clip(); g.translate(20,20); for(let y=0;y<NY;y++){ g.fillStyle=y>=1&&y<=4?'#56b8c9':y>=6&&y<=9?'#a58b7a':'#a8d977'; g.fillRect(0,y*C,W,C+1); if(y>=6&&y<9) for(let x=0;x<W;x+=100) rr(g,x+20,(y+1)*C-4,54,8,4,'#fff6'); if(y>=1&&y<=4) for(let k=0;k<4;k++) line(g,'#ffffff44',5,[(k*260+y*70+now/60)%(W+80)-60,y*C+50],[(k*260+y*70+now/60)%(W+80)-20,y*C+50]); }
      for(let k=0;k<5;k++){ circ(g,(k*2+.5)*C,50,40,'#6fb84a'); if(k<home) pic(g,'crown',(k*2+.5)*C,46,52); } for(const x of [0,3,6,8]) pic(g,'mushroom',(x+.5)*C,5.5*C,46);
      lanes.forEach((l,y)=>{ if(l) for(const o of l.o){ if(l.k==='pad'){ for(let k=0;k<l.w;k++){ const X=(o+k+.5)*C,Y=(y+.5)*C; circ(g,X,Y+5,47,'#2a7a6a88'); g.fillStyle='#4fae58'; g.beginPath(); g.moveTo(X,Y); g.arc(X,Y,46,.3,6); g.fill(); g.strokeStyle='#8fd98a'; g.lineWidth=4; g.beginPath(); g.arc(X,Y,30,.5,5.8); g.stroke(); } } else { g.save(); g.translate((o+.5)*C,(y+.5)*C); if(l.s>0) g.scale(-1,1); pic(g,l.k,0,0,94); g.restore(); } } }); const X=(f.x+.5)*C,Y=(f.y+.5)*C,z=1+Math.sin(hop*3.14)*.25; circ(g,X,Y+20,30,'#0002'); pic(g,'frog',X,Y-Math.sin(hop*3.14)*18,82*z); pic(g,'crown',X,Y-38-Math.sin(hop*3.14)*18,34*z); g.restore(); ck.veil(g,W+40,H+40); return !api.done(); },
    tap(x,y){ if(ck.go()) return; const dx=x-20-(f.x+.5)*C,dy=y-20-(f.y+.5)*C; go(Math.abs(dx)<60&&Math.abs(dy)<60?[0,-1]:Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]); }, ...swipe(v=>go(v)), key(e){ const v=DIR[e.key]; if(v){ go(v); return true; } if(e.key===' '){ ck.go(); return true; } }, panel(){ arrows(api); }, status:()=>[L('Doma: ','Home: ')+home+' / 5','♥ '.repeat(lives).trim(),home/5] };
})();

/* ---------- table tennis ---------- */
RP.G.tennis=(()=>{
  const W=800,H=1100,ck=clock(),SP=[.42,.58,.76],AI=[.26,.42,.6],GOAL=7; let st,api,me,pc,b,s,held,wait,tx; function serve(d){ b={x:W/2,y:H/2,vx:(Math.random()-.5)*.6,vy:d,k:1}; wait=800; }
  function step(dt){ if(held) me+=held*dt*.85; me=Math.max(95,Math.min(W-95,me)); const a=AI[st.level]*dt, want=b.vy<0?b.x:W/2; pc+=Math.max(-a,Math.min(a,want-pc)); pc=Math.max(95,Math.min(W-95,pc)); if(wait>0){ wait-=dt; return; } const n=Math.ceil(dt*SP[st.level]*b.k/9); for(let i=0;i<n;i++){ const v=dt*SP[st.level]*b.k/n; b.x+=b.vx*v; b.y+=b.vy*v; if(b.x<42){ b.x=42; b.vx=Math.abs(b.vx); } if(b.x>W-42){ b.x=W-42; b.vx=-Math.abs(b.vx); } for(const [p,y,d] of [[me,H-95,-1],[pc,95,1]]) if(b.vy*d<0&&Math.abs(b.y-y)<24&&Math.abs(b.x-p)<100){ const t=(b.x-p)/100*.95; b.vx=Math.sin(t); b.vy=d*Math.cos(t); b.k=Math.min(1.7,b.k*1.045); RP.audio.snap(false); }
      if(b.y<-20||b.y>H+20){ const w=b.y<0?0:1; s[w]++; RP.audio.turn(); api.status(); if(s[w]>=GOAL) return api.over(!w,L(`Izid ${s[0]} : ${s[1]}.`,`Score ${s[0]} : ${s[1]}.`)); serve(w?1:-1); return; } } }
  return { LEVELS:3, live:true, start(q,a){ st=q; api=a; ck.reset(a); me=pc=W/2; s=[0,0]; held=0; serve(1); }, layout:()=>[W,H], draw(g,now){ const dt=ck.dt(now); if(dt) step(dt); sheet(g,0,0,W,H,46,'#fff3e3'); rr(g,18,18,W-36,H-36,34,'#23786e'); g.strokeStyle='#ffffffcc'; g.lineWidth=7; g.beginPath(); g.roundRect(38,38,W-76,H-76,18); g.stroke(); line(g,'#ffffff66',5,[W/2,42],[W/2,H-42]); g.setLineDash([16,14]); line(g,'#fff',10,[34,H/2],[W-34,H/2]); g.setLineDash([]); txt(g,s[1],W-110,H/2-75,92,'#ffffff77'); txt(g,s[0],W-110,H/2+75,92,'#ffffff77'); for(const [p,y,c] of [[me,H-95,'#d8315b'],[pc,95,'#f6b042']]){ rr(g,p-90,y-10,180,34,17,'#0003'); rr(g,p-90,y-17,180,34,17,c); rr(g,p-76,y-11,152,8,4,'#fff6'); } circ(g,b.x+4,b.y+10,20,'#0003'); circ(g,b.x,b.y,20,'#fffdf6'); ck.veil(g,W,H); return !api.done(); },
    grab(x){ this._o=x-me; return true; }, drag(x){ if(ck.go()) return; me=x-this._o; }, release(){}, tap(){ ck.go(); }, key(e,up){ if(e.key==='ArrowLeft'||e.key==='ArrowRight'){ held=up?0:e.key==='ArrowLeft'?-1:1; ck.go(); return true; } if(e.key===' '){ ck.go(); return true; } }, panel(){ api.buttons([{i:'left',k:'ArrowLeft',hold:1,al:L('Levo','Left')},{i:'right',k:'ArrowRight',hold:1,al:L('Desno','Right')}],'arrows'); }, status:()=>[L('Ti ','You ')+s[0]+' : '+s[1],L('do 7 točk','first to 7'),null] };
})();
})();

'use strict';
/* Home page with all games, and the shared shell (setup, rules, buttons, saving, result) around them. */
RP.play = (() => {
  Object.assign(RP.G,{memory:RP.memory,diff:RP.diff,words:RP.words}); for(const k in RP.G) RP.G[k].id=k;
  const $=id=>document.getElementById(id), t=(k,v)=>RP.i18n.t(k,v), I=RP.icons, K=RP.kit, G=RP.G, ST=RP.stage, IDS=RP.SHELVES.flatMap(s=>s[1]);
  let ui, cur=null, state=null, setup=null, level=0, theme='animals', timer=0, over=false;
  const rule=id=>RP.RULES[RP.i18n.lang][id], saved=id=>ui.pref.get('game-'+id,null), done=id=>RP.activity.total(id,'solved');

  /* ---------- pictures on the boxes: the real game, drawn small ---------- */
  const arts={}, S=420, FELT={pictures:'#e8a13a',logic:'#ffe9db',tableg:'#5b8a7f',classic:'#5b8a7f'};
  const quiet=()=>({redraw(){},save(){},status(){},panel(){},over(){},toast(){},changed(){},buttons(){},done:()=>true,paused:()=>true,pref:(k,d)=>d,setPref(){}});
  function art(id,shelf){
    const c=ui.el('canvas'); c.width=c.height=S; const g=c.getContext('2d'); g.fillStyle=FELT[shelf]; g.fillRect(0,0,S,S);
    if(id==='puzzle'){
      const src=ui.el('canvas'); src.width=src.height=480; src.getContext('2d').drawImage(cover||ui.art(21),...(cover?[95,0,480,480]:[60,0,360,360]),0,0,480,480); const P=RP.pieces.build(src,9,5,'classic'); g.fillStyle='#7d1833'; g.fillRect(0,0,S,S); g.scale(S/480,S/480);
      for(const p of P.pieces) if(p.id!==8) P.put(g,p,p.col*P.pw-P.m,p.row*P.ph-P.m,P.sw/P.res,P.sh/P.res,1); const p=P.pieces[8]; g.translate(p.col*P.pw+P.pw/2+4,p.row*P.ph+P.ph/2+4); g.rotate(.2); g.shadowColor='#0008'; g.shadowBlur=24; g.shadowOffsetY=12; P.put(g,p,-P.pw/2-P.m,-P.ph/2-P.m,P.sw/P.res,P.sh/P.res,1); return c; }
    const x=G[id], s={level:0,seed:{cross:12,colour:5,guess:8,quiz:4,mahjong:3,memory:4}[id]||7,done:[],moves:0,theme:'animals',pic:1}; x.start(s,quiet());
    if(id==='memory') s.done.push(...new Set(x._cards().slice(0,3).map(k=>k.a))), x.start(s,quiet());
    if(id==='colour') s.data.on=s.data.cells.map((v,i)=>i%s.data.n<s.data.n*.62?1:0);
    if(id==='sudoku') s.data.b=s.data.b.map((v,i)=>v||(i%5?0:s.data.sol[i])); if(id==='solitaire') s.data.f=[[0,1,2],[13],[],[39,40]];
    if(id==='hedgehog') x._solve(), s.data.o=s.data.o.map((v,i)=>i%7===3?0:v); if(id==='domino') s.data.line=[[6,3],[3,3],[3,5],[5,1],[1,4],[4,4],[4,2],[2,6]]; if(id==='home') s.data.p=[[4,13,-1,-1],[-1,-1,-1,-1],[7,22,-1,-1],[-1,-1,-1,-1]], s.data.die=5; if(id==='mill') s.data.S={b:[1,0,-1,0,1,0,0,-1,0,1,0,0,-1,0,1,0,0,0,-1,0,0,1,0,0],h:[4,5]};
    const [W,H]=x.layout(S,S), crop={solitaire:.8,mahjong:.92,domino:.8}[id]||1, z=S/Math.max(W,H)/crop*(['diff','quiz','guess','domino'].includes(id)?1.02:.96); g.translate((S-W*z)/2,id==='solitaire'||id==='domino'?8:(S-H*z)/2); g.scale(z,z); x.draw(g,1000); x.stop?.(); return c;
  }
  let token=0, cover=null, seen=null;
  function home(){
    const box=$('games'), me=++token; box.textContent=''; $('homeText').textContent=t('heroP'); const jobs=[]; let no=0;
    for(const [shelf,ids] of RP.SHELVES) for(const id of ids){ const n=++no; if(id==='puzzle') continue;
      const b=ui.el('button','gbox'), c=ui.el('canvas'), x=ui.el('span','gt'), k=done(id); c.width=c.height=S; b.type='button'; b.dataset.box=shelf; b.dataset.game=id;
      x.append(ui.el('b','',rule(id)[0])); if(k) x.append(ui.el('em','',t('solvedN',{n:k}))); b.append(c,ui.el('span','num',n),x); b.disabled=!RP.EntitlementService.canPlayGame(id); b.onclick=()=>openSetup(id); box.append(b); jobs.push([id,shelf,c]); }
    // The strip is at the bottom of the page, so its previews are painted when the player gets near.
    seen?.disconnect(); const close=new Promise(ok=>{ seen=new IntersectionObserver(e=>{ if(e.some(x=>x.isIntersecting)){ seen.disconnect(); ok(); } },{root:$('home'),rootMargin:'700px'}); seen.observe(box); });
    // Paint boxes one by one, and never while a game is open: the previews use the same game code.
    close.then(()=>K.load()).then(()=>document.fonts?.load('800 60px Nunito','AČŠŽ')).then(function next(){ if(me!==token||cur||!jobs.length) return; const [id,shelf,c]=jobs.shift(), key=id+RP.i18n.lang; try{ arts[key]=arts[key]||art(id,shelf); c.getContext('2d').drawImage(arts[key],0,0); c.className='ready'; }catch(e){ console.error('preview '+id+': '+e.message); } setTimeout(next,0); });
const last=ui.lastPuzzle(), lg=$('landGo'); lg.querySelector('span').textContent=last?t('contPuzzle',last):t('heroGo'); lg.classList.toggle('long',!!last); I.set(lg,last?'play':'box'); lg.onclick=last?last.go:ui.toGallery;
  }

  /* ---------- rules and setup ---------- */
  const steps=(ol,id)=>{ ol.textContent=''; rule(id)[3].forEach(s=>ol.append(ui.el('li','',s))); };
  function help(id){ $('hTitle').textContent=rule(id)[0]; $('hLine').textContent=rule(id)[1]; steps($('hList'),id); $('help').showModal(); }
  function openSetup(id){ setup=id; level=ui.pref.get('level-'+id,0); theme=ui.pref.get('wordTheme','animals'); $('sRules').open=!ui.pref.get('known',[]).includes(id); drawSetup(); if(!$('setup').open) $('setup').showModal(); $('setup').scrollTop=0; }
  function drawSetup(){
    const s=saved(setup); $('setup').dataset.box=setup; $('sTitle').textContent=rule(setup)[0]; $('sHow').textContent=rule(setup)[1]; steps($('sRules').querySelector('ol'),setup);
    ui.picks('levels',[0,1,2],level,(v,b)=>{ const x=ui.el('span'); x.append(ui.el('b','',t('lv'+v)),ui.el('small','',rule(setup)[2][v])); b.append(x); b.insertAdjacentHTML('afterbegin',`<span class="dots" aria-hidden="true">${'<i></i>'.repeat(v+1)}</span>`); },v=>{ ui.pref.set('level-'+setup,level=v); drawSetup(); });
    $('themeBox').classList.toggle('hidden',setup!=='words'); if(setup==='words') ui.picks('wthemes',RP.words.THEMES,theme,v=>t('wt_'+v),v=>{ ui.pref.set('wordTheme',theme=v); drawSetup(); });
    const go=$('sGo'), cont=$('sCont'); go.querySelector('span').textContent=t(s?'newGame':'play'); go.classList.toggle('primary',!s); cont.classList.toggle('hidden',!s); if(s) cont.querySelector('span').textContent=t('cont');
  }
  const fresh=(id,lv,th)=>({level:lv, seed:(Math.random()*1e9)|0, done:[], moves:0, theme:th, pic:id==='diff'?ui.pref.get('nextPic',0):0});

  /* ---------- buttons under a game ---------- */
  function buttons(list,cls,more){
    const p=$('panel'), row=ui.el('div','keys '+cls); if(!more) p.textContent='';
    for(const o of list){ const b=ui.el('button'); b.type='button'; if(o.i) b.innerHTML=I.svg(o.i); if(o.pic&&K.pics[o.pic]){ const c=ui.el('canvas'); c.width=c.height=64; K.pic(c.getContext('2d'),o.pic,32,32,64); b.append(c); } if(o.t) b.append(ui.el('span','',o.t)); if(o.al){ b.setAttribute('aria-label',o.al); b.title=o.al; }
      b.disabled=!!o.dis; for(const k of ['good','bad','sel','wide']) if(o[k]) b.classList.add(k); if('on' in o) b.setAttribute('aria-pressed',!!o.on); if(o.bg){ b.style.background=o.bg; b.style.color=o.ink; } b.dataset.k=o.k;
      const hit=up=>{ if(!over||up) cur?.key?.({key:o.k},up); };
      if(o.now||o.rep||o.hold){ let iv=0; const end=()=>{ clearInterval(iv); iv=0; if(o.hold) hit(true); }; b.onpointerdown=e=>{ e.preventDefault(); hit(); if(o.rep){ clearInterval(iv); let n=0; iv=setInterval(()=>{ if(++n>2) hit(); },75); } }; b.onpointerup=b.onpointercancel=b.onpointerleave=end; b.onkeydown=e=>{ if(e.key==='Enter'){ hit(); if(o.hold) setTimeout(()=>hit(true),120); } }; b.oncontextmenu=e=>e.preventDefault(); } else b.onclick=()=>hit();
      row.append(b); }
    p.append(row);
  }

  /* ---------- playing ---------- */
  function begin(id,s){
    for(const d of document.querySelectorAll('dialog[open]')) d.close();
    const isNew=!s.done.length&&!s.moves&&!s.data; token++; cur?.stop?.(); cur=G[id]; state=s; over=false; $('play').dataset.game=id; $('panel').textContent='';
    const known=ui.pref.get('known',[]); if(!known.includes(id)) ui.pref.set('known',[...known,id]);
    K.load().then(()=>{ if(cur!==G[id]||state!==s) return;
      cur.start(s,{redraw:ST.redraw,changed,save,status,panel,buttons,toast:ui.toast,over:finish,done:()=>over,paused:()=>document.hidden||!!document.querySelector('dialog[open]'),pref:ui.pref.get,setPref:ui.pref.set}); if(isNew) RP.activity.add(id,'started');
      $('plTitle').textContent=rule(id)[0]; $('wordList').classList.toggle('hidden',id!=='words'); labels();
      ui.show('play'); panel(); loupe(false); ST.set(cur); ST.frozen=over; status(); clearInterval(timer); timer=setInterval(()=>{ if(!document.hidden&&!over) RP.activity.add(id,'seconds',10); },10000); });
  }
  function labels(){ $('plHint').querySelector('span').textContent=t(cur.id==='memory'?'peekCards':'hint'); I.set($('plHint'),cur.id==='memory'?'picture':'bulb'); $('plHint').classList.toggle('hidden',!cur.hint); $('plUndo').classList.toggle('hidden',!cur.undo); }
  const panel=()=>{ if(cur?.panel) cur.panel(); };
  const save=()=>{ if(!over&&cur&&!cur.live) ui.pref.set('game-'+cur.id,state); };
  function status(){
    if(!cur) return; let a,b,p; if(cur.status) [a,b,p]=cur.status(); else { const n=cur.total(),k=state.done.length; a=cur.id==='memory'?t('moves',{n:state.moves}):''; b=t('st_'+cur.id,{a:k,b:n}); p=k/n; }
    $('plMoves').textContent=b?a:''; $('plCount').textContent=b||a; const m=$('plMeter'); m.classList.toggle('off',p===null); m.firstElementChild.style.width=(p||0)*100+'%'; m.setAttribute('aria-valuenow',Math.round((p||0)*100));
    if(cur.id==='words'){ const l=$('wordList'); l.textContent=''; for(const [w,ok] of cur.list()) l.append(ui.el('li',ok?'ok':'',w)); }
  }
  // Memory, differences and word search report progress; the others call finish themselves.
  function changed(){ status(); if(state.done.length<cur.total()) return save(); if(over) return; const id=cur.id; let x=t('win_'+id); if(id==='memory'){ const k='best-memory-'+state.level,b=ui.pref.get(k,0),rec=!b||state.moves<b; if(rec) ui.pref.set(k,state.moves); x+=' '+t('movesDone',{n:state.moves})+' '+(rec&&b?t('newBest'):b&&!rec?t('best',{n:b}):''); } if(id==='diff') ui.pref.set('nextPic',(state.pic+1)%RP.diff.PICS.length); finish(true,x); }
  function finish(won,text,score){
    if(over) return; over=true; ST.frozen=true; const id=cur.id; ui.pref.set('game-'+id,null); clearInterval(timer); if(won) RP.activity.add(id,'solved');
    if(score!==undefined){ const k='best-'+id+'-'+state.level,b=ui.pref.get(k,0); if(score>b){ ui.pref.set(k,score); if(b) text+=' '+t('newRecord'); } else if(b) text+=' '+t('bestScore',{n:b}); }
    status(); panel(); ST.redraw(); if(won){ RP.audio.chime(); if(!RP.calm) RP.confetti($('plConf')); }
    setTimeout(()=>{ if(cur?.id!==id||!over) return; $('wTitle').textContent=t(won?'bravo':'tryAgain'); $('wText').textContent=text; $('wAgain').querySelector('span').textContent=t(id==='diff'?'nextPic':'again2'); $('win').showModal(); },RP.calm?200:won?1500:1100);
  }
  function leave(){ if(cur){ cur.stop?.(); if(!over&&!cur.live&&saved(cur.id)) ui.toast(t('savedAuto')); } cur=null; clearInterval(timer); ST.set(null); if($('win').open) $('win').close(); home(); ui.show('home'); }
  function loupe(on){ ST.loupe=on; $('plLoupe').setAttribute('aria-pressed',on); if(on) ui.loupeTip(); }

  function init(tools){
    ui=tools; ST.mount($('stage'));
    $('plBack').onclick=leave; $('plLoupe').onclick=()=>loupe(!ST.loupe); $('plHelp').onclick=()=>help(cur.id); $('puzHelp').onclick=()=>help('puzzle'); $('hOk').onclick=()=>$('help').close();
    const z=f=>cur&&(cur.centreZoom?(cur.centreZoom(f),ST.redraw()):ST.zoomBy(f)); $('plIn').onclick=()=>z(1.3); $('plOut').onclick=()=>z(1/1.3); $('plFit').onclick=()=>ST.fit();
    $('plHint').onclick=()=>{ if(!over) cur.hint(); }; $('plUndo').onclick=()=>{ if(!over) cur.undo(); }; $('plNew').onclick=()=>openSetup(cur.id);
    $('sGo').onclick=()=>begin(setup,fresh(setup,level,theme)); $('sCont').onclick=()=>begin(setup,saved(setup));
    $('wAgain').onclick=()=>begin(cur.id,fresh(cur.id,state.level,state.theme)); $('wHome').onclick=leave;
    $('win').addEventListener('cancel',e=>{ e.preventDefault(); leave(); }); $('win').querySelector('.close').onclick=leave;
    const key=up=>e=>{ if(!cur||document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey) return; if(over) return; if((e.key===' '||e.key==='Enter')&&e.target.closest?.('button')&&!cur.live) return; if(cur.key?.(e,up)){ e.preventDefault(); return; } if(up) return; if(e.key==='+'||e.key==='=') z(1.3); else if(e.key==='-') z(1/1.3); else if(e.key==='0') ST.fit(); };
    addEventListener('keydown',key(false)); addEventListener('keyup',e=>{ if(cur?.live&&/Arrow(Left|Right)/.test(e.key)&&['bricks','tennis'].includes(cur.id)) key(true)(e); });
  }
  return { init, home, refresh(){ if(cur){ $('plTitle').textContent=rule(cur.id)[0]; labels(); status(); panel(); ST.redraw(); } else home(); }, get active(){ return cur; }, _state:()=>state, _over:()=>over, IDS };
})();

'use strict';
(() => {
  const $=id=>document.getElementById(id), all=q=>document.querySelectorAll(q), t=RP.i18n.t, I=RP.icons, E=RP.EntitlementService, B=RP.board, A=RP.audio, S=RP.studio;
  const SIZES=[25,50,100,200,300,500,1000], CUTS=['classic','wave','geo'], MODES=['free','board','rotate'], LOOKS=['light','wood','night'], MOODS=['pad','rain','forest'];
  // Picture collections; every box has a default size that can be changed before opening.
  const DRAWN={animals:[21,22,23,24,25,26,27,28,29,30,18,15], nature:[0,1,3,4,5,8,9,12,16,19], places:[2,6,7,10,11,13,14,17,20]};
  const DEFAULT={18:25,20:25,7:25,21:25,23:50,27:50,10:50,5:50,17:50,24:200,26:200,28:200,1:200,13:200,14:200,29:300,30:300,2:300,11:300,16:300,3:500,9:500,19:500,4:1000,6:1000,15:500};
  // The shop sells real photographs. Drawn pictures from earlier versions stay only for puzzles already begun.
  const EVERY=RP.PHOTOS.map(p=>({id:'f-'+(p.key||p.file), art:'f-'+p.file, file:p.file, theme:p.theme, n:p.n, name:p})), PHOTO=EVERY.filter(p=>!p.name.off&&!p.name.corner), MAMA=EVERY.filter(p=>p.name.corner), THEMES=[...new Set(PHOTO.map(p=>p.theme))];
  const OLD=EVERY.filter(p=>p.name.off).concat(Object.entries(DRAWN).flatMap(([theme,list])=>list.map(art=>({id:'p'+art, art, theme, n:DEFAULT[art]||100})))), CATALOG=[...PHOTO,...MAMA,...OLD], OWN={id:'own',theme:'own'};

  const pref={ get(k,d){ try{ const v=localStorage.getItem('rp-'+k); return v===null?d:JSON.parse(v); }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem('rp-'+k,JSON.stringify(v)); }catch(e){} } };
  let owned=pref.get('owned',[]), big=pref.get('big',true), cut=pref.get('cut','classic'), mode=pref.get('mode','free'), look=pref.get('look2','light'), size=pref.get('text',1.2);
  let game=null, timer=0, last=0, saveT=0, downloads=null, filter='', ownImage=null, saves={};
  const RAIL='kava griva sopek jagoda koca katamaran jelen listi peka mavrica konjicek muckolesa pomol psa travnik papiga spanjel obala veverica buca kuza zahod slon vrh marjetice lev kanalcek mucek zora mroza jagode turkiz islandija medved balon macek fjord konji cvet leopard dolina javor antilopa gorskapot zelva slap tiger grici cesnja lisica borovnice mops bori tukan jezero tjulenj gore'.split(' ');
  let more=false;
  let item=null, choose=25, seed=1, renew=false; // the open product window

  // Inside mama's and mami's corner every extra is unlocked and free; elsewhere the RX shop decides.
  const inside=()=>!$('corner').classList.contains('hidden')||!!game?.item?.name?.corner&&(!$('game').classList.contains('hidden')||!$('studio').classList.contains('hidden'));
  let ground=pref.get('ground',pref.get('cornerRose',false)?'rose':'auto'), wasIn=false;
  const velvet=()=>inside()||RP.rx.has('zametna_miza');
  // The surface under the pieces: chosen by the player, or the one on which this picture's pieces show best.
  const table=()=>ground==='rose'?(velvet()?'rose':game?.auto||'cream'):ground!=='auto'?ground:!inside()&&RP.rx.on('zametna_miza')?'rose':game?.auto||'cream';
  /* ---------- helpers ---------- */
  const fmt=s=>{ s=Math.floor(s); const h=s/3600|0; return (h?h+':':'')+String(s/60%60|0).padStart(h?2:1,'0')+':'+String(s%60).padStart(2,'0'); };
  const el=(tag,cls,text)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(text!==undefined) e.textContent=text; return e; };
  const finished=sv=>sv.groups.length===1&&(sv.mode!=='board'||sv.groups[0].locked);
  const percent=sv=>{ const total=sv.groups.reduce((a,g)=>a+g.ids.length,0); return Math.round(sv.mode==='board'?sv.groups.reduce((a,g)=>a+(g.locked?g.ids.length:0),0)/total*100:(total-sv.groups.length)/(total-1)*100); };
  const aspect=it=>it.id==='own'&&ownImage?ownImage.width/ownImage.height:it.name?.a||4/3;
  const count=(n,it)=>{ const g=RP.pieces.grid(n,aspect(it||{})); return g.cols*g.rows; };
  const title=it=>it.name?it.name[RP.i18n.lang]:t(it.id==='own'?'ownBox':'art'+it.art);
  let toastT=0;
  function toast(text,ms){ $('toast').textContent=text; $('toast').classList.add('on'); clearTimeout(toastT); toastT=setTimeout(()=>$('toast').classList.remove('on'),ms||2600); }
  let land=null, where='home', from='home'; // where = the page a puzzle was opened from
  function show(id){ for(const s of ['home','corner','start','game','play','studio']) $(s)?.classList.toggle('hidden',s!==id); if(id==='corner'||id==='start'||id==='home') where=id; if(inside()!==wasIn){ wasIn=!wasIn; settings(); } if(id==='game') B.resize(); land?.[id==='home'?'start':'stop'](); }
  // Grow from the tapped picture into the next page where the browser can do it.
  function go(from,to,change){
    if(RP.calm||!document.startViewTransition||!from) return change();
    from.style.viewTransitionName='pic'; const v=document.startViewTransition(()=>{ from.style.viewTransitionName=''; change(); const e=to?.(); if(e) e.style.viewTransitionName='pic'; });
    const end=()=>{ const e=to?.(); if(e) e.style.viewTransitionName=''; }; v.finished.then(end,end); v.ready.catch(()=>{});
  }
  function picks(box, values, selected, fill, pick, allowed){
    const e=$(box); e.textContent='';
    for(const v of values){ const b=el('button'); b.type='button'; b.disabled=allowed?!allowed(v):false; b.setAttribute('aria-pressed',v===selected); const c=fill(v,b); if(typeof c==='string') b.append(c); b.onclick=()=>{ pick(v); e.children[values.indexOf(v)]?.focus({preventScroll:true}); }; e.append(b); }
  }

  /* ---------- pictures on boxes ---------- */
  const cover=(g,i,file)=>{ const fy=RP.PHOTOS.find(p=>p.file===file)?.fy??.4; const {width:w,height:h}=g.canvas, z=Math.max(w/i.width,h/i.height), sw=w/z, sh=h/z; g.drawImage(i,(i.width-sw)/2,(i.height-sh)*fy,sw,sh,0,0,w,h); };
  const thumbs={};
  function thumb(it){
    const c=el('canvas'); c.width=it.file?640:480; c.height=c.width*.75; const g=c.getContext('2d');
    if(it.id==='own'){
      if(ownImage){ const k=Math.max(480/ownImage.width,360/ownImage.height); g.drawImage(ownImage,(480-ownImage.width*k)/2,(360-ownImage.height*k)/2,ownImage.width*k,ownImage.height*k); }
      else { g.fillStyle='#ffe2c4'; g.fillRect(0,0,480,360); g.translate(240,180); g.scale(3.6,3.6); g.translate(-34,-34); g.fillStyle='#e59a5c'; g.fill(RP.pieces.sample('classic',68)); }
    } else if(thumbs[it.art]) cover(g,thumbs[it.art],it.file); else c.dataset.art=it.art;
    return c;
  }
  const loadImg=src=>new Promise((ok,no)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=no; i.src=src; });
  const thumbOf=async i=>thumbs[i]=thumbs[i]||(typeof i==='string'?await loadImg(await RP.url(i.slice(2)+'-s')):RP.demos.make(i,480));
  // A picture is fetched and drawn only when its box comes near the screen, a few at a time.
  const nears=new Map(), wants=[]; let painting=0;
  function near(root){ if(!nears.has(root)) nears.set(root,new IntersectionObserver((list,o)=>{ for(const e of list) if(e.isIntersecting){ o.unobserve(e.target); wants.push(e.target); } nextThumb(); },{root,rootMargin:'500px 300px'})); return nears.get(root); }
  async function nextThumb(){
    if(painting>=4||!wants.length) return; const c=wants.shift(); if(!c.isConnected) return nextThumb(); painting++; nextThumb();
    const k=c.dataset.art; try{ cover(c.getContext('2d'),await thumbOf(k.startsWith('f-')?k:+k),k.slice(2)); }catch(e){} painting--; setTimeout(nextThumb,0);
  }
  function paintThumbs(){ for(const c of document.querySelectorAll('canvas[data-art]:not([data-w])')){ c.dataset.w=1; const r=c.closest('#home,#start'); if(r) near(r).observe(c); else { wants.unshift(c); nextThumb(); } } }
  // The full picture is fetched when its box is opened; only the latest one is kept in memory.
  let full={id:'',job:null};
  function fetchFull(it){
    if(!it.file) return Promise.resolve(it.id==='own'?ownImage:null); if(full.id===it.id) return full.job;
    const job=(async()=>{
      const src=await RP.url(it.file); let bmp; try{ const r=await fetch(src); if(!r.ok) throw 0; bmp=await createImageBitmap(await r.blob()); }catch(e){ bmp=await loadImg(src); }
      const w=Math.min(RP.HD,bmp.width), c=el('canvas'); c.width=w; c.height=Math.round(w*bmp.height/bmp.width); const g=c.getContext('2d'); g.imageSmoothingQuality='high'; g.drawImage(bmp,0,0,c.width,c.height); bmp.close?.(); return c; })();
    full={id:it.id,job}; job.catch(()=>{ if(full.job===job) full={id:'',job:null}; }); return job;
  }
  function boxArt(it, tagName, n){
    const sv=saves[it.id], e=el(tagName||'div','pbox'), bar=el('span','t'), num=sv&&!n?sv.count:count(n||it.n||100,it);
    e.dataset.box=it.theme; bar.append(el('b','',title(it)),el('i','',num)); e.append(thumb(it),bar);
    e.setAttribute('aria-label',`${title(it)}, ${num} ${t('pcs')}`);
    if(sv&&!n){ const tag=el('span','tag'); if(finished(sv)) tag.innerHTML=I.svg('check'); else tag.textContent=percent(sv)+' %'; e.append(tag); }
    if(tagName==='button'){ e.type='button'; e.dataset.id=it.id; e.onclick=()=>go(e.querySelector('canvas'),()=>$('pPic'),()=>openProduct(it)); }
    return e;
  }

  /* ---------- shop ---------- */
  function hero(){
    const open=lastOpen();
    const it=open||PHOTO[Math.floor(Date.now()/864e5)%PHOTO.length], h=$('hero'); h.textContent='';
    const say=el('div','say'), art=el('div','art'), go=el('button','btn primary big'); go.type='button';
    say.append(el('h1','',open?t('heroCont'):`${t('heroNew')}: ${title(it)}`));
    if(open){ const p=percent(saves[it.id]), m=el('div','meter'), i=el('i'); i.style.width=p+'%'; m.append(i); say.append(el('p','',`${title(it)}: ${t('progress',{p}).toLowerCase()}`),m); go.append(t('cont')); I.set(go,'play'); go.onclick=()=>resume(it); }
    else { say.append(el('p','',t('s'+it.n))); go.append(t('heroOpen')); I.set(go,'box'); go.onclick=()=>openProduct(it); }
    say.append(go); const b=boxArt(it,'button'); delete b.dataset.id; b.classList.add('box3d'); art.append(b); h.append(say,art);
  }
  const lastOpen=()=>[...CATALOG,OWN].filter(i=>saves[i.id]&&!finished(saves[i.id])&&!i.name?.corner&&(i.id!=='own'||ownImage)).sort((a,b)=>(saves[b.id].at||0)-(saves[a.id].at||0))[0];
  function shop(){
    hero(); RP.play.refresh();
    picks('filters',['',...THEMES,'own'],filter,v=>v?t('t_'+v):t('all'),v=>{ filter=v; shop(); });
    const box=$('shelves'); box.textContent='';
    for(const id of [...THEMES,'old']) if(!filter||filter===id){
      const items=id==='old'?OLD.filter(i=>saves[i.id]):PHOTO.filter(i=>i.theme===id); if(!items.length) continue;
      const sec=el('section','shelf'), row=el('div','row'); sec.append(el('h2','',t('t_'+id)),row);
      for(const it of items){ const s=el('div','slot'); s.append(boxArt(it,'button')); row.append(s); }
      box.append(sec);
    }
    if(E.canShareCustom()&&(!filter||filter==='own')){
      const sec=el('section','shelf'), row=el('div','ownrow'), side=el('div'); sec.append(el('h2','',t('t_own')),row); row.style.marginTop='18px';
      const b=el('button','btn'); b.append(t(ownImage?'changePhoto':'choosePhoto')); I.set(b,'camera'); b.style.marginTop='14px'; b.onclick=()=>$('file').click();
      side.append(el('p','',t('ownText')),b); row.append(boxArt(OWN,'button'),side); box.append(sec);
    }
    rail(); RP.corner?.draw(); paintThumbs();
  }
  // Pictures on the first page: a wall of photographs with a few large ones, and the player's album.
  let gf='';
  const stateOf=it=>{ const sv=saves[it.id]; return RP.album.best(it.id)||sv&&finished(sv)?'done':sv?'open':''; };
  function rail(){
    const box=$('mosaic'); if(!box) return; box.textContent=''; $('railAll').querySelector('span').textContent=t('railAll');
    picks('gfilters',['',...THEMES,'open','done'],gf,v=>v===''?t('all0'):v==='open'||v==='done'?t('f_'+v):t('t_'+v),v=>{ gf=v; rail(); paintThumbs(); });
    const list=[...PHOTO].sort((a,b)=>RAIL.indexOf(a.file)-RAIL.indexOf(b.file)).filter(it=>!gf||(gf==='open'||gf==='done'?(gf==='open'?!!saves[it.id]&&!finished(saves[it.id]):stateOf(it)==='done'):it.theme===gf));
    // The first page shows the warmest pictures; one large button opens the rest.
    const rest=!gf&&!more?list.length-29:0; if(rest>0) list.length=29; if(!gf) list.push(OWN); $('moreBox').textContent='';
    if(rest>0){ const b=el('button','btn big'); b.type='button'; b.append(el('span','',t('morePics',{n:rest}))); I.set(b,'down'); b.onclick=()=>{ const y=$('home').scrollTop; more=true; rail(); paintThumbs(); $('home').scrollTop=y; }; $('moreBox').append(b); }
    list.forEach((it,i)=>{ const b=el('button','shot'), sv=saves[it.id], own=it===OWN; b.type='button'; if(!gf&&[0,5,11,16,21,25,32,37,43,49].includes(i)) b.classList.add('bigshot'); b.append(thumb(it),el('b','',own?t('ownTile'):title(it)));
      if(sv&&!finished(sv)&&(!own||ownImage)){ b.append(el('span','tag',percent(sv)+' %')); } else if(!own&&stateOf(it)==='done'){ const g=el('span','tag'); g.innerHTML=I.svg('check'); b.append(g); }
      b.onclick=()=>go(b.querySelector('canvas'),()=>$('pPic'),()=>openProduct(it)); box.append(b); });
    if(!list.length) box.append(el('p','none',t('f_none'))); album();
  }
  function rxCard(){ const c=$('rxCard'); if(!c) return; c.textContent=''; const b=el('button','btn'); b.append(el('span','',t('rxGo'))); I.set(b,'wand'); b.onclick=()=>RP.rx.open(); c.append(el('h3','',t('rxH')),el('p','',t('rxP')),el('b','mrx',RP.rx.mrx().toLocaleString(RP.i18n.lang)+' mRX'),b); }
  function album(){ rxCard();
    const all=RP.album.all(), mine=PHOTO.concat(OLD).filter(it=>all[it.id]), acts=Math.max(RP.activity.total('puzzle','seconds'),Object.values(saves).reduce((a,s)=>a+(s.elapsed||0),0)), pics=$('albPics'), st=$('albStats'); let pieces=0;
    for(const it of mine) for(const n in all[it.id]) pieces+=n*all[it.id][n].times; for(const id in saves) if(!finished(saves[id])) pieces+=Math.round(percent(saves[id])/100*saves[id].count);
    st.textContent=''; for(const [big,small] of [[t('albN',{a:mine.filter(i=>PHOTO.includes(i)).length,b:PHOTO.length}),''],[pieces.toLocaleString(RP.i18n.lang),t('albPcs')],[acts>=3600?Math.floor(acts/3600)+' h '+Math.floor(acts/60%60)+' min':acts&&acts<60?Math.ceil(acts)+' s':Math.floor(acts/60)+' min',t('albTime')]]){ const d=el('div'); d.append(el('b','',big)); if(small) d.append(el('span','',small)); st.append(d); }
    pics.textContent=''; for(const it of mine.sort((a,b)=>last_(all[b.id])-last_(all[a.id]))){ const [n,r]=RP.album.best(it.id), b=el('button','framed'); b.type='button'; b.append(thumb(it),el('b','',title(it)),el('small','',`${n} ${t('pcs')}, ${t('bestT',{t:fmt(r.best)})}`)); b.onclick=()=>openProduct(it); pics.append(b); }
    if(!mine.length){ const e=el('div','ghostframe'); e.append(el('p','',t('albEmpty'))); pics.append(e); }
    const u=RP.cloud.user(), c=$('signCard'); c.textContent=''; const g=el('span','bigG'); g.innerHTML=u?I.svg('check'):RP.cloud.G; c.append(g,el('h3','',t(u?'signedH':'signH')),el('p','',u?t('signedP',{name:u.user_metadata?.full_name||u.email||''}):t('signP')));
    if(!u){ const b=el('button','btn gbtn'); b.innerHTML=RP.cloud.G; b.append(el('span','',t('signIn'))); b.onclick=RP.cloud.signIn; c.append(b); }
  }
  const last_=x=>Math.max(...Object.values(x).map(r=>r.at));
  // Bring in puzzles saved on another device; the newer copy of each wins.
  async function merge(){ const o=RP.album.saved(); let any=false; for(const id in o) if(!(saves[id]?.at>=o[id].at)&&game?.item.id!==id){ saves[id]=o[id]; any=true; await RP.storage.set('state:'+id,o[id]); } if(any||!game) shop(); }
  async function loadSaves(){
    const ids=[...CATALOG.map(i=>i.id),'own'], got=await Promise.all(ids.map(id=>RP.storage.get('state:'+id)));
    ids.forEach((id,i)=>{ if(got[i]) saves[id]=got[i]; });
    const im=await RP.storage.get('image:own');
    if(im){ const bmp=await createImageBitmap(im), c=el('canvas'); c.width=bmp.width; c.height=bmp.height; c.getContext('2d').drawImage(bmp,0,0); ownImage=c; }
    // Puzzles solved before the album existed get their frame too.
    const alb=RP.album.all(); for(const it of CATALOG){ const s=saves[it.id]; if(s&&finished(s)&&!alb[it.id]) RP.album.done(it.id,s.count,s.elapsed); else if(s&&!finished(s)&&RP.storage.ok) RP.album.keep(it.id,s); }
    await merge(); shop();
  }

  /* ---------- product window ---------- */
  let previewSrc=null, previewId='';
  function preview(cuts){
    const c=$('pPic'), a=aspect(item); c.width=960; c.height=Math.round(960/a); const g=c.getContext('2d');
    if(item.id==='own'){ if(!ownImage){ g.drawImage(thumb(item),0,0,c.width,c.height); return; } previewSrc=ownImage; }
    else if(previewId!==item.id){
      if(item.file){ const it=item; previewSrc=thumbs[it.art]||null; const again=()=>{ if(item===it&&$('product').open) drawProduct(); }; if(!previewSrc) thumbOf(it.art).then(i=>{ if(item===it&&previewId!==it.id){ previewSrc=i; previewId=''; } again(); },()=>{});
        fetchFull(it).then(i=>{ if(item!==it) return; const p=el('canvas'); p.width=960; p.height=Math.round(960/aspect(it)); const q=p.getContext('2d'); q.imageSmoothingQuality='high'; q.drawImage(i,0,0,p.width,p.height); previewSrc=p; previewId=it.id; again(); },()=>{}); }
      else previewSrc=RP.demos.make(item.art,960);
    }
    if(!item.file) previewId=item.id; if(!previewSrc) return; g.drawImage(previewSrc,0,0,c.width,c.height);
    if(cuts) RP.pieces.drawCuts(g,c.width,c.height,choose,seed,cut);
  }
  function openProduct(it){
    item=it; renew=false; seed=(Math.random()*1e9)|0; choose=saves[it.id]?.n||it.n||100;
    drawProduct(); if(!$('product').open) $('product').showModal(); $('product').querySelector('.scroll').scrollTop=0;
  }
  function drawProduct(){
    const sv=saves[item.id], own=item.id==='own', empty=own&&!ownImage, keep=sv&&!empty&&!renew, mum=!!item.name?.corner, have=own||mum||owned.includes(item.id);
    $('modePick').classList.toggle('hidden',mum); $('modePick').previousElementSibling.classList.toggle('hidden',mum);
    $('product').dataset.box=item.theme; $('pTitle').textContent=title(item);
    $('pSaved').classList.toggle('hidden',!keep); $('pOptions').classList.toggle('hidden',!!(keep||empty));
    if(keep){ const p=percent(sv); $('pSaved').querySelector('i').style.width=p+'%'; $('pMeta').textContent=`${finished(sv)?t('done'):t('progress',{p})}. ${sv.count} ${t('pcs')}, ${t(sv.cut||'classic').toLowerCase()}, ${t('m_'+(sv.mode||'free')).toLowerCase()}, ${fmt(sv.elapsed)}.`; }
    const os=$('ownPick'); os.textContent='';
    if(own){ if(empty) os.append(el('p','hint',t('ownText'))); else if(!keep){ const b=el('button','btn'); b.append(t('changePhoto')); I.set(b,'camera'); b.style.marginTop='14px'; b.onclick=()=>$('file').click(); os.append(b); } }
    picks('sizePick',SIZES,choose,n=>String(count(n,item)),v=>{ choose=v; drawProduct(); },E.canPlaySize); $('sizeHint').textContent=t('s'+choose);
    picks('cutPick',CUTS,cut,(v,b)=>{ const c=el('canvas'); c.width=c.height=104; const g=c.getContext('2d'); g.translate(24,24); g.fillStyle=getComputedStyle(document.body).getPropertyValue(v===cut?'--on-pick':'--go'); g.fill(RP.pieces.sample(v,56)); b.append(c); return t(v); },v=>{ pref.set('cut',cut=v); drawProduct(); });
    picks('modePick',MODES,mode,(v,b)=>{ const s=el('span'); s.append(el('b','',t('m_'+v)),el('small','',t('h_'+v))); b.append(s); I.set(b,v); },v=>{ pref.set('mode',mode=v); drawProduct(); });
    $('bigSw').checked=big;
    $('pMain').querySelector('span').textContent=keep?t(finished(sv)?'toStudio':'cont'):t(empty?'choosePhoto':renew?'startNew':have?'open':'buy');
    I.set($('pMain'),keep?(finished(sv)?'frame':'play'):empty?'camera':'box');
    $('price').classList.toggle('hidden',have||!!keep); $('pMain').disabled=!E.canPlaySize(choose);
    $('pWarn').textContent=renew?t('warn'):''; $('pAgain').classList.toggle('hidden',!sv||empty); $('pAgain').textContent=t(renew?'keep':'again');
    preview(!keep&&!empty);
  }
  $('bigSw').onchange=e=>pref.set('big',big=e.target.checked);
  $('pAgain').onclick=()=>{ renew=!renew; choose=saves[item.id].n; drawProduct(); $('product').querySelector('.scroll').scrollTop=0; };
  $('pMain').onclick=()=>{
    if(item.id==='own'&&!ownImage) return $('file').click();
    if(saves[item.id]&&!renew) return resume(item);
    if(item.id!=='own'&&!owned.includes(item.id)){ owned.push(item.id); pref.set('owned',owned); A.chime(); }
    unwrap(item);
  };
  async function useFile(file){
    if(!file) return;
    try{
      if(!/^image\/(jpeg|png|webp)$/.test(file.type)) throw 0;
      const bmp=await createImageBitmap(file,{imageOrientation:'from-image'});
      // Keep the photo's own shape, limited to a sensible range.
      const a=Math.min(16/9,Math.max(3/4,bmp.width/bmp.height)); let w=bmp.width, h=w/a; if(h>bmp.height){ h=bmp.height; w=h*a; }
      const k=Math.min(1,RP.HD/Math.max(w,h)), c=el('canvas'); c.width=Math.round(w*k); c.height=Math.round(h*k);
      c.getContext('2d').drawImage(bmp,(bmp.width-w)/2,(bmp.height-h)/2,w,h,0,0,c.width,c.height);
      ownImage=c; delete saves.own; await RP.storage.set('state:own',null);
      RP.storage.set('image:own', await new Promise(r=>c.toBlob(r,'image/jpeg',.93)));
      shop(); openProduct(OWN);
    }catch(err){ $('product').close(); toast(t('badFile'),4500); }
  }
  $('file').onchange=e=>{ const f=e.target.files[0]; e.target.value=''; useFile(f); };
  addEventListener('dragover',e=>e.preventDefault());
  addEventListener('drop',e=>{ e.preventDefault(); if(!$('start').classList.contains('hidden')&&$('unbox').classList.contains('hidden')) useFile(e.dataTransfer.files[0]); });

  /* ---------- unboxing and play ---------- */
  let opening=false;
  // Waits for the photograph, with a message only when it takes a while.
  async function ready(it){
    if(opening) return undefined; opening=true; const slow=setTimeout(()=>toast(t('loadingPic'),8000),350);
    try{ const i=await fetchFull(it)||RP.demos.make(it.art,RP.HD); clearTimeout(slow); $('toast').classList.remove('on'); return i; }
    catch(e){ clearTimeout(slow); toast(t('noPic'),4500); return undefined; } finally{ opening=false; }
  }
  async function unwrap(it){
    const want={n:choose, cut, mode:it.name?.corner?'board':mode, seed}, image=await ready(it); if(!image) return;
    $('product').close();
    const opt=want, lid=boxArt(it,'div',opt.n); paintThumbs();
    RP.unbox.start(lid, ()=>RP.pieces.build(image,opt.n,opt.seed,opt.cut), puzzle=>{
      begin(it,puzzle,opt,null,0); A.rattle(2.2);
      B.pour(()=>{ if(big) B.setBig(true,!RP.calm); save(); tip(); });
    });
    paintThumbs(); // the lid is on the page only now
  }
  async function resume(it){
    const image=await ready(it); if(!image) return;
    if($('product').open) $('product').close();
    const sv=saves[it.id], opt={n:sv.n, cut:sv.cut||'classic', mode:sv.mode||'free', seed:sv.seed};
    const puzzle=RP.pieces.build(image,opt.n,opt.seed,opt.cut);
    // Positions are in picture pixels; older saves used a 2400 px wide picture.
    const k=puzzle.W/(sv.W||(it.id==='own'?puzzle.W:2400));
    const old=await RP.storage.get('undo:'+it.id).catch(()=>null);
    begin(it, puzzle, opt, sv.groups.map(g=>({...g, x:g.x*k, y:g.y*k})), sv.elapsed);
    // What was already rewarded stays rewarded, also after steps back.
    game.paid=Math.max(game.paid,sv.paid||0); game.fin=!!sv.fin||B.complete(); if(old&&old.seed===sv.seed&&old.at===sv.at) B.setPast(old.list,k);
    if(B.complete()) openStudio(); else { if(!B.look(sv.spot)&&big) B.setBig(true); tip(); }
  }
  function begin(it,puzzle,opt,groups,elapsed){
    from=where; const image=puzzle.image, phone=innerWidth<=560;
    game={item:it,image,...opt,elapsed,W:puzzle.W,count:puzzle.pieces.length,cheer:0, auto:B.bestTable(image,look==='night')};
    B.opts.edges=false; B.opts.ghost=pref.get('ghost',true); B.opts.big=big; B.opts.table=table(); B.opts.inset=phone?{t:72,r:8,b:152,l:8}:{t:84,r:80,b:104,l:20};
    ['edges','peek'].forEach(i=>press(i,false)); press('ghost',B.opts.ghost); press('big',big);
    $('thumbBox').className='hidden'; $('toStudio').classList.add('hidden'); $('gTitle').textContent=title(it);
    const th=$('thumb'); th.width=900; th.height=Math.round(900*image.height/image.width); th.getContext('2d').drawImage(image,0,0,th.width,th.height);
    show('game'); B.load(puzzle,groups,opt.mode); game.cheer=game.paid=B.progress(); steps();
    if(B.complete()) $('toStudio').classList.remove('hidden');
    if(!groups) RP.activity.add('puzzle','started'); loupe(false);
    clearInterval(timer); last=Date.now(); let ticks=0;
    timer=setInterval(()=>{ const now=Date.now(); if(!document.hidden&&!$('game').classList.contains('hidden')&&!B.complete()){ game.elapsed+=(now-last)/1000; if(++ticks%20===0) RP.activity.add('puzzle','seconds',10); if((game.elapsed|0)%10===0&&!saveT) save(); } last=now; stats(); },500);
    stats();
  }
  // Big arrows appear only on the sides where more pieces wait beyond the screen.
  function sides(){ if(game&&!$('game').classList.contains('hidden')) B.beyond().forEach((on,i)=>$(['goL','goU','goR','goD'][i]).classList.toggle('on',on)); }
  function stats(){ sides(); if(!game) return; const p=Math.round(B.progress()*100); $('gTime').textContent=fmt(game.elapsed); $('gPct').textContent=p+' %'; $('gMeter').firstElementChild.style.width=p+'%'; $('gMeter').setAttribute('aria-valuenow',p); }
  function tip(){ // Each way of playing explains itself once.
    if(!RP.storage.ok) return toast(t('noStore'),5000);
    const seen=pref.get('tips',[]); if(seen.includes(game.mode)) return;
    pref.set('tips',[...seen,game.mode]); toast(t({free:'tipFree',board:'tipBoard',rotate:'tipRotate'}[game.mode]),6000);
  }
  function cheer(){ const p=B.progress(), was=game.cheer; game.cheer=p; if(p<1&&was<.5&&p>=.5) toast(t('half')); else if(p<1&&was<.9&&p>=.9) toast(t('almost')); }
  function save(){
    clearTimeout(saveT); saveT=0; if(!game) return;
    const sv={n:game.n, seed:game.seed, cut:game.cut, mode:game.mode, W:game.W, elapsed:game.elapsed, count:game.count, at:Date.now(), spot:B.spot(), paid:game.paid, fin:!!game.fin, groups:B.state()};
    saves[game.item.id]=sv; RP.storage.set('state:'+game.item.id, sv); RP.storage.set('undo:'+game.item.id,{seed:sv.seed,at:sv.at,list:B.past()}); RP.album.keep(game.item.id, sv);
  }
  const queueSave=()=>{ clearTimeout(saveT); saveT=setTimeout(save,250); };
  function home(){ save(); clearInterval(timer); B.stop(); const done=B.complete(); const page=from; game=null; RP.album.flush(); if(page==='home') RP.play.home(); show(page); shop(); if(page!=='home') $(page).scrollTop=0; if(!done&&RP.storage.ok) toast(t('savedAuto')); }

  const press=(id,on)=>$(id).setAttribute('aria-pressed',on);
  $('back').onclick=home;
  $('ghost').onclick=()=>{ press('ghost',B.opts.ghost=!B.opts.ghost); pref.set('ghost',B.opts.ghost); B.invalidate(); };
  $('edges').onclick=()=>{ press('edges',B.opts.edges=!B.opts.edges); B.invalidate(); toast(t(B.opts.edges?'edgesOn':'edgesOff')); };
  $('big').onclick=()=>{ pref.set('big',big=!big); press('big',big); B.setBig(big,!RP.calm); };
  $('peek').onclick=()=>{ const off=$('thumbBox').classList.toggle('hidden'); $('thumbBox').classList.remove('large'); press('peek',!off); };
  $('thumbBox').onclick=()=>$('thumbBox').classList.toggle('large');
  $('tidy').onclick=()=>{ B.tidy(); press('big',false); };
  $('zin').onclick=()=>B.zoomBy(1.25); $('zout').onclick=()=>B.zoomBy(.8); $('zfit').onclick=()=>B.show(); $('zleft').onclick=()=>B.nudge(-1); $('zright').onclick=()=>B.nudge(1);

  function loupe(on){ B.opts.loupe=on; press('loupe',on); $('board').style.cursor=on?'none':''; B.invalidate(); if(on) loupeTip(); }
  function loupeTip(){ const seen=pref.get('tips',[]); if(seen.includes('loupe')) return; pref.set('tips',[...seen,'loupe']); toast(t(matchMedia('(hover:none)').matches?'loupeTouch':'loupeMouse'),4000); }
  $('loupe').onclick=()=>loupe(!B.opts.loupe);
  $('toHome').onclick=()=>{ RP.play.home(); show('home'); };

  B.init($('board'));
  B.hooks.grab=()=>A.pick();
  B.hooks.turn=()=>A.turn();
  B.hooks.change=()=>{ const p=B.progress(); if(game&&p>game.paid){ if(!helping){ const n=RP.rx.earn(Math.round((p-game.paid)*game.count)*10); game.won=(game.won||0)+n; } game.paid=p; } queueSave(); stats(); cheer(); };
  B.hooks.snap=n=>{ A.snap(n>=8); try{ if(navigator.userActivation?.hasBeenActive) navigator.vibrate?.(18); }catch(e){} };
  B.hooks.done=()=>{ A.chime(); const first=!game.fin; game.fin=true; if(first) RP.activity.add('puzzle','solved'); if(first&&game.item.id!=='own') RP.album.done(game.item.id,game.count,game.elapsed); save(); RP.album.flush(); RP.cloud.progress(); if(first&&!inside()){ game.won=(game.won||0)+RP.rx.earn(game.count*2); if(game.count>=960) RP.rx.big('tisoc_koscev'); } $('toStudio').classList.remove('hidden'); setTimeout(()=>{ if(game&&B.complete()&&!$('game').classList.contains('hidden')) openStudio(); },900); };
  // One step back, always. Pieces placed by the helper were not rewarded, so taking them back restores the count too.
  function steps(){ $('undo').disabled=!B.steps(); }
  B.hooks.past=steps;
  function back(){ const s=B.undo(); if(!s) return; if(s.note!==null){ const o=typeof s.note==='object'?s.note:{paid:s.note,back:0}; game.paid=o.paid; if(o.back) pref.set('helper',store+=o.back); } $('toStudio').classList.add('hidden'); A.pick?.(); save(); }
  $('undo').onclick=back;
  addEventListener('keydown',e=>{ if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&e.key.toLowerCase()==='z'&&game&&!$('game').classList.contains('hidden')&&!document.querySelector('dialog[open]')){ e.preventDefault(); back(); } });
  addEventListener('pagehide',()=>{ if(saveT) save(); });
  document.addEventListener('visibilitychange',()=>{ if(document.hidden&&saveT) save(); });

  /* ---------- settings ---------- */
  Object.assign(A.st,{music:pref.get('music',true), sfx:pref.get('sfx',true), mood:pref.get('mood','pad'), vol:pref.get('vol',.45)});
  const GR={auto:'linear-gradient(90deg,#ead9bf 25%,#a9c6d6 25% 50%,#5b8a7f 50% 75%,#2c3b57 75%)', cream:'#ead9bf', sky:'#a9c6d6', light:'#5b8a7f', navy:'#2c3b57', wood:'#a86f41', rose:'#8e3b56'};
  const SW={light:'linear-gradient(90deg,#ffd7bd 50%,#5b8a7f 50%)', wood:'linear-gradient(90deg,#8a5532 50%,#c98544 50%)', night:'linear-gradient(90deg,#4b2743 50%,#ffb454 50%)'};
  function settings(){
    document.body.dataset.theme=look; document.documentElement.style.setProperty('--fs',size); B.opts.table=table(); B.opts.gold=inside()||RP.rx.on('zlat_prah'); document.body.classList.toggle('royal',RP.rx.on('zlat_okvir')); if(game) B.invalidate();
    $('music').checked=A.st.music; $('sfx').checked=A.st.sfx; $('vol').value=A.st.vol*100;
    all('.js-music').forEach(b=>{ I.set(b,A.st.music?'sound':'mute'); b.setAttribute('aria-pressed',A.st.music); });
    picks('moods',MOODS,A.st.mood,t,v=>{ pref.set('mood',A.st.mood=v); setMusic(true); });
    picks('looks',LOOKS,look,(v,b)=>{ const s=el('span','sw'); s.style.background=SW[v]; b.append(s); return t(v); },v=>{ pref.set('look2',look=v); if(game) game.auto=B.bestTable(game.image,look==='night'); settings(); });
    picks('grounds',['auto','cream','sky','light','navy','wood',...(velvet()?['rose']:[])],ground,(v,b)=>{ const s=el('span','sw'); s.style.background=GR[v]; b.append(s); return t('g_'+v); },v=>{ pref.set('ground',ground=v); settings(); });
    picks('sizes',[1,1.2,1.4],size,(v,b)=>{ const s=el('span','aa','A'); s.style.fontSize=22*v**1.6+'px'; b.append(s); return t('ts'+([1,1.2,1.4].indexOf(v)+1)); },v=>{ pref.set('text',size=v); settings(); });
    picks('langs',['sl','en'],RP.i18n.lang,v=>v==='sl'?'Slovenščina':'English',v=>{ RP.i18n.set(v); refresh(); });
  }
  function setMusic(on){ A.st.music=on; pref.set('music',on); A.start(); settings(); }
  all('.js-music').forEach(b=>b.onclick=()=>setMusic(!A.st.music));
  all('.js-settings').forEach(b=>b.onclick=()=>{ settings(); $('settings').showModal(); });
  $('music').onchange=e=>setMusic(e.target.checked);
  $('vol').oninput=e=>{ A.setVolume(e.target.value/100); pref.set('vol',A.st.vol); };
  $('sfx').onchange=e=>pref.set('sfx',A.st.sfx=e.target.checked);
  all('dialog').forEach(d=>{ d.querySelector('.close').onclick=()=>d.close(); d.addEventListener('pointerdown',e=>{ if(e.target!==d) return; const r=d.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) d.close(); }); });
  // Browsers only allow sound after the first tap.
  addEventListener('click',e=>{ if(A.st.music&&!e.target.closest('.js-music')) A.start(); },{once:true,capture:true});
  addEventListener('click',e=>{ if(e.target.closest('button')&&!e.target.closest('#bigbox,#panel')) A.tap(); });

  /* ---------- studio ---------- */
  const render=()=>S.render($('framed'),game.image);
  function studioControls(){
    picks('frames',S.FRAMES,S.st.frame,(v,b)=>{ b.append(S.swatch(v)); return t(v); },v=>{ if(v==='royal'&&!inside()&&!RP.rx.has('zlat_okvir')) return RP.rx.open('zlat_okvir'); S.st.frame=v; studioControls(); render(); },E.canUseFrame);
    picks('mats',S.MATS,S.st.mat,(v,b)=>{ b.style.background=v; b.setAttribute('aria-label',`${t('mat')} ${S.MATS.indexOf(v)+1}`); },v=>{ S.st.mat=v; studioControls(); render(); });
  }
  function openStudio(){ $('result').textContent=t('result',{n:game.count,t:fmt(game.elapsed)})+(game.won?' '+t('rxEarn',{n:game.won}):''); show('studio'); studioControls(); render(); }
  $('toStudio').onclick=openStudio;
  $('matw').oninput=e=>{ S.st.width=+e.target.value; render(); };
  $('caption').oninput=e=>{ S.st.caption=e.target.value; render(); };
  $('date').oninput=e=>{ S.st.date=e.target.value; render(); };
  $('sBack').onclick=()=>{ show('game'); $('toStudio').classList.remove('hidden'); B.fit(); };
  $('sNew').onclick=home;
  // Inside a claude.ai artifact the file is offered through the downloads capability.
  if(window.claude?.use) window.claude.use('downloads').then(d=>downloads=d,()=>{});
  $('save').onclick=()=>{ $('save').disabled=true; $('framed').toBlob(async blob=>{
    try{
      if(downloads) await downloads.save({filename:'puzzle-studio.png',data:blob});
      else { const a=el('a'); a.href=URL.createObjectURL(blob); a.download='puzzle-studio.png'; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),5000); }
      toast(t('saved'));
    }catch(e){ toast(t('saveFail'),4500); }
    $('save').disabled=false;
  },'image/png'); };

  /* ---------- boot ---------- */
  function refresh(){ RP.i18n.apply(); settings(); shop(); if(game){ $('gTitle').textContent=title(game.item); if(!$('studio').classList.contains('hidden')) openStudio(); } }
  // Carry over the single saved puzzle of version 0.1 into the "your photo" box.
  async function migrate(){
    const sv=await RP.storage.get('state'), im=await RP.storage.get('image');
    if(sv&&im&&sv.id===im.id){ await RP.storage.set('image:own',im.blob); await RP.storage.set('state:own',{n:sv.n,seed:sv.seed,elapsed:sv.elapsed,groups:sv.groups,count:sv.groups.reduce((a,g)=>a+g.ids.length,0)}); await RP.storage.set('state',null); }
  }
  const art=i=>thumbs[i]=thumbs[i]||RP.demos.make(i,480), photo=k=>thumbOf('f-'+k);
  // In the corners every picture always has the same cut, so the large view shows the very pieces of the game.
  const ownSeed=it=>[...it.id].reduce((a,ch)=>a*31+ch.charCodeAt(0)|0,7)>>>1;
  RP.corner?.init({add:addPics, el, show, home(){ RP.play.home(); show('home'); }, items:()=>MAMA, count:it=>saves[it.id]?.count||count(it.n,it), cutOf:it=>{ const s=saves[it.id]; return s?{n:s.n,seed:s.seed,cut:s.cut||'classic'}:{n:it.n,seed:ownSeed(it),cut:'classic'}; },
    state:it=>{ const s=saves[it.id]; return !s?null:finished(s)?100:Math.min(99,percent(s)); }, open:resume, choose:it=>openProduct(it), fresh(it){ choose=it.n; cut='classic'; seed=ownSeed(it); unwrap(it); }});
  if(!RP.corner) ['toMama','toMati'].forEach(i=>$(i)?.remove());
  land=RP.land;
  const toShop=from=>go(from,()=>$('hero').querySelector('canvas'),()=>{ show('start'); $('start').scrollTop=0; });
  $('railAll').onclick=()=>toShop(); const toGallery=()=>$('gallery').scrollIntoView({behavior:RP.calm?'auto':'smooth'}); $('landAll').onclick=()=>$('album').scrollIntoView({behavior:RP.calm?'auto':'smooth'});
  // Boxes lean towards the pointer, with a soft shine.
  if(matchMedia('(hover:hover)').matches&&!RP.calm) addEventListener('pointermove',e=>{ const b=e.target.closest?.('.gbox,.pbox,.shot'); if(!b||b.disabled) return; const r=b.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height; b.style.setProperty('--rx',(.5-y)*13+'deg'); b.style.setProperty('--ry',(x-.5)*15+'deg'); b.style.setProperty('--gx',x*100+'%'); b.style.setProperty('--gy',y*100+'%'); },{passive:true});
  let helping=false;
  /* The bell calls the helper: the player says how many pieces. In the corners it is free; elsewhere one purchase holds five pieces. */
  let store=pref.get('helper',0), wish=0;
  const bell=n=>{ const free=inside(); if(!game||B.complete()) return; helping=true; try{ const before=B.steps(); B.help(n,{paid:game.paid,back:free?0:n}); if(B.steps()>before){ if(!free) pref.set('helper',store=Math.max(0,store-n)); toast(t('helped'),5000); } save(); RP.album.flush(); }finally{ helping=false; } };
  function askBell(){
    const free=inside(); $('askP').textContent=free?t('askP'):t('askStore',{n:store});
    picks('bells',[1,3,5,10],0,(v,b)=>{ b.append(el('b','',String(v))); const miss=Math.max(0,v-store); return free?t('pcs'+(v===1?'1':v===3?'3':'5')):miss?Math.ceil(miss/5)*100+' RX':t('haveIt'); },v=>{ if(free||store>=v){ $('askHelp').close(); bell(v); } else { wish=v; $('askHelp').close(); RP.rx.open('pomocnik'); } });
    if(!$('askHelp').open) $('askHelp').showModal();
  }
  // Family pictures join the lists only after their corner is unlocked.
  async function addPics(list){ for(const p of list){ const it={id:'f-'+(p.key||p.file.split('~').pop()), art:'f-'+p.file, file:p.file, theme:p.theme, n:p.n, name:p}; if(MAMA.some(i=>i.id===it.id)) continue; RP.PHOTOS.push(p); MAMA.push(it); CATALOG.push(it); const sv=await RP.storage.get('state:'+it.id); if(sv&&!(saves[it.id]?.at>=sv.at)) saves[it.id]=sv; } }
  RP.rx.init({toast, lang:()=>RP.i18n.lang, changed(){ settings(); rxCard(); if(!$('studio').classList.contains('hidden')) studioControls(); },
    canHelp:()=>!!game&&!$('game').classList.contains('hidden')&&!B.complete(), help(){ pref.set('helper',store+=5); if(wish&&store>=wish&&game&&!B.complete()){ const n=wish; wish=0; bell(n); } }});
  // The logo leads to the product page on the RAXDEV portal, as in the other products; until that page exists, to the portal.
  all('a.logo').forEach(l=>{ if(!RP.cloud.live){ l.target='_blank'; l.rel='noopener'; return; }
    l.onclick=async e=>{ if(e.metaKey||e.ctrlKey||e.shiftKey) return; e.preventDefault(); let ok=false; try{ ok=(await fetch(l.href,{method:'HEAD'})).ok; }catch(x){} location.href=ok?l.href:'/'; }; });
  $('wand').onclick=()=>{ if(B.complete()) return; A.bell(); $('wand').classList.remove('ring'); void $('wand').offsetWidth; $('wand').classList.add('ring'); wish=0; askBell(); };
  $('helpNo').onclick=()=>$('askHelp').close();
  for(const [id,x,y] of [['goL',-1,0],['goU',0,-1],['goR',1,0],['goD',0,1]]) $(id).onclick=()=>{ B.step(x,y); A.tap(); setTimeout(sides,450); };
  RP.cloud.init({merge, changed(){ if(!game) album(); }});
  RP.play.init({toShop,toGallery,loupeTip,el,pref,toast,picks,show,art,photo,lastPuzzle(){ const it=lastOpen(); return it&&{name:title(it),p:percent(saves[it.id]),go:()=>resume(it)}; }});
  I.mount(); refresh(); migrate().then(loadSaves);
})();

