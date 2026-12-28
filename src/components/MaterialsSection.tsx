import { motion } from 'framer-motion';
import { MATERIALS } from '../data/arkaData';
import { LivingSiteBand } from './LivingSiteBand';

export function MaterialsSection() {
  return (
    <section
      id="materials"
      aria-labelledby="materials-heading"
      className="relative overflow-hidden bg-[#EAE3D8] py-24 md:py-36"
    >
      <LivingSiteBand variant="materials" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 md:mb-20 flex flex-col gap-5 md:flex-row md:items-end md:justify-between rounded-2xl bg-[#EAE3D8]/84 backdrop-blur-[3px] p-6 md:p-8"
        >
          <div>
            <p className="mb-3 text-[12px] tracking-[0.14em] text-[#F89417]">
              Material Palette
            </p>
            <h2
              id="materials-heading"
              className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.98] tracking-[-0.015em] text-[#303643] font-normal"
            >
              <span className="block">Materials</span>
              <span className="block italic">we work with.</span>
            </h2>
          </div>

          <p className="max-w-sm text-[14px] md:text-[15px] leading-relaxed font-light text-[#303643]/72">
            Illustrative surface swatches representing our primary structural and finishing
            materials. Physical samples are reviewed during site specification.
          </p>
        </motion.div>

        {/* Horizontal row of large tactile material tiles */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MATERIALS.map((material, idx) => (
            <motion.article
              key={material.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[22px] bg-[#303643]/10">
                <div
                  role="img"
                  aria-label={`${material.name} material swatch`}
                  className={`h-full w-full ${material.textureClass} transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                {/* Soft bottom scrim for crisp swatch label */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1F27]/72 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-[#FAF8F4]">
                  <span className="block text-[11px] tracking-[0.12em] text-[#FAF8F4]/72 tabular-nums">
                    0{idx + 1} · Sample Swatch
                  </span>
                  <h3 className="mt-1 font-serif text-[32px] leading-none font-normal">
                    {material.name}
                  </h3>
                </div>
              </div>

              <div className="mt-4 px-1">
                <p className="text-[13px] font-medium text-[#303643]">
                  {material.spec}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed font-light text-[#303643]/68">
                  {material.note}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
