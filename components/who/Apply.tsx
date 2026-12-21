import { APP_STORE_URL, PARTNER_SIGNUP_URL } from "@/lib/constants";

// Owner sign-up: a banner that leads to the partner web, and what happens there.
const NEXT = [
  { k: "휴대폰 번호로 시작해요", v: "파츠 파트너 웹에서 인증번호를 받아 들어가요." },
  { k: "샵을 등록해요", v: "사업자등록번호와 미용업 신고증을 준비해 주세요." },
  { k: "확인되면 샵이 열려요", v: "기다리는 동안 영업시간과 첫 상품을 미리 채워 둘 수 있어요." },
];

export default function Apply() {
  return (
    <section id="join" className="ap" aria-labelledby="ap-t">
      <div className="ap-in">
        <div className="ap-card">
          <p>휴대폰 번호만 있으면 바로 시작할 수 있어요.</p>
          <h2 id="ap-t">우리 샵도 <span>파츠에 올려요</span></h2>
          <div className="ap-ways">
            <a className="press" href={PARTNER_SIGNUP_URL} target="_blank" rel="noopener noreferrer">입점 바로가기</a>
            <a className="press" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">앱에서 신청하기</a>
          </div>
        </div>
        <ol>{NEXT.map((s) => <li key={s.k}><b>{s.k}</b><span>{s.v}</span></li>)}</ol>
      </div>
    </section>
  );
}
