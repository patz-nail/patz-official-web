import { Every, Voices } from "@/components/try/next/Every";
import { Ask, Fit, Fold, Gather, Know, Stream, Versus } from "@/components/try/next/More";
import NextShell from "@/components/try/next/NextShell";
import { EndQ, FillQ, HeroQ, RingsQ, SayQ, SplashQ, StepsQ } from "@/components/try/next/Q";
import { FeatR } from "@/components/try/next/R";

export const metadata = { title: "시안 Q 본판" };

// The base candidate: Q, plus what was worth keeping from R, S and T.
// data-bg says which part of the sky a block stands in.
export default function CandidateQ() {
  return (
    <NextShell
      id="q"
      theme={{ bg: "#ffffff", fg: "#15173d", ac: "#e8175d" }}
      splash={<SplashQ />}
      after={1.65}
      faq="split"
      index={{
        guest: [["top", "처음"], ["guest", "이용 방법"], ["ask", "예약 요청"], ["versus-guest", "달라지는 점"], ["know", "가기 전에"], ["all-guest", "기능"], ["faq", "질문"], ["team-guest", "만드는 사람들"]],
        owner: [["partner", "처음"], ["voice-owner", "후기"], ["feat", "이용 방법"], ["flow", "예약 흐름"], ["gather", "예약 모으기"], ["versus-owner", "달라지는 점"], ["all-owner", "기능"], ["fit", "우리 샵에 맞을까"], ["join", "입점 방법"], ["faq-owner", "질문"], ["team-owner", "만드는 사람들"]],
      }}
      guest={<>
        <div data-bg="day"><HeroQ who="guest" /><FillQ text="예쁜 네일을 저장해 두고도 어느 샵에서 하는지 몰라 미뤘다면, 이제 사진에서 바로 예약하세요." /></div>
        <div data-bg="dawn"><Fold who="guest" /></div>
        <div data-bg="day"><RingsQ who="guest" /></div>
        <div data-bg="dawn"><Ask /><Versus who="guest" /></div>
        <div data-bg="day"><Know /><Every who="guest" /></div>
      </>}
      owner={<>
        <div data-bg="night"><HeroQ who="owner" /><Voices /><SayQ text="시술하다 말고 답장하지 않아도 돼요. 예약 요청과 일정, 매출까지 파츠가 한곳에 정리해 둘게요." /></div>
        <div data-bg="dusk"><Fold who="owner" /></div>
        <div data-bg="night"><StepsQ who="owner" /><Stream /></div>
        <div data-bg="dusk"><Gather /></div>
        <div data-bg="dawn"><Versus who="owner" /><FeatR /><Every who="owner" /></div>
        <div data-bg="dusk"><Fit /></div>
      </>}
      end={{ guest: <EndQ who="guest" />, owner: <EndQ who="owner" /> }}
    />
  );
}
