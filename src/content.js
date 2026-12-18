export const content = {
  brand: "이지계약",
  brandMark: "이",
  navLabel: "주요 섹션",
  nav: [
    { label: "걱정", href: "#worries" },
    { label: "기록", href: "#records" },
    { label: "이용방법", href: "#method" },
    { label: "자주 묻는 질문", href: "#faq" },
  ],
  navCta: "소식 받기",
  hero: {
    eyebrow: "근로 기록 아카이빙",
    title: "계약서 없이도,\n기록은 남습니다.",
    description:
      "흩어진 통화·문자·급여 내역을 한곳에 모아 두세요.",
    cta: "오픈 소식 살펴보기",
    visualLabel: "근로 기록 아카이빙 예",
    visualTitle: "근로 기록",
    visualSubtitle: "한곳에 정리",
    visualRows: [
      { icon: "☎", title: "통화 내역", status: "저장됨" },
      { icon: "문", title: "문자 대화", status: "저장됨" },
      { icon: "원", title: "급여 내역", status: "저장됨" },
    ],
  },
  worries: {
    id: "worries",
    title: "알바하면서 이런 걱정이 드나요?",
    cards: [
      "근로계약서를 작성하지 않았어요.",
      "해지 통보를 받으면 어떻게 해야 할지 막막해요.",
      "퇴직금 관련 문제가 생길까 걱정돼요.",
    ],
  },
  records: {
    id: "records",
    title: "관련 기록을 한곳에 정리해 보세요.",
    description: "고용주와 주고받은 내용과 월급 지급 내역을 정리해 둘 수 있어요.",
    cards: [
      { title: "통화 내역", description: "사장님과 나눈 통화 기록", icon: "phone" },
      { title: "문자 대화", description: "근무와 관련해 주고받은 문자", icon: "message" },
      { title: "월급 지급 이력", description: "급여가 지급된 내역", icon: "pay" },
    ],
  },
  method: {
    id: "method",
    eyebrow: "이지계약이 돕는 방식",
    title: "기록을 정리해,\n필요한 순간에 대비하세요.",
    description:
      "근로계약서가 작성되지 않았더라도 관련 대화와 급여 내역을 정리해 둘 수 있도록 돕습니다.",
    ariaLabel: "기록 정리 과정",
    steps: ["관련 대화 찾기", "급여 내역 확인", "기록 한곳에 정리"],
  },
  faq: {
    id: "faq",
    title: "자주 묻는 질문",
    items: [
      {
        question: "근로계약서가 없어도 이용할 수 있나요?",
        answer: "네, 이용할 수 있습니다. 통화·문자 대화와 급여 지급 내역을 기록으로 정리하는 데 집중한 서비스입니다.",
      },
      {
        question: "어떤 기록을 정리할 수 있나요?",
        answer: "사장님과 나눈 통화 내용, 근무와 관련된 문자 대화, 월급 지급 내역을 한곳에 정리할 수 있습니다.",
      },
      {
        question: "지금 바로 대기자 등록이 가능한가요?",
        answer: "네, 이 페이지에서 이메일을 등록하고 오픈 소식 준비를 기다리실 수 있습니다.",
      },
    ],
  },
  waitlist: {
    id: "waitlist",
    eyebrow: "오픈 예정",
    title: "이지계약 오픈 소식을 먼저 받아보세요.",
    description: "이메일을 등록하고 서비스 오픈 소식을 확인하세요.",
    placeholder: "이메일 주소",
    submitLabel: "등록하기",
    error: "올바른 이메일 주소를 입력해 주세요.",
    done: "대기자 등록이 완료되었습니다.",
    storageError: "브라우저에 등록 정보를 저장할 수 없습니다.",
    countLabel: "이 브라우저에서 등록된 대기자:",
    countSuffix: "명",
    notice: "개인정보 처리 안내를 확인하고 대기자 등록을 진행해 주세요.",
  },
  footer: {
    copyright: "이지계약",
  },
};
