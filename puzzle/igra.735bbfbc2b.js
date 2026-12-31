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
  document.addEventListener('visibilitychange',()=>{ if(ac) document.hidden?ac.suspend():ac.resume(); }); // v ozadju je tišina
  const every=(fn,ms)=>{ fn(); timers.push(setInterval(()=>{ if(!document.hidden) fn(); },ms)); };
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
    X().init({ app:'game11v1', compact:true, size:52, slot:'[data-rx-slot]', theme:()=>'light', every:30, keys:/^(pi-(?!lang$|sound$)|rp-(?:album|helper|activity|known|st-.+)$)/,
      isEmpty:s=>{ window.RXShop?.cloudSeen(RP.rx.KEY,s); return !s['pi-stats']&&!s['rp-album']&&!Object.keys(s).some(k=>k.startsWith('rp-st-'))&&!(JSON.parse(s[RP.rx.KEY]||'{}').mrx>0); },
      unpack:(cloud,local)=>window.RXShop?RXShop.cloudJoin(RP.rx.KEY,cloud,local):cloud, describe:s=>RP.album.describe(s,RP.i18n.lang), onRestore(){ window.RXShop?.reread(RP.rx.KEY); ui.merge(); } });
    X().onChange(()=>ui.changed()); RP.rx.start(false);
  }
  // Without the library: the same round G opens a short explanation.
  function stand(){ for(const s of document.querySelectorAll('[data-rx-slot]')){ const b=document.createElement('button'); b.className='ib gee'; b.setAttribute('aria-label',RP.i18n.t('signIn')); b.innerHTML=G; b.onclick=()=>$('account').showModal(); s.replaceChildren(b); } }
  const G='<svg viewBox="0 0 48 48" width="25" height="25" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.150-3.090-.380-4.550H24v9.020h12.940c-.580 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.480-1.450-.760-2.990-.760-4.590s.270-3.140.760-4.590l-7.980-6.190C.920 16.460 0 20.120 0 24c0 3.880.920 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>';
  return { init, user, live, G, signIn(){ X()?X().signIn():$('account').showModal(); }, progress(){ try{ X()?.progress?.(); }catch(e){} } };
})();

'use strict';
/* Povezava z RX ekonomijo: skupna trgovina in menjalnica RXShop (assets/rx-cloud/rx-shop.js), aplikacija 'game11v1' (ista kot ostalih deset iger).
   Cene veljajo iz tabele rx_shop_items, nagrada iz rx_rewards (glej priklop RX v README). V predogledu teče testna denarnica. */
