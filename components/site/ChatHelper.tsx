"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Apple, Kakao, ShopPlus } from "@/components/try/next/kit";
import { useWho } from "@/components/who/useWho";
import { APP_STORE_URL, KAKAO_CHAT_URL, PARTNER_SIGNUP_URL } from "@/lib/constants";
import { GUEST_FAQ, PARTNER_FAQ } from "@/lib/faq";
import "./chat.css";

// A helper that floats in the corner. It answers from lib/faq.ts by keyword, not with AI,
// and hands anything else to the team's KakaoTalk channel. Nothing typed here is stored or sent by us.
type Msg = { me?: boolean; text: string; ask?: string };
// Money and trouble always go to a person.
const HUMAN = /환불|취소|노쇼|예약금|결제|오류|에러|버그|안 ?돼|안 ?되|신고|탈퇴|개인정보|제휴|광고/;

const answer = (q: string, owner: boolean): Msg => {
  const flat = q.toLowerCase();
  const list = owner ? [...PARTNER_FAQ, ...GUEST_FAQ] : [...GUEST_FAQ, ...PARTNER_FAQ];
  const best = list.map((f) => ({ f, n: f.keys.filter((k) => flat.includes(k.toLowerCase())).length })).sort((a, b) => b.n - a.n)[0];
  if (HUMAN.test(q) || !best.n) return { text: "담당자가 카톡으로 답변해 드립니다. 아래 버튼을 누르면 문의 내용이 복사되고 카톡이 열립니다. 채팅창에 붙여 넣어 보내 주세요.", ask: q };
  return { text: best.f.a, ask: q };
};

export const Bot = () => (
  <svg className="ch-bot" viewBox="0 0 64 64" aria-hidden="true">
    <defs><linearGradient id="ch-g" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ff5c8d" /><stop offset="1" stopColor="#c20f4b" /></linearGradient></defs>
    <path d="M32 13V7" stroke="#c20f4b" strokeWidth="4" strokeLinecap="round" /><circle cx="32" cy="6" r="4.5" fill="#ff8fb3" />
    <rect x="3" y="28" width="9" height="16" rx="4.5" fill="#c20f4b" /><rect x="52" y="28" width="9" height="16" rx="4.5" fill="#c20f4b" />
    <rect x="8" y="12" width="48" height="46" rx="19" fill="url(#ch-g)" /><rect x="14" y="22" width="36" height="25" rx="12.5" fill="#15173d" />
    <g className="ch-eyes" fill="#fff"><rect x="22" y="29" width="6" height="10" rx="3" /><rect x="36" y="29" width="6" height="10" rx="3" /></g>
  </svg>
);

export default function ChatHelper() {
  const owner = useWho() === "owner";
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const [tuck, setTuck] = useState(false); // phones only (chat.css): out of the way while reading down
  const end = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const faq = owner ? PARTNER_FAQ : GUEST_FAQ;
  const left = faq.filter((f) => !log.some((m) => m.me && m.text === f.q)).slice(0, log.length ? 3 : 5);

  useEffect(() => {
    if (log.length) end.current?.scrollTo({ top: end.current.scrollHeight, behavior: "smooth" });
  }, [log]);
  useEffect(() => {
    if (!open) return;
    if (matchMedia("(hover: hover)").matches) field.current?.focus(); // on a phone the keyboard would cover the questions
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
      requestAnimationFrame(() => opener.current?.focus({ preventScroll: true })); // it is hidden until the box is gone
    };
  }, [open]);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setTuck(y > last && y > 90);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const say = (me: string, it: Msg) => {
    setCopied(false);
    setLog((l) => [...l, { me: true, text: me }, it]);
  };
  const send = (e: FormEvent) => {
    e.preventDefault();
    const q = text.trim();
    if (!q) return;
    setText("");
    say(q, answer(q, owner));
  };
  const kakao = (ask?: string) => {
    if (ask) navigator.clipboard?.writeText(ask).then(() => setCopied(true), () => {});
  };

  return (
    <div className="ch" data-open={open || undefined} data-tuck={(tuck && !open) || undefined}>
      {open && (
        <section className="ch-box" role="dialog" aria-label="파츠 문의 도우미">
          <header>
            <Bot />
            <div><b>파츠 도우미</b><span>자주 묻는 질문 안내</span></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="닫기"><i /><i /></button>
          </header>
          <div ref={end} className="ch-log" aria-live="polite">
            <p>{owner ? "안녕하세요, 파츠입니다. 입점이나 예약 관리에 대해 궁금한 점을 선택하거나 입력해 주세요." : "안녕하세요, 파츠입니다. 궁금한 점을 선택하거나 입력해 주세요."}</p>
            {log.map((m, i) => (
              <div key={i} data-me={m.me || undefined}>
                <p>{m.text}</p>
                {m.ask && (
                  <a href={KAKAO_CHAT_URL} target="_blank" rel="noopener noreferrer" onClick={() => kakao(m.ask)}>
                    {copied && i === log.length - 1 ? "복사되었습니다. 카톡에 붙여 넣어 주세요" : "카톡으로 문의하기"}
                  </a>
                )}
              </div>
            ))}
            <ul>{left.map((f) => <li key={f.q}><button type="button" onClick={() => say(f.q, { text: f.a })}>{f.q}</button></li>)}</ul>
          </div>
          <form onSubmit={send}>
            <input ref={field} value={text} onChange={(e) => setText(e.target.value)} maxLength={300} placeholder="문의 내용을 입력해 주세요" aria-label="문의 내용" enterKeyHint="send" />
            <button type="submit" disabled={!text.trim()}>보내기</button>
          </form>
          <footer>
            <a href={KAKAO_CHAT_URL} target="_blank" rel="noopener noreferrer"><Kakao />카톡 채팅 열기</a>
            <a href={owner ? PARTNER_SIGNUP_URL : APP_STORE_URL} target="_blank" rel="noopener noreferrer">{owner ? <><ShopPlus />입점 바로가기</> : <><Apple />앱 받기</>}</a>
          </footer>
        </section>
      )}
      <button ref={opener} type="button" className="ch-open" aria-expanded={open} aria-label={open ? "문의 창 닫기" : "문의하기"} onClick={() => setOpen((o) => !o)}>
        <span>{owner ? "입점이 궁금하신가요?" : "궁금한 점이 있으신가요?"}</span>
        <small>문의하기</small>
        <Bot />
      </button>
    </div>
  );
}
