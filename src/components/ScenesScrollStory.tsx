import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SCROLL_SCENES, type ScrollScene } from '../data/arkaData';
import { SceneBackdrop } from './ArchitecturalPlaceholder';

function DesktopSceneLayer({
  scene,
  index,
  total,
  progress,
}: {
  scene: ScrollScene;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const segment = 1 / total;
  const start = index * segment;
  const end = start + segment;

  const fadeInEnd = Math.min(start + segment * 0.24, end);
  const fadeOutStart = Math.max(end - segment * 0.22, start);

  // First scene starts visible, last scene stays visible at end
  const opacityInput =
    index === 0
      ? [0, fadeOutStart, end]
      : index === total - 1
      ? [start, fadeInEnd, 1]
      : [start, fadeInEnd, fadeOutStart, end];

  const opacityOutput =
    index === 0 ? [1, 1, 0] : index === total - 1 ? [0, 1, 1] : [0, 1, 1, 0];

  const opacity = useTransform(progress, opacityInput, opacityOutput);
  const scale = useTransform(progress, [start, end], [1.02, 1.09]);
  const textY = useTransform(progress, [start, fadeInEnd, end], [24, 0, -16]);

  return (
    <motion.div
      style={{ opacity, pointerEvents: 'none' }}
      className="absolute inset-0 will-change-[opacity]"
    >
      <motion.div style={{ scale }} className="absolute inset-0 will-change-transform">
        <SceneBackdrop variant={scene.id} />
      </motion.div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-10 pb-20 lg:px-14 lg:pb-24">
        <motion.div style={{ y: textY }} className="max-w-xl">
          <p className="mb-3 text-[12px] tracking-[0.14em] text-[#F89417] tabular-nums">
            {scene.chapter} · {scene.label}
          </p>
          <h2 className="font-serif text-[clamp(2.8rem,5.8vw,5rem)] leading-[0.96] tracking-[-0.015em] text-[#FAF8F4] font-normal">
            <span className="block">{scene.lineOne}</span>
            <span className="block italic">{scene.lineTwoItalic}</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed font-light text-[#FAF8F4]/76">
            {scene.caption}
          </p>
          <p className="mt-6 text-[12px] tracking-[0.05em] text-[#FAF8F4]/58">
            {scene.placeholderNote}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function ScenesScrollStory() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      const idx = Math.min(
        SCROLL_SCENES.length - 1,
        Math.max(0, Math.floor(latest * SCROLL_SCENES.length))
      );
      setActiveIndex(idx);
    });
  }, [scrollYProgress]);

  const jumpToScene = (index: number) => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const scrollable = wrapperRef.current.offsetHeight - window.innerHeight;
    const targetY = sectionTop + (scrollable * (index + 0.35)) / SCROLL_SCENES.length;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section id="scenes" aria-label="Architectural perspectives">
      {/* Desktop pinned cross-fade + slow zoom sequence */}
      <div
        ref={wrapperRef}
        className="relative hidden md:block h-[360vh] w-full bg-[#1F242E]"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          {SCROLL_SCENES.map((scene, index) => (
            <DesktopSceneLayer
              key={scene.id}
              scene={scene}
              index={index}
              total={SCROLL_SCENES.length}
              progress={scrollYProgress}
            />
          ))}

          {/* Quiet interactive chapter switcher at bottom right */}
          <nav
            aria-label="Jump to scene"
            className="absolute bottom-20 right-10 lg:bottom-24 lg:right-14 z-20 flex flex-col items-end gap-2.5"
          >
            {SCROLL_SCENES.map((scene, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => jumpToScene(index)}
                  className={`group flex items-center gap-3 text-[12px] tracking-[0.1em] transition-colors cursor-pointer ${
                    isActive ? 'text-[#FAF8F4]' : 'text-[#FAF8F4]/50 hover:text-[#FAF8F4]/85'
                  }`}
                >
                  <span className="whitespace-nowrap">{scene.label}</span>
                  <span
                    className={`block h-px transition-all duration-300 ${
                      isActive ? 'w-10 bg-[#F89417]' : 'w-4 bg-[#FAF8F4]/35 group-hover:w-6'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile simplified stacked full-height scenes for fast smooth scrolling */}
      <div className="md:hidden">
        {SCROLL_SCENES.map((scene) => (
          <motion.article
            key={scene.id}
            initial={{ opacity: 0.92 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[78svh] min-h-[460px] w-full overflow-hidden border-t border-[#FAF8F4]/10"
          >
            <SceneBackdrop variant={scene.id} />
            <div className="absolute inset-0 z-10 flex flex-col justify-end px-5 pb-12">
              <p className="mb-2.5 text-[11px] tracking-[0.14em] text-[#F89417] tabular-nums">
                {scene.chapter} · {scene.label}
              </p>
              <h2 className="font-serif text-[clamp(2.4rem,10vw,3.4rem)] leading-[0.98] text-[#FAF8F4] font-normal">
                <span className="block">{scene.lineOne}</span>
                <span className="block italic">{scene.lineTwoItalic}</span>
              </h2>
              <p className="mt-3 max-w-xs text-[14px] leading-relaxed font-light text-[#FAF8F4]/78">
                {scene.caption}
              </p>
              <p className="mt-4 text-[11px] tracking-[0.04em] text-[#FAF8F4]/58">
                {scene.placeholderNote}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
