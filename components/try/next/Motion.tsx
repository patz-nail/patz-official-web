import { css } from "./kit";

// Small looping drawings of one idea each, used where another phone recording would only repeat.
const Row = ({ i, children }: { i: number; children: React.ReactNode }) => <li style={css({ "--i": i })}>{children}</li>;
const Tick = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.5" /></svg>;

const DRAW = {
  // three wished times, one is chosen
  request: () => <><b>김서연 님의 희망 시간</b><ul>{["월요일 오후 2:00", "화요일 오후 3:30", "수요일 오전 11:00"].map((t, i) => <Row key={t} i={i}><s><Tick /></s>{t}</Row>)}</ul><strong>승인했어요</strong></>,
  // the booking takes its place in the month
  month: () => <><b>12월</b><ol>{Array.from({ length: 28 }, (_, i) => <li key={i} data-k={i === 15 ? "new" : [2, 5, 8, 9, 12, 18, 20, 23, 26].includes(i) ? "full" : undefined} />)}</ol><strong>화요일 오후 3:30</strong></>,
  // what to lay out before the guest arrives
  // eslint-disable-next-line @next/next/no-img-element
  prep: () => <><img src="/nails/n7.jpg" alt="" /><ul>{["시럽 그라데이션", "기존 젤 제거", "왼손 약지만 짧게"].map((t, i) => <Row key={t} i={i}><s><Tick /></s>{t}</Row>)}</ul></>,
  // takings build up until payday
  payout: () => <><b>이번 달 매출</b><ol>{[38, 54, 46, 70, 62, 88, 100].map((h, i) => <li key={i} style={css({ "--i": i, "--h": `${h}%` })} />)}</ol><strong>정산일에 입금돼요</strong></>,
  // requests wait in a pile and are cleared in one go
  queue: () => <><b>모아 둔 요청</b><ul>{["김서연 님", "이하린 님", "박지우 님", "문가은 님"].map((t, i) => <Row key={t} i={i}><s><Tick /></s>{t}</Row>)}</ul></>,
  // one column per artist
  team: () => <>{([["수진", [[0, 2], [3, 1], [5, 2]]], ["다은", [[1, 1], [2, 2], [6, 1]]]] as const).map(([n, list], c) => <div key={n} data-c={c}><b>{n}</b><ol>{list.map(([at, len], i) => <li key={i} style={css({ "--at": at, "--len": len, "--i": i + c })} />)}</ol></div>)}</>,
  // a message turns into a slot
  dm: () => <><p>토요일 3시에 될까요?</p><ol>{["오후 1:00", "오후 3:00", "오후 5:00"].map((t, i) => <li key={t}><span>{t}</span><i>{["파츠 예약", "인스타 DM", "파츠 예약"][i]}</i></li>)}</ol></>,
};
export type Drawing = keyof typeof DRAW;
export default function Motion({ name }: { name: Drawing }) {
  return <div className={`mo is-${name}`} aria-hidden="true">{DRAW[name]()}</div>;
}

// Where bookings come from today. Drawn as app icons, so they read without words.
export const SOURCES = [
  { k: "네이버 예약", c: "#03c75a", d: <path d="M14.4 12.6 9.4 5.4H5.2v13.2h4.4v-7.2l5 7.2h4.2V5.4h-4.4z" fill="#fff" /> },
  { k: "전화", c: "#fff", d: <path d="M7.2 4.2 9.6 4l1.5 4-1.8 1.5a11 11 0 0 0 5.2 5.2L16 12.9l4 1.5-.2 2.4c-.1 1.6-1.4 2.9-3 2.8C10.2 19.2 4.8 13.8 4.4 7.2c0-1.6 1.2-2.9 2.8-3z" fill="#15173d" /> },
  { k: "카카오톡", c: "#fee500", d: <path d="M12 4.6c-4.7 0-8.5 3-8.5 6.7 0 2.4 1.6 4.5 4 5.7l-.8 3c-.1.3.2.5.5.3l3.5-2.4 1.3.1c4.7 0 8.5-3 8.5-6.7S16.7 4.6 12 4.6z" fill="#191600" /> },
  { k: "인스타 DM", c: "linear-gradient(45deg, #fdb34b, #ee3f5c 45%, #b32fb8 75%, #5b51d8)", d: <g fill="none" stroke="#fff" strokeWidth="1.9"><rect x="4.5" y="4.5" width="15" height="15" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.4" cy="7.6" r=".6" fill="#fff" strokeWidth="1" /></g> },
  { k: "수첩", c: "#fff", d: <g fill="none" stroke="#15173d" strokeWidth="1.9" strokeLinecap="round"><rect x="6" y="4" width="13" height="16" rx="2.5" /><path d="M4 8h3.5M4 12h3.5M4 16h3.5M11.5 9h4M11.5 13h4" /></g> },
  { k: "지인 소개", c: "#fff", d: <g fill="none" stroke="#15173d" strokeWidth="1.9" strokeLinecap="round"><circle cx="9" cy="8.5" r="3.3" /><path d="M3.5 19c.4-3.4 2.5-5.2 5.5-5.2s5.1 1.8 5.5 5.2M15.5 5.6a3.3 3.3 0 0 1 0 5.9M17.5 14.3c1.8.7 2.8 2.3 3 4.7" /></g> },
];
export const Source = ({ i }: { i: number }) => <span className="src" style={{ background: SOURCES[i].c }}><svg viewBox="0 0 24 24">{SOURCES[i].d}</svg></span>;
