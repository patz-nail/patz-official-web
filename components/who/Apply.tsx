"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { APP_STORE_URL, PARTNER_APPLY_ENDPOINT } from "@/lib/constants";
import { switchWho } from "./who";

// Owner application: the steps stay on the page, the form opens over it.
// Any link to #apply opens it, and so does arriving with #apply in the address.
const NEXT = [
  { k: "신청서를 보내요", v: "샵 이름과 연락처만 있으면 돼요." },
  { k: "파츠가 확인해요", v: "사업자등록증과 미용업 신고증을 준비해 주세요." },
  { k: "샵이 열려요", v: "기다리는 동안 영업시간과 첫 상품을 미리 채워 둘 수 있어요." },
];
const FROM = ["인스타 DM", "카카오톡", "전화", "네이버 예약", "아직 없어요"];
const tel = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  return d.length < 4 ? d : d.length < 8 ? `${d.slice(0, 3)}-${d.slice(3)}` : `${d.slice(0, 3)}-${d.slice(3, -4)}-${d.slice(-4)}`;
};

export default function Apply() {
  const [from, setFrom] = useState<string[]>([]);
  const [phone, setPhone] = useState("");
  const [bad, setBad] = useState<Record<string, string>>({});
  const [state, setState] = useState<"write" | "busy" | "done" | "test" | "fail">("write");
  const box = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => {
      if (document.documentElement.dataset.who !== "owner") switchWho("owner");
      setState((x) => (x === "done" || x === "test" ? "write" : x));
      if (box.current && !box.current.open) {
        box.current.showModal();
        box.current.focus(); // the popup itself, not its close button
      }
      window.dispatchEvent(new Event("patz-layer")); // the custom cursor climbs above the popup
    };
    const click = (e: globalThis.MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || !(e.target as Element).closest?.('a[href$="#apply"]')) return;
      e.preventDefault();
      open();
    };
    const hash = () => {
      if (location.hash !== "#apply") return;
      history.replaceState(null, "", location.pathname);
      open();
    };
    hash();
    document.addEventListener("click", click);
    window.addEventListener("hashchange", hash);
    return () => {
      document.removeEventListener("click", click);
      window.removeEventListener("hashchange", hash);
    };
  }, []);
  const close = () => box.current?.close();

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const no: Record<string, string> = {};
    if (!String(f.get("shop")).trim()) no.shop = "샵 이름을 적어 주세요";
    if (!String(f.get("area")).trim()) no.area = "동네를 적어 주세요";
    if (!/^01\d-\d{3,4}-\d{4}$/.test(phone)) no.phone = "휴대폰 번호를 끝까지 적어 주세요";
    if (!f.get("agree")) no.agree = "동의해야 연락드릴 수 있어요";
    setBad(no);
    const first = Object.keys(no)[0];
    if (first) return (form.elements.namedItem(first) as HTMLInputElement).focus();
    if (!PARTNER_APPLY_ENDPOINT) return setState("test");
    setState("busy");
    try {
      const r = await fetch(PARTNER_APPLY_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ shop: f.get("shop"), area: f.get("area"), phone, from }),
      });
      setState(r.ok ? "done" : "fail");
    } catch {
      setState("fail");
    }
  };
  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="ap-f">
      <span>{label}</span>
      <input name={name} aria-invalid={!!bad[name]} aria-describedby={bad[name] ? `ap-${name}` : undefined} {...props} />
      {bad[name] && <em id={`ap-${name}`}>{bad[name]}</em>}
    </label>
  );

  return (
    <>
      <section id="join" className="ap" aria-labelledby="ap-t">
        <div className="ap-in">
          <div className="ap-card">
            <p>샵 이름과 연락처만 남기면 돼요. 1분이면 끝나요.</p>
            <h2 id="ap-t">우리 샵도 <span>파츠에 올려요</span></h2>
            <div className="ap-ways">
              <a className="press" href="#apply" aria-haspopup="dialog">입점 신청하기</a>
              <a className="press" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">앱에서 신청하기</a>
            </div>
          </div>
          <ol>{NEXT.map((s) => <li key={s.k}><b>{s.k}</b><span>{s.v}</span></li>)}</ol>
        </div>
      </section>
      {/* a press on the dimmed page closes it; what was typed stays */}
      <dialog ref={box} tabIndex={-1} className="apd" aria-labelledby="apd-t" onMouseDown={(e: MouseEvent) => e.target === box.current && close()}>
        <div className="apd-in">
          <button type="button" className="apd-x" aria-label="닫기" onClick={close}><i /><i /></button>
          <h2 id="apd-t">{state === "done" ? "신청서를 받았어요" : state === "test" ? "신청서가 이렇게 끝나요" : "입점 신청"}</h2>
          {state === "done" || state === "test" ? (
            <div className="ap-done" role="status">
              <p>{state === "done" ? "적어 주신 번호로 곧 연락드릴게요." : "아직 받는 곳을 연결하지 않아서, 적은 내용은 아무 데도 보내지 않았어요."}</p>
              <button type="button" className="ap-go press" onClick={close}>닫기</button>
            </div>
          ) : (
            <>
              <p className="apd-sub">1분이면 끝나요. 남겨 주신 번호로 연락드릴게요.</p>
              <form className="ap-form" noValidate onSubmit={send}>
                <div className="ap-two">
                  {field("shop", "샵 이름", { autoComplete: "organization", placeholder: "파츠네일 연남점" })}
                  {field("area", "동네", { placeholder: "서울 마포구 연남동" })}
                </div>
                {field("phone", "연락처", { type: "tel", inputMode: "numeric", autoComplete: "tel", placeholder: "010-0000-0000", value: phone, onChange: (e) => setPhone(tel(e.target.value)) })}
                <fieldset>
                  <legend>지금은 예약을 어디로 받으세요?</legend>
                  {FROM.map((x) => (
                    <button key={x} type="button" aria-pressed={from.includes(x)} onClick={() => setFrom((a) => (a.includes(x) ? a.filter((y) => y !== x) : [...a, x]))}>{x}</button>
                  ))}
                </fieldset>
                <label className="ap-ok">
                  <input type="checkbox" name="agree" aria-invalid={!!bad.agree} />
                  <span>입점 안내를 위해 샵 이름과 연락처를 쓰는 데 동의해요{bad.agree && <em>{bad.agree}</em>}</span>
                </label>
                <button className="ap-go press" type="submit" disabled={state === "busy"}>{state === "busy" ? "보내는 중이에요" : "입점 신청하기"}</button>
                {state === "fail" && <p className="ap-note" role="alert">보내지 못했어요. 잠시 뒤에 다시 눌러 주세요.</p>}
                {!PARTNER_APPLY_ENDPOINT && <p className="ap-note">아직 준비 중인 양식이에요. 눌러도 실제로 접수되지 않아요.</p>}
              </form>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
