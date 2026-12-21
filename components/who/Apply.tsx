import { APP_STORE_URL, PARTNER_SIGNUP_URL } from "@/lib/constants";

// Owner sign-up: a banner that leads to the partner web, and what happens there.
const NEXT = [
  { k: "휴대폰 번호로 가입", v: "파츠 파트너 웹에서 인증번호를 입력합니다." },
  { k: "샵 정보 등록", v: "사업자등록번호와 미용업 신고증을 준비해 주세요." },
  { k: "확인 후 입점 완료", v: "확인하는 동안 영업시간과 상품을 미리 등록하실 수 있습니다." },
];

export default function Apply() {
  return (
    <section id="join" className="ap" aria-labelledby="ap-t">
      <div className="ap-in">
        <div className="ap-card">
          <p>파츠 입점 안내</p>
          <h2 id="ap-t">파츠와 함께할 <span>네일샵을 찾습니다</span></h2>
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
