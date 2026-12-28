import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/arkaData';
import { GalleryPlaceholder } from './ArchitecturalPlaceholder';
import { LivingSiteBand } from './LivingSiteBand';

function getAspectClass(size: GalleryItem['size']) {
  switch (size) {
    case 'tall':
      return 'aspect-[4/5]';
    case 'wide':
      return 'aspect-[16/10]';
    case 'square':
      return 'aspect-square';
    case 'compact':
      return 'aspect-[4/3]';
  }
}

export function GallerySection() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden bg-[#F5F1EB] py-24 md:py-36 lg:py-44"
    >
      <LivingSiteBand variant="gallery" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Editorial intro on soft frosted surface for crisp contrast */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24 flex flex-col gap-6 md:flex-row md:items-end md:justify-between rounded-2xl bg-[#F5F1EB]/82 backdrop-blur-[3px] border-b border-[#303643]/12 p-6 md:p-8"
        >
          <div className="max-w-xl">
            <p className="mb-3 text-[12px] tracking-[0.14em] text-[#F89417]">
              Selected Frames
            </p>
            <h2
              id="gallery-heading"
              className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.98] tracking-[-0.015em] text-[#303643] font-normal"
            >
              <span className="block">Spaces prepared</span>
              <span className="block italic">for our archive.</span>
            </h2>
          </div>

          <p className="max-w-sm text-[14px] md:text-[15px] leading-relaxed font-light text-[#303643]/72">
            Illustrative architectural preview photos included for client presentation. Replace with
            authentic Arka Frame project photographs prior to publishing.
          </p>
        </motion.div>

        {/* Staggered asymmetric rounded gallery */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-8 md:gap-y-16 items-start">
          {GALLERY_ITEMS.map((item, idx) => {
            const colSpan =
              idx === 0
                ? 'md:col-span-5'
                : idx === 1
                ? 'md:col-span-7'
                : idx === 2
                ? 'md:col-span-4'
                : idx === 3
                ? 'md:col-span-4'
                : idx === 4
                ? 'md:col-span-4'
                : 'md:col-span-8 md:col-start-3';

            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.65,
                  delay: (idx % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${colSpan} ${item.offsetClass}`}
              >
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group block w-full text-left cursor-pointer focus-visible:outline-none"
                  aria-label={`Inspect placeholder frame: ${item.title}`}
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      item.size === 'wide' ? 'rounded-[28px]' : 'rounded-[22px]'
                    } ${getAspectClass(item.size)} transition-shadow duration-500 group-hover:shadow-[0_24px_60px_-28px_rgba(31,36,46,0.28)]`}
                  >
                    <GalleryPlaceholder
                      tone={item.tone}
                      drawing={item.drawing}
                      label={item.category}
                      ratio={item.recommendedRatio}
                      image={item.image}
                      imagePosition={item.imagePosition}
                      alt={`${item.title} — concept preview photograph`}
                    />
                  </div>

                  <figcaption className="mt-4 flex items-baseline justify-between gap-4 px-1">
                    <div>
                      <h3 className="font-serif text-[22px] md:text-[25px] leading-tight text-[#303643] group-hover:text-[#F89417] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13px] font-light text-[#303643]/64">
                        {item.category}
                        <span className="mx-2 opacity-45" aria-hidden="true">·</span>
                        <span>Concept preview</span>
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#303643]/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F89417]" />
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Clean Lightbox modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#181C24]/88 backdrop-blur-sm p-4 md:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[24px] bg-[#FAF8F4] text-[#303643]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F4]/92 text-[#303643] hover:bg-[#F89417] hover:text-[#1F242E] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden">
                <GalleryPlaceholder
                  tone={selected.tone}
                  drawing={selected.drawing}
                  label={selected.category}
                  ratio={selected.recommendedRatio}
                  image={selected.image}
                  imagePosition={selected.imagePosition}
                  alt={`${selected.title} — concept preview photograph`}
                />
              </div>

              <div className="flex flex-col gap-4 p-6 md:flex-row md:items-end md:justify-between md:p-8">
                <div className="max-w-lg">
                  <p className="text-[12px] tracking-[0.12em] text-[#F89417]">
                    {selected.category} · {selected.recommendedRatio}
                  </p>
                  <h3 className="mt-1 font-serif text-3xl text-[#303643]">
                    {selected.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed font-light text-[#303643]/74">
                    {selected.note}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="self-start md:self-auto rounded-full border border-[#303643]/20 px-5 py-2 text-[13px] font-medium text-[#303643] hover:border-[#303643] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Close frame
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
