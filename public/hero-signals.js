/* Decorative, original-image-aligned signals. Coordinates are in the
   1899 × 828 artwork, not viewport pixels. */
(() => {
  const hero = document.querySelector(".hero");
  if (!hero || hero.querySelector(".hero-signals")) return;
  const canvas = document.createElement("canvas");
  canvas.className = "hero-signals";
  canvas.setAttribute("aria-hidden", "true");
  hero.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) { canvas.remove(); return; }

  const W = 1899, H = 828;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const NS = "http://www.w3.org/2000/svg";
  let scale=1, ox=0, oy=0, ratio=1, visible=false, frame=0, last=0, elapsed=0;
  const smooth = x => {x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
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
  // Coordinates relative to the circuit board crop, x = 800.
  const cores = [[132,190,43,42],[377,85,39,38],[115,387,49,46],
    [323,562,54,51],[791,642,56,54],[683,39,36,36],[799,247,50,36]];
  const hub = 6;
  const paths = [
    [0,6,"M185 270 C290 295 260 313 410 312 Q470 312 502 316"],
    [1,6,"M422 162 C520 201 433 253 565 281"],
    [2,6,"M178 481 C308 522 317 404 466 430 Q539 442 592 424"],
    [3,6,"M416 592 C484 471 552 537 634 442"],
    [4,6,"M750 629 C709 562 581 545 677 461"],
    [5,6,"M729 114 Q769 129 781 162"],
    [0,1,"M192 174 Q222 139 302 150"],
    [1,5,"M442 117 C500 89 510 69 605 91"],
    [0,2,"M82 282 Q13 320 53 365"],
    [2,3,"M104 514 C94 555 166 580 231 597"],
    [3,4,"M392 663 C522 735 556 655 669 694"],
    [null,6,"M1099 176 L986 231"],
    [null,6,"M1099 524 C1063 500 1075 460 992 429"],
    [null,6,"M1099 765 C1014 687 814 613 927 541 Q1002 496 955 439"]
  ].map(([a,b,d])=>{
    const path=document.createElementNS(NS,"path");
    path.setAttribute("d",d);
    const length=path.getTotalLength();
    return {a,b,path,length,travel:Math.max(.65,length/235)};
  });
  // One exclusive time slot per transmission, including reception and cooldown.
  const schedule=[];
  let period=0;
  for(const flip of [false,true]){
    for(const i of [2,6,4,8,1,10,11,9,5,12,0,7,3,13]){
      const p=paths[i];
      const reverse=flip!==[2,1,5,12,3].includes(i);
      const dest=reverse?p.a:p.b;
      const spin=p.b!==hub;
      const duration=dest===null?0:spin?1.05:.88;
      schedule.push({p,reverse,dest,spin,start:period,duration});
      period+=p.travel+duration+(dest===null?.65:.38);
    }
  }
  function halo(radius,rgb){
    const g=ctx.createRadialGradient(0,0,0,0,0,radius);
    g.addColorStop(0,'rgba('+rgb+',.85)');
    g.addColorStop(1,'rgba('+rgb+',0)');
    ctx.fillStyle=g;
    ctx.fillRect(-radius,-radius,2*radius,2*radius);
  }
  function receive(index,spin,t){
    const [x,y,r,h]=cores[index];
    ctx.save();
    ctx.translate(x,y);
    const strength=smooth(t*6)*smooth((1-t)*4);
    ctx.globalAlpha=strength;
    if(!spin){
      ctx.globalCompositeOperation='lighter';
      halo(r*2,'29,141,251');
    }
    function face(points,color){
      ctx.beginPath();
      points.forEach(([u,v])=>ctx.lineTo(u,v));
      ctx.closePath();
      ctx.fillStyle=color;
      ctx.fill();
      ctx.strokeStyle=spin?'#859cb4':'#a7eeff';
      ctx.lineWidth=1.6;
      ctx.stroke();
    }
    // Project the rotating solid onto the board's isometric plane.
    const corners=Array.from({length:4},(_,i)=>{
      const a=i*Math.PI/2+(spin?Math.PI*smooth(t):0);
      return [r*Math.cos(a),r*.45*Math.sin(a)];
    });
    corners.forEach((a,i)=>{
      const b=corners[(i+1)%4];
      if(a[1]+b[1]<=0)return;
      const shade=Math.round(37+23*(a[0]+b[0])/r);
      face([a,b,[b[0],b[1]+h],[a[0],a[1]+h]],spin?
        'rgb(9,'+shade+','+(shade+24)+')':'#237ddd');
    });
    face(corners,spin?'#182e45':'#52baff');
    ctx.restore();
  }
  function render(time){
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(scale*ratio,0,0,scale*ratio,(ox+800*scale)*ratio,oy*ratio);
    const now=time%period;
    const {p,reverse,dest,spin,start,duration}=schedule.findLast(s=>s.start<=now);
    const t=now-start;
    if(t>=p.travel){
      if(t<p.travel+duration)receive(dest,spin,(t-p.travel)/duration);
      return;
    }
    const u=t/p.travel;
    const d=p.length*(reverse?1-u:u);
    const a=p.path.getPointAtLength(d),b=p.path.getPointAtLength(d+1);
    ctx.save();
    ctx.translate(a.x,a.y);
    ctx.rotate(Math.atan2(b.y-a.y,b.x-a.x));
    ctx.globalAlpha=Math.min(1,u*14,(1-u)*14);
    const k=spin?.72:1;
    ctx.scale(k,k);
    halo(24,spin?'255,191,16':'33,177,255');
    ctx.strokeStyle=spin?'#ffe051':'#bfffff';
    ctx.shadowColor=spin?'#ffae00':'#00cdff';
    ctx.shadowBlur=9;
    ctx.lineCap='round';
    ctx.lineWidth=6;
    ctx.beginPath();ctx.moveTo(-9,0);ctx.lineTo(9,0);ctx.stroke();
    ctx.restore();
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
