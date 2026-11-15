import Cta from "./Cta";
import { OPEN_CHAT_URL } from "@/lib/constants";

const BUBBLES = [
  { t: "이번 주 PICK 프렌치 너무 예뻐요", me: false },
  { t: "저 그거 지난주에 했어요!", me: true },
  { t: "어느 샵인지 알려 주실 수 있나요?", me: false },
];

export default function OpenChat() {
  return (
    <section id="community" aria-labelledby="community-title" className="scroll-mt-24 px-5 py-24 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 overflow-hidden rounded-[32px] bg-nude p-8 md:grid-cols-2 md:rounded-[48px] md:p-16">
        <div>
          <h2 id="community-title" className="text-[34px] leading-[1.12] font-[450] tracking-[-0.05em] break-keep text-brand-ink md:text-[56px]">
            네일 얘기는
            <br />
            오픈채팅방에서 같이 해요
          </h2>
          <p className="mt-4 max-w-[400px] text-[16px] leading-[1.7] break-keep text-iron-600">
            새 디자인 소식과 샵 후기를 파츠 오픈채팅방에서 나눠요.
          </p>
          <div className="mt-7">
            <Cta href={OPEN_CHAT_URL} size="lg">
              오픈채팅 참여하기
            </Cta>
          </div>
        </div>

        <div aria-hidden="true" className="flex flex-col gap-2.5 md:pl-6">
          {BUBBLES.map((b) => (
            <span
              key={b.t}
              className={`max-w-[80%] rounded-[20px] px-4 py-3 text-[15px] font-medium shadow-[0_8px_24px_-12px_rgb(21_23_61/0.25)] ${
                b.me ? "self-end rounded-br-md bg-brand-ink text-white" : "self-start rounded-bl-md bg-white text-brand-ink"
              }`}
            >
              {b.t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
