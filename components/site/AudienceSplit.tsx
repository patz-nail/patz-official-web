import TastePick from "./TastePick";
import CalendarBooking from "./illos/CalendarBooking";

// Right after the hero, each visitor picks their side. Two typographic columns split
// by a hairline, each with one picture of what that side actually does:
// guests pick designs until their taste is found, owners approve one of the guest's times.
export default function AudienceSplit() {
  return (
    <section aria-label="누구를 위한 서비스인가요" className="px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1280px] md:grid-cols-2">
        <a href="#guest" className="group flex flex-col border-b border-brand-ink/10 pb-14 md:border-r md:border-b-0 md:pr-12 md:pb-4">
          <h2 className="text-[34px] font-[450] tracking-[-0.045em] text-brand-ink md:text-[52px]">손님이라면</h2>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.65] break-keep text-iron-600 md:text-[19px]">
            내 취향 네일을 찾고, 그 디자인을 하는 가까운 샵에 예약을 요청해요.
          </p>
          <div className="mt-10">
            <TastePick />
          </div>
          <span className="mt-6 text-[15px] font-semibold text-brand-ink underline decoration-brand-ink/20 underline-offset-[6px] transition-colors group-hover:decoration-brand-pink">
            손님 기능 보기
          </span>
        </a>

        <a href="#partner" className="group flex flex-col pt-14 md:pt-0 md:pl-12">
          <h2 className="text-[34px] font-[450] tracking-[-0.045em] text-brand-ink md:text-[52px]">사장님이라면</h2>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.65] break-keep text-iron-600 md:text-[19px]">
            예약 요청부터 결제와 스케줄, 정산까지 한 곳에서 끝내요.
          </p>
          <div className="mt-10 overflow-hidden rounded-[24px] bg-white ring-1 ring-brand-ink/5">
            <CalendarBooking
              className="[&_svg]:h-auto [&_svg]:w-full"
              style={
                {
                  "--illos-accent": "#e8175d",
                  "--illos-ink": "#15173d",
                  "--illos-ground": "#ffffff",
                  "--illos-if-raised": "#ffffff",
                  "--illos-if-surface": "#fbf8f8",
                  "--illos-if-line": "#e9e1e2",
                  "--illos-if-muted": "#8a8796",
                  "--illos-if-bar": "#f1eaea",
                  "--illos-if-accent-fill": "#fde4ee",
                  "--illos-if-cursor": "#ffffff",
                  "--illos-if-cursor-edge": "#15173d",
                } as React.CSSProperties
              }
            />
          </div>
          <span className="mt-6 text-[15px] font-semibold text-brand-ink underline decoration-brand-ink/20 underline-offset-[6px] transition-colors group-hover:decoration-brand-pink">
            사장님 센터 보기
          </span>
        </a>
      </div>
    </section>
  );
}
