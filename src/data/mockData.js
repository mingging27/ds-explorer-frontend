// 백엔드 없이 화면을 띄울 때 쓰는 목업 데이터입니다 (REACT_APP_USE_MOCK=true).
// 원래 팀 최종 커밋(794157e "프론트 최종 코드")에서 각 페이지에 직접 넣어 두었던 데모 데이터를 옮겨 왔습니다.
import news1 from "../img/tempData/news1.png";
import news2 from "../img/tempData/news2.png";
import news3 from "../img/tempData/news3.png";
import news4 from "../img/tempData/news4.png";
import news5 from "../img/tempData/news5.png";
import detail1 from "../img/exampleImage1.png";
import detail2 from "../img/exampleImage2.png";
import recruit1 from "../img/tempData/recruit1.png";
import recruit2 from "../img/tempData/recruit2.png";
import recruit3 from "../img/tempData/recruit3.png";
import recruit4 from "../img/tempData/recruit4.png";
import recruit11 from "../img/tempData/11.png";
import recruit22 from "../img/tempData/22.png";
import recruit33 from "../img/tempData/33.png";
import recruit44 from "../img/tempData/44.png";
import recruit55 from "../img/tempData/55.png";
import recruit66 from "../img/tempData/66.png";

export const mockNews = [
  {
    id: 1,
    image: news1,
    title: "멋쟁이사자처럼, '사계(개)절' 프로젝트 데모데이 및 수료식 성료!",
    category: "IT | 멋쟁이사자처럼",
    content:
      "2024년 2학기, 멋쟁이사자처럼 동아리의 '사계(개)절' 프로젝트가 성공적으로 마무리되었습니다.",
    status: "완료활동 2024.12.19",
    statusColor: "rgba(245, 165, 36, 0.6)",
  },
  {
    id: 2,
    image: news2,
    title: "2024 F.O.R.K 2nd Homecoming  “For.kids” 🎸🎤🔥",
    category: "공연·음악 | F.O.R.K",
    content:
      "덕성여대 중앙락밴드 F.O.R.K의 졸업생과 메인 기수가 함께하는 두 번째 홈커밍에 여러분을 초대합니다!",
    status: "참여가능 2024.11.25",
    statusColor: "rgba(0, 111, 238, 0.6)",
  },
  {
    id: 3,
    image: news3,
    title:
      "🎬 월제 16회 소울라이 정기공연 X 영화제 🎭 ~ DSFF: Duksung Soully Film Festival ~!",
    category: "공연·음악 | soully",
    content:
      "📢 2024년, 영화 같은 특별한 춤의 세계로 초대합니다! 왁킹, 락킹, 하우스 등 다양한 무대를 만나보세요.",
    status: "참여가능 2024.11.25",
    statusColor: "rgba(0, 111, 238, 0.6)",
  },
  {
    id: 4,
    image: news4,
    title: "교내 전시회 ‘겨울 빛’ 개최",
    category: "예술·창작 | 한빛",
    content:
      "덕성여자대학교 사진동아리 ‘한빛’이 도서관 전시실에서 ‘청춘의 한 순간’을 주제로 전시회를 엽니다.",
    status: "참여가능 2024.11.20",
    statusColor: "rgba(0, 111, 238, 0.6)",
  },
  {
    id: 5,
    image: news5,
    title: "필름소피 팟캐스트 <ep.22 최악의 영화>",
    category: "예술·창작 | 필름소피",
    content:
      "덕성여자대학교 영상영화제작동아리 필름소피의 팟캐스트 스물두 번째 에피소드가 업로드되었습니다.",
    status: "완료활동 2024.11.9",
    statusColor: "rgba(245, 165, 36, 0.6)",
  },
];

