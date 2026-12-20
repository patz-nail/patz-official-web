"use client";

import type { Side } from "./content";
import { AppIcon, Cta, Glow, Screen, css, useScrub, useStops } from "./kit";

// S 하루: the page is one sky. It opens at night, clears on the way down and closes at night.
export function HeroS({ who }: { who: Side }) {
  return (
    <section id={who === "guest" ? "top" : "partner"} className="s-hero" data-bg="night">
      <Glow as="h1" text={who === "guest" ? "디자인을 고른 밤부터\n손끝이 바뀌는 날까지" : "요청이 온 밤부터\n정산받는 날까지"} />
      <p>{who === "guest" ? "그 사이에 필요한 일은 파츠가 이어 줘요." : "그 사이에 원장님은 시술만 하면 돼요."}</p>
      <Cta who={who} />
      <div className="s-rise"><Screen who={who} i={who === "guest" ? 1 : 0} /></div>
    </section>
  );
}


type Stop = { when: string; t: string; b: string; i?: number; note?: [string, string]; pic?: string };
const DAY: Record<Side, Stop[]> = {
  guest: [
    { when: "월요일 밤", t: "디자인을 골라요", b: "누워서 사진을 넘기다가 마음에 드는 네일을 찾았어요.", i: 2 },
    { when: "5분 뒤", t: "시간을 보내요", b: "되는 시간을 3개까지 골라 샵에 요청해요.", i: 3 },
    { when: "화요일 점심", t: "샵이 승인해요", b: "원장님이 그중 하나를 골랐다는 알림이 와요.", note: ["예약이 승인됐어요", "토요일 오후 2시, 시럽 그라데이션"] },
    { when: "금요일 저녁", t: "까먹지 않아요", b: "언제 어디로 가는지 예약 내역에 그대로 남아 있어요.", note: ["내일 네일 예약이 있어요", "오후 2시, 파츠네일 연남점"] },
    { when: "토요일 오후", t: "손끝이 바뀌어요", b: "고른 디자인 그대로, 약속한 시간에 받아요.", pic: "/nails/n3.jpg" },
  ],
  owner: [
    { when: "월요일 밤", t: "요청이 와요", b: "디자인과 희망 시간이 한 번에 들어와요.", note: ["새 예약 요청이 왔어요", "시럽 그라데이션, 희망 시간 3개"] },
    { when: "화요일 점심", t: "하나만 눌러요", b: "되는 시간을 골라 승인하면 손님에게 알림이 가요.", i: 0 },
    { when: "수요일 낮", t: "DM 예약도 넣어요", b: "밖에서 받은 예약도 같은 달력에 넣어 두면 겹치지 않아요.", i: 1 },
    { when: "토요일 오후", t: "시술만 해요", b: "고른 상품과 손님 메모를 보고 바로 준비해요.", i: 2 },
    { when: "정산일", t: "정산금이 들어와요", b: "주마다나 달마다, 정해 둔 주기에 맞춰 들어와요.", i: 3 },
  ],
};
// A booking told along one line. The sky behind it moves from night to night.
export function LineS({ who }: { who: Side }) {
  const list = DAY[who];
  const { ref, on, go } = useStops(list.length);
  return (
    <section ref={ref} id={who === "guest" ? "guest" : "feat"} className="s-line" data-at={on} data-bg="night">
      <div className="s-line-pin">
        <div className="s-skies" aria-hidden="true">{list.map((s, i) => <i key={s.when} data-on={i === on || undefined} />)}</div>
        <h2>{who === "guest" ? "예약 한 번의 여정" : "요청 하나의 일주일"}</h2>
        <div className="s-view">
          {list.map((s, i) => (
            <div key={s.when} data-on={i === on || undefined} aria-hidden={i !== on}>
              {s.i !== undefined ? <Screen who={who} i={s.i} on={i === on} /> : s.pic ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="s-done" src={s.pic} alt="체리 색 시럽 네일을 받은 손" />
              ) : <p className="s-note"><AppIcon /><span><b>{s.note![0]}</b>{s.note![1]}</span></p>}
            </div>
          ))}
        </div>
        <ol style={css({ "--n": list.length })}>
          {list.map((s, i) => (
            <li key={s.when} data-on={i === on || undefined} data-past={i < on || undefined}>
              <button type="button" onClick={() => go(i)}><i aria-hidden="true" />{s.when}</button>
              <div data-when={s.when}><h3>{s.t}</h3><p>{s.b}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function EndS({ who }: { who: Side }) {
  const ref = useScrub();
  return (
    <section ref={ref} className="s-end" data-bg="night">
      <div className="s-sky" aria-hidden="true"><i /><i /><i /></div>
      <AppIcon />
      <div className="s-ground">
        <h2>{who === "guest" ? "내일 아침엔 새 손끝으로" : "내일은 시술에만 집중해요"}</h2>
        <Cta who={who} />
      </div>
    </section>
  );
}

export const SplashS = () => <><i /><b /><i /></>;
