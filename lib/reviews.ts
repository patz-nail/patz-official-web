// DEMO ONLY. Nobody wrote these: they hold the place until real ones arrive.
// Replace the text with a real review (with the writer's consent) and delete `demo`;
// the "예시" label goes away by itself. Never publish the site with `demo` reviews on it.
export type Review = { head: string; body: string; who: string; stars: number; demo?: true };

export const REVIEWS: Review[] = [
  { head: "시술 중에 휴대폰을 덜 봐요", body: "요청이 모여 있으니까 손님 한 분 끝나고 한 번에 승인해요. 답장하느라 손을 멈추는 일이 줄었어요.", who: "1인 샵 원장님", stars: 5, demo: true },
  { head: "누구 예약인지 안 물어봐도 돼요", body: "담당자별로 일정이 나뉘어 보여서, 아침마다 단톡방에서 확인하던 걸 안 하게 됐어요.", who: "담당자 세 명과 일하는 원장님", stars: 5, demo: true },
  { head: "지난번 메모가 바로 떠요", body: "왼손 약지는 짧게 해 달라고 하셨던 걸 적어 뒀는데, 다음 예약 때 그대로 보여서 손님이 좋아하셨어요.", who: "단골이 많은 샵 원장님", stars: 5, demo: true },
  { head: "DM 예약도 같이 넣어 둬요", body: "아직 인스타로 오는 손님이 많은데, 시간만 넣어 두면 파츠 예약이랑 안 겹쳐서 편해요.", who: "인스타로 예약받던 원장님", stars: 5, demo: true },
  { head: "가격 묻는 메시지가 줄었어요", body: "디자인마다 가격이랑 시간을 적어 두니까, 손님이 다 보고 요청을 보내세요.", who: "디자인이 많은 샵 원장님", stars: 5, demo: true },
  { head: "안 되는 날도 거절 안 해요", body: "되는 시간을 골라서 다시 보내면 끝이에요. 길게 설명하지 않아도 돼서 마음이 편해요.", who: "예약이 몰리는 샵 원장님", stars: 5, demo: true },
];
