import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { COMPANY_INFO, CORE_SERVICES } from '../data/arkaData';
import { LivingSiteBand } from './LivingSiteBand';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [expanded, setExpanded] = useState<string | null>('01');

  const toggle = (num: string) => {
    setExpanded((prev) => (prev === num ? null : num));
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-x-clip bg-[#FAF8F4] py-24 md:py-36 border-t border-[#303643]/10"
    >
      <LivingSiteBand variant="services" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky editorial column on soft frosted surface */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start rounded-2xl bg-[#FAF8F4]/86 backdrop-blur-[4px] p-6 md:p-8 border border-[#303643]/8">
            <p className="mb-3 text-[12px] tracking-[0.14em] text-[#F89417]">
              Capabilities
            </p>
            <h2
              id="services-heading"
              className="font-serif text-[clamp(2.5rem,4.5vw,4rem)] leading-[0.98] tracking-[-0.015em] text-[#303643] font-normal"
            >
              <span className="block">Core</span>
              <span className="block italic">services.</span>
            </h2>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed font-light text-[#303643]/74">
              {COMPANY_INFO.tagline}
            </p>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed font-light text-[#303643]/58">
              {COMPANY_INFO.motto}
            </p>
          </div>

          {/* Right numbered interactive list on frosted container */}
          <div className="lg:col-span-8 rounded-2xl bg-[#FAF8F4]/84 backdrop-blur-[3px] px-5 sm:px-8 border border-[#303643]/8">
            <ol className="divide-y divide-[#303643]/14">
              {CORE_SERVICES.map((service) => {
                const isOpen = expanded === service.number;
                return (
                  <motion.li
                    key={service.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(service.number)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-6 py-7 md:py-9 text-left cursor-pointer focus-visible:outline-none"
                    >
                      <div className="flex items-baseline gap-6 md:gap-10">
                        <span
                          className={`text-[13px] font-medium tracking-[0.08em] tabular-nums transition-colors duration-200 ${
                            isOpen ? 'text-[#F89417]' : 'text-[#303643]/45 group-hover:text-[#F89417]'
                          }`}
                        >
                          {service.number}
                        </span>
                        <h3 className="font-serif text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.08] text-[#303643] group-hover:text-[#1F242E] transition-colors font-normal">
                          {service.title}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                          isOpen
                            ? 'border-[#303643] bg-[#303643] text-[#FAF8F4]'
                            : 'border-[#303643]/20 text-[#303643]/65 group-hover:border-[#F89417] group-hover:text-[#F89417]'
                        }`}
                      >
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-8 md:pb-10 pl-10 md:pl-[62px] pr-2 max-w-2xl">
                            <p className="text-[15px] leading-relaxed font-light text-[#303643]/78">
                              {service.description}
                            </p>

                            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#303643]/62">
                              {service.scope.map((item, i) => (
                                <span key={item} className="inline-flex items-center gap-3">
                                  <span>{item}</span>
                                  {i < service.scope.length - 1 && (
                                    <span className="opacity-45" aria-hidden="true">·</span>
                                  )}
                                </span>
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={() => onSelectService(service.title)}
                              className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-[#303643] hover:text-[#F89417] transition-colors cursor-pointer"
                            >
                              <span>Enquire about {service.title.toLowerCase()}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
