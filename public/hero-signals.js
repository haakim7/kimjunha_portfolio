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
    if(ready)render(elapsed,!motion.matches);
  }
  // Match the original artwork, including the glass enclosure and indicator LEDs.
  // The new board stays intact; sample the previously approved illuminated cube texture.
  const nodes = [
    {cube:[132,211,74,59], leds:[59,259,43,27]},
    {cube:[377,106,69,56], leds:[309,146,45,31]},
    {cube:[115,410,83,69], leds:[29,468,53,31]},
    {cube:[323,589,92,76], leds:[232,647,56,36]},
    {cube:[791,677,98,79], leds:[693,733,65,38]},
    {cube:[683,56,64,52], leds:[619,101,45,28]},
    {cube:[799,267,66,56]}
  ];
  const hub=6;
  // The three smaller illuminated prisms inside the central glass enclosure.
  const hubCubes=[
    {cube:[698.5,289,36,28]},
    {cube:[899,287,36,28]},
    {cube:[806,337,37,29]}
  ];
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
    [7,6,"M1099 176 L986 231"],
    [8,6,"M1099 524 C1063 500 1075 460 992 429"],
    [9,6,"M1099 765 C1014 687 814 613 927 541 Q1002 496 955 439"]
  ].map(([a,b,d],i)=>{
    const path=document.createElementNS(NS,"path");
    path.setAttribute("d",d);
    const length=path.getTotalLength();
    const samples=[];
    for(let k=0;k<=Math.ceil(length/2);k++){
      const point=path.getPointAtLength(Math.min(k*2,length));
      samples.push([point.x,point.y]);
    }
    return {a,b,samples,length,peer:b!==hub,travel:b===hub?Math.max(.72,length/240):Math.max(.75,length/220),
      reverse:[0,3,5,8,10,12].includes(i), next:0, lastStart:-100+i*.01};
  });
  const active=[];
  const busyUntil=Array(10).fill(0);
  const hubPortBusy=[0,0];
  let hubReceiveUntil=0,nextBlueStart=0;
  const arrivalPulse=(t,d,peer)=>peer
    ?smooth(t/Math.min(.16,d/4))*smooth((d-t)/Math.min(.46,d*.55))
    :smooth(t/.53)*smooth((d-t)/.69);
  function schedule(time){
    for(let i=active.length-1;i>=0;i--)if(time>=active[i].end)active.splice(i,1);
    // Prioritize the central agent's blue traffic. Its independent input and
    // output ports may work in parallel, but each cable and satellite remain exclusive.
    const ready=paths.filter(p=>p.next<=time).sort((a,b)=>
      Number(a.peer)-Number(b.peer)||a.lastStart-b.lastStart);
    for(const p of ready){
      if(active.filter(e=>time<e.start+e.p.travel).length>=4)break;
      const from=p.reverse?p.b:p.a, to=p.reverse?p.a:p.b;
      if((from!==hub&&busyUntil[from]>time)||(to!==hub&&busyUntil[to]>time))continue;
      if(!p.peer&&time<nextBlueStart)continue;
      const port=to===hub?0:1;
      if(!p.peer&&hubPortBusy[port]>time)continue;
      // A completed transfer frees its central port while the receiver
      // continues to glow. Incoming pulses still cannot overlap at the hub.
      if(to===hub&&time+p.travel<hubReceiveUntil+.07)continue;
      const receive=to>=nodes.length?0:p.peer?1.05:1.48;
      const end=time+p.travel+receive;
      active.push({p,from,to,reverse:p.reverse,start:time,receive,end});
      if(from!==hub)busyUntil[from]=end+(p.peer?.18:.25);
      if(to!==hub)busyUntil[to]=end+(p.peer?.25:.38);
      if(!p.peer){hubPortBusy[port]=time+p.travel+.10;nextBlueStart=time+1;}
      if(to===hub)hubReceiveUntil=end;
      p.next=end+(p.peer?.7:.62);
      p.lastStart=time;
      p.reverse=!p.reverse;
    }
  }
  function point(p,d){
    const f=Math.max(0,Math.min(p.samples.length-1,d/2));
    const a=p.samples[Math.floor(f)],b=p.samples[Math.ceil(f)];
    return [a[0]+(b[0]-a[0])*(f%1),a[1]+(b[1]-a[1])*(f%1)];
  }
  function packet(p,progress,reverse){
    const direction=reverse?-1:1;
    const d=p.length*(reverse?1-progress:progress);
    const envelope=smooth(progress/.10)*smooth((1-progress)/.10);
    if(envelope<.005)return;
    const rgb=p.peer?"255,192,53":"75,187,255";
    const core=p.peer?"255,234,158":"199,245,255";
    const size=p.peer?.7:1;
    ctx.save();
    ctx.lineCap="round";
    for(let i=8;i>=0;i--){
      const at=d-direction*i*3*size;
      if(at<0||at>p.length)continue;
      const [x,y]=point(p,at),[x2,y2]=point(p,at-direction*4*size);
      const power=envelope*(1-i/9)**1.5;
      ctx.shadowColor=p.peer?"#ffbc47":"#42c6ff";
      ctx.shadowBlur=(p.peer?12:19)*scale*ratio;
      ctx.strokeStyle="rgba("+rgb+","+(power*(p.peer?.69:.92))+")";
      ctx.lineWidth=(p.peer?6.5:8.8)*size;
      ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x,y);ctx.stroke();
      ctx.shadowBlur=(p.peer?3:5)*scale*ratio;
      ctx.lineWidth=(p.peer?2.6:3.7)*size;
      ctx.strokeStyle="rgba("+core+","+(power*.98)+")";ctx.stroke();
    }
    ctx.restore();
  }
  const makeCanvas=(w,h)=>{
    const c=document.createElement("canvas");c.width=w;c.height=h;return c;
  };
  function loadImage(src){
    return new Promise((resolve,reject)=>{
      const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src;
    });
  }
  // Feather the photographs at their boundaries so the real glass, seams,
  // reflections and fine details remain visible, including during reception.
  function cubePatch(img,[cx,cy,rx,ry]){
    const x=cx-rx,y=cy-ry,w=rx*2,h=ry*2;
    const c=makeCanvas(w*2,h*2),g=c.getContext("2d");
    const sx=img.naturalWidth/1099,sy=img.naturalHeight/828;
    g.drawImage(img,x*sx,y*sy,w*sx,h*sy,0,0,c.width,c.height);
    g.globalCompositeOperation="destination-in";
    g.save();g.translate(c.width/2,c.height/2);g.scale(c.width/2,c.height/2);
    const mask=g.createRadialGradient(0,0,0,0,0,1);
    mask.addColorStop(0,"rgba(0,0,0,1)");mask.addColorStop(.68,"rgba(0,0,0,1)");
    mask.addColorStop(1,"rgba(0,0,0,0)");
    g.fillStyle=mask;g.fillRect(-1,-1,2,2);g.restore();
    return {c,x,y,w,h};
  }
  function exposurePatch(p,isHub){
    const c=makeCanvas(p.c.width,p.c.height),g=c.getContext("2d",{willReadFrequently:true});
    g.drawImage(p.c,0,0);
    const im=g.getImageData(0,0,c.width,c.height),d=im.data;
    for(let i=0;i<d.length;i+=4){
      if(!d[i+3])continue;
      const r=d[i],gr=d[i+1],b=d[i+2];
      // Lift the glass's real blue highlights toward ice-white while retaining
      // fine surface detail and the original feathered boundaries.
      const lift=smooth((b-22)/150)*(isHub?1:.94);
      d[i]=Math.min(255,r*(1+lift*.55)+b*lift*.46);
      d[i+1]=Math.min(255,gr*(1+lift*.47)+b*lift*.22);
      d[i+2]=Math.min(255,b*(1+lift*.36));
    }
    g.putImageData(im,0,0);
    return {...p,c};
  }
  function ledPatch(img,[x,y,w,h]){
    const c=makeCanvas(w*2,h*2),g=c.getContext("2d",{willReadFrequently:true});
    const sx=img.naturalWidth/W,sy=img.naturalHeight/H;
    g.drawImage(img,(x+800)*sx,y*sy,w*sx,h*sy,0,0,c.width,c.height);
    const im=g.getImageData(0,0,c.width,c.height),d=im.data;
    for(let i=0;i<d.length;i+=4){
      const r=d[i],gr=d[i+1],b=d[i+2];
      const px=(i/4)%c.width,py=Math.floor(i/4/c.width);
      const edge=Math.min(1,px/4,py/4,(c.width-1-px)/4,(c.height-1-py)/4);
      // Recolor only existing saturated blue LED pixels and preserve their shading.
      const opacity=smooth((b-r-18)/55)*smooth((b-22)/70)*edge;
      d[i]=Math.min(255,b*1.08+gr*.10);
      d[i+1]=Math.min(255,b*.7+gr*.25);
      d[i+2]=Math.min(255,r*.7+gr*.16);
      d[i+3]=Math.round(255*opacity);
    }
    g.putImageData(im,0,0);
    return {c,x,y,w,h};
  }
  function drawPatch(p,alpha){
    if(!p||alpha<=0)return;
    ctx.save();ctx.globalAlpha=alpha;ctx.drawImage(p.c,p.x,p.y,p.w,p.h);ctx.restore();
  }
  function glow(cx,cy,rx,ry,amount,rgb){
    if(amount<=0)return;
    ctx.save();ctx.translate(cx,cy);ctx.scale(rx,ry);
    ctx.globalCompositeOperation="screen";
    const gradient=ctx.createRadialGradient(0,0,0,0,0,1);
    gradient.addColorStop(0,"rgba("+rgb+","+(amount)+")");
    gradient.addColorStop(.42,"rgba("+rgb+","+(amount*.48)+")");
    gradient.addColorStop(1,"rgba("+rgb+",0)");
    ctx.fillStyle=gradient;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  let ready=false;
  Promise.all([loadImage("/hero-cube-light.webp"),loadImage("/hero-orchestration.webp")])
    .then(([lit,board])=>{
      nodes.forEach((n,i)=>{
        n.texture=cubePatch(lit,n.cube);
        n.flare=exposurePatch(n.texture,i===hub);
        if(i!==hub)n.yellow=ledPatch(board,n.leds);
      });
      hubCubes.forEach(n=>{
        n.texture=cubePatch(lit,n.cube);
        n.flare=exposurePatch(n.texture,true);
      });
      ready=true;render(0);sync();
    }).catch(()=>{ready=true;sync();});
  function illuminate(n,intensity,central=false){
    const [cx,cy,rx,ry]=n.cube;
    glow(cx,cy,rx*1.8,ry*1.65,intensity*(central?.34:.30),"33,137,255");
    drawPatch(n.flare,intensity);
    glow(cx,cy,rx*.95,ry*.91,intensity*(central?.42:.40),"100,209,255");
  }
  function render(time,animate=true){
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(scale*ratio,0,0,scale*ratio,(ox+800*scale)*ratio,oy*ratio);
    if(!ready)return;
    if(animate)schedule(time);
    const blue=Array(7).fill(0),yellow=Array(7).fill(0);
    if(animate)for(const event of active){
      const {p,to,start,receive,reverse}=event;
      const t=time-start;
      if(t<p.travel)packet(p,t/p.travel,reverse);
      else if(to<nodes.length&&receive>0){
        const amount=arrivalPulse(t-p.travel,receive,p.peer);
        (p.peer?yellow:blue)[to]=amount;
      }
    }
    for(let i=0;i<nodes.length;i++){
      const n=nodes[i];
      // Default: the previous cyan glass. Reception only boosts its existing lighting.
      if(i!==hub)drawPatch(n.texture,.91);
      if(blue[i]>0){
        const intensity=blue[i];
        // A wide, softly decaying reflection plus a brighter exposure of the
        // actual cube. No new geometric shapes or flat opaque blocks.
        illuminate(n,intensity,i===hub);
        if(i===hub)hubCubes.forEach(c=>illuminate(c,intensity,true));
      }
      if(yellow[i]>0&&n.yellow){
        drawPatch(n.yellow,yellow[i]);
        const [x,y,w,h]=n.leds;
        // Gold light reflects onto the surrounding dark metal panel.
        glow(x+w/2,y+h/2,w*.8,h*1.22,yellow[i]*.26,"255,172,28");
      }
    }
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
    const running=ready&&visible&&!motion.matches&&!document.hidden;
    if(running && !frame){last=0;frame=requestAnimationFrame(tick);}
    if(!running && frame){cancelAnimationFrame(frame);frame=0;last=0;}
    if(motion.matches)render(elapsed,false);
  }
  new ResizeObserver(size).observe(hero);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.05}).observe(hero);
  motion.addEventListener("change",sync);
  document.addEventListener("visibilitychange",sync);
  size();
})();
