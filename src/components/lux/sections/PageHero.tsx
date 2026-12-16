import type { ReactNode } from "react";
import RevealLines from "../motion/RevealLines";
import FadeIn from "../FadeIn";
import PrismStage from "../PrismStage";
import Stage3D from "../Stage3D";
import type { Shape } from "../HeroScene";

type Props = {
  eyebrow: string;
  lines: ReactNode[];
  sub: ReactNode;
  shape?: Shape;
  sceneLabel?: string;
  children?: ReactNode;
};

export default function PageHero({ eyebrow, lines, sub, shape, sceneLabel = "Decorative 3D glass object", children }: Props) {
  return (
    <section className="lux-hero-panel pt-28 pb-10 sm:pt-36 lg:pb-20">
      <div aria-hidden="true" className="lux-halo -z-10" />
      <div className={`mx-auto grid max-w-6xl items-center gap-8 px-6 sm:px-8 ${shape ? "lg:grid-cols-12" : ""}`}>
        <div className={shape ? "lg:col-span-7" : "max-w-4xl"}>
          <FadeIn hero>
            <p className="lux-eyebrow">{eyebrow}</p>
          </FadeIn>
          <RevealLines hero as="h1" className="display mt-6 text-[clamp(37px,5.25vw,72px)] font-bold" lines={lines} delay={0.05} />
          <FadeIn hero delay={250}>
            <p className="mt-5 max-w-xl text-[17px] sm:text-[18px] leading-[1.65] text-ink-soft">{sub}</p>
          </FadeIn>
          {children && (
            <FadeIn hero delay={350} className="mt-8">
              {children}
            </FadeIn>
          )}
        </div>
        {shape && (shape !== "orb" ? <div className="inner-art lg:col-span-5"><PrismStage shape={shape} /></div> : (
          <div className="relative -mb-2 h-[240px] sm:h-[360px] lg:col-span-5 lg:mb-0 lg:h-[500px]">
            <Stage3D scene="hero" shape={shape} className="absolute inset-0 lg:-right-12" label={sceneLabel} />
          </div>
        ))}
      </div>
    </section>
  );
}