export const mockNewsDetail = {
  title: "멋쟁이사자처럼, '사계(개)절' 프로젝트 데모데이 및 수료식 성료!",
  author: "멋쟁이사자처럼",
  created_at: "2024.12.19. 오후 01:28",
  images: [detail1, detail2],
  paragraphs: [
    "2024년 2학기, 멋쟁이사자처럼 동아리의 '사계(개)절' 프로젝트가 성공적으로 마무리되었습니다. Slogan: ‘사’자들은 ‘개’발을 ‘절’대 멈추지 않아라는 슬로건 아래, 1년 동안 끊임없는 배움과 도전을 거듭해온 동아리원들이 마침내 그 결과를 공유하는 특별한 시간을 가졌습니다.",
    "이번 프로젝트는 기획/디자인, 프론트엔드, 백엔드 각 부서가 유기적으로 협력하는 과정을 중심으로 진행되었습니다. 프로젝트의 첫 시작은 1학기 동안 부서별 혹은 공동 세션을 통해 진행된 배움의 시간으로, 백엔드, 프론트엔드, 기획/디자인 등 각 분야에서 멘토들의 지도를 받으며 실력을 쌓았습니다. 이후 2학기 동안에는 각 부서별 자율스터디와 팀빌딩을 통해 프로젝트를 구체화하고, 개발 및 디자인 아이디어를 실제로 구현하는 데 집중했습니다.",
    "데모데이와 수료식은 그동안의 노력과 성과를 공유하는 중요한 순간이었습니다. 이날 행사에서는 각 팀이 그동안 진행해온 프로젝트의 결과물을 발표하며, 동아리원들은 물론 멋쟁이사자처럼 연합 해커톤에서 쌓은 경험을 바탕으로 발표를 준비했습니다. 발표자들은 기획 및 디자인 아이디어부터 시작해, 실제 구현된 시스템 및 개발 결과물을 소개하며 그들의 노력을 보여주었습니다.",
    "이번 수료식에서는 동아리원들이 그동안의 성과를 돌아보고, 서로 격려하며 한 해를 마무리하는 시간을 가졌습니다. 멋쟁이사자처럼 동아리의 1년을 함께한 모든 멤버들은 각자의 분야에서 한층 더 성장하며, 앞으로도 멋진 프로젝트를 기획하고 개발할 수 있는 기반을 다졌습니다.",
    "특히, 이번 데모데이와 수료식은 그동안 진행했던 여러 해커톤과 자율스터디, 연합 활동의 성과를 한눈에 보여주는 의미 있는 자리였으며, 동아리원들의 열정과 노력 덕분에 그 어느 때보다 의미 깊은 마무리가 되었습니다.",
  ],
};

export const mockRecruits = [
  {
    id: 1,
    images: [{ image_url: recruit1 }],
    club_code: "멋쟁이사자처럼",
    d_day: 5,
    title: "🦁 12기 아기사자 모집 안내",
  },
  {
    id: 2,
    images: [{ image_url: recruit2 }],
    club_code: "운향극예술 연구회",
    d_day: 3,
    title: "🎭 연극 멤버 모집 공고",
  },
  {
    id: 3,
    images: [{ image_url: recruit3 }],
    club_code: "P.I.C.E",
    d_day: 7,
    title: "📸 사진 동아리 신입 모집",
  },
  {
    id: 4,
    images: [{ image_url: recruit4 }],
    club_code: "SoulLy",
    d_day: 10,
    title: "🎶 보컬 연습생 모집",
  },
  {
    id: 5,
    images: [{ image_url: recruit11 }],
    club_code: "운현극예술 연구회",
    d_day: 8,
    title: "🎭 신규 연극 멤버 모집",
  },
  {
    id: 6,
    images: [{ image_url: recruit22 }],
    club_code: "M.O.D.s",
    d_day: 2,
    title: "🎶 댄스 팀원 모집",
  },
  {
    id: 7,
    images: [{ image_url: recruit33 }],
    club_code: "카들레아",
    d_day: 12,
    title: "🌸 플로리스트 클래스 모집",
  },
  {
    id: 8,
    images: [{ image_url: recruit44 }],
    club_code: "F.O.R.K",
    d_day: 9,
    title: "🍴 요리 동아리 신입 모집",
  },
  {
    id: 9,
    images: [{ image_url: recruit55 }],
    club_code: "솔바람",
    d_day: 1,
    title: "🎤 라이브 밴드 멤버 모집",
  },
  {
    id: 10,
    images: [{ image_url: recruit66 }],
    club_code: "운현극예술 연구회",
    d_day: 4,
    title: "🎭 창작 연극팀 신입 모집",
  },
];
