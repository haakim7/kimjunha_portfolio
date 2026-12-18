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
  panelClickSetup();
  function panelClickSetup() {
    document.querySelector("#detail").addEventListener("click", (event) => {
      const link = event.target.closest("[data-id]");
      if (link) {
        event.preventDefault();
        openPanel(link.dataset.id, true);
      }
    });
  }
  const ids = Object.keys(cases);
  const offline = location.protocol === "file:";
  const panel = document.querySelector("#detail");
  const prev = document.querySelector("#prev");
  const next = document.querySelector("#next");
  function article([title, body]) {
    return (
      "<article><strong>" + title + "</strong><p>" + body + "</p></article>"
    );
  }
  function show(id) {
    const resume = id === "resume";
    prev.hidden = next.hidden = resume;
    if (resume) {
      panel.innerHTML =
        '<small>이력서 요약</small><h2 id="heading">김준하 · AX 엔지니어</h2><a href="mailto:junhak07@naver.com">junhak07@naver.com</a><h4>프로젝트</h4>' +
        Array.from(document.querySelectorAll(".project .copy"))
          .map((c) =>
            article([
              c.querySelector("h3").textContent,
              c.querySelector("p").textContent,
            ]),
          )
          .join("") +
        document.querySelector("#career").innerHTML;
    } else {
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
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  function openPanel(id, replace = false) {
    const url = offline || id === "resume" ? "#" + id : "/projects/" + id + "/";
    history[replace ? "replaceState" : "pushState"](
      { panel: true, returnable: replace ? history.state?.returnable : true },
      "",
      url,
    );
    show(id);
  }
  function route() {
    const id = location.pathname.split("/")[2] || "";
    const hash = location.hash.slice(1);
    if (ids.includes(hash) || hash === "resume") show(hash);
    else if (!offline && ids.includes(id)) show(id);
    else dialog.close();
  }
  function closePanel() {
    if (history.state?.returnable) history.back();
    else {
      history.replaceState(null, "", offline ? "#work" : "/#work");
      dialog.close();
      document.querySelector("#work").scrollIntoView();
    }
  }
  document.querySelectorAll("[data-id]").forEach((link) => {
    if (offline) link.href = "#" + link.dataset.id;
    link.onclick = (e) => {
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      openPanel(link.dataset.id);
    };
  });
  document
    .querySelectorAll("#resume,#resumeBottom")
    .forEach((btn) => (btn.onclick = () => openPanel("resume")));
  document.querySelector("#close").onclick = closePanel;
  dialog.oncancel = (e) => {
    e.preventDefault();
    closePanel();
  };
  window.addEventListener("popstate", route);
  route();
  const canvas = document.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  function draw() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    canvas.width = w * 2;
    canvas.height = h * 2;
    ctx.scale(2, 2);
    for (let row = 0; row < 90; row++) {
      const t = row / 90;
      for (let column = 0; column < 180; column++) {
        const x = column / 180;
        const amplitude = Math.sin(5.8 * x + 1.7 * t);
        const y =
          0.48 +
          0.32 * amplitude +
          0.18 * Math.cos(9 * x - 3 * t) +
          0.42 * (t - 0.5);
        const px = w * (0.28 + 0.8 * x);
        const py = h * y;
        const opacity =
          Math.min(1, x * 1.8) * (0.45 + 0.45 * Math.sin(t * 16 + x * 3));
        ctx.fillStyle =
          "rgba(" +
          (60 + 100 * t) +
          "," +
          (130 + 100 * t) +
          ",255," +
          opacity +
          ")";
        ctx.beginPath();
        ctx.arc(px, py, 0.55 + 1.05 * x, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  draw();
  window.addEventListener("resize", draw);
})();
