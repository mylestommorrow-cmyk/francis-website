import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { COMPANY_INFO, PREVIEW_IMAGES } from '../data/arkaData';
import { ArkaCrownOverlay } from './ArkaCrownOverlay';

interface HeroScrollStoryProps {
  onExplore: () => void;
}

export function HeroScrollStory({ onExplore }: HeroScrollStoryProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Layer 1: Construction site + ARKA CROWN hold strongly while the rooftop sign assembles,
  // then softly transition to the finished building near the end of the hero scroll.
  const constructionOpacity = useTransform(scrollYProgress, [0, 0.72, 0.90], [1, 1, 0]);
  const constructionScale = useTransform(scrollYProgress, [0, 0.9], [1, 1.045]);

  // Subtle parallax lift on mobile stage so extra twilight sky above the tower keeps ARKA fully framed
  const mobileStageY = useTransform(scrollYProgress, [0, 0.75], [0, -16]);

  // Layer 2: Finished building emerges after the ARKA CROWN moment settles
  const finishedOpacity = useTransform(scrollYProgress, [0.70, 0.92], [0, 1]);
  const finishedScale = useTransform(scrollYProgress, [0.70, 1], [1.06, 1]);

  // Headline subtle upward drift & softening while crown takes center stage
  const headlineY = useTransform(scrollYProgress, [0, 0.65], [0, -28]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.65, 0.92], [1, 0.92, 0.25]);

  // Bottom progress hairline
  const progressScale = useTransform(scrollYProgress, [0, 0.95], [0, 1]);

  // Clean unboxed phase caption transitions
  const phaseBuildOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);
  const phaseCrownOpacity = useTransform(scrollYProgress, [0.14, 0.24, 0.66, 0.74], [0, 1, 1, 0]);
  const phaseDoneOpacity = useTransform(scrollYProgress, [0.74, 0.84], [0, 1]);

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Hero — Built from the ground up with ARKA rooftop sign"
      className="relative h-[220svh] md:h-[300vh] w-full bg-[#0C1826]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#0C1826]">
        {/* DESKTOP (md+): Locked 16:9 slice so photo + ARKA crown stay pixel-aligned across all monitors */}
        <motion.div
          style={{ opacity: constructionOpacity, scale: constructionScale }}
          className="hidden md:block absolute inset-0 will-change-transform bg-[#0C1826]"
        >
          <img
            src={PREVIEW_IMAGES.heroConstruction}
            alt="Multi-story reinforced concrete building under construction with tower crane at dusk (concept preview)"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0">
            <ArkaCrownOverlay progress={scrollYProgress} variant="desktop" />
          </div>
        </motion.div>

        {/* MOBILE (<md): Extra clear twilight sky above the building so the entire ARKA CROWN word fits on screen */}
        <motion.div
          style={{ opacity: constructionOpacity, y: mobileStageY }}
          className="md:hidden absolute inset-0 flex flex-col justify-center will-change-transform bg-gradient-to-b from-[#071525] via-[#132234] to-[#11161F]"
        >
          <div className="relative w-full aspect-[16/9] mt-[-14svh] overflow-visible">
            {/* Soft top sky fade so photo blends seamlessly into deep twilight navy above */}
            <img
              src={PREVIEW_IMAGES.heroConstruction}
              alt="Multi-story reinforced concrete building under construction with tower crane at dusk (concept preview)"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#091829] via-[#091829]/45 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#11161F] via-[#11161F]/55 to-transparent"
            />
            <div className="absolute inset-0 overflow-visible">
              <ArkaCrownOverlay progress={scrollYProgress} variant="mobile" />
            </div>
          </div>
        </motion.div>

        {/* PHASE 2: Finished Building Preview Photo */}
        <motion.div
          style={{ opacity: finishedOpacity, scale: finishedScale }}
          className="absolute inset-0 will-change-transform bg-[#1F242E]"
        >
          <img
            src={PREVIEW_IMAGES.heroFinished}
            alt="Completed contemporary stone and glass building at dusk (concept preview)"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Measured readability scrims keeping sky & ARKA CROWN crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#11151E]/92 via-[#11151E]/46 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-gradient-to-r from-[#11151E]/62 via-[#11151E]/18 to-transparent"
        />

        {/* Hero editorial typography */}
        <motion.div
          style={{ y: headlineY, opacity: headlineOpacity }}
          className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-12 md:px-10 md:pb-20 lg:px-14"
        >
          <div className="max-w-2xl">
            <p className="mb-3 md:mb-4 text-[11px] md:text-[13px] font-normal tracking-[0.14em] text-[#FAF8F4]/80">
              {COMPANY_INFO.name} · {COMPANY_INFO.locationShort}
            </p>

            <h1 className="font-serif text-[clamp(2.9rem,7.8vw,6.4rem)] leading-[0.94] tracking-[-0.02em] text-[#FAF8F4] font-normal">
              <span className="block">Built from the</span>
              <span className="block italic text-[#FAF8F4]">ground up.</span>
            </h1>

            <p className="mt-4 md:mt-6 max-w-md text-[14px] md:text-[16px] leading-relaxed font-light text-[#FAF8F4]/84">
              {COMPANY_INFO.tagline}
            </p>
          </div>

          {/* Bottom strip inside hero */}
          <div className="mt-8 md:mt-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-t border-[#FAF8F4]/20 pt-4">
            <div className="relative h-5 min-w-[270px] text-[12px] tracking-[0.06em] text-[#FAF8F4]/76">
              <motion.span
                style={{ opacity: phaseBuildOpacity }}
                className="absolute inset-0 whitespace-nowrap"
              >
                Concept preview · Construction site — Scroll to raise the crown
              </motion.span>
              <motion.span
                style={{ opacity: phaseCrownOpacity }}
                className="absolute inset-0 whitespace-nowrap"
              >
                Concept preview · Arka Crown assembling over rooftop
              </motion.span>
              <motion.span
                style={{ opacity: phaseDoneOpacity }}
                className="absolute inset-0 whitespace-nowrap"
              >
                Concept preview · Finished building — Replace with your photo
              </motion.span>
            </div>

            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center gap-2.5 self-start sm:self-auto text-[12px] tracking-[0.12em] text-[#FAF8F4]/88 hover:text-[#F89417] transition-colors cursor-pointer"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </div>
        </motion.div>

        {/* Subtle bottom scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScale }}
          className="absolute bottom-0 inset-x-0 h-[2px] origin-left bg-[#F89417]"
        />
      </div>
    </section>
  );
}
