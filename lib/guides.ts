// Nail guide articles rendered at /guide/[slug]. Single source for the pages, the
// guide hub, the sitemap and the Article/FAQPage JSON-LD.
//
// Writing rules (SEO + GEO): answer the title's question in `summary` first, keep
// sections short and scannable, state only general facts we can stand behind, and
// bump `updated` whenever the text changes.

import type { Shape } from "@/components/blog/NailArt";

/** A picture in public/guide/<src>.webp, with the words that describe it. */
export type Photo = { src: string; alt: string };

export type GuideSection = {
  /** Anchor id for the table of contents (ASCII, kebab-case). */
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Comparison tables are among the passages AI answers quote most. */
  table?: { head: string[]; rows: string[][] };
  /** What PATZ does about it, shown in the pink box labelled "파츠에서는". */
  tip?: string;
  /** Pictures above the text: one wide, or two side by side with a caption each. */
  photos?: (Photo & { caption?: string })[];
  /** One picture per bullet ("이름: 설명") or per table row. Turns them into picture cards. */
  pics?: string[];
  /** Drawn nails, one per bullet or table row. */
  shapes?: { shape: Shape; french?: "thin" | "curve" | "slant" }[];
  /** The drawing that names the parts of a nail. */
  parts?: true;
};

export type Guide = {
  slug: string;
  name: string; // short name for the guide menu
  group: "디자인" | "기본 정보";
  cover: Photo;
  title: string;
  description: string;
  summary: string;
  keywords: string[];
  published: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  sections: GuideSection[];
  faq: { q: string; a: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "gel-nail",
    name: "젤네일",
    group: "디자인",
    cover: { src: "gel", alt: "햇빛이 드는 흰 벽에 댄, 맑은 코랄색 젤네일을 한 손" },
    title: "젤네일 유지 기간과 관리 방법, 일반 매니큐어와의 차이",
    description:
      "젤네일과 일반 매니큐어의 차이, 유지 기간, 관리 방법과 제거 방법을 소개해요.",
    summary:
      "젤네일은 젤 타입 컬러를 바르고 UV·LED 램프로 굳히는 네일이에요. 보통 2~3주 유지되고, 일반 매니큐어보다 광택이 오래가고 단단해요. 제거할 때는 뜯지 말고 리무버로 녹여서 떼어내야 손톱이 덜 상해요.",
    keywords: ["젤네일", "젤네일 유지기간", "젤네일 관리", "젤네일 제거", "젤네일 매니큐어 차이"],
    published: "2026-12-19",
    updated: "2026-12-22",
    sections: [
      {
        id: "difference",
        heading: "젤네일과 일반 매니큐어의 차이",
        photos: [{ src: "gel-lamp", alt: "젤을 바른 손을 LED 램프에 넣고 굳히는 모습" }],
        paragraphs: [
          "일반 매니큐어는 공기 중에서 마르고, 젤네일은 램프 빛을 받아야 굳어요. 램프로 굳힌 뒤에는 바로 손을 써도 잘 찍히지 않아요.",
        ],
        table: {
          head: ["구분", "일반 매니큐어", "젤네일"],
          rows: [
            ["굳는 방식", "공기 중 자연 건조", "UV·LED 램프로 경화"],
            ["유지 기간", "보통 며칠", "보통 2~3주"],
            ["광택", "시간이 지나면 줄어듦", "오래 유지됨"],
            ["제거 방법", "리무버로 닦아냄", "젤 리무버로 불리거나 갈아서 제거"],
            ["아트 표현", "단색·간단한 아트 위주", "파츠·스톤·마블 등 다양한 아트"],
          ],
        },
      },
      {
        id: "care",
        heading: "오래 유지하는 방법",
        photos: [{ src: "gel-oil", alt: "손톱 뿌리 쪽에 큐티클 오일을 한 방울 바르는 모습" }],
        bullets: [
          "시술 당일에는 뜨거운 물에 손을 오래 담그지 않기",
          "손톱을 도구처럼 쓰지 않기 (캔 따기, 스티커 떼기 등)",
          "큐티클 오일과 핸드크림으로 손톱 주변 보습하기",
          "들뜬 부분이 생기면 뜯지 말고 샵에서 보수받기",
        ],
      },
      {
        id: "removal",
        heading: "젤네일 제거 방법",
        photos: [{ src: "gel-foil", alt: "젤을 불리려고 손끝을 포일로 감싼 모습" }],
        paragraphs: [
          "손으로 뜯으면 손톱 표면이 같이 떨어져 손톱이 얇아질 수 있어요. 되도록 샵에서 제거하세요. 직접 한다면 표면을 살짝 갈아내고, 젤 전용 리무버로 충분히 불린 다음 밀어내세요.",
        ],
        tip: "시술 종류, 모양, 지역으로 젤네일 디자인을 검색할 수 있어요. 디자인을 고르면 그 디자인을 하는 주변 네일샵도 나와요.",
      },
    ],
    faq: [
      {
        q: "젤네일은 얼마나 유지되나요?",
        a: "보통 2~3주예요. 손톱 상태와 생활 습관에 따라 달라질 수 있어요. 손톱이 자라서 뿌리 쪽이 비어 보이면 바꿀 때예요.",
      },
      {
        q: "젤네일을 계속하면 손톱이 상하나요?",
        a: "대부분 젤을 뜯어내거나 무리하게 제거할 때 상해요. 리무버로 제거하고, 평소에 큐티클 오일이나 핸드크림을 발라 주세요.",
      },
    ],
  },
  {
    slug: "french-nail",
    name: "프렌치",
    group: "디자인",
    cover: { src: "french", alt: "흰색 라인을 얇게 넣은 프렌치 네일을 하고 포갠 두 손" },
    title: "프렌치 네일 종류와 디자인 고르는 법",
    description:
      "클래식, 딥, 컬러, 마이크로 프렌치의 차이와 손톱 모양별로 어울리는 디자인을 소개해요.",
    summary:
      "프렌치 네일은 손톱 끝(프리엣지)에만 라인을 넣는 디자인이에요. 라인 두께와 색에 따라 클래식, 딥, 컬러, 마이크로 프렌치 등으로 나눠요. 단정하고 손이 길어 보여 출근용이나 데일리 네일로 많이 해요.",
    keywords: ["프렌치 네일", "프렌치 네일 종류", "딥 프렌치", "컬러 프렌치", "마이크로 프렌치"],
    published: "2026-12-19",
    updated: "2026-12-22",
    sections: [
      {
        id: "types",
        heading: "프렌치 네일의 종류",
        pics: ["french-classic", "french-deep", "french-color", "french-micro", "french-slant"],
        bullets: [
          "클래식 프렌치: 누드톤 베이스에 흰색 라인을 넣는 기본 스타일",
          "딥 프렌치: 라인을 V자나 깊은 곡선으로 넣어 손톱이 길어 보이는 스타일",
          "컬러 프렌치: 흰색 대신 원하는 컬러로 라인을 넣는 스타일",
          "마이크로 프렌치: 라인을 아주 얇게 넣는 스타일",
          "사선·더블 프렌치: 라인을 비스듬히 넣거나 두 줄로 넣는 스타일",
        ],
      },
      {
        id: "by-shape",
        heading: "손톱 모양별로 어울리는 프렌치",
        shapes: [{ shape: "짧은 라운드", french: "thin" }, { shape: "오벌", french: "curve" }, { shape: "스퀘어", french: "slant" }],
        bullets: [
          "짧은 손톱: 마이크로 프렌치나 얇은 컬러 프렌치",
          "라운드·오벌 손톱: 손톱 곡선과 잘 맞는 클래식·딥 프렌치",
          "스퀘어 손톱: 일자 라인이나 사선 프렌치",
        ],
      },
      {
        id: "recommend",
        heading: "프렌치 네일이 어울리는 경우",
        paragraphs: [
          "화려한 아트가 부담스럽거나 출근, 면접, 결혼식처럼 단정해야 하는 자리가 있을 때 잘 어울려요. 베이스 컬러와 라인 색에 따라 분위기가 달라져요.",
        ],
        tip: "세부 필터에서 프렌치를 고르면 프렌치 디자인과 그 디자인을 하는 주변 네일샵을 볼 수 있어요.",
      },
    ],
    faq: [
      {
        q: "프렌치 네일은 짧은 손톱에도 어울리나요?",
        a: "네. 마이크로 프렌치나 컬러 프렌치처럼 라인을 얇게 넣으면 짧은 손톱도 길어 보여요.",
      },
      {
        q: "딥 프렌치와 클래식 프렌치는 어떻게 다른가요?",
        a: "라인의 깊이가 달라요. 클래식은 손톱 끝을 따라 얕게 넣고, 딥은 더 깊게 넣어서 손톱이 길고 갸름해 보여요.",
      },
    ],
  },
  {
    slug: "marble-nail",
    name: "마블",
    group: "디자인",
    cover: { src: "marble", alt: "니트 소매 밖으로 보이는, 흰색과 회색 대리석 무늬의 마블 네일을 한 손" },
    title: "마블 네일 특징과 컬러 조합",
    description:
      "마블 네일의 특징과 무늬를 만드는 방법, 분위기별로 어울리는 컬러 조합을 소개해요.",
    summary:
      "마블 네일은 대리석(마블)처럼 색이 번지는 무늬를 넣은 디자인이에요. 같은 디자인이라도 손톱마다 무늬가 조금씩 다르고, 컬러 조합에 따라 차분하게도 화려하게도 할 수 있어요.",
    keywords: ["마블 네일", "마블 네일 디자인", "대리석 네일", "마블 네일 컬러"],
    published: "2026-12-19",
    updated: "2026-12-22",
    sections: [
      {
        id: "features",
        heading: "마블 네일의 특징",
        paragraphs: [
          "젤 컬러를 번지게 하거나 잉크를 떨어뜨려 무늬를 만들어요. 손으로 만드는 무늬라서 열 손가락이 모두 조금씩 다르게 나와요.",
        ],
      },
      {
        id: "colors",
        heading: "분위기별 컬러 조합",
        pics: ["marble-white", "marble-nude", "marble-blue", "marble-burgundy"],
        bullets: [
          "화이트 + 그레이: 실제 대리석과 가장 비슷한 차분한 조합",
          "누드 + 골드 라인: 데일리로 하기 좋은 은은한 조합",
          "블루 + 화이트: 시원해 보여서 여름에 어울리는 조합",
          "버건디 + 블랙: 색이 진해서 가을·겨울에 어울리는 조합",
        ],
      },
      {
        id: "styling",
        heading: "마블 네일 활용 방법",
        photos: [{ src: "marble-point", alt: "두 손가락에만 마블을 넣고 나머지는 베이지 단색으로 맞춘 손" }],
        paragraphs: [
          "열 손가락 모두 마블로 하면 화려해요. 처음이라면 한두 손가락에만 넣고 나머지는 단색으로 맞춰 보세요.",
        ],
        tip: "스타일 필터에서 마블을 고르면 여러 컬러 조합을 비교하고, 가까운 네일샵도 찾을 수 있어요.",
      },
    ],
    faq: [
      {
        q: "마블 네일은 셀프로도 할 수 있나요?",
        a: "간단한 번짐 마블은 직접 할 수 있어요. 무늬를 자연스럽게 내기는 어려운 편이라, 완성도를 원하면 샵에서 받는 걸 추천해요.",
      },
      {
        q: "마블 네일은 어떤 계절에 어울리나요?",
        a: "색에 따라 어느 계절에나 할 수 있어요. 밝은 블루·화이트는 여름에, 버건디·브라운 계열은 가을·겨울에 잘 어울려요.",
      },
    ],
  },
  {
    slug: "aurora-nail",
    name: "오로라",
    group: "디자인",
    cover: { src: "aurora", alt: "라일락색 천을 잡고 있는, 핑크와 보랏빛이 도는 오로라 네일을 한 손" },
    title: "오로라 네일 특징과 어울리는 베이스 컬러",
    description:
      "오로라 네일의 특징과 표현 방법, 베이스 컬러에 따른 차이를 소개해요.",
    summary:
      "오로라 네일은 보는 각도와 빛에 따라 색이 달라 보이는 네일이에요. 주로 오로라 파우더나 필름을 올려 표현하고, 베이스 컬러에 따라 은은하게도 화려하게도 할 수 있어요.",
    keywords: ["오로라 네일", "오로라 파우더 네일", "오로라 네일 디자인", "홀로그램 네일"],
    published: "2026-12-19",
    updated: "2026-12-22",
    sections: [
      {
        id: "features",
        heading: "오로라 네일의 특징",
        paragraphs: [
          "빛을 받으면 핑크, 블루, 퍼플 등 여러 색이 겹쳐 보여요. 실내에서 볼 때와 햇빛 아래에서 볼 때 색이 달라요.",
        ],
      },
      {
        id: "base-color",
        heading: "베이스 컬러에 따른 분위기",
        pics: ["aurora-nude", "aurora-white", "aurora-black"],
        bullets: [
          "투명·누드 베이스: 은은해서 데일리로 하기 좋아요",
          "화이트 베이스: 진주처럼 맑게 보여요",
          "블랙·딥컬러 베이스: 색 변화가 또렷하고 화려해요",
        ],
      },
      {
        id: "styling",
        heading: "오로라 네일 활용 방법",
        photos: [{ src: "aurora-french", alt: "프렌치 라인에만 오로라를 올린 손" }],
        paragraphs: [
          "손톱 전체에 올리거나, 프렌치 라인이나 일부 손가락에만 올릴 수 있어요. 스톤이나 파츠를 더하면 더 화려해져요.",
        ],
        tip: "스타일 필터에서 오로라를 고르면 베이스 컬러별 디자인을 비교하고, 그 디자인을 하는 주변 네일샵도 찾을 수 있어요.",
      },
    ],
    faq: [
      {
        q: "오로라 네일은 데일리로 하기에 너무 화려하지 않나요?",
        a: "투명이나 누드 베이스에 얇게 올리면 은은해서 데일리로도 할 수 있어요.",
      },
      {
        q: "오로라 네일과 자석 네일은 다른가요?",
        a: "네, 달라요. 오로라 네일은 파우더나 필름을 올려서 만들고, 자석 네일은 젤 속 입자를 자석으로 모아 무늬를 만들어요.",
      },
    ],
  },
  {
    slug: "how-to-choose-nail-salon",
    name: "네일샵 고르기",
    group: "기본 정보",
    cover: { src: "salon", alt: "시술 테이블과 젤 컬러 진열대가 있는 네일샵" },
    title: "네일샵 고르는 방법과 체크리스트",
    description:
      "처음 가는 네일샵을 고를 때 확인할 포트폴리오, 위생, 가격, 후기, 위치와 상담할 때 물어볼 내용을 소개해요.",
    summary:
      "원하는 스타일의 작업물이 있는 샵인지 먼저 보세요. 그다음 위생, 가격 안내, 후기, 위치를 확인하면 돼요. 원하는 디자인 사진을 가져가면 상담하기 쉬워요.",
    keywords: ["네일샵 고르는 법", "네일샵 추천", "내 주변 네일샵", "네일샵 체크리스트"],
    published: "2026-12-19",
    updated: "2026-12-22",
    sections: [
      {
        id: "checklist",
        heading: "확인할 항목",
        bullets: [
          "포트폴리오: 내가 원하는 스타일의 작업물이 충분히 있는지",
          "위생: 도구 소독과 작업 공간 정리가 잘 되어 있는지",
          "가격: 기본 가격과 아트·연장·제거 추가 비용이 명확히 안내되는지",
          "후기: 실제 방문자의 사진 후기와 유지력에 대한 평가",
          "위치·예약: 다시 방문하기 편한 거리인지, 예약이 쉬운지",
        ],
      },
      {
        id: "prepare",
        heading: "방문 전에 준비할 것",
        photos: [{ src: "salon-photo", alt: "네일샵 테이블에서 휴대폰으로 원하는 디자인 사진을 보여 주는 모습" }],
        bullets: [
          "원하는 디자인 사진 2~3장",
          "평소 손톱 길이·모양 취향",
          "예산 범위",
          "손톱이 약하거나 예민하다면 미리 알려주기",
        ],
      },
      {
        id: "questions",
        heading: "상담할 때 물어볼 것",
        bullets: [
          "이 디자인은 제 손톱 길이에도 잘 나올까요?",
          "아트 추가 비용은 얼마인가요?",
          "보통 얼마나 유지되고, 들뜨면 보수가 가능한가요?",
        ],
        tip: "마음에 드는 디자인을 고르면 그 디자인을 하는 주변 네일샵을 볼 수 있어요. 지도에서 거리순으로 샵을 보고, 샵별 디자인과 리뷰, 영업 정보를 비교해 보세요.",
      },
    ],
    faq: [
      {
        q: "처음 가는 네일샵은 어떻게 고르나요?",
        a: "원하는 스타일의 작업물이 있는지 먼저 보고, 위생과 가격 안내, 후기를 확인하세요. 집이나 회사에서 가까우면 보수받기도 편해요.",
      },
      {
        q: "내 주변 네일샵은 어디서 찾을 수 있나요?",
        a: "파츠 앱에서 위치를 허용하면 주변 네일샵을 지도에서 볼 수 있어요. 샵별 디자인과 리뷰, 영업 정보도 나와요.",
      },
    ],
  },
  {
    slug: "nail-shapes",
    name: "손톱 모양",
    group: "기본 정보",
    cover: { src: "shapes", alt: "서로 다른 모양의 네일 팁 일곱 개" },
    title: "손톱 모양 종류: 라운드, 오벌, 스퀘어, 아몬드",
    description:
      "라운드, 오벌, 스퀘어, 스퀘어오프, 아몬드, 코핀, 스틸레토의 특징과 내 손에 어울리는 모양 고르는 법을 소개해요.",
    summary:
      "손톱 모양은 라운드, 오벌, 스퀘어, 스퀘어오프, 아몬드, 코핀, 스틸레토가 대표적이에요. 손톱이 짧거나 잘 부러지면 모서리가 둥근 라운드나 스퀘어오프가 관리하기 쉬워요. 손가락이 길어 보이고 싶으면 오벌이나 아몬드를 추천해요.",
    keywords: ["손톱 모양", "손톱 모양 종류", "아몬드 네일", "스퀘어 오프", "오벌 네일", "네일 쉐입"],
    published: "2026-12-19",
    updated: "2026-12-22",
    sections: [
      {
        id: "types",
        heading: "손톱 모양 종류와 특징",
        shapes: ["라운드", "오벌", "스퀘어", "스퀘어오프", "아몬드", "코핀", "스틸레토"].map((shape) => ({ shape: shape as Shape })),
        table: {
          head: ["모양", "특징", "추천"],
          rows: [
            ["라운드", "끝을 손가락 끝 곡선에 맞춰 둥글게", "짧은 손톱, 손을 많이 쓰는 분"],
            ["오벌", "타원형으로 길고 부드럽게", "손가락이 길어 보이고 싶은 분"],
            ["스퀘어", "끝을 일자로, 모서리를 각지게", "각진 모양을 좋아하는 분"],
            ["스퀘어오프", "스퀘어에서 모서리만 둥글게", "스퀘어를 하고 싶지만 잘 부러지는 분"],
            ["아몬드", "옆을 좁히고 끝을 둥글게 모은 모양", "갸름하고 부드러운 모양을 원하는 분"],
            ["코핀(발레리나)", "끝을 좁히고 일자로 자른 모양", "손톱을 연장하는 분"],
            ["스틸레토", "끝을 뾰족하게 모은 모양", "화려한 스타일을 좋아하는 분"],
          ],
        },
      },
      {
        id: "how-to-choose",
        heading: "내 손에 어울리는 모양 고르는 법",
        bullets: [
          "큐티클 라인 모양에 맞추기: 둥근 큐티클엔 라운드·오벌, 각진 큐티클엔 스퀘어 계열",
          "손톱 길이 고려하기: 짧은 손톱은 라운드·스퀘어오프, 아몬드·코핀·스틸레토는 길이가 있어야 예쁘게 나와요",
          "생활 습관 고려하기: 타이핑이나 손을 많이 쓴다면 모서리가 둥근 모양이 덜 부러져요",
          "손가락이 짧아 보인다면: 세로로 길어 보이는 오벌이나 아몬드",
        ],
      },
      {
        id: "with-design",
        heading: "모양과 디자인 함께 고르기",
        photos: [
          { src: "french-classic", alt: "오벌 손톱에 한 프렌치 네일", caption: "오벌 손톱과 프렌치" },
          { src: "term-gradient", alt: "스퀘어 손톱에 한 그라데이션 네일", caption: "스퀘어 손톱과 그라데이션" },
        ],
        paragraphs: [
          "프렌치는 끝이 둥근 라운드나 오벌에 잘 어울려요. 마블이나 그라데이션은 면적이 넓은 스퀘어나 코핀에서 무늬가 잘 보여요.",
        ],
        tip: "손톱 모양 필터를 쓰면 내 손톱과 같은 모양의 디자인만 볼 수 있어요.",
      },
    ],
    faq: [
      {
        q: "가장 무난한 손톱 모양은 무엇인가요?",
        a: "라운드와 스퀘어오프예요. 손톱 길이에 상관없이 잘 어울리고, 모서리가 둥글어서 잘 부러지지 않아요.",
      },
      {
        q: "아몬드 네일은 짧은 손톱에도 할 수 있나요?",
        a: "아몬드는 손톱이 어느 정도 길어야 모양이 나와요. 짧다면 연장을 하거나, 비슷한 모양인 오벌을 추천해요.",
      },
    ],
  },
  {
    slug: "nail-glossary",
    name: "네일 용어",
    group: "기본 정보",
    cover: { src: "glossary", alt: "푸셔, 니퍼, 파일, 젤 병 같은 네일 도구" },
    title: "네일샵에서 자주 쓰는 네일 용어",
    description:
      "쏙오프, 오버레이, 프리엣지, 원컬러, 파츠처럼 네일샵에서 자주 쓰는 용어의 뜻을 소개해요.",
    summary:
      "네일샵에서 자주 쓰는 용어를 시술 방법(젤네일, 연장, 쏙오프), 손톱 부위(큐티클, 프리엣지), 디자인(원컬러, 그라데이션, 프렌치, 파츠)으로 나눠 설명해요. 상담할 때 원하는 디자인을 설명하기 쉬워져요.",
    keywords: ["네일 용어", "네일 용어 정리", "쏙오프", "프리엣지", "큐티클", "네일 파츠"],
    published: "2026-12-19",
    updated: "2026-12-22",
    sections: [
      {
        id: "procedure",
        heading: "시술 관련 용어",
        photos: [
          { src: "gel-lamp", alt: "젤을 LED 램프로 굳히는 모습", caption: "젤네일을 램프로 굳히는 모습" },
          { src: "gel-foil", alt: "포일로 손끝을 감싸 젤을 불리는 모습", caption: "쏙오프로 젤을 불리는 모습" },
        ],
        table: {
          head: ["용어", "뜻"],
          rows: [
            ["젤네일", "젤 컬러를 바르고 UV·LED 램프로 굳히는 네일"],
            ["연장", "팁이나 젤로 손톱 길이를 늘리는 시술"],
            ["쏙오프", "리무버로 젤을 불려서 떼어내는 제거 방법"],
            ["오버레이", "자연 손톱 위에 젤을 덧발라 튼튼하게 보강하는 시술"],
            ["보수(리페어)", "들뜨거나 깨진 부분을 다시 손보는 것"],
            ["케어", "큐티클 정리와 손톱 모양 다듬기 등 기본 손질"],
          ],
        },
      },
      {
        id: "parts",
        heading: "손톱 부위 용어",
        parts: true,
        table: {
          head: ["용어", "뜻"],
          rows: [
            ["큐티클", "손톱 뿌리 쪽을 덮고 있는 얇은 피부"],
            ["프리엣지", "손가락 끝보다 길게 자라 나온 손톱 끝부분"],
            ["옐로라인(스마일라인)", "손톱이 손가락에 붙어 있는 부분과 프리엣지의 경계선"],
            ["네일 바디", "손톱의 넓은 판 부분"],
          ],
        },
      },
      {
        id: "design",
        heading: "디자인 용어",
        pics: ["term-onecolor", "term-gradient", "french-classic", "marble-white", "aurora-black", "term-cateye", "term-parts", "marble-point"],
        table: {
          head: ["용어", "뜻"],
          rows: [
            ["원컬러", "한 가지 색으로만 바르는 기본 디자인"],
            ["그라데이션", "색이 점점 진해지거나 옅어지게 표현하는 디자인"],
            ["프렌치", "손톱 끝에만 라인을 넣는 디자인"],
            ["마블", "대리석처럼 색이 번지는 무늬를 낸 디자인"],
            ["오로라", "빛과 각도에 따라 색이 바뀌어 보이는 디자인"],
            ["자석(캣아이)", "자석 젤 속 입자를 자석으로 모아 빛줄기 무늬를 만든 디자인"],
            ["파츠", "손톱 위에 올리는 스톤·진주·리본 등의 장식"],
            ["포인트 아트", "일부 손가락에만 아트를 넣는 방식"],
          ],
        },
      },
      {
        id: "when-stuck",
        heading: "용어가 어려울 때",
        paragraphs: [
          "용어를 몰라도 사진을 보여주면 원하는 스타일을 정확하게 전달할 수 있어요.",
        ],
        tip: "마음에 드는 디자인을 찜해 두고 네일샵에 보여 주세요.",
      },
    ],
    faq: [
      {
        q: "쏙오프가 무엇인가요?",
        a: "리무버로 젤을 충분히 불린 뒤 밀어서 떼어내는 제거 방법이에요. 뜯는 것보다 손톱이 덜 상해요.",
      },
      {
        q: "네일에서 파츠는 무슨 뜻인가요?",
        a: "손톱 위에 올리는 스톤, 진주, 리본, 메탈 같은 입체 장식이에요.",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

/** Reading time from the length of the text, about 500 characters a minute. */
export function guideMinutes(g: Guide): number {
  const text = [g.summary, ...g.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.bullets ?? []), ...(s.table?.rows.flat() ?? []), s.tip ?? ""]), ...g.faq.flatMap((f) => [f.q, f.a])].join("");
  return Math.max(1, Math.round(text.length / 500));
}
