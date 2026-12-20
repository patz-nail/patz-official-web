import Cta from "./Cta";
import PartnerTabs, { type PartnerTab } from "./PartnerTabs";
import { PARTNER_SIGNUP_URL } from "@/lib/constants";

// Every claim here comes from the confirmed owner intro (사장님 센터 소개서).
const TABS: PartnerTab[] = [
  {
    key: "approve",
    label: "예약 받기",
    title: "손님이 보낸 희망 시간 중 하나만 골라 승인해요",
    points: ["알림톡의 '요청 확인하기'를 누르면 앱 설치 없이 승인 화면이 열려요.", "이미 확정된 예약과 겹치는 시간은 승인할 수 없게 알려 드려요."],
    video: "/videos/signup-1-approve.mp4",
  },
  {
    key: "schedule",
    label: "스케줄",
    title: "전화 & DM 예약까지 한 스케줄표에서 봐요",
    points: ["외부 예약을 넣어 두면 그 시간은 손님 화면에 뜨지 않아요.", "일정의 빈 시간을 누르면 바로 예약을 넣어요."],
    video: "/videos/signup-2-schedule.mp4",
  },
  {
    key: "menu",
    label: "메뉴판 등록",
    title: "메뉴판 사진 한 장으로 상품을 만들어요",
    points: ["메뉴 이름과 가격을 읽어 기본 메뉴 & 디자인 상품 & 추가금으로 나눠 드려요.", "확인만 하고 바로 판매를 시작해요."],
    video: "/videos/signup-3-menu.mp4",
  },
  {
    key: "payout",
    label: "정산",
    title: "정산은 매주 알아서 들어와요",
    points: ["손님이 미리 낸 금액을 파츠가 보관했다가 방문이 끝나면 정산해요.", "주별 & 상품별 & 요일별 매출을 한눈에 봐요."],
    video: "/videos/signup-4-payout.mp4",
  },
];

const PAINS = [
  { k: "노쇼와 당일 취소", v: "손님이 미리 결제해야 예약이 확정돼요. 당일 취소는 50%만 환불되고, 노쇼는 환불되지 않아요." },
  { k: "겹치는 예약", v: "전화, 카톡, 인스타 DM 예약까지 한 스케줄표에 모여요." },
  { k: "끝없는 DM 답장", v: "희망 시간 하나만 고르면 끝나고, 메뉴는 사진 한 장으로 올려요." },
];

const START = [
  { k: "입점 신청", v: "휴대폰 번호와 사업자 정보만 있으면 돼요." },
  { k: "메뉴판 사진 올리기", v: "상품 초안을 확인하고 판매를 시작해요." },
  { k: "샵 링크 공유", v: "인스타 & 카톡에 걸면 손님이 앱 없이도 예약을 요청해요." },
];

export default function PartnerSection() {
  return (
    <section id="partner" aria-labelledby="partner-title" className="scroll-mt-20 rounded-[32px] bg-brand-ink px-5 py-20 text-white md:rounded-[48px] md:px-10 md:py-32">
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

          <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 md:mt-24 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pt-16">
            <div>
              <h3 className="text-[30px] font-[450] tracking-[-0.045em] md:text-[44px]">시작은 세 단계면 돼요</h3>
              <div className="mt-6">
                <Cta href={PARTNER_SIGNUP_URL} variant="white" size="lg">
                  입점 신청하기
                </Cta>
              </div>
            </div>
            <ol className="grid gap-3">
              {START.map((s, i) => (
                <li key={s.k} className="flex items-start gap-4 rounded-2xl bg-white/[0.05] p-5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-pink font-mono text-[13px] font-semibold">{i + 1}</span>
                  <span>
                    <span className="block text-[17px] font-semibold">{s.k}</span>
                    <span className="mt-1 block text-[15px] leading-[1.6] break-keep text-white/60">{s.v}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
