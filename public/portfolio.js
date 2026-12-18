(() => {
  const dialog = document.querySelector("dialog");
  if (dialog.dataset.ready) return;
  dialog.dataset.ready = "yes";
  const cases = {
    axcellent: [
      "Axcellent-bs",
      [
        "의뢰 분류와 전달",
        "총괄 AI가 24개 업무 안에서 의뢰를 분류합니다. 확신도가 낮으면 다시 질문하고, 코드가 입력값을 확인한 뒤 정해진 순서로 각 부서 AI를 호출합니다.",
      ],
      [
        "승인 뒤에도 멈추던 요청",
        "승인 결과를 받는 경로가 없어 요청이 600초 뒤 자동 거절될 수 있었습니다. 승인 이벤트의 review_id와 대기 건을 대조하고 안전 관문에 승인 기록을 재조회했습니다. 같은 멱등성 키로 재요청해 모의 안전 관문에서 재개를 확인하고 테스트 13개를 추가했습니다.",
      ],
      [
        "중복 결정 판정 정확도 43.8% → 96.9%",
        "아카이브 AI에서 글자 겹침을 비교하는 Dice 방식 대신 임베딩 유사도로 후보를 좁히고 LLM이 같은 뜻인지 판정하게 했습니다. 합성 평가 32쌍에서 재현율 95%, 잘못된 병합 0건을 기록했습니다. 애매한 쌍은 사람이 확인하고 자동 병합은 되돌릴 수 있습니다.",
      ],
      [
        "장애 검색과 인사 AI",
        "과거 장애와 기각된 안을 Dense 검색으로 조회합니다. 인사 AI는 작업 시간과 재시도를 기준값과 비교하고 반복 지연을 총괄 AI에 전달합니다.",
      ],
    ],
    basisi: [
      "haakim7/Basisi",
      [
        "조건 설정 → 후보 비교 → 예약 신청",
        "부모는 시터 이력과 자격, 활동을 확인합니다. 회원·프로필·예약·리뷰·활동 점수를 JPA로 모델링하고 QueryDSL로 검색 조건과 정렬을 처리했습니다.",
      ],
      [
        "DB가 후보를 먼저 확정합니다",
        "나이대·성별·경력·국적·지역을 점수화하고 완전 일치, 조건 한 개 완화, 인기 시터 순으로 후보를 찾습니다. LLM에는 후보 재순위와 추천 사유 작성을 맡겼습니다.",
      ],
      [
        "응답이 잘못돼도 추천이 이어지도록",
        "시터 ID와 순위를 검증해 후보와 어긋나면 기본 추천을 제공합니다. 같은 입력은 30분간 캐싱하고, 사용자당 분당 2회 호출 제한과 15초 타임아웃을 적용했습니다.",
      ],
    ],
    runbuddy: [
      "haakim7/RunBuddy",
      [
        "코스 추천 → 실시간 측정 → 기록 확인",
        "대화에서 출발지와 도착지, 러닝 스타일을 파악해 경로 설명과 지도를 제공합니다. OpenAI API를 호출하는 서버를 Render에 배포하고 앱에 연결했습니다.",
      ],
      [
        "정지 중에도 늘어나는 거리",
        "Haversine 공식으로 위치 사이의 거리를 구하고 1m 이하의 흔들림과 30m 이상의 급격한 이동을 제외했습니다. 최근 위치 10개를 바탕으로 10초마다 페이스를 계산했습니다.",
      ],
      [
        "실제 러닝으로 확인",
        "달리면서 거리·평균 페이스·시간이 실시간으로 표시되는 것을 확인했습니다. 2025년 11월 26일 평택대학교 스마트콘텐츠 학술제에서 대상을 받았습니다.",
      ],
    ],
  };
  const ids = Object.keys(cases);

  const panel = document.querySelector("#detail");
  const prev = document.querySelector("#prev");
  const next = document.querySelector("#next");
  function article([title, body]) {
    return (
      "<article><strong>" + title + "</strong><p>" + body + "</p></article>"
    );
  }
  let closing = false, closeTimer;
  function show(id) {
    clearTimeout(closeTimer); closing=false; dialog.classList.remove("leaving");
    dialog.classList.toggle("resume-dialog",id==="resume");
    if(id==="resume"){
      prev.hidden=next.hidden=true;
      panel.innerHTML='<div class="resume-head"><h2 id="heading">김준하 · 이력서</h2><a href="/resume.pdf" target="_blank" rel="noopener">PDF 원본 열기 ↗</a></div><div class="resume-pages">'+Array.from({length:6},(_,i)=>'<img src="/resume-page-'+(i+1)+'.webp" alt="공개용 이력서 '+(i+1)+'페이지" width="1190" height="1684" '+(i?'loading="lazy"':'')+'>').join("")+'</div>';
    }else{
      prev.hidden=next.hidden=false;
      const card = document.querySelector('.project[data-id="' + id + '"]');
      const [repo, ...parts] = cases[id];
      panel.innerHTML =
        "<small>" +
        card.querySelector("small").textContent +
        '</small><h2 id="heading">' +
        card.querySelector("h3").textContent +
        "</h2>" +
        card.querySelector(".copy strong").outerHTML +
        card.querySelector(".copy p").outerHTML;
      panel.innerHTML +=
        card.querySelector(".copy em").outerHTML +
        card.querySelector(".art").outerHTML +
        parts.map(article).join("") +
        '<div class="actions"><a href="https://github.com/' +
        repo +
        '">GitHub ↗</a></div>';
      const index = ids.indexOf(id);
      prev.onclick = () => openPanel(ids[(index + 2) % 3], true);
      next.onclick = () => openPanel(ids[(index + 1) % 3], true);
    }
    if (!dialog.open) {dialog.showModal(); document.querySelector("#close").focus({preventScroll:true});}
    dialog.scrollTop = 0;
  }
  const sections = [...document.querySelectorAll("main>section")];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  history.scrollRestoration = "manual";
  let origin = null;
  function openPanel(id, replace = false) {
    if(closing)return;
    if (!dialog.open) origin = { y: scrollY, section: current(), focus: document.activeElement };
    history[replace ? "replaceState" : "pushState"](
      { panel: true, returnable: replace ? history.state?.returnable : true },
      "", id==="resume"?"#resume":"/projects/" + id + "/"
    );
    show(id);
  }
  function restore() {
    if (!dialog.open || closing) return;
    closing = true;
    const finish = () => {
      dialog.close();
      dialog.classList.remove("leaving");
      closing=false;
      origin?.focus?.focus({preventScroll:true});
      const y=origin?.y ?? (location.hash==="#home"?0:sections[1].offsetTop);
      scrollTo({top:y,behavior:"instant"});
      requestAnimationFrame(()=>{if(!dialog.open)scrollTo({top:y,behavior:"instant"});});
    };
    if(reduced.matches){finish();return;}
    dialog.classList.add("leaving");
    closeTimer=setTimeout(finish,540);
  }
  function route(){
    const id=location.pathname.split("/")[2];
    if(location.hash==="#resume") show("resume");
    else if(ids.includes(id)) show(id);
    else if(dialog.open) restore();

  }
  function closePanel(){
    if(closing)return;
    if(history.state?.returnable) history.back();
    else {
      history.replaceState(null,"","/#work");
      restore();
    }
  }
  document.querySelectorAll("[data-id]").forEach(link=>{
    link.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
      e.preventDefault();
      openPanel(link.dataset.id);
    };
  });
  document.querySelector("#close").onclick=closePanel;
  dialog.oncancel=e=>{e.preventDefault();closePanel()};
  document.querySelectorAll('a[href="#resume"]').forEach(a=>a.onclick=e=>{e.preventDefault();openPanel("resume")});
  window.addEventListener("popstate",route);
  route();

  function current(){
    return sections.findLastIndex(s=>s.getBoundingClientRect().top<=innerHeight*.45);
  }
  let locked=0,lastWheel=0;
  window.addEventListener("wheel",e=>{
    if(dialog.open||e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||!e.cancelable) return;
    const now=performance.now(),gap=now-lastWheel;
    lastWheel=now;
    if(now<locked || (locked && gap<125)){
      e.preventDefault();return;
    }
    locked=0;
    const dir=Math.sign(e.deltaY),i=current(),r=sections[i].getBoundingClientRect();
    if(dir>0?r.bottom>innerHeight+2:r.top < -2) return;
    const target=sections[i+dir];
    if(!target||Math.abs(e.deltaY)<1) return;
    e.preventDefault();
    locked=now+(reduced.matches?220:570);
    target.scrollIntoView({block:dir>0?"start":"end",behavior:reduced.matches?"instant":"smooth"});
  },{passive:false});
  const entrance = new IntersectionObserver(entries=>{
    for(const entry of entries){
      const items=entry.target.querySelectorAll(".hero .wrap>*,section>small,section>h2,.project,#about>div:first-child,article,.skillbar,#skills dl>div,.pitch,.bio,.contactTop img,.channels,footer");
      items.forEach((item,i)=>{
        item.style.setProperty("--delay",Math.min(i,6)*85+"ms");
        item.classList.toggle("arrive",entry.isIntersecting);
      });
    }
  },{rootMargin:"-24% 0px -24% 0px"});
  sections.forEach(s=>entrance.observe(s));

  // A signal branches through a network of processing nodes.
  const canvas=document.querySelector("canvas"),ctx=canvas.getContext("2d");
  let width,height,frame,active=false,background;
  const nodes=[[0,.5],[.21,.5],[.39,.22],[.39,.5],[.39,.78],[.61,.22],[.61,.5],[.61,.78],[.8,.5],[1,.5]];
  const edges=[[0,1],[1,2],[1,3],[1,4],[2,5],[3,6],[4,7],[5,8],[6,8],[7,8],[8,9]];
  function dot(x,y,r,color){
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
  }
  function prepare(){
    width=canvas.clientWidth;height=canvas.clientHeight;
    const d=Math.min(devicePixelRatio,2);
    canvas.width=width*d;canvas.height=height*d;ctx.scale(d,d);
    background=document.createElement("canvas");
    background.width=canvas.width;background.height=canvas.height;
    for(let x=0;x<width;x+=24)for(let y=0;y<height;y+=24)dot(x,y,.85,"#87cfff35");
    const left=width*(width<760?.25:.44),span=width-left;
    const scale=Math.min(height,span*1.1);
    for(const n of nodes){n[2]=left+n[0]*span;n[3]=height*(width<760?.29:.48)+(n[1]-.5)*scale}
    for(const [i,j] of edges){
      const [,,x,y]=nodes[i],[,,u,v]=nodes[j],m=(x+u)/2;
      for(let k=-6;k<=6;k++){
        ctx.beginPath();ctx.moveTo(x,y+k*1.6);
        ctx.bezierCurveTo(m,y+k*6,m,v+k*6,u,v+k*1.6);
        ctx.lineWidth=k===0?1.5:.7;ctx.strokeStyle=k===0?"#87ceff99":"#539fff44";ctx.stroke();
      }
    }
    nodes.forEach(([,,x,y],i)=>{
      const radius=(i===6?1.5:1)*Math.min(23,span*.035);
      const glow=ctx.createRadialGradient(x,y,0,x,y,radius*3);
      glow.addColorStop(0,"#3296ff99");glow.addColorStop(1,"#2375ff00");
      dot(x,y,radius*3,glow);
      for(const r of [radius,radius*.65]){
        ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.strokeStyle="#76baff99";ctx.stroke();
      }
      dot(x,y,4,"#bcf2ff");
    });
    background.getContext("2d").drawImage(canvas,0,0);
    draw(0);
  }
  function draw(time){
    cancelAnimationFrame(frame);
    ctx.clearRect(0,0,width,height);ctx.drawImage(background,0,0,width,height);
    edges.forEach(([i,j],index)=>{
      const t=(time/3600+index*.287)%1,a=1-t,[,,x,y]=nodes[i],[,,u,v]=nodes[j];
      const px=x+(u-x)*(1.5*a*t+t*t*t),py=y+(v-y)*t*t*(3-2*t);
      dot(px,py,6,"#4ccaff30");dot(px,py,2,"#aeefff");
    });
    if(active&&!reduced.matches)frame=requestAnimationFrame(draw);
  }
  prepare();
  new IntersectionObserver(([e])=>{active=e.isIntersecting;draw(performance.now())}).observe(canvas);
  window.addEventListener("resize",prepare);
  reduced.addEventListener("change",prepare);
})();
