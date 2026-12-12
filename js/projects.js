/* ==========================================================================
   Project Data Store
   Developer: KWON JUN SEOK (권준석) / JSK
   ========================================================================== */

const PROJECTS_DATA = {
  brixel: {
    id: "brixel",
    name: "BRIXEL",
    subtitle: "Automated Commerce & Cloud Provisioning Platform",
    badgeClass: "badge-live",
    statusText: "COMMERCIAL PLATFORM · LIVE SERVICE",
    liveUrl: "https://new.js-server.click",
    caseStudyUrl: "./projects/brixel.html",
    summary: "국내 PG 결제 연동, 마인크래프트/리눅스 호스팅 자동 프로비저닝, 라이선스 키 발급 및 Discord 역할 지급을 올인원으로 처리하는 상용 플랫폼입니다.",
    description: "BRIXEL은 상용 결제와 클라우드 리소스 자동 배포를 결합한 호스팅·라이선스 커머스 플랫폼입니다. KG이니시스, 토스페이먼츠, 카카오페이 등 국내 주요 결제 수단을 연동하여, 결제 승인 즉시 Pterodactyl 노드 API를 호출해 격리된 서버 컨테이너를 자동 생성하고 라이선스 키 및 구매자 Discord 역할을 자동으로 지급합니다. 결제 트랜잭션의 멱등성 처리와, 서버 생성 실패를 결제와 분리해 재조정하는 구조로 운영합니다.",
    responsibilities: [
      "서비스 기획 및 풀스택 아키텍처 설계",
      "PortOne V2 및 국내 주요 PG사 결제 연동",
      "Pterodactyl API 연동 호스팅 인스턴스 자동 프로비저닝",
      "라이선스 키 발급·활성화 및 Discord 역할 지급 연동",
      "관리자 실시간 정산 통계 & 주문 관리 대시보드 구축",
      "원클릭 디스코드 봇 스토어 및 통합 봇 런타임 개발",
      "자체 OAuth 2.0 통합 로그인(BRIXEL 계정) 설계·구현",
      "AI 연결(MCP) 조항을 포함한 이용약관·개인정보처리방침 정비",
      "실서버 배포 및 인프라 운영"
    ],
    features: [
      "국내 PG 통합 결제 (신용카드, 간편결제, 가상계좌)",
      "결제 승인 즉시 서버 컨테이너 자동 프로비저닝",
      "디지털 라이선스 키 자동 발급 및 활성화",
      "Discord 구매자 인증 및 전용 권한/역할 자동 부여",
      "주문 상태 실시간 웹훅 동기화 및 멱등성 락",
      "실시간 매출/주문 통계 및 고객 지원 티켓 센터",
      "원클릭 디스코드 봇 스토어 (39종·49개 기능, 통합 런타임 1.3.1)",
      "자체 OAuth 2.0 통합 로그인 (EXAM-AI 등 연동 서비스 공용)",
      "클라우드 VPS 리셀러 결제 및 세션 연동",
      "Cloudflare DDoS/Bot 방어"
    ],
    technicalChallenges: [
      "PG사 중복 웹훅 호출 방지를 위한 고유 트랜잭션 멱등성 처리",
      "Pterodactyl 서버 생성 실패를 결제와 분리해 실패 상태로 기록하고 재조정(reconcile)으로 실제 패널 상태와 맞춤",
      "PG 웹훅 서명 검증으로 위조 결제 알림 차단"
    ],
    statusDetail: "현재 상용 환경에서 라이브 운영 중(LIVE SERVICE)이며, new.js-server.click에서 실제 결제 및 자동 배포가 정상 가동되고 있습니다.",
    tags: ["Next.js", "TypeScript", "Node.js", "PortOne V2", "OAuth 2.0", "Pterodactyl API", "Discord.js", "Cloudflare", "Prisma", "SQLite", "Linux"],
    architecture: [
      { name: "PG Gateway", desc: "Inicis / Toss / Kakao" },
      { name: "Order Processor", desc: "Idempotent Webhook" },
      { name: "Provisioning Engine", desc: "Pterodactyl Node API" },
      { name: "License & Discord", desc: "Crypto Key & Bot Role" },
      { name: "Admin Dashboard", desc: "Analytics & Ticket" }
    ]
  },
  myval: {
    id: "myval",
    name: "MYVAL",
    subtitle: "VALORANT Companion Platform",
    badgeClass: "badge-beta",
    statusText: "DESKTOP & WEB · CLOSED BETA",
    liveUrl: "https://myval.app",
    caseStudyUrl: "./projects/myval.html",
    summary: "Riot Client 상태 감지, 인게임 실시간 Overlay, Web Dashboard와 Discord Bot을 하나로 연결하는 데스크톱 컴패니언 플랫폼입니다.",
    description: "MYVAL은 VALORANT 게임 클라이언트의 상태를 실시간 감지해 경기 흐름을 자동 기록하고, 저장된 데이터를 Desktop Companion, Web Dashboard, Discord Bot에서 유기적으로 조회할 수 있는 플랫폼입니다. Tauri와 Rust를 활용해 메모리 점유율을 최소화한 네이티브 백그라운드 엔진을 구축했으며, 불안정한 네트워크 환경에서도 데이터 유실이 없도록 오프라인 재전송 큐와 중복 방지 해시를 구현했습니다.",
    responsibilities: [
      "제품 기획 및 UI/UX 설계",
      "Tauri / Rust 기반 경량 Desktop Companion 개발",
      "Next.js 기반 Web Dashboard & Admin Center 구축",
      "인게임 HUD 오버레이 (DPI 스케일링 & 다중 모니터 대응)",
      "REST / WebSocket API 및 Discord 알림 봇 연동",
      "오프라인 재전송 큐 및 자동 업데이트 롤백 파이프라인"
    ],
    features: [
      "Riot Client 로컬 웹소켓/락파일 상태 자동 감지",
      "실시간 경기 기록 및 전적 통계 자동 동기화",
      "반응형 인게임 오버레이 HUD (고해상도 다중 모니터 대응)",
      "오프라인 로컬 큐(Offline Queue) 및 네트워크 복구 시 자동 동기화",
      "Discord 실시간 경기 알림 및 통계 조회 봇",
      "베타 테스터 센터 (신청, 미션, 버그 트래킹)"
    ],
    technicalChallenges: [
      "Rust 백그라운드 프로세스와 웹뷰 간의 무지연 양방향 통신",
      "게임 도중 네트워크 단절 시 데이터 유실 방지 로컬 큐 설계",
      "Windows DPI 배율 변경 및 전체화면 모드 오버레이 안정화",
      "클라이언트 자동 업데이트 실패 시 안전한 롤백 구조"
    ],
    statusDetail: "현재 Closed Beta 단계로 실제 게임 환경 QA 및 Windows 코드 서명 검증을 진행 중입니다.",
    tags: ["Tauri", "Rust", "Next.js", "TypeScript", "Node.js", "Discord.js", "SQL", "OAuth", "Windows"],
    architecture: [
      { name: "Client Detector", desc: "Local Lockfile & WS" },
      { name: "Tauri / Rust", desc: "Lightweight Background" },
      { name: "Offline Queue", desc: "Zero-Data-Loss Sync" },
      { name: "Web Dashboard", desc: "Next.js Analytics" },
      { name: "Discord Alerts", desc: "Realtime Bot" }
    ]
  },
  examai: {
    id: "examai",
    name: "EXAMAI",
    subtitle: "AI Learning Workspace",
    badgeClass: "badge-live",
    statusText: "LIVE SERVICE · AI PRODUCT",
    liveUrl: "https://exam-ai.js-server.click",
    caseStudyUrl: "./projects/examai.html",
    summary: "학습 자료를 시험문제, 학습지, 핵심 요약으로 자동 변환하고 사용자가 직접 검증·수정·PDF 출력할 수 있는 AI 워크스페이스입니다.",
    description: "EXAMAI는 방대한 교재와 학습 문서를 AI로 분석해 시험문제와 학습 요약을 생성하는 에듀테크 서비스입니다. 일회성 챗봇 응답과 달리, Zod 스키마 기반의 Structured Output 파이프라인으로 스키마 검증을 통과한 데이터만 저장합니다. 생성된 결과는 과목별 워크스페이스에 영구 보관되며 사용자가 문제를 편집하거나 오답노트를 검색하고 실제 인쇄 가능한 PDF 레이아웃으로 추출할 수 있습니다.",
    responsibilities: [
      "서비스 기획 & AI 데이터 파이프라인 아키텍처 설계",
      "Zod 스키마 기반 Structured Output 엄격 검증 구현",
      "과목별 문제 보관함, 검색 및 오답노트 워크스페이스 구축",
      "클라이언트 측 고해상도 PDF 학습지 인쇄 엔진 제작",
      "인증 시스템, 데이터베이스 및 실서버 24/7 배포 운영",
      "RENEWAL-PLAN 기반 리뉴얼: BRIXEL OAuth2 통합 로그인 연동, 디자인 시스템 v2 적용",
      "tsc·lint·294개 테스트로 이어지는 검증 체계 구축"
    ],
    features: [
      "PDF 및 텍스트 학습 자료 기반 객관식/주관식 시험문제 자동 생성",
      "단원별 핵심 요약정리 및 실시간 문항 편집기",
      "과목별 문제 분류, 태그 검색 및 오답노트 관리",
      "학습지 규격 인쇄용 PDF 즉시 렌더링 및 다운로드",
      "AI 모델 출력 형식 오류를 걸러 내는 스키마 검증기",
      "BRIXEL 계정으로 바로 쓰는 OAuth2 통합 로그인"
    ],
    technicalChallenges: [
      "장문 교재 입력 시 컨텍스트 윈도우 분할 및 일관된 문맥 유지",
      "AI 환각(Hallucination) 방지를 위한 엄격한 Zod 스키마 파싱",
      "브라우저 환경에서 페이지 넘김이 정확한 PDF 인쇄 레이아웃 구현"
    ],
    statusDetail: "현재 LIVE SERVICE로 exam-ai.js-server.click에서 실제 서비스 중이며, RENEWAL-PLAN에 따라 BRIXEL OAuth2 로그인·디자인 시스템 v2·294개 테스트 검증 체계로 리뉴얼했습니다.",
    tags: ["Next.js", "TypeScript", "Node.js", "AI API", "Structured Output", "Zod", "OAuth 2.0", "SQL", "PDF Export"],
    architecture: [
      { name: "Source Parser", desc: "PDF / Text Chunker" },
      { name: "LLM Pipeline", desc: "Context Injection" },
      { name: "Zod Validator", desc: "Strict Schema Match" },
      { name: "Workspace DB", desc: "Subject Store & Search" },
      { name: "PDF Renderer", desc: "Print-ready Export" }
    ]
  },
  "js-server": {
    id: "js-server",
    name: "JS-SERVER Cloud & Infra",
    subtitle: "24/7 Production Deployment & Automation",
    badgeClass: "badge-operating",
    statusText: "OPERATING · INFRASTRUCTURE",
    liveUrl: "https://js-server.click",
    caseStudyUrl: "./projects/js-server.html",
    summary: "Cloudflare Zero Trust 암호화 인그레스, PM2 자동 재시작, Discord 장애 알림, AEGIS 보안 관제와 일별 백업으로 여러 프로덕트를 운영하는 인프라입니다.",
    description: "JS-SERVER는 운영 중인 상용 웹 서비스(BRIXEL, EXAM-AI), 백그라운드 Worker, Discord Bot 네트워크 및 게임 서버를 외부 노출 없이 안전하게 호스팅하는 자체 운영 클라우드 인프라입니다. 공인 IP를 직접 개방하지 않고 Cloudflare Tunnel을 통한 Zero Trust 암호화 터널링을 적용하여 원본 서버 노출을 줄이고, 프로세스가 죽으면 PM2로 자동 재시작하며 Discord 채널로 장애를 알립니다.",
    responsibilities: [
      "Linux (Ubuntu) 서버 보안 하드닝 및 환경 구성",
      "Cloudflare Tunnel 기반 Zero Trust 인그레스 & 도메인 라우팅",
      "PM2 프로세스 매니저 기반 자동 힐링 및 모니터링",
      "Discord 장애/복구 실시간 웹훅 봇 개발",
      "자동 DB 백업 및 버전별 롤백 스크립트 파이프라인 구축",
      "Oracle(운영) · Contabo(개발/스테이징) · Proxmox VE 랩 다중 환경 구성",
      "AEGIS 자체 보안 관제(허니팟·방화벽 ipset 자동 격리) 구축"
    ],
    features: [
      "외부 공인 IP 노출 없는 암호화 터널링(Zero Trust Ingress)",
      "프로세스 다운 시 PM2 자동 재기동",
      "서버 CPU/메모리/네트워크 이상 감지 시 Discord 즉시 경보",
      "일일 자동 데이터베이스 백업 및 안전한 롤백 지점 관리",
      "커뮤니티 서버용 Discord Bot 백엔드 운영",
      "Oracle 운영 서버에서 웹·봇·워커·터널 등 PM2 프로세스 28개 운영",
      "허니팟 접근 IP를 방화벽 ipset으로 자동 격리하는 AEGIS 보안 관제",
      "5TB rclone 원격 저장소로 일별 스냅샷 백업"
    ],
    technicalChallenges: [
      "Zero Trust 환경에서 내부 마이크로서비스 간 안전한 통신 라우팅",
      "예기치 않은 시스템 재부팅 후 전 서비스 종속성 순차 자동 복구",
      "Contabo 스테이징에서 먼저 검증한 뒤 운영 서버에 반영하는 배포 흐름"
    ],
    statusDetail: "운영 서버에서 상시 가동 중이며, 노드 상태와 장애를 Discord로 모니터링하고 있습니다.",
    tags: ["Linux", "Ubuntu", "Oracle Cloud", "Contabo", "Proxmox VE", "Cloudflare Tunnel", "PM2", "rclone", "ipset", "Node.js", "Bash Script", "Discord Webhook"],
    architecture: [
      { name: "Cloudflare Tunnel", desc: "Zero Trust Ingress" },
      { name: "Process Manager", desc: "PM2 Auto Healing" },
      { name: "Service Network", desc: "Web / Worker / Bot" },
      { name: "Incident Bot", desc: "Discord 365 Webhook" },
      { name: "AEGIS Security", desc: "Honeypot & ipset" },
      { name: "Backup Daemon", desc: "5TB rclone Daily Snapshots" }
    ]
  },
  dongtan: {
    id: "dongtan",
    name: "동탄2 고입 현황 대시보드",
    subtitle: "High School Admission Status Dashboard (Ended)",
    badgeClass: "badge-ended",
    statusText: "ENDED · 2026.12 종료",
    liveUrl: null,
    caseStudyUrl: "./projects/dongtan-dashboard.html",
    summary: "화성·동탄2 후기고 원서접수 현황을 한 화면에 모아 보여 준 고입 정보 대시보드입니다. 2026-12-05 첫 배포, 2026-12-08 08:45 운영 종료(약 4일).",
    description: "22개 고등학교의 지원 현황과 위험도, 접수·발표 일정, 전국 단위 외고·국제고·자사고 일정, 브라우저 가내신 계산기를 한 화면에 묶은 대시보드입니다. 자료 제공처의 요청으로 외부 자료를 모두 내리고 종료했으며, 이후 공식 자료와 직접 확인·방문자 제보만으로 자체 DB를 다시 쌓는 방향으로 전환했습니다.",
    responsibilities: [
      "1인 기획·개발·운영",
      "Python http.server 커스텀 서버 및 Cloudflare Tunnel 배포",
      "개인정보 동의, GA4 및 자체 방문 집계"
    ],
    features: [
      "22개 고등학교 지원 현황 표 (정원/지원/반려 점수), 미달·충족·초과 위험도 표시",
      "접수·발표 일정 타임라인, 학교별 상세 페이지",
      "경기도교육청 2027 내신성적 반영지침 식을 옮긴 브라우저 가내신 계산기",
      "승인제 익명 제보·설문·피드백, 자체 방문 집계 API + GA4"
    ],
    technicalChallenges: [
      "가내신 계산 결과를 지침 예시값과 대조해 일치 검증"
    ],
    statusDetail: "2026-12-08 08:45 운영 종료. dong.m-save.tech에는 현재 준비 중 안내 페이지만 있습니다. 측정값: 하루 최고 346 PV, 누적 방문 757명, 설문 응답 18명.",
    tags: ["Python", "http.server", "Cloudflare Tunnel", "VPS", "GA4", "Event API"],
    architecture: [
      { name: "Python Server", desc: "Custom http.server" },
      { name: "Cloudflare Tunnel", desc: "Ingress" },
      { name: "GPA Calculator", desc: "Browser-side" },
      { name: "Analytics", desc: "GA4 + Event API" }
    ]
  }
};