RP.rx = (() => {
  const KEY='pi-rx1'; let S=null, ui=null;
  /* Puzzle in ostalih deset iger imajo eno denarnico in en shranjen napredek. Staro ločeno stanje igre Puzzle (rp-rx1) se enkrat prišteje. */
  try{ const o=JSON.parse(localStorage.getItem('rp-rx1')||'null'); if(o){ const n=JSON.parse(localStorage.getItem('pi-rx1')||'null')||{mrx:0}; n.mrx=(+n.mrx||0)+(+o.mrx||0); n.own=Object.assign({},o.own,n.own); localStorage.setItem('pi-rx1',JSON.stringify(n)); localStorage.removeItem('rp-rx1'); } }catch(e){}
  const art=(bg,b)=>`<svg viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" rx="16" fill="${bg}"/>${b}</svg>`;
  const ITEMS=()=>[
    { id:'pomocnik', gem:1, icon:art('#1f6b63','<path d="M12 52L38 26" stroke="#ffe2ab" stroke-width="6" stroke-linecap="round"/><path d="M44 8l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffcf6b"/><path d="M22 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>'),
      t:{sl:['Zvonček: 5 koščkov','Pokliči pomočnika, da postavi 5 koščkov. Porabiš jih, kadar želiš.'],en:['The bell: 5 pieces','Call the helper to place 5 pieces. Use them whenever you like.']}, wait:{sl:'postavi jih sam',en:'place them yourself'}, ready:()=>true, give:()=>ui.help() },
    { id:'zlat_okvir', gem:30, once:true, days:14, toggle:true, icon:art('#7d1833','<rect x="11" y="13" width="42" height="38" fill="#fff6cf" stroke="#e0a93a" stroke-width="7"/><path d="M18 44l9-12 7 8 5-6 8 10z" fill="#1f6b63"/>'),
      t:{sl:['Kraljevi okvir','Bogat zlat okvir za slike v albumu in studiu.'],en:['Royal frame','A rich golden frame for your album and studio.']}, give(){} },
    { id:'zametna_miza', gem:40, once:true, days:21, toggle:true, icon:art('#8e3b56','<rect x="12" y="16" width="40" height="32" rx="4" fill="#6f2a42" stroke="#ffd3c2" stroke-width="2" stroke-dasharray="4 3"/><circle cx="32" cy="32" r="7" fill="#ffd3c2"/>'),
      t:{sl:['Žametna miza','Mehka miza v barvi vrtnice.'],en:['Velvet table','A soft table in the colour of roses.']}, give(){} },
    { id:'zlat_prah', gem:50, once:true, days:28, toggle:true, icon:art('#4b2743','<path d="M32 8l5 16 16 5-16 5-5 16-5-16-16-5 16-5z" fill="#ffcf6b"/><circle cx="50" cy="50" r="4" fill="#fff3bd"/><circle cx="14" cy="48" r="3" fill="#fff3bd"/>'),
      t:{sl:['Zlat prah','Ko košček najde svoje mesto, se zaiskri.'],en:['Golden dust','Sparkles when a piece finds its place.']}, give(){} },
    // za ostalih deset iger
    {id:'zlata_kaca',gem:30,once:true,days:14,toggle:true,icon:art('#1f6b63','<path d="M12 46c10 8 14-6 22-4s12-2 10-10-12-4-16-8 2-12 12-8" fill="none" stroke="#ffcf4d" stroke-width="8" stroke-linecap="round"/><circle cx="41" cy="16" r="2" fill="#432033"/>'),t:{sl:['Zlata kača','Kača se blešči v zlatu.'],en:['Golden snake','The snake shines in gold.']},give(){}},
    {id:'zlate_karte',gem:40,once:true,days:21,toggle:true,icon:art('#7d1833','<rect x="20" y="12" width="26" height="40" rx="4" fill="#ffd76b" stroke="#fff3cf" stroke-width="3"/><path d="M33 22l8 10-8 10-8-10z" fill="#a8431c"/>'),t:{sl:['Zlate karte','Zlata hrbtna stran kart v pasjansi.'],en:['Golden cards','Golden card backs in solitaire.']},give(){}},
    {id:'zvezdna_miza',gem:50,once:true,days:28,toggle:true,icon:art('#2a2150','<circle cx="16" cy="18" r="2" fill="#fff"/><circle cx="48" cy="14" r="3" fill="#ffe9b0"/><path d="M32 18l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#ffcf6b"/>'),t:{sl:['Zvezdna miza','Nočno nebo za vsemi igrami.'],en:['Starry table','A night sky behind every game.']},give(){}}];
  function start(test){
    if(!window.RXShop||S) return;
    if(test){ const w={rxCoins:250,raxDiamonds:60}, subs=[], say=()=>subs.forEach(f=>f()); window.RAXDEV_BRIDGE={ getState:()=>({...w}), addDelta(d){ for(const k in d) w[k]+=d[k]; say(); }, recordForge(r,g){ w.rxCoins-=r; w.raxDiamonds+=g; say(); }, subscribe(f){ subs.push(f); return ()=>{}; } }; }
    S=RXShop.init({ app:'game11v1', key:KEY, lang:ui.lang, items:ITEMS(), onChange:()=>ui.changed(), toast:ui.toast, preload:!test&&undefined,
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
/* Puzzle je ena od enajstih iger v paketu Game11v1. Tu je vse, kar jo veže nanj: pot nazaj, ostalih deset iger, navodila in skupna izbira jezika.
   V živo je paket mapo više (/game11v1/). V zasebnem predogledu Puzzle teče v okvirju čez paket, zato mu nazaj sporoči paket sam. */
RP.play = (() => {
  const $=id=>document.getElementById(id), t=(k,v)=>RP.i18n.t(k,v), I=RP.icons, IDS=['cross','sudoku','snake','solitaire','bricks','blocks','words','chess','mill','home'];
  const NAME={sl:{cross:'Križanka',sudoku:'Sudoku',snake:'Kača',solitaire:'Pasjansa',bricks:'Razbijanje opek',blocks:'Padajoče kocke',words:'Osmerosmerka',chess:'Šah',mill:'Mlin',home:'Kdo bo prej doma'},en:{cross:'Crossword',sudoku:'Sudoku',snake:'Snake',solitaire:'Solitaire',bricks:'Brick breaker',blocks:'Falling blocks',words:'Word search',chess:'Chess',mill:'Mill',home:'Home first'}};
  const RULE={sl:['Puzzle','Odpri škatlo in sestavi fotografijo.',['Izberi škatlo in določi število koščkov.','Dotakni se škatle, nato še vrečke, da streseš koščke.','Povleci košček k sosedu. Ko se ujameta, klikne in ostaneta skupaj.','Pomagaj si z orodji: Slika, Predloga, Robovi in Razporedi.','Končano sliko uokviri in shrani.']],en:['Puzzle','Open a box and build the photo.',['Choose a box and the number of pieces.','Tap the box, then the bag, to pour out the pieces.','Drag a piece to its neighbour. When they fit, they click and stay together.','The tools help you: Picture, Guide, Edges and Tidy up.','Frame the finished picture and save it.']]};
  let ui;
  const pack=()=>{ try{ return parent!==window&&parent.RP?.app?parent.RP.app:null; }catch(e){ return null; } }, go=id=>{ const p=pack(); if(p) p.izPuzzle(id); else location.href='../'+(id?'#'+id:''); };
  /* Zvezdice kot v vseh igrah paketa: vsaka sestavljena slika je ena, do tri na stopnjo. Enako računa paket (js/pravila.js). */
  const lv=n=>n<=70?0:n<=240?1:n<=620?2:3, LV={sl:['Lahka','Srednja','Težka','Mojstrska'],en:['Easy','Medium','Hard','Master']};
  function stars(){ const s=[0,0,0,0], a=RP.album.all(); for(const id in a) for(const n in a[id]) s[lv(+n)]=Math.min(3,s[lv(+n)]+1); return s; }
  const level=n=>{ const v=lv(n), k=stars()[v]; return LV[RP.i18n.lang][v]+' '+'★'.repeat(k)+'☆'.repeat(3-k); };
  function home(){
    const box=$('games'); box.textContent=''; $('homeText').textContent=t('heroP');
    for(const id of IDS){ const b=ui.el('button','gbox ready'), c=ui.el('img'), x=ui.el('span','gt'); b.type='button'; b.dataset.game=id; c.src='photos/g-'+id+(RP.i18n.lang==='en'&&(id==='cross'||id==='words')?'-en':'')+'.webp'; c.alt=''; c.loading='lazy'; c.width=c.height=400; x.append(ui.el('b','',NAME[RP.i18n.lang][id])); b.append(c,x); b.onclick=()=>go(id); box.append(b); }
    const last=ui.lastPuzzle(), lg=$('landGo'); lg.querySelector('span').textContent=last?t('contPuzzle',last):t('heroGo'); lg.classList.toggle('long',!!last); I.set(lg,last?'play':'box'); lg.onclick=last?last.go:ui.toGallery;
  }
  function help(){ const r=RULE[RP.i18n.lang], ol=$('hList'); $('hTitle').textContent=r[0]; $('hLine').textContent=r[1]; ol.textContent=''; r[2].forEach(s=>ol.append(ui.el('li','',s))); $('help').showModal(); }
  function init(o){ ui=o; $('puzHelp').onclick=help; $('hOk').onclick=()=>$('help').close(); document.querySelectorAll('.topack').forEach(b=>b.onclick=e=>{ if(e.metaKey||e.ctrlKey||e.shiftKey) return; e.preventDefault(); go(); }); $('qLang').onclick=()=>{ RP.i18n.set(RP.i18n.lang==='sl'?'en':'sl'); ui.again(); }; }
  return { init, home, refresh:home, IDS, stars, level, lv, total:()=>stars().reduce((a,b)=>a+b,0) };
})();
RP.lensRim=(g,dpr,x,y,R)=>{
  g.setTransform(dpr,0,0,dpr,0,0); g.save(); g.shadowColor='rgba(50,10,25,.5)'; g.shadowBlur=18*dpr; g.shadowOffsetY=7*dpr;
  g.lineWidth=9; g.strokeStyle='#fff3e6'; g.beginPath(); g.arc(x,y,R+3,0,7); g.stroke(); g.restore();
  g.lineWidth=2.5; g.strokeStyle='#b32b4e'; g.beginPath(); g.arc(x,y,R+7.5,0,7); g.stroke();
};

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
    st.textContent=''; for(const [big,small] of [['★ '+RP.play.total()+' / 12',t('albStars')],[t('albN',{a:mine.filter(i=>PHOTO.includes(i)).length,b:PHOTO.length}),''],[pieces.toLocaleString(RP.i18n.lang),t('albPcs')],[acts>=3600?Math.floor(acts/3600)+' h '+Math.floor(acts/60%60)+' min':acts&&acts<60?Math.ceil(acts)+' s':Math.floor(acts/60)+' min',t('albTime')]]){ const d=el('div'); d.append(el('b','',big)); if(small) d.append(el('span','',small)); st.append(d); }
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
    picks('sizePick',SIZES,choose,n=>String(count(n,item)),v=>{ choose=v; drawProduct(); },E.canPlaySize); $('sizeHint').textContent=RP.play.level(count(choose,item))+'. '+t('s'+choose);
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
    if(opening) return undefined; opening=true; const slow=setTimeout(()=>{ toast(t('loadingPic'),8000); const k=document.createElement('rx-kocke'); k.setAttribute('size','26'); k.setAttribute('aria-hidden','true'); $('toast').prepend(k); },350);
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
  B.hooks.done=()=>{ A.chime(); const first=!game.fin; game.fin=true; if(first) RP.activity.add('puzzle','solved'); if(first&&game.item.id!=='own'){ const was=RP.play.total(); RP.album.done(game.item.id,game.count,game.elapsed); game.star=RP.play.total()>was; } save(); RP.album.flush(); RP.cloud.progress(); if(first&&!inside()){ game.won=(game.won||0)+RP.rx.earn(game.count*2); } $('toStudio').classList.remove('hidden'); setTimeout(()=>{ if(game&&B.complete()&&!$('game').classList.contains('hidden')) openStudio(); },900); };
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
  function openStudio(){ $('result').textContent=t('result',{n:game.count,t:fmt(game.elapsed)})+(game.won?' '+t('rxEarn',{n:game.won}):'')+(game.star?' '+t('newStar',{l:RP.play.level(game.count)}):''); show('studio'); studioControls(); render(); }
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
      if(downloads) await downloads.save({filename:'puzzle.png',data:blob});
      else { const a=el('a'); a.href=URL.createObjectURL(blob); a.download='puzzle.png'; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),5000); }
      toast(t('saved'));
    }catch(e){ toast(t('saveFail'),4500); }
    $('save').disabled=false;
  },'image/png'); };

  /* ---------- boot ---------- */
  function refresh(){ RP.i18n.apply(); $('qLang').firstChild.textContent=RP.i18n.lang.toUpperCase(); settings(); shop(); if(game){ $('gTitle').textContent=title(game.item); if(!$('studio').classList.contains('hidden')) openStudio(); } }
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
  $('wand').onclick=()=>{ if(B.complete()) return; A.bell(); $('wand').classList.remove('ring'); void $('wand').offsetWidth; $('wand').classList.add('ring'); wish=0; askBell(); };
  $('helpNo').onclick=()=>$('askHelp').close();
  for(const [id,x,y] of [['goL',-1,0],['goU',0,-1],['goR',1,0],['goD',0,1]]) $(id).onclick=()=>{ B.step(x,y); A.tap(); setTimeout(sides,450); };
  RP.cloud.init({merge, changed(){ if(!game) album(); }});
  RP.play.init({again:refresh,toShop,toGallery,loupeTip,el,pref,toast,picks,show,art,photo,lastPuzzle(){ const it=lastOpen(); return it&&{name:title(it),p:percent(saves[it.id]),go:()=>resume(it)}; }});
  I.mount(); refresh(); migrate().then(loadSaves);
})();

