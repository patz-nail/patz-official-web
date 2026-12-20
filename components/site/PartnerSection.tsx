import PartnerTabs, { type PartnerTab } from "./PartnerTabs";

// Every claim here matches the owner side of app 2.0.1; the clips are recorded from it.
const TABS: PartnerTab[] = [
  {
    key: "approve",
    label: "예약 받기",
    title: "손님이 보낸 희망 시간 중 하나만 골라 승인해요",
    points: ["새 요청이 오면 문자로 알려 드려요.", "시간이 안 맞으면 다른 시간을 제안할 수 있어요."],
    video: "/videos/app-approve",
  },
  {
    key: "schedule",
    label: "스케줄",
    title: "전화와 DM 예약까지 한 달력에서 봐요",
    points: ["외부 예약을 넣어 두면 그 시간은 손님 화면에 뜨지 않아요.", "날짜를 누르면 바로 예약을 넣거나 시간을 막아요."],
    video: "/videos/app-schedule",
  },
  {
    key: "menu",
    label: "상품 관리",
    title: "디자인마다 가격과 시간을 정해 둬요",
    points: ["젤 제거나 큐빅 같은 추가 옵션도 상품에 붙여요.", "손님은 정해 둔 금액을 보고 예약을 요청해요."],
    video: "/videos/app-menu",
  },
  {
    key: "payout",
    label: "정산",
    title: "정한 주기에 맞춰 정산금이 들어와요",
    points: ["주마다 받을지 달마다 받을지 고를 수 있어요.", "기간별 & 상품별 & 요일별 매출을 한눈에 봐요."],
    video: "/videos/app-payout",
  },
];

const PAINS = [
  { k: "겹치는 예약", v: "전화, 카톡, 인스타 DM 예약까지 한 달력에 모여요." },
  { k: "끝없는 DM 답장", v: "손님이 디자인과 희망 시간을 골라 보내니, 시간 하나만 고르면 끝나요." },
  { k: "매번 하는 가격 설명", v: "디자인마다 가격과 걸리는 시간을 정해 두면, 손님이 보고 요청해요." },
];

export default function PartnerSection() {
  return (
    <section id="partner" aria-labelledby="partner-title" className="scroll-mt-20 rounded-b-[32px] bg-brand-ink px-5 pt-32 pb-20 text-white md:rounded-b-[48px] md:px-10 md:pt-40 md:pb-32">
      <div>
        <div className="mx-auto max-w-[1280px]">
          <h2 id="partner-title" className="text-[40px] leading-[1.08] font-[450] tracking-[-0.05em] break-keep md:text-[80px]">
            예약은 파츠가 받고,
            <br />
            원장님은 시술만 하세요
          </h2>
          <p className="mt-5 max-w-[520px] text-[16px] leading-[1.7] break-keep text-white/65 md:text-[18px]">
            예약 요청부터 결제와 스케줄, 정산까지 한 곳에서 끝나는 네일샵 예약 서비스예요.
          </p>

          <div className="mt-12 md:mt-16">
            <PartnerTabs tabs={TABS} />
          </div>

          <h3 className="mt-24 text-[15px] font-semibold text-white/50 md:mt-32">원장님들이 가장 많이 말한 고민</h3>
          <ul className="mt-6 grid gap-10 md:grid-cols-3 md:gap-12">
            {PAINS.map((p) => (
              <li key={p.k} className="border-t border-white/15 pt-6">
                <p className="text-[24px] font-[550] tracking-[-0.03em] md:text-[28px]">{p.k}</p>
                <p className="mt-3 text-[16px] leading-[1.65] break-keep text-white/65">{p.v}</p>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </section>
  );
}
