/*
  홈페이지 '분양정보'·'무료자료' 칸 — 이 파일만 고치면 홈페이지 카드가 바뀝니다. (메모장으로 열어서 수정)
  새 페이지가 생기면 아래 목록에 { ... }, 한 덩어리를 복사해 붙이고 내용을 바꿉니다. 위에 있을수록 먼저 보입니다.
  - link:  페이지 주소 (폴더 이름 + "/"). 예) "gongdo-central/", "free/loan-guide/"
  - photo: 카드 사진 경로. 비워 두면 노란 바탕 카드로 나옵니다.
  - badge: 사진 위 작은 표시 (예: "선착순 분배", "무료 PDF")
  - title: 카드 제목
  - price: (분양정보만) 굵게 보일 가격 문구
  - desc:  한두 줄 설명
  분양이 끝난 단지는 목록에서 지우면 홈페이지에서 사라집니다. (페이지 폴더는 남아 있음)
*/
window.PAGES = {
  bunyang: [
    {
      link: "godeok-atera/",
      photo: "godeok-atera/img/hero.jpg",
      badge: "평택 고덕신도시 · 2028년 10월 입주 예정",
      title: "고덕신도시 아테라",
      price: "30평 4억원대",
      desc: "630세대 새 아파트. 계약할 때 500만원, 청약통장 없이. 모델하우스 가기 전에 먼저 상담해 드려요."
    },
    {
      link: "braincity-miraedo/",
      photo: "braincity-miraedo/img/hero.jpg",
      badge: "평택 브레인시티 · 2028년 7월 입주 예정",
      title: "브레인시티 앤네이처 미래도",
      price: "34평 4억원대",
      desc: "1,413세대 새 아파트. 발코니 확장·에어컨 3대 무상. 모델하우스 방문예약을 도와드려요."
    },
    {
      link: "gongdo-central/",
      photo: "gongdo-central/img/hero.jpg",
      badge: "안성 공도 · 즉시 입주",
      title: "안성공도 센트럴카운티 에듀파크",
      price: "34평 3억 2천만부터",
      desc: "2024년 준공 433세대 신축. 청약통장 없이 선착순, 계약금 500만원, 로얄층 기준 최대 7,800만원 할인 또는 잔금 3년 유예."
    }
  ],
  free: [
    {
      link: "free/renewal-right/",
      photo: "",
      badge: "무료자료 · 총정리",
      title: "갱신요구권 총정리",
      desc: "언제 쓰는지, 언제 거절되는지, 집주인이 바뀌면 어떻게 되는지 쉽게 모았어요. 보낼 문자도 담았어요."
    },
    {
      link: "free/house-tax-check/",
      photo: "",
      badge: "무료자료 · 확인표",
      title: "집 세금 확인표",
      desc: "산 날과 팔 날을 넣으면 팔 때 세금이 있는지 알려드려요. 규제지역 날짜, 영수증 목록, 세무사에게 보낼 질문도 담았어요."
    },
    {
      link: "free/jeonse-end-check/",
      photo: "",
      badge: "무료자료 · 확인표",
      title: "전세 만기 확인표",
      desc: "만기일만 넣으면 언제까지 말해야 하는지 바로 나와요. 5% 계산기와 집주인에게 보낼 문자도 담았어요."
    },
    {
      link: "free/quick-sale-check/",
      photo: "",
      badge: "무료자료 · 확인표",
      title: "급매 사기 전 10단계 확인표",
      desc: "진짜 시세 찾는 법, 등기부 위험 단어, 드는 돈 계산기, 값 깎는 말과 계약서 문구까지 모았어요."
    },
    {
      link: "free/dsr-check/",
      photo: "",
      badge: "무료자료 · 계산기",
      title: "내 대출, 괜찮을까? 쉬운 대출 계산기",
      desc: "집값, 빌릴 돈, 버는 돈만 넣으면 내년부터 은행이 더 깐깐하게 보는 대출인지 바로 알려드려요."
    },
    {
      link: "free/rate-check/",
      photo: "",
      badge: "무료자료 · 계산기",
      title: "주담대 이자 계산기 + 금리 인상 대비 체크리스트",
      desc: "금리가 바뀌면 월 상환액이 얼마나 달라지는지 바로 계산하고, 준비할 8가지를 점검하세요."
    },
    // 예) { link: "free/loan-guide/", photo: "", badge: "무료자료", title: "제목", desc: "설명" },
  ]
};
