import { Cursor } from "@/components/try/next/kit";
import { Every } from "@/components/try/next/Every";
import { Ask, Fit, Gather, Know, Versus } from "@/components/try/next/More";
import NextShell from "@/components/try/next/NextShell";
import { EndR, FeatR, HeroR, ShoutR, SlideR } from "@/components/try/next/R";

import { SplashQ } from "@/components/try/next/Q";

export const metadata = { title: "시안 R 화면" };

export default function CandidateR() {
  return (
    <NextShell
      id="r"
      theme={{ bg: "#fbf5f7", fg: "#15173d", ac: "#e8175d" }}
      splash={<SplashQ />}
      after={1.65}
      faq="cards"
      guest={<><div data-bg="day"><HeroR who="guest" /></div><div data-bg="dusk"><Versus who="guest" /></div><div data-bg="day"><SlideR who="guest" /></div><div data-bg="dawn"><Ask /><ShoutR text="오늘은 어떤 네일을 할까요?" /></div><div data-bg="day"><Know /><Every who="guest" /></div></>}
      owner={<><div data-bg="night"><HeroR who="owner" /></div><div data-bg="dawn"><Versus who="owner" /></div><div data-bg="night"><SlideR who="owner" /></div><div data-bg="dusk"><Gather /></div><div data-bg="night"><ShoutR text="오늘 예약, 한눈에 보이나요?" /></div><div data-bg="dawn"><FeatR /></div><div data-bg="dusk"><Fit /><Every who="owner" /></div></>}
      end={{ guest: <EndR who="guest" />, owner: <EndR who="owner" /> }}
    >
      <Cursor look="pill" />
    </NextShell>
  );
}
