import { Every } from "@/components/try/next/Every";
import { Ask, Fit, Fold, Gather, Know, Versus } from "@/components/try/next/More";
import NextShell from "@/components/try/next/NextShell";
import { EndS, HeroS, LineS, SplashS } from "@/components/try/next/S";

export const metadata = { title: "시안 S 하루" };

// Every block says which part of the sky it stands in.
export default function CandidateS() {
  return (
    <NextShell
      id="s"
      theme={{ bg: "#15173d", fg: "#ffffff", ac: "#e8175d" }}
      splash={<SplashS />}
      after={1.5}
      faq="tabs"
      guest={<><HeroS who="guest" /><LineS who="guest" /><div data-bg="dusk"><Fold who="guest" /></div><div data-bg="dawn"><Ask /></div><div data-bg="day"><Know /><Every who="guest" /><Versus who="guest" /></div></>}
      owner={<><HeroS who="owner" /><LineS who="owner" /><div data-bg="dusk"><Gather /></div><div data-bg="dawn"><Versus who="owner" /></div><div data-bg="day"><Fit /><Every who="owner" /></div></>}
      end={{ guest: <EndS who="guest" />, owner: <EndS who="owner" /> }}
    />
  );
}
