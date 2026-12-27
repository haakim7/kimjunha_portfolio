# JUNHA.AX | AX 엔지니어 포트폴리오

**배포 사이트: [https://kimjunha-portfolio.vercel.app/](https://kimjunha-portfolio.vercel.app/)**

Next.js와 React를 기반으로 제작한 김준하의 개인 포트폴리오 웹사이트입니다.  
LLM·RAG 기반 AI 에이전트 설계, 멀티 에이전트 오케스트레이션, 데이터 성능 평가 및 백엔드 개발 경험을 소개합니다.

---

## 📌 주요 기능

- **메인 화면:** AI 에이전트 간 신호 이동과 장치 발광을 표현한 Canvas 애니메이션
- **Profile:** 학력, 경력, 교육, 자격증 및 수상 내역
- **Projects:** 프로젝트별 담당 업무, 시스템 아키텍처, 성능 평가, 시연 영상 및 트러블슈팅
- **How I Work:** 실제 개발 과정에서의 문제 해결 및 기술적 의사결정 사례
- **Skills:** AI·LLM, RAG, 백엔드, 데이터베이스, 인프라 및 모바일 기술 스택
- **Contact:** 이메일 및 GitHub 연결

---

## 💻 주요 프로젝트

| 프로젝트 | 주요 구현 내용 | 기술 스택 |
| --- | --- | --- |
| [AXcellent](https://kimjunha-portfolio.vercel.app/projects/axcellent/) | 사내 업무 자동화, A2A 오케스트레이션, 사람 승인 기반 실행 및 RAG 성능 평가 | Python, FastAPI, A2A, RAG |
| [BASISI](https://kimjunha-portfolio.vercel.app/projects/basisi/) | 베이비시터 검색·매칭, DB 후보 필터링 및 LLM 재순위 추천 | Java, Spring Boot, QueryDSL, OpenAI API |
| [RunBuddy](https://kimjunha-portfolio.vercel.app/projects/runbuddy/) | AI 챗봇 기반 러닝 코스 추천 및 실시간 GPS 트래킹 | Kotlin, Android, Google Maps SDK, OpenAI API |

---

## 📂 주요 파일 구조

```text
kimjunha_portfolio/
├── pages/
│   └── [[...route]].tsx     # 메인 및 프로젝트 상세 경로
├── public/
│   ├── portfolio.js        # 프로젝트 상세 및 화면 인터랙션
│   ├── hero-signals.js     # 메인 배경 신호 애니메이션
│   └── ...                 # 이미지, 파비콘, 프로젝트 자료
├── media/                  # 시연 영상 분할 파일
├── content.html            # 포트폴리오 본문
├── style.css               # 레이아웃 및 디자인
├── next.config.mjs         # 정적 빌드 및 영상 복원 설정
└── package.json            # 의존성 및 실행 스크립트
```

---

## 🛠 웹사이트 기술 스택

- **Next.js · React · TypeScript:** 페이지 구성 및 정적 사이트 생성
- **HTML · CSS · JavaScript:** 반응형 레이아웃 및 UI 인터랙션
- **Canvas API:** 실시간 신호 이동 및 네온 발광 애니메이션
- **Git · GitHub:** 소스 코드 버전 관리
- **Vercel:** 정적 사이트 배포

---

## ✅ 구현 포인트

- **메인 화면 인터랙션:** AI 에이전트의 협업을 시각화하고 어두운 그라데이션으로 소개 문구의 가독성 확보
- **프로젝트 상세 UX:** 상세 화면의 슬라이드 전환, 이전·다음 프로젝트 탐색 및 평가 자료 접기 기능
- **데이터 기반 성능 평가:** 검색 방식과 임베딩 모델의 비교 결과, 평가 지표 및 실험 한계를 함께 제공
- **반응형 디자인:** PC의 섹션 단위 스크롤과 모바일 화면 크기에 대응하는 레이아웃
- **정적 배포:** Next.js Static Export를 통한 Vercel 배포

---

## 📬 Contact

- Email: [manjo2828@gmail.com](mailto:manjo2828@gmail.com)
- GitHub: [haakim7](https://github.com/haakim7)
