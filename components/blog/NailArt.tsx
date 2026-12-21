// 손톱 그림. 모양과 부위 이름은 정확해야 해서 사진 대신 직접 그린다.
const SHAPES = {
  라운드: "M20 116V52Q20 20 50 20T80 52V116",
  오벌: "M20 116V56C20 26 34 10 50 10S80 26 80 56V116",
  스퀘어: "M20 116V18H80V116",
  스퀘어오프: "M20 116V32Q20 18 34 18H66Q80 18 80 32V116",
  아몬드: "M20 116V64C22 36 38 6 50 6S78 36 80 64V116",
  코핀: "M20 116V68L34 8H66L80 68V116",
  스틸레토: "M20 116V70C24 44 40 16 50 2C60 16 76 44 80 70V116",
  "짧은 라운드": "M20 116V66Q20 40 50 40T80 66V116",
} as const;
export type Shape = keyof typeof SHAPES;
const BASE = "Q78 134 50 134T20 116Z";

/** One nail on a fingertip. `french` draws the white tip: a line along the curve, or straight. */
export function Nail({ shape, french }: { shape: Shape; french?: "thin" | "curve" | "slant" }) {
  const id = `n${Object.keys(SHAPES).indexOf(shape)}${french ?? ""}`;
  return (
    <svg className="ng-nail" viewBox="0 0 100 170" aria-hidden="true">
      <path d="M6 170V92C6 60 24 44 50 44S94 60 94 92V170Z" fill="#f6d3c4" />
      <clipPath id={id}><path d={SHAPES[shape] + BASE} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width="100" height="140" fill="#f08cab" />
        {french && <rect width="100" height="140" fill="#f7bccb" />}
        {french === "thin" && <path d="M0 0H100V62Q50 34 0 62Z" fill="#fff" />}
        {french === "curve" && <path d="M0 0H100V64Q50 28 0 64Z" fill="#fff" />}
        {french === "slant" && <path d="M0 0H100V24L0 58Z" fill="#fff" />}
        <path d="M32 116V54" stroke="#fff" strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Where each part of the nail is. The meanings are in the table under it. */
export function NailParts() {
  const label = (y: number, x: number, text: string) => (
    <g key={text}><path d={`M${x} ${y}H232`} stroke="#15173d" strokeWidth="1.5" /><circle cx={x} cy={y} r="4" fill="#e8175d" /><text x="240" y={y + 5.5}>{text}</text></g>
  );
  return (
    <svg className="ng-parts" viewBox="0 0 400 260" role="img" aria-label="손톱 그림. 끝에서부터 프리엣지, 옐로라인, 네일 바디, 큐티클 순서예요.">
      <path d="M40 260V140C40 96 72 74 115 74S190 96 190 140V260Z" fill="#f6d3c4" />
      <clipPath id="np"><path d="M65 190V92C65 44 88 22 115 22S165 44 165 92V190Q162 216 115 216T65 190Z" /></clipPath>
      <g clipPath="url(#np)"><rect width="260" height="260" fill="#f4a3bb" /><path d="M0 0H260V84H165Q115 54 65 84H0Z" fill="#fff" /><path d="M65 84Q115 54 165 84" fill="none" stroke="#e0a83c" strokeWidth="4" /></g>
      <path d="M65 190Q68 216 115 216T165 190" fill="none" stroke="#d98a72" strokeWidth="6" strokeLinecap="round" />
      {label(42, 128, "프리엣지")}{label(73, 140, "옐로라인")}{label(144, 128, "네일 바디")}{label(207, 146, "큐티클")}
    </svg>
  );
}
