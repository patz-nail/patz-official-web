import { Cursor } from "@/components/try/next/kit";
import { Every } from "@/components/try/next/Every";
import { Ask, Fit, Fold, Gather, Know, Stream, Versus } from "@/components/try/next/More";
import NextShell from "@/components/try/next/NextShell";
import { EndT, FixT, HeroT, ListT, SplashT } from "@/components/try/next/T";

export const metadata = { title: "시안 T 조각" };

export default function CandidateT() {
  return (
    <NextShell
      id="t"
      theme={{ bg: "#fbf6f8", fg: "#15173d", ac: "#e8175d" }}
      splash={<SplashT />}
      after={1.7}
      faq="split"
      guest={<><div data-bg="day"><HeroT who="guest" /><FixT who="guest" /><ListT who="guest" /></div><div data-bg="dawn"><Fold who="guest" /><Ask /></div><div data-bg="day"><Know /><Every who="guest" /></div><div data-bg="dusk"><Versus who="guest" /></div></>}
      owner={<><div data-bg="night"><HeroT who="owner" /><FixT who="owner" /><ListT who="owner" /><Stream /></div><div data-bg="dusk"><Gather /></div><div data-bg="dawn"><Versus who="owner" /></div><div data-bg="dusk"><Fit /><Every who="owner" /></div></>}
      end={{ guest: <EndT who="guest" />, owner: <EndT who="owner" /> }}
    >
      <Cursor look="ring" />
    </NextShell>
  );
}
