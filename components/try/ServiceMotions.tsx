import CalendarBooking from "@/components/site/illos/CalendarBooking";
import SettingsToggle from "@/components/site/illos/SettingsToggle";
import SearchFilters from "@/components/site/illos/SearchFilters";
import RequestsChart from "@/components/site/illos/RequestsChart";
import OwnChecklist from "./OwnChecklist";
import OwnSignup from "./OwnSignup";
import { ILLOS_DARK, ILLOS_LIGHT } from "@/lib/illosTheme";

// The six service animations, each paired with the one sentence it proves.
// Four are licensed Illos pieces (free licence) relabelled in Korean; 입점 신청 and
// 입점 준비 are drawn by PATZ in the same card language (their Illos versions are Pro).

const ITEMS = [
  { who: "손님", title: "취향으로 찾고", body: "검색하고 칩 하나로 디자인만 남겨요.", C: SearchFilters },
  { who: "손님", title: "시간을 골라 요청하고", body: "희망 시간을 고르면 샵에 요청이 가요.", C: CalendarBooking },
  { who: "사장님", title: "입점은 세 단계", body: "사업자 정보와 본인 인증이면 신청이 끝나요.", C: OwnSignup },
  { who: "사장님", title: "준비는 체크리스트로", body: "다섯 가지만 채우면 예약을 받을 수 있어요.", C: OwnChecklist },
  { who: "사장님", title: "설정은 스위치 하나", body: "알림톡과 예약금도 켜고 끄기만 하면 돼요.", C: SettingsToggle },
  { who: "사장님", title: "요청은 그래프로", body: "요일별로 예약 요청이 얼마나 오는지 봐요.", C: RequestsChart },
];

export default function ServiceMotions({
  tone = "light",
  layout = "grid",
  heading = "앱 안에서는 이렇게 움직여요",
}: {
  tone?: "light" | "dark";
  layout?: "grid" | "rail";
  heading?: string;
}) {
  const dark = tone === "dark";
  return (
    <section aria-labelledby="service-motions" className={`px-5 py-20 md:px-10 md:py-28 ${dark ? "text-white" : "text-brand-ink"}`}>
      <div className="mx-auto max-w-[1280px]">
        <h2 id="service-motions" className="max-w-[720px] text-[34px] leading-[1.15] font-[550] tracking-[-0.045em] break-keep md:text-[52px]">
          {heading}
        </h2>
        <ul className={layout === "grid" ? "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:mt-16" : "mt-12 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mt-16"}>
          {ITEMS.map(({ who, title, body, C }) => (
            <li
              key={title}
              className={`${layout === "rail" ? "w-[300px] shrink-0 snap-start md:w-[380px]" : ""} overflow-hidden rounded-[28px] ${dark ? "bg-white/[0.04] ring-1 ring-white/10" : "bg-white ring-1 ring-brand-ink/5"}`}
            >
              <div style={dark ? ILLOS_DARK : ILLOS_LIGHT}>
                <C className="[&_svg]:h-auto [&_svg]:w-full" />
              </div>
              <div className="px-6 pt-1 pb-7">
                <span className="text-[13px] font-semibold text-brand-pink">{who}</span>
                <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.03em]">{title}</h3>
                <p className={`mt-1.5 text-[15px] leading-[1.6] break-keep ${dark ? "text-white/60" : "text-iron-600"}`}>{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
