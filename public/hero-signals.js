/* Decorative, original-image-aligned signals. Coordinates are in the
   1900 × 828 artwork, not viewport pixels. */
(() => {
  const hero = document.querySelector(".hero");
  if (!hero || hero.querySelector(".hero-signals")) return;
  const canvas = document.createElement("canvas");
  canvas.className = "hero-signals";
  canvas.setAttribute("aria-hidden", "true");
  hero.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) { canvas.remove(); return; }

  const W = 1900, H = 828;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const NS = "http://www.w3.org/2000/svg";
  // Each route follows a physical illuminated cable, from outer agent
  // toward the main processor. The same path carries the returning packet.
  const cables = [
    { node: 0, d: "M 982 272 C 1040 272 1070 312 1146 316 S 1264 311 1320 303", phase: 0.8, period: 9.8 },
    { node: 1, d: "M 1216 161 C 1257 170 1280 190 1285 224 S 1300 263 1371 284", phase: 3.1, period: 8.7 },
    { node: 2, d: "M 969 477 C 1012 510 1065 500 1120 461 S 1192 412 1254 419 S 1355 446 1404 419", phase: 5.1, period: 12.2 },
    { node: 3, d: "M 1208 573 C 1253 537 1280 522 1337 511 S 1402 479 1440 453", phase: 2.5, period: 9.5 },
    { node: 4, d: "M 1561 623 C 1546 584 1511 570 1473 554 S 1421 515 1433 485 S 1463 458 1491 448", phase: 6.5, period: 10.9 },
    { node: 5, d: "M 1523 115 C 1557 130 1577 150 1580 169", phase: 4.3, period: 8.9 },
    // Two right edge cables continue beyond the image; no visible outer core.
    { node: null, d: "M 1920 170 C 1880 187 1835 203 1800 218 L 1762 231", phase: 1.7, period: 6.8 },
    { node: null, d: "M 1920 542 C 1888 533 1872 511 1860 483 S 1828 444 1804 435 L 1754 419", phase: 4.2, period: 7.4 },
  ].map(route => {
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", route.d);
    const length = path.getTotalLength();
    const points = [];
    for(let i=0;i<=Math.ceil(length/2);i++){
      const p = path.getPointAtLength(Math.min(i*2,length));
      points.push([p.x,p.y]);
    }
    return { ...route, length, points, travel: Math.max(1.65, length / 150), period: route.period * .88, echo: length > 235 ? .78 : 0 };
  });
  // Outline the actual luminous prism faces rather than placing a round
  // blinking light over them. Each reception highlights the glass edges.
  const cores = [
    [[894,192],[928,174],[972,191],[972,229],[942,245],[894,227]], 
    [[1137,88],[1175,69],[1215,86],[1215,120],[1183,134],[1137,115]],
    [[867,392],[913,370],[960,389],[960,428],[918,447],[868,428]],
    [[1069,567],[1116,539],[1174,562],[1174,606],[1124,627],[1069,602]],
    [[1531,649],[1585,621],[1639,645],[1639,690],[1590,716],[1531,691]],
    [[1451,43],[1485,25],[1520,41],[1520,71],[1488,87],[1451,70]],
    [[1550,252],[1601,226],[1651,248],[1651,289],[1601,307],[1550,285]],
    [[1468,287],[1501,272],[1531,286],[1531,302],[1500,315],[1468,302]],
    [[1668,282],[1700,269],[1730,283],[1730,301],[1698,315],[1668,299]],
    [[1576,329],[1609,315],[1639,328],[1639,346],[1607,360],[1576,345]],
  ];
  let scale=1, ox=0, oy=0, ratio=1, visible=false, frame=0, last=0, elapsed=0;
  const smooth = x => {x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
  const pulse = (t, duration=1.35) => t<0 || t>duration ? 0 : Math.sin(Math.PI*t/duration)**1.5;

  function size(){
    const w=hero.clientWidth,h=hero.clientHeight;
    if(!w || !h) return;
    ratio=Math.min(devicePixelRatio || 1,1.5);
    const width=Math.round(w*ratio), height=Math.round(h*ratio);
    if(canvas.width!==width || canvas.height!==height){canvas.width=width;canvas.height=height;}
    scale=Math.max(w/W,h/H);
    const pos=getComputedStyle(hero).backgroundPosition.split(/\s+/);
    const pct=(v, fallback)=>v==="right"||v==="bottom"?1:v==="left"||v==="top"?0:v==="center"?.5:v?.endsWith("%")?parseFloat(v)/100:fallback;
    ox=(w-W*scale)*pct(pos[0],1);
    oy=(h-H*scale)*pct(pos[1],.5);
  }
  function point(route,d){
    const i=Math.min(route.points.length-1,Math.max(0,d/2));
    const a=route.points[Math.floor(i)],b=route.points[Math.min(route.points.length-1,Math.ceil(i))];
    const f=i%1;
    return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
  }
  function packet(route, progress, direction, intensity=1){
    const d=route.length*(direction>0?progress:1-progress);
    const envelope=smooth(progress/.10)*smooth((1-progress)/.10);
    if(envelope<.005) return;
    ctx.save();
    ctx.lineCap="round";
    // Short, softly fading train of light; no long, distracting laser line.
    for(let i=9;i>=0;i--){
      const at=d-direction*i*3.5;
      if(at<0 || at>route.length) continue;
      const [x,y]=point(route,at), [x2,y2]=point(route,Math.min(route.length,Math.max(0,at-direction*5)));
      const power=envelope*(1-i/10)**1.4*intensity;
      ctx.shadowColor="#48aaff";
      ctx.shadowBlur=15*scale*ratio;
      ctx.strokeStyle="rgba(65,163,255,"+(power*.72)+")";
      ctx.lineWidth=8;
      ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x,y);ctx.stroke();
      ctx.shadowBlur=4*scale*ratio;
      ctx.lineWidth=3;
      ctx.strokeStyle="rgba(183,231,255,"+(power*.98)+")";
      ctx.stroke();
    }
    ctx.restore();
  }
  function highlight(poly, amount){
    if(amount<.008)return;
    const cx=poly.reduce((s,p)=>s+p[0],0)/poly.length;
    const cy=poly.reduce((s,p)=>s+p[1],0)/poly.length;
    const radius=Math.max(...poly.map(p=>Math.hypot(p[0]-cx,p[1]-cy)));
    ctx.save();
    const halo=ctx.createRadialGradient(cx,cy,0,cx,cy,radius*1.65);
    halo.addColorStop(0,"rgba(80,174,255,"+(amount*.32)+")");
    halo.addColorStop(.55,"rgba(60,151,255,"+(amount*.16)+")");
    halo.addColorStop(1,"rgba(45,132,255,0)");
    ctx.fillStyle=halo;
    ctx.fillRect(cx-radius*1.65,cy-radius*1.65,radius*3.3,radius*3.3);
    ctx.beginPath();poly.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
    ctx.fillStyle="rgba(111,197,255,"+(amount*.35)+")";ctx.fill();
    ctx.lineWidth=2.2;ctx.shadowColor="#74c7ff";ctx.shadowBlur=16*scale*ratio;
    ctx.strokeStyle="rgba(174,226,255,"+(amount*.82)+")";ctx.stroke();
    ctx.restore();
  }
  function render(t){
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(scale*ratio,0,0,scale*ratio,ox*ratio,oy*ratio);
    let central=0;
    const levels=cores.map((_,i)=>.025+.045*(.5+.5*Math.sin(t*.8+i*1.2)));
    cables.forEach(route=>{
      const s=(t+route.phase)%route.period;
      const travel=route.travel;
      const back=travel+.86;
      // Longer cables carry a second, slightly dimmer signal to make the
      // network busier without turning the entire line into a light strip.
      const offsets=route.echo?[0,route.echo]:[0];
      offsets.forEach((offset,i)=>{
        const q=s-offset;
        const strength=i?.72:1;
        if(q>=0 && q<travel)packet(route,q/travel,1,strength);
        if(q>=back && q<back+travel)packet(route,(q-back)/travel,-1,strength);
        central=Math.max(central,pulse(q-travel)*strength*.96);
        if(route.node!==null)levels[route.node]=Math.max(levels[route.node],pulse(q-back-travel)*strength);
      });
    });
    levels[6]=Math.max(levels[6],central);
    for(let i=7;i<cores.length;i++)levels[i]=Math.max(levels[i],central*.52);
    cores.forEach((poly,i)=>highlight(poly,levels[i]));
  }
  function tick(now){
    frame=0;
    if(!visible || motion.matches || document.hidden)return;
    if(!last)last=now;
    if(now-last>=1000/30){
      elapsed+=Math.min((now-last)/1000,.12);
      last=now;
      render(elapsed);
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    const active=visible&&!motion.matches&&!document.hidden;
    if(active && !frame){last=0;frame=requestAnimationFrame(tick);}
    if(!active && frame){cancelAnimationFrame(frame);frame=0;last=0;}
    if(motion.matches){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);}
  }
  new ResizeObserver(size).observe(hero);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.05}).observe(hero);
  motion.addEventListener("change",sync);
  document.addEventListener("visibilitychange",sync);
  size();
})();
