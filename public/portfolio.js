(() => {
  const dialog = document.querySelector("dialog");
  if (dialog.dataset.ready) return;
  dialog.dataset.ready = "yes";
  const cases = {
    axcellent: {
      name:"AXcellent", category:"MULTI-AGENT · RAG", tagline:"에이전트가 협업하는 사내 업무 자동화 솔루션. 판단은 AI가, 검증은 코드가, 위험한 조치는 사람이 맡습니다.",
      period:"2026.10 – 2026.12", team:"6명 · 팀 프로젝트", role:"총괄·아카이브·인사 AI 개발", repo:"Axcellent-bs",
      stack:["Python","FastAPI","asyncio","Pydantic","httpx","pytest","A2A (Agent Card)","Gemini Embedding","SQLite","TOML","LLM Structured Output"],
      overview:"총괄 AI가 고객 의뢰를 분류하고 각 에이전트에 A2A로 전달하는 업무 자동화 서비스입니다. 위험한 쓰기 작업은 안전 관문의 승인을 거치고, 해결한 사건과 결정을 카드로 기록하여 다음 의뢰에 활용합니다.",
      flow:[
        ["의뢰 접수·분류","LLM 구조화 출력으로 닫힌 24개 업무 중 선택. 확신도 0.6 미만은 되묻고 입력값은 코드로 검증합니다."],
        ["에이전트 간 협업","총괄 AI가 기획·재무·아카이브 등 에이전트의 A2A skill을 정해진 순서로 호출합니다."],
        ["실행·안전 검증","쓰기 단계는 안전 관문에서 승인 기록을 재조회하고 승인된 요청만 재개합니다."],
        ["기억·재사용","아카이브 AI가 장애 및 결정 카드를 기록하고 RAG 검색으로 과거 사례·기각된 안을 추천·경고합니다."],
        ["평가·개선","인사 AI가 작업 시간과 재시도를 기준값에 비교하고 반복 지연을 총괄 AI에 전달합니다."]
      ],
      architecture:"<figure class='arch-figure'><a href='/axcellent-architecture.webp' target='_blank' rel='noopener'><img src='/axcellent-architecture.webp' alt='AXcellent 접속 계층, FastAPI 백엔드, 13개 AI 에이전트, 저장소 및 외부 서비스 시스템 구조도' width='2048' height='1418' loading='lazy'></a><figcaption>시스템 구조도 · 2026.12.01 dev 코드 기준 (클릭하여 확대)</figcaption></figure><figure class='arch-figure'><a href='/axcellent-orchestration.png' target='_blank' rel='noopener'><img src='/axcellent-orchestration.png' alt='AXcellent 총괄 AI, A2A 에이전트 직접 협업, 안전 규칙, 회사 기억 RAG 및 LLM 오케스트레이션 구조도' width='2600' height='1600' loading='lazy'></a><figcaption>에이전트 오케스트레이션 구조도 · 총괄 분류·배분, A2A 협업과 안전 관문 (클릭하여 확대)</figcaption></figure>",
      deployment:"React/Vite 프론트엔드 → Cloudflare·nginx → FastAPI 백엔드. 13개 에이전트는 A2A로 연결되며 안전 관문·메모리 서비스를 분리했습니다. 이벤트는 Redis Streams, 서비스별 저장은 SQLite, 설정 시 PostgreSQL + pgvector를 활용합니다. GitHub dev 브랜치 CI 통과 후 운영 서버 자동 배포 구조입니다.",
      duties:[
        ["총괄 AI","고객 의뢰를 구조화 출력으로 분류·전달하고 승인 후 작업 재개, 반복 지연 진단 및 장애 영향 분석을 구현."],
        ["아카이브 AI","과거 장애·기각된 안을 Gemini 임베딩으로 검색하고, 중복 결정을 유사도와 LLM 판정으로 병합. 장애 카드는 병합에서 제외."],
        ["인사 AI","작업 시간과 재시도를 TOML 기준값으로 평가하고, 조직 변동 입력은 LLM 구조화 출력 및 날짜 검증으로 처리."]
      ],
      metrics:[["94.44%","Gemini Recall@1 · 검색"],["98.15%","Gemini Recall@5 · 검색"],["96.88%","카드 연결 정확도 · 32건"],["0건","오병합 · 중복 10건"]],
      evalSummary:"검색 재현율을 우선해 Gemini 임베딩을 선정하고, 연결·병합 판단을 별도로 검증했습니다. 카드 연결은 정확도 96.88%·정밀도 100%·재현율 95%, 중복 10건 평가에서 오병합 0건이었습니다. 의뢰 분류는 24개 업무 목록과 확신도 기준을 적용했습니다.",
      evalLimit:"검색 방식 4종·임베딩 모델 3종 비교 및 연결·병합·의뢰 분류 하네스별 1회 실측입니다. 평가 데이터 및 합성 테스트 기준이며 운영 성능과 구분합니다. CPU 모델과 API 모델의 실행 시간은 직접 비교하지 않습니다. 인사 AI는 기준값 기반 평가를 구현했으며 별도 정량 성능 실측은 제시하지 않습니다.",
      evaluation:`
      <details class="evidence-fold"><summary>01. 임베딩 검색 비교 · 카드 620장 / 질의 100건</summary><div class="fold-body"><div class="eval-table-wrap"><table class="eval-table"><thead><tr><th>모델</th><th>Recall@1</th><th>Recall@5</th><th>MRR</th><th>오연결률</th><th>소요 시간</th></tr></thead><tbody>
      <tr><th>Gemini</th><td><strong>94.44%</strong></td><td><strong>98.15%</strong></td><td>0.9519</td><td>23.08%</td><td>약 48초</td></tr>
      <tr><th>OpenAI</th><td>79.63%</td><td>87.04%</td><td>0.8256</td><td><strong>7.69%</strong></td><td>약 22초</td></tr>
      <tr><th>EmbeddingGemma (CPU)</th><td>79.63%</td><td>83.33%</td><td>0.8093</td><td>46.15%</td><td>약 10분</td></tr></tbody></table></div>
      <p class="eval-note">Gemini는 검색 재현율이 높았지만 OpenAI보다 오연결 위험과 소요 시간이 컸습니다. 검색 후보를 넓게 찾는 것과 안전하게 연결하는 것을 분리해야 하는 이유입니다.</p></div></details>
      <details class="evidence-fold"><summary>02. 카드 연결·자동 병합 · 연결 32건 / 중복 10건</summary><div class="fold-body"><div class="eval-table-wrap"><table class="eval-table"><thead><tr><th>모델</th><th>연결 정확도</th><th>정밀도</th><th>재현율</th><th>오병합</th><th>자동 병합</th></tr></thead><tbody>
      <tr><th>Gemini</th><td>96.88% (31/32)</td><td>100%</td><td>95%</td><td>0/10</td><td>6/10</td></tr>
      <tr><th>OpenAI</th><td>96.88% (31/32)</td><td>100%</td><td>95%</td><td>0/10</td><td>3/10</td></tr>
      <tr><th>EmbeddingGemma</th><td>93.75% (30/32)</td><td>100%</td><td>90%</td><td>0/10</td><td>1/10</td></tr></tbody></table></div>
      <p class="eval-note">팀과 함께 정밀도·재현율·오병합 건수를 평가 기준으로 설계했습니다. 잘못 병합하면 기록이 훼손되므로 자동 처리율을 일부 포기하고 애매한 사례는 사람 검토로 전환했습니다. 기존 Dice 방식의 별도 합성 평가에서는 정확도 43.8% → 96.9%를 확인했습니다.</p></div></details>
      <details class="evidence-fold"><summary>03. 총괄 의뢰 분류 · 합성 30건</summary><div class="fold-body"><div class="eval-table-wrap"><table class="eval-table"><thead><tr><th>모델</th><th>전체 정답</th><th>업무 유형 정답</th><th>오라우팅</th></tr></thead><tbody><tr><th>Haiku</th><td>25/30 (83.3%)</td><td>17/19</td><td>1건</td></tr><tr><th>Gemma</th><td>26/30 (86.7%)</td><td>19/19</td><td>1건</td></tr></tbody></table></div>
      <p class="eval-note">Haiku 확신도 임계값 0.5~0.8에서는 25건 정답, 0.9에서는 16건 정답과 10건 되묻기가 발생했습니다. 임계값을 높이면 자동 처리량이 감소하는 상충 관계를 확인했습니다.</p></div></details>
      `,
      evaluationSource:"https://drive.google.com/drive/folders/1XLRKTZMNKaVimqGYKAh95p2BMa7ae7wk",
      rationale:[
        ["A2A와 역할별 서비스 분리","한 LLM이 모든 업무를 처리하는 대신 총괄이 닫힌 업무 목록을 분류하고 각 에이전트가 독립적으로 실행합니다. 호출 비용과 네트워크 지연이 발생할 수 있지만 책임 경계와 검증 지점을 명확하게 유지합니다."],
        ["검색과 상태 변경의 분리","Dense 임베딩으로 과거 사례를 넓게 검색하고 코사인 기준과 LLM 3분류로 연결을 판단합니다. 자동 병합·쓰기 작업은 별도 안전 제어를 거치므로 속도보다 오병합과 위험한 실행 방지를 우선합니다."],
        ["이벤트와 기준값 기반 진단","Redis Streams로 이벤트를 전달하고 인사 AI는 실행 시간과 재시도를 TOML 기준값에 비교합니다. 모델의 주관적 판단에 의존하지 않고 반복 지연을 총괄에 전달할 수 있도록 구성했습니다."]
      ],
      issues:[
        ["의뢰 분류 오류와 위험한 쓰기 요청","LLM이 목록에 없는 업무를 생성하거나 모호한 요청에도 확신할 수 있었습니다.","닫힌 목록 24개만 선택하게 하고 코드로 검증. 0.6 미만 확신도는 되묻고 쓰기 작업은 승인 상태를 재조회합니다.","합성 평가 30문장 중 정답 25개, 되묻기 4개."],
        ["승인 이후 대기하던 작업 재개","승인 결과 수신 경로가 없어 요청이 자동 거절될 수 있었습니다.","승인 이벤트 review_id와 대기 요청을 대조하고 안전 관문 승인 기록을 재조회. 동일한 멱등성 키로 재요청합니다.","모의 안전 관문에서 재개 확인, 승인 연동 테스트 13개 추가."],
        ["표현만 다른 중복 결정 병합","Dice 글자 겹침 방식은 같은 뜻이어도 표현이 다르면 누락했습니다.","Gemini 임베딩·코사인 유사도(하한 0.8184, 자동 0.9101)로 후보를 좁힌 뒤 LLM 3분류. 애매하면 사람 승인, 자동 병합은 되돌리기 가능.","합성 32쌍에서 정확도 43.8% → 96.9%, 재현율 95%. 별도 중복 10건 평가에서 오병합 0건."]
      ],
      result:"의뢰 판단부터 에이전트 협업·승인·기억까지 연결되는 구조를 구현했습니다."
    },
    basisi: {
      name:"BASISI", category:"DB FILTERING · LLM RERANKING", tagline:"검증 가능한 시터 데이터를 바탕으로 부모의 조건에 맞는 후보를 찾고, AI가 추천 순위와 이유를 제공합니다.",
      period:"2026.03 – 2026.06", team:"5명 · 팀 프로젝트", role:"도메인 설계 · 검색/추천 API · LLM 추천", repo:"haakim7/Basisi",
      stack:["Java 17","Spring Boot 3.3","JPA","QueryDSL","PostgreSQL","H2","OpenAI API (gpt-4o-mini)","WebClient","Swagger","Docker","Render"],
      overview:"부모가 시터의 이력·자격·활동 데이터를 직접 검토하고 AI 추천으로 탐색 시간을 줄이는 베이비시터 검증·매칭 플랫폼입니다. 부모는 돌봄 조건을 등록하고 지역·정렬 조건으로 시터를 검색하거나 AI 추천의 매칭 점수와 추천 이유를 확인한 뒤 예약을 신청합니다. 시터는 활동 범위·희망 시급·지역·선호 연령 등의 프로필을 관리하고 예약 요청을 수락하거나 거절합니다. DB가 후보를 먼저 정하고 LLM은 후보의 순서와 추천 이유만 작성하도록 책임을 나눴습니다.",
      flow:[["조건 입력","나이대·성별·경력·국적·지역 조건을 입력합니다."],["후보 검색","QueryDSL 및 CASE WHEN으로 일치 개수를 점수화합니다. 완전 일치 → 1개 완화 → 인기 시터 순으로 탐색합니다."],["LLM 재순위","요청 인원의 3배, 최소 20명 기준으로 후보를 확보하고 WebClient로 OpenAI API를 호출합니다."],["검증 및 폴백","strict JSON 스키마, 시터 ID와 순위를 검증합니다. 오류 발생 시 알고리즘 추천을 반환합니다."]],
      architecture:"<figure class='arch-figure'><a href='/basisi-architecture.png' target='_blank' rel='noopener'><img src='/basisi-architecture.png' alt='BASISI React 프론트엔드, Spring Boot, DB 기반 후보 탐색 및 OpenAI 재순위, 예약 SSE 알림, 선택형 Redis와 Kafka 시스템 구조도' width='2600' height='1750' loading='lazy'></a><figcaption>BASISI 시스템 구조도 · GitHub main a222fc8 코드 기준 (클릭하여 확대)</figcaption></figure>", archFlow:["부모 · 시터 웹 화면","Spring Boot REST API · JWT","JPA / QueryDSL · H2 / PostgreSQL","후보 확정 → OpenAI API 재순위","검증 / 캐싱 / 폴백 → 추천 결과"],
      deployment:"Render에서 React/Vite 프론트엔드를 서비스하고, 백엔드는 Java 17 Docker 이미지로 실행할 수 있도록 구성했습니다. Swagger로 API를 제공하며, 저장소 기본 설정은 H2 파일 DB, local 프로필은 PostgreSQL입니다. Redis 잠금과 Kafka 이벤트 처리 기능은 선택적으로 활성화하는 구조입니다.", live:"https://basisi-frontend.onrender.com/",
      duties:[["도메인 모델링","회원·시터 프로필·예약·리뷰·활동 점수 도메인을 JPA로 모델링하고 CRUD API 구현."],["검색 및 추천","지역·성별·최소 경력, 페이징과 정렬을 QueryDSL로 구현. 5조건 점수 기반 3단계 완화 추천."],["LLM 연동","WebClient를 통한 재순위 및 추천 사유 생성, 응답 검증과 폴백·호출 제어 구현."]],
      metrics:[["5개","추천 조건"],["3단계","후보 탐색 완화"],["30분","동일 입력 캐시"],["15초","LLM 타임아웃"]],
      evalSummary:"DB 후보 확정과 LLM 재순위를 분리하고, 응답 검증 실패 또는 외부 API 장애 시 알고리즘 추천으로 복구하도록 구현했습니다.",
      evalLimit:"아래 값은 구현된 설계 설정이며 성능 측정 결과는 아닙니다. 추천 정확도·응답 시간의 정량 벤치마크는 확보되지 않았습니다.",
      evaluation:`<details class="evidence-fold"><summary>후보 유효성·장애 대응 검증 기준</summary><div class="fold-body"><div class="case-cards"><article><h4>후보 유효성</h4><p>DB에서 확보한 후보의 ID와 LLM 순위·응답 스키마를 검증합니다. 후보 규모는 요청 수의 3배 또는 최소 20명입니다.</p></article><article><h4>장애 대응</h4><p>API 실패·형식 오류·키 미설정 시 알고리즘 추천으로 복구하도록 구현했습니다. 캐시와 호출 제한은 비용·지연 제어를 위한 설정입니다.</p></article></div><p class="eval-note">향후 비교 지표: 조건 충족률·유효 ID 비율·추천 응답 지연·폴백 발생률. 실제 측정값으로 표기하지 않습니다.</p></div></details>`,
      rationale:[["DB 후보 확정 → LLM 재순위","LLM 단독 추천은 존재하지 않는 시터를 생성할 위험이 있습니다. DB 후보를 확정한 뒤 LLM에 순위와 이유 생성만 허용해 자유로운 생성 범위를 제한했습니다."],["조건 완화와 폴백","완전 일치 후보가 부족할 경우 조건을 단계적으로 완화합니다. LLM 장애에도 기본 추천을 제공하는 대신 개인화 추천 품질이 떨어질 수 있습니다."],["캐시와 타임아웃","반복 입력의 외부 호출을 줄이고 장시간 대기를 제한합니다. 최신 데이터가 캐시에 즉시 반영되지 않을 수 있다는 상충 관계를 고려했습니다."]],
      issues:[["LLM 단독 추천의 신뢰성","DB에 없는 시터가 추천되거나 응답 형식이 깨지고 호출 비용과 지연이 증가할 위험이 있었습니다.","DB가 후보를 확정한 다음 LLM에 재순위와 이유 생성만 담당시킵니다. strict JSON 스키마 적용, ID·순위 검증 실패 시 폴백.","LLM 장애나 API 키 미설정 때도 기본 알고리즘 추천이 동작합니다."],["호출 비용 및 응답 지연","반복 요청마다 외부 API 호출이 필요했습니다.","동일 입력 30분 캐싱, 사용자별 호출 제한(기본 H2 프로필 분당 10회, local 프로필 분당 2회), 타임아웃 15초 적용.","추천 과정에서 LLM 장애에 대비한 기본 결과 제공 경로를 확보했습니다."]],
      result:"DB 후보 확정과 LLM 재순위를 분리해 모델의 잘못된 결과가 서비스의 추천 후보로 이어지지 않도록 설계했습니다."
    },
    runbuddy: {
      name:"RunBuddy", category:"MOBILE · AI CHATBOT · GPS", tagline:"AI 챗봇과의 대화로 맞춤형 러닝 코스를 추천하고, GPS로 실시간 러닝을 기록하는 Android 앱.",
      period:"2025.09 – 2025.12", team:"3명 · 팀 프로젝트", role:"AI 챗봇 · 속도/이동거리 측정", repo:"haakim7/RunBuddy",
      stack:["Kotlin","Android","MVVM","ViewModel","LiveData","Repository","Coroutines / Flow","Google Maps SDK","FusedLocationProviderClient","OpenAI API","Render","Foreground Service","SharedPreferences"],
      overview:"출발지·도착지와 러닝 스타일을 AI 챗봇에 입력하면 OpenAI API를 통해 러닝 코스를 추천받을 수 있는 Android 앱입니다. 챗봇의 응답을 단계별 경로 설명과 지도 표시로 연결하고, 실제 러닝 중에는 GPS 기반으로 거리·페이스·시간과 이동 경로를 확인할 수 있습니다. 러닝을 종료하면 이동 경로와 거리·평균 페이스·운동 시간 등 기록을 확인하고, 갤러리 이미지에 러닝 기록을 합성한 카드도 만들 수 있습니다. 저는 AI 챗봇 개발과 실시간 속도·이동거리 측정을 담당했습니다.",
      flow:[["AI 챗봇 대화 입력","사용자가 입력한 출발지·도착지·러닝 스타일 등 코스 추천에 필요한 조건을 대화에서 파악합니다."],["AI 서버와 OpenAI 연동","Android 앱이 Render에 배포된 AI 서버에 추천을 요청하고, 서버가 OpenAI API를 호출해 코스 추천 응답을 생성합니다. API 키는 서버 환경 변수로 관리합니다."],["추천 코스 안내","챗봇의 응답을 단계별 경로 설명으로 제공하고 지도 화면에 연결해 사용자가 추천 코스를 지도에서 확인한 후 러닝을 시작할 수 있도록 구성합니다."],["실시간 러닝 트래킹","Foreground Service에서 FusedLocationProviderClient를 통해 위치를 수집하고 Haversine 공식으로 이동거리를 산출합니다. 이상 이동은 제외하고 최근 위치 10개 기준으로 페이스를 계산합니다."],["러닝 기록 저장 및 조회","Google Maps SDK의 Polyline으로 실제 이동 경로를 시각화하고 거리·시간·페이스 등 기록을 SharedPreferences에 저장해 조회합니다. 종료 후 상세 화면에서 실제 이동 경로와 거리·평균 페이스·시간을 확인할 수 있습니다."],["러닝 카드 생성","갤러리에서 선택한 사진에 러닝 기록을 합성해 이미지로 남기는 기능을 제공하며, Canvas / Bitmap 기반 이미지 처리를 활용합니다."]],
      architecture:"<figure class='arch-figure'><a href='/runbuddy-architecture.png' target='_blank' rel='noopener'><img src='/runbuddy-architecture.png' alt='RunBuddy Android 앱, Render AI 챗봇 서버, OpenAI API, GPS 측정, 지도와 기록 저장 시스템 구조도' width='2400' height='1550' loading='lazy'></a><figcaption>RunBuddy 시스템 구조도 · README 및 이력서 기반 논리 구성 (클릭하여 확대)</figcaption></figure>",
      deployment:"Android 앱은 MVVM과 Repository 패턴으로 화면 상태와 데이터 계층을 분리했습니다. AI 챗봇 요청은 Render에 배포한 AI 서버를 통해 OpenAI API로 전달하며, API 키는 서버 환경 변수로 관리합니다. GPS 위치 수집은 Foreground Service와 FusedLocationProviderClient를 이용하고, 지도는 Google Maps SDK, 기록 저장은 SharedPreferences를 사용합니다.",
      duties:[["AI 챗봇 개발 · 코스 추천","OpenAI API 기반 코스 추천 챗봇 개발. 대화에서 출발지·도착지·러닝 스타일을 파악하고 추천 결과를 단계별 경로 설명 및 지도 표시와 연동하고, 추천 코스 확인에서 러닝 시작까지 이어지는 사용자 흐름을 구현했습니다."],["GPS 거리·속도 측정","위치 수신, Haversine 거리 계산, 이상 이동 제거 및 최근 위치 기반 페이스 산출."],["AI 서버 배포 · 앱 연동","AI 서버를 Render에 배포하고 Android 앱과 연동했습니다. OpenAI API 키를 서버 환경 변수로 관리하고 MVVM 기반으로 화면 상태와 데이터 계층을 분리했습니다."]],
      metrics:[["1m 초과","유효 이동 하한"],["30m 미만","유효 이동 상한"],["10개","최근 위치 기반 페이스"],["10초","페이스 계산 주기"]],
      evalSummary:"GPS 이상 이동을 제외하고 최근 위치 기반 페이스를 계산하도록 구현했습니다. 실제 앱 시연에서 대화형 코스 추천과 지도 확인, 러닝 중 거리·페이스·시간 표시 및 종료 기록을 검증했습니다.",
      evalLimit:"아래 값은 GPS 거리·페이스 계산의 구현 기준이며, GPS 오차율과 챗봇 추천 정확도의 정량 비교 수치는 기록되어 있지 않습니다.",
      evaluation:`<details class="evidence-fold"><summary>GPS 이상값 제어·챗봇 기능 검증 기준</summary><div class="fold-body"><div class="case-cards"><article><h4>GPS 이상값 제어</h4><p>정지 중 위치 흔들림과 비정상 좌표 이동을 제외해 거리의 과대 누적을 방지합니다. 실제 러닝 중 기록 표시 및 종료 결과를 확인했습니다.</p></article><article><h4>챗봇 기능 검증</h4><p>대화 입력 → 코스 추천 → 지도 확인 → 러닝 시작을 실제 앱 시연으로 확인했습니다. 이는 기능 검증이며 추천 정확도 실측은 아닙니다.</p></article></div><p class="eval-note">향후 비교 지표: 기준 거리 대비 오차율, 페이스 변동량, 코스 추천 성공률 및 응답 지연.</p></div></details>`,
      rationale:[["MVVM과 AI 요청 경로 분리","화면 상태와 데이터 처리 책임을 분리하고 OpenAI 요청은 Render 서버로 위임합니다. 외부 요청 지연이 추가되지만 API 키를 앱에 노출하지 않고 관리합니다."],["GPS 수집과 거리 계산 분리","백그라운드에서도 위치를 받는 Foreground Service와 Haversine 계산을 분리합니다. 1m 이하·30m 이상 필터는 GPS 잡음을 줄이는 대신 일부 실제 이동이 누락될 수 있습니다."],["최근 위치 기반 페이스","단일 좌표 간 속도 대신 최근 위치 10개를 이용해 10초마다 계산합니다. 순간 변화에 대한 반응을 일부 포기하고 표시 안정성을 우선했습니다."]],
      issues:[["GPS 흔들림으로 거리·페이스 왜곡","정지해도 GPS 추정 좌표가 변하고 간헐적으로 튀어서 단순 누적 방식이 거리와 페이스를 왜곡했습니다.","Haversine으로 좌표 간 거리를 계산하고 1m 이하 및 30m 이상의 이동은 누적에서 제외. 최근 위치 10개 기준으로 10초마다 min/km 페이스 산출, 비정상 값 필터링.","실제 러닝 테스트에서 거리·평균 페이스·시간이 실시간으로 안정적으로 표시되었습니다."]],
      result:"AI 챗봇의 대화형 코스 추천과 GPS 기반 러닝 측정을 하나의 앱에 연결했습니다. 2025.11.26 평택대학교 주최 스마트콘텐츠 학술제 대상을 수상했으며, 실제 시연에서는 추천 코스 조회, 러닝 도중 GPS 경로 표시, 종료 후 기록 확인 및 사진과 러닝 기록 합성을 확인할 수 있습니다."
    }
  };
  const ids = Object.keys(cases);

  const panel = document.querySelector("#detail");
  const prev = document.querySelector("#prev");
  const next = document.querySelector("#next");
  const section = (label,title,html,id) => '<section class="case-section"'+(id?' id="case-'+id+'"':'')+'><small>'+label+'</small><h3>'+title+'</h3>'+html+'</section>';
  const cards = items => '<div class="case-cards">'+items.map(([title,body])=>'<article><h4>'+title+'</h4><p>'+body+'</p></article>').join('')+'</div>';
  const flow = items => '<ol class="case-flow">'+items.map(([title,body])=>'<li><h4>'+title+'</h4><p>'+body+'</p></li>').join('')+'</ol>';
  function runbuddyMedia() {
    const demos=[
      {file:"chatbot-demo.mp4",poster:"chat.webp",title:"AI 챗봇 코스 추천",description:"홈 화면에서 AI 챗봇에 출발지와 목적지를 입력하고, 추천 경로를 지도에서 확인한 뒤 러닝을 시작하는 과정입니다."},
      {file:"tracking-demo.mp4",poster:"record.webp",title:"실시간 러닝 트래킹 및 기록",description:"러닝 중 거리·페이스·시간과 실제 이동 경로를 확인하고, 종료 후 러닝 기록을 조회하는 과정입니다."}
    ];
    const screens=[
      {file:"chat.webp",w:945,h:2048,title:"AI 챗봇 대화",description:"출발지와 도착지를 자연어로 입력하면 AI가 단계별 러닝 코스를 추천합니다."},
      {file:"route.webp",w:945,h:2048,title:"추천 코스 지도",description:"챗봇의 추천 경로를 지도에 표시해 러닝 전 확인할 수 있습니다."},
      {file:"record.webp",w:945,h:2048,title:"러닝 종료 및 기록 확인",description:"이동 경로와 거리·평균 페이스·운동 시간을 확인합니다."},
      {file:"share.webp",w:810,h:1037,title:"러닝 카드 이미지",description:"갤러리 사진에 러닝 기록을 합성해 이미지로 남깁니다."}
    ];
    return '<div class="runbuddy-media"><h4 class="runbuddy-media-heading">실제 앱 시연 영상</h4><div class="runbuddy-demos">'+demos.map((d,i)=>'<figure class="runbuddy-demo"><div class="runbuddy-player"><video controls playsinline preload="metadata" poster="/runbuddy/'+d.poster+'" width="720" height="1560" aria-label="'+d.title+'"><source src="/runbuddy/'+d.file+'" type="video/mp4">동영상 재생을 지원하지 않는 브라우저입니다. <a href="/runbuddy/'+d.file+'">영상 열기</a></video></div><figcaption><h5><span>0'+(i+1)+'</span> '+d.title+'</h5><p>'+d.description+'</p></figcaption></figure>').join('')+'</div><h4 class="runbuddy-media-heading">주요 기능 화면</h4><div class="runbuddy-screens">'+screens.map((d,i)=>'<figure><a class="runbuddy-screen-image" href="/runbuddy/'+d.file+'" target="_blank" rel="noopener" aria-label="'+d.title+' 원본 확대"><img src="/runbuddy/'+d.file+'" width="'+d.w+'" height="'+d.h+'" loading="lazy" alt="'+d.title+' 실제 앱 화면"></a><figcaption><h5><span>0'+(i+1)+'</span> '+d.title+'</h5><p>'+d.description+'</p></figcaption></figure>').join('')+'</div></div>';
  }
  function basisiMedia() {
    const screens=[
      {file:"parent-profile.webp",title:"부모 프로필 · 돌봄 정보",description:"아이 정보, 가구 형태 및 돌봄 요청 조건을 역할별 프로필에 등록합니다."},
      {file:"ai-recommend.webp",title:"AI 추천 시터",description:"프로필에 맞는 추천 후보의 매칭 점수와 추천 이유를 확인하고 상세 정보를 살펴볼 수 있습니다."},
      {file:"reservation.webp",title:"예약 신청",description:"선택한 시터에게 시작·종료 시각과 요청 메모를 지정하여 돌봄 예약을 신청합니다."},
      {file:"sitter-activities.webp",title:"시터 프로필 · 가능 활동",description:"시터가 가능한 돌봄 활동을 선택하고 저장합니다. 희망 시급, 활동 지역 등도 관리할 수 있습니다."}
    ];
    return '<div class="runbuddy-media basisi-media"><h4 class="runbuddy-media-heading">서비스 기능 안내 영상</h4><figure class="basisi-demo"><video controls playsinline preload="metadata" poster="/basisi/poster.webp" width="1920" height="1080" aria-label="BASISI 실제 화면 캡처 기반 기능 안내 영상"><source src="/basisi/demo.mp4" type="video/mp4">동영상 재생을 지원하지 않는 브라우저입니다. <a href="/basisi/demo.mp4">영상 열기</a></video><figcaption><h5>부모 · 시터 이용 흐름</h5><p>기존 실제 서비스 화면 캡처를 기반으로 편집한 기능 안내 영상입니다. 부모 프로필과 시터 검색·AI 추천·예약 신청, 시터 프로필 및 역할별 예약 관리 기능을 소개합니다.</p></figcaption></figure><h4 class="runbuddy-media-heading">주요 기능 화면</h4><div class="basisi-screens">'+screens.map((d,i)=>'<figure><a class="basisi-screen-image" href="/basisi/'+d.file+'" target="_blank" rel="noopener" aria-label="'+d.title+' 화면 확대"><img src="/basisi/'+d.file+'" loading="lazy" alt="'+d.title+' 서비스 화면"></a><figcaption><h5><span>0'+(i+1)+'</span> '+d.title+'</h5><p>'+d.description+'</p></figcaption></figure>').join('')+'</div></div>';
  }
  // Each editable draw.io file and its independently replaceable preview share a file stem.
  const diagramFiles = {
    axcellent: [
      ["axcellent-system", "AXcellent 시스템 아키텍처", "2026.12.01 dev 코드 기반 논리 구성",1330],
      ["axcellent-orchestration", "총괄 AI와 에이전트 오케스트레이션", "업무 분류·A2A 협업·안전 관문 및 기억의 핵심 흐름",1168]
    ],
    basisi: [["basisi-system", "BASISI 검색·추천 시스템 아키텍처", "GitHub main a222fc8 코드 기반 논리 구성",1254]],
    runbuddy: [["runbuddy-system", "RunBuddy AI 챗봇·GPS 시스템 아키텍처", "README 및 이력서 기반 논리 구성",1024]]
  };
  const diagrams = id => diagramFiles[id].map(([file,title,caption,height]) =>
    '<figure class="diagram-figure"><div class="diagram-heading"><h4>'+title+'</h4><a href="/diagrams/'+file+'.drawio" download>draw.io 원본 다운로드</a></div><a href="/diagrams/'+file+'.png" target="_blank" rel="noopener" aria-label="'+title+' 원본 확대"><img src="/diagrams/'+file+'.png" alt="'+title+' · 주요 구성 요소와 데이터 흐름" width="2240" height="'+height+'" loading="lazy"></a><figcaption>'+caption+' · 이미지를 클릭하여 확대</figcaption></figure>'
  ).join('');
  const jump = id => {
    const target=panel.querySelector('#case-'+id);
    if(target) dialog.scrollTo({top: target.getBoundingClientRect().top-dialog.getBoundingClientRect().top+dialog.scrollTop-dialog.querySelector('.bar').offsetHeight-16,behavior:"instant"});
  };
  function renderCase(c, card) {
    const id=card.dataset.id;
    const chips='<div class="case-chips">'+c.stack.map(s=>'<span>'+s+'</span>').join('')+'</div>';
    const meta='<dl class="case-meta">'+[['PERIOD',c.period],['TEAM',c.team],['ROLE',c.role]].map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>';
    const sources='<div class="case-sources"><small>PROJECT SOURCE</small><a href="https://github.com/'+c.repo+'" target="_blank" rel="noopener">GitHub · '+c.repo+' ↗</a>'+(c.live?'<a href="'+c.live+'" target="_blank" rel="noopener">배포 사이트 ↗</a>':'')+'</div>';
    const metrics='<div class="case-metrics">'+c.metrics.map(([value,label])=>'<div><strong>'+value+'</strong><p>'+label+'</p></div>').join('')+'</div>';
    const arch=c.architecture || '<ol class="arch-flow">'+c.archFlow.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
    const issues='<div class="case-issues">'+c.issues.map(([title,problem,solution,result],i)=>'<article><h4><span>'+String(i+1).padStart(2,'0')+'</span> '+title+'</h4><dl>'+[['문제·원인',problem],['해결',solution],['결과',result]].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl></article>').join('')+'</div>';
    const media=id==='axcellent'?'<figure class="case-video"><video controls playsinline preload="metadata" width="1920" height="1080" aria-label="AXcellent 캣북스 서비스 시연 영상"><source src="/axcellent-demo.mp4" type="video/mp4">브라우저에서 동영상을 재생할 수 없습니다. <a href="/axcellent-demo.mp4">영상 열기</a></video><figcaption>AXcellent 캣북스 시연</figcaption></figure>':id==='runbuddy'?runbuddyMedia():basisiMedia();
    const evaluation='<div class="evaluation-summary"><small>평가 결론</small><p>'+c.evalSummary+'</p><p class="evaluation-limit"><strong>평가 범위</strong> '+c.evalLimit+'</p></div>'+metrics+c.evaluation+(c.evaluationSource?'<div class="case-sources evidence-source"><small>EVALUATION SOURCE</small><a href="'+c.evaluationSource+'" target="_blank" rel="noopener">모델·규칙 비교 및 하네스 참고자료 ↗</a></div>':'');
    const shortcuts='<div class="case-jumps" aria-label="프로젝트 상세 목차">'+[['design','설계'],['evaluation','성능 평가'],['architecture','아키텍처'],['troubleshooting','트러블슈팅'],['media','시연']].map(([id,label])=>'<button type="button" data-jump="'+id+'">'+label+'</button>').join('')+'</div>';
    return '<div class="case-hero"><small>'+c.category+' / TEAM PROJECT</small><h2 id="heading">'+c.name+'</h2><p class="case-tagline">'+c.tagline+'</p>'+meta+sources+shortcuts+'</div>'+
      section('OVERVIEW','프로젝트 소개','<p>'+c.overview+'</p>')+
      section('DESIGN','어떻게 설계했는가',flow(c.flow),'design')+
      section('EVALUATION',id==='axcellent'?'데이터 성능 평가':'검증 기준 · 확인 결과',evaluation,'evaluation')+
      section('ARCHITECTURE / DEPLOYMENT','시스템 아키텍처 · 배포','<p>'+c.deployment+'</p>'+diagrams(id)+'<h4 class="rationale-heading">왜 이 구조를 선택했는가</h4>'+cards(c.rationale)+'<details class="evidence-fold"><summary>기존 상세 구조도 및 참고 이미지</summary><div class="fold-body">'+arch+'</div></details>','architecture')+
      section('CONTRIBUTION','담당 업무',cards(c.duties))+
      section('TECH STACK','기술 스택',chips)+
      section('TROUBLESHOOTING','트러블슈팅',issues,'troubleshooting')+
      section('RESULT','성과 및 검증','<p>'+c.result+'</p>')+
      section('DEMO','시연 및 주요 기능 화면',media,'media');
  }
  let closing = false, closeTimer;
  function show(id, sectionId) {
    clearTimeout(closeTimer); closing=false; dialog.classList.remove("leaving");
    prev.hidden=next.hidden=false;
    const card = document.querySelector('.project[data-id="' + id + '"]');
    panel.innerHTML=renderCase(cases[id],card);
    const index = ids.indexOf(id);
    const previousId=ids[(index + ids.length - 1) % ids.length], nextId=ids[(index + 1) % ids.length];
    prev.textContent="← "+cases[previousId].name;
    next.textContent=cases[nextId].name+" →";
    prev.setAttribute("aria-label","이전 프로젝트: "+cases[previousId].name);
    next.setAttribute("aria-label","다음 프로젝트: "+cases[nextId].name);
    prev.onclick = () => openPanel(previousId, true);
    next.onclick = () => openPanel(nextId, true);
    if (!dialog.open) {
      if(!origin) origin={y:workSection.offsetTop,section:sections.indexOf(workSection),focus:null};
      document.documentElement.style.setProperty("--locked-scroll", -origin.y+"px");
      document.documentElement.classList.add("drawer-locked");
      dialog.showModal();
      document.querySelector("#close").focus({preventScroll:true});
    }
    dialog.scrollTop = 0;
    panel.querySelectorAll("[data-jump]").forEach(button=>button.onclick=()=>jump(button.dataset.jump));
    if(sectionId) requestAnimationFrame(()=>jump(sectionId));
  }
  const sections = [...document.querySelectorAll("main>section")];
  const workSection = document.querySelector("#work");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  history.scrollRestoration = "manual";
  let origin = null;
  function openPanel(id, replace = false, trigger = null, sectionId = null) {
    if(closing)return;
    if (!dialog.open) origin = { y: scrollY, section: current(), focus: trigger || document.activeElement };
    history[replace ? "replaceState" : "pushState"](
      { panel: true, returnable: replace ? history.state?.returnable : true },
      "", "/projects/" + id + "/"
    );
    show(id,sectionId);
  }
  function restore() {
    if (!dialog.open || closing) return;
    closing = true;
    panel.querySelectorAll("video").forEach(video=>video.pause());
    const finish = () => {
      const root=document.documentElement;
      const y=origin?.y ?? workSection.offsetTop;
      // Keep the background fixed through native focus restoration and URL changes.
      root.classList.add("drawer-restoring");
      dialog.close();
      dialog.classList.remove("leaving");
      root.classList.remove("drawer-locked");
      scrollTo({top:y,behavior:"instant"});
      origin?.focus?.focus({preventScroll:true});
      requestAnimationFrame(()=>{
        scrollTo({top:y,behavior:"instant"});
        root.classList.remove("drawer-restoring");
        closing=false;
        origin=null;
      });
    };
    if(reduced.matches){finish();return;}
    dialog.classList.add("leaving");
    closeTimer=setTimeout(finish,540);
  }
  function route(){
    const id=location.pathname.split("/")[2];
    if(ids.includes(id)) show(id);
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
      openPanel(link.dataset.id,false,link,link.dataset.section);
    };
  });
  document.querySelector("#close").onclick=closePanel;
  dialog.oncancel=e=>{e.preventDefault();closePanel()};
  window.addEventListener("popstate",route);
  route();

  function current(){
    return sections.findLastIndex(s=>s.getBoundingClientRect().top<=innerHeight*.45);
  }
  // One deliberate wheel gesture moves to exactly one adjacent section.
  // Let overflowing sections scroll naturally (especially on narrow/short screens),
  // and never intercept the project's independent drawer scrollbar.
  let wheelLockedUntil=0, wheelLast=0;
  window.addEventListener("wheel",e=>{
    if(dialog.open||closing||e.ctrlKey||e.shiftKey||!e.cancelable||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||!e.deltaY) return;
    const now=performance.now(), gap=now-wheelLast;
    wheelLast=now;
    if(wheelLockedUntil && (now<wheelLockedUntil||gap<150)){
      e.preventDefault(); return;
    }
    wheelLockedUntil=0;
    const dir=Math.sign(e.deltaY);
    const i=Math.max(0,sections.findLastIndex(s=>s.getBoundingClientRect().top<=3));
    const r=sections[i].getBoundingClientRect();
    // At the top/bottom of an oversized section, go to the adjacent section;
    // within its content, keep normal scrolling so nothing becomes inaccessible.
    if(dir>0 && r.bottom>innerHeight+3) return;
    if(dir<0 && r.top < -3) return;
    const target=sections[i+dir];
    if(!target) return;
    e.preventDefault();
    wheelLockedUntil=now+(reduced.matches?230:660);
    target.scrollIntoView({block:dir>0?"start":"end",behavior:reduced.matches?"instant":"smooth"});
  },{passive:false});

  const entrance = new IntersectionObserver(entries=>{
    for(const entry of entries){
      const items=entry.target.querySelectorAll(".hero .wrap>*,section>small,section>h2,.project,#about>.section-intro,article,.skillbar,#skills dl>div,.pitch,.profile-summary,.channels,footer");
      items.forEach((item,i)=>{
        item.style.setProperty("--delay",Math.min(i,6)*85+"ms");
        item.classList.toggle("arrive",entry.isIntersecting);
      });
    }
  },{rootMargin:"-24% 0px -24% 0px"});
  sections.forEach(s=>entrance.observe(s));

})();
