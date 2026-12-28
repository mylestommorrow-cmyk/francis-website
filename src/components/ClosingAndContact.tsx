import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { ARKA_ASSETS, COMPANY_INFO, CORE_SERVICES } from '../data/arkaData';
import { SceneBackdrop } from './ArchitecturalPlaceholder';
import { LivingSiteBand } from './LivingSiteBand';

interface ClosingAndContactProps {
  selectedService: string;
  onStartProject: () => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ClosingAndContact({
  selectedService,
  onStartProject,
  nameInputRef,
}: ClosingAndContactProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    service: CORE_SERVICES[0].title,
    location: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
      setSubmitted(false);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief note about your site or project.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Enquiry — ${form.service} (${form.name || 'New Client'})`
    );
    const bodyLines = [
      `Hello ${COMPANY_INFO.ceoName},`,
      '',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : null,
      `Service: ${form.service}`,
      form.location ? `Site Location: ${form.location}` : null,
      '',
      'Project Brief:',
      form.message,
    ].filter((line): line is string => line !== null);

    return `${COMPANY_INFO.emailHref}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
  };

  return (
    <>
      {/* Full-screen closing architectural scene */}
      <section
        aria-label="Start your project"
        className="relative flex min-h-[82svh] md:min-h-[90svh] w-full items-center justify-center overflow-hidden bg-[#1F242E] text-[#FAF8F4]"
      >
        <div className="absolute inset-0">
          <SceneBackdrop variant="closing" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto max-w-3xl px-5 py-24 text-center"
        >
          <p className="mb-5 text-[12px] tracking-[0.14em] text-[#F89417]">
            Begin the Conversation
          </p>
          <h2 className="font-serif text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.95] tracking-[-0.02em] font-normal">
            <span className="block">Tell us about your site.</span>
            <span className="block italic">We&apos;ll take it from there.</span>
          </h2>

          <div className="mt-10 flex flex-col items-center gap-5">
            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex items-center gap-3 rounded-full bg-[#F89417] px-8 py-3.5 text-[14px] font-medium text-[#1F242E] transition-all duration-200 hover:bg-[#FAF8F4] cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <span className="text-[12px] tracking-[0.05em] text-[#FAF8F4]/70">
              Concept preview · Twilight terrace — Replace with your project photo
            </span>
          </div>
        </motion.div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative overflow-hidden bg-[#F5F1EB] py-24 md:py-32 text-[#303643]"
      >
        <LivingSiteBand variant="contact" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14">
            {/* Left column: Official company contacts on soft frosted surface */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-12 rounded-[24px] bg-[#F5F1EB]/88 backdrop-blur-[4px] p-7 sm:p-9 border border-[#303643]/8">
              <div>
                <p className="mb-3 text-[12px] tracking-[0.14em] text-[#F89417]">
                  Contacts
                </p>
                <h2
                  id="contact-heading"
                  className="font-serif text-[clamp(2.4rem,4.4vw,3.75rem)] leading-[0.98] font-normal"
                >
                  <span className="block">Direct studio</span>
                  <span className="block italic">enquiries.</span>
                </h2>

                <div className="mt-10 border-t border-[#303643]/14 pt-8">
                  <p className="text-[12px] tracking-[0.1em] text-[#303643]/55">
                    Leadership
                  </p>
                  <p className="mt-1 font-serif text-3xl text-[#303643]">
                    {COMPANY_INFO.ceoName}
                  </p>
                  <p className="text-[14px] font-light text-[#303643]/72">
                    {COMPANY_INFO.ceoRole}
                  </p>
                </div>

                <dl className="mt-8 space-y-5 text-[15px] font-light">
                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-1 h-4 w-4 shrink-0 text-[#F89417]" aria-hidden="true" />
                    <div>
                      <dt className="sr-only">Phone</dt>
                      <dd>
                        <a
                          href={COMPANY_INFO.phoneHref}
                          className="tabular-nums text-[#303643] hover:text-[#F89417] transition-colors"
                        >
                          {COMPANY_INFO.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-1 h-4 w-4 shrink-0 text-[#F89417]" aria-hidden="true" />
                    <div>
                      <dt className="sr-only">Email</dt>
                      <dd>
                        <a
                          href={COMPANY_INFO.emailHref}
                          className="break-all text-[#303643] hover:text-[#F89417] transition-colors"
                        >
                          {COMPANY_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#F89417]" aria-hidden="true" />
                    <div>
                      <dt className="sr-only">Address</dt>
                      <dd className="leading-relaxed text-[#303643]/80">
                        {COMPANY_INFO.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="border-t border-[#303643]/12 pt-6">
                <p className="font-serif italic text-[21px] leading-snug text-[#303643]/85">
                  &ldquo;{COMPANY_INFO.motto}&rdquo;
                </p>
              </div>
            </div>

            {/* Right column: Minimalist validated enquiry form on solid/frosted card */}
            <div className="lg:col-span-7">
              <div className="rounded-[26px] bg-[#FAF8F4]/96 backdrop-blur-sm p-7 sm:p-10 md:p-12 border border-[#303643]/12 shadow-[0_20px_50px_-34px_rgba(31,36,46,0.2)]">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-6 space-y-6"
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#303643] text-[#F89417]">
                      <Check className="h-5 w-5" />
                    </span>

                    <div>
                      <h3 className="font-serif text-4xl text-[#303643]">
                        Enquiry prepared.
                      </h3>
                      <p className="mt-3 max-w-md text-[15px] leading-relaxed font-light text-[#303643]/75">
                        Thank you, {form.name}. Your project brief for{' '}
                        <span className="font-normal text-[#303643]">{form.service}</span> is ready
                        to send directly to {COMPANY_INFO.email}.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 rounded-full bg-[#303643] px-6 py-3 text-[13px] font-medium text-[#FAF8F4] hover:bg-[#F89417] hover:text-[#1F242E] transition-colors"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Send via Email App</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setForm({
                            name: '',
                            email: '',
                            phone: '',
                            service: CORE_SERVICES[0].title,
                            location: '',
                            message: '',
                          });
                        }}
                        className="rounded-full border border-[#303643]/20 px-6 py-3 text-[13px] font-medium text-[#303643] hover:border-[#303643] transition-colors cursor-pointer"
                      >
                        New Enquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="mb-8">
                      <h3 className="font-serif text-3xl md:text-[34px] text-[#303643] font-normal">
                        Project Enquiry
                      </h3>
                      <p className="mt-1.5 text-[14px] font-light text-[#303643]/66">
                        Share a few details about your site and scope.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block text-[12px] tracking-[0.06em] text-[#303643]/72 mb-2"
                        >
                          Full name *
                        </label>
                        <input
                          ref={nameInputRef}
                          id="enquiry-name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Your name"
                          className="w-full border-b border-[#303643]/24 bg-transparent py-2.5 text-[15px] text-[#303643] placeholder:text-[#303643]/35 focus:border-[#F89417] focus:outline-none transition-colors"
                        />
                        {errors.name && (
                          <p role="alert" className="mt-1.5 text-[12px] text-[#B84A00]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="block text-[12px] tracking-[0.06em] text-[#303643]/72 mb-2"
                        >
                          Email address *
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="you@example.com"
                          className="w-full border-b border-[#303643]/24 bg-transparent py-2.5 text-[15px] text-[#303643] placeholder:text-[#303643]/35 focus:border-[#F89417] focus:outline-none transition-colors"
                        />
                        {errors.email && (
                          <p role="alert" className="mt-1.5 text-[12px] text-[#B84A00]">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-[12px] tracking-[0.06em] text-[#303643]/72 mb-2"
                        >
                          Phone number
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                          placeholder="+254 ..."
                          className="w-full border-b border-[#303643]/24 bg-transparent py-2.5 text-[15px] text-[#303643] placeholder:text-[#303643]/35 focus:border-[#F89417] focus:outline-none transition-colors tabular-nums"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-location"
                          className="block text-[12px] tracking-[0.06em] text-[#303643]/72 mb-2"
                        >
                          Site location
                        </label>
                        <input
                          id="enquiry-location"
                          type="text"
                          value={form.location}
                          onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                          placeholder="e.g. Westlands, Nairobi"
                          className="w-full border-b border-[#303643]/24 bg-transparent py-2.5 text-[15px] text-[#303643] placeholder:text-[#303643]/35 focus:border-[#F89417] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="block text-[12px] tracking-[0.06em] text-[#303643]/72 mb-2"
                      >
                        Core service
                      </label>
                      <select
                        id="enquiry-service"
                        value={form.service}
                        onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                        className="w-full border-b border-[#303643]/24 bg-transparent py-2.5 text-[15px] text-[#303643] focus:border-[#F89417] focus:outline-none transition-colors cursor-pointer"
                      >
                        {CORE_SERVICES.map((svc) => (
                          <option key={svc.number} value={svc.title}>
                            {svc.number}. {svc.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="block text-[12px] tracking-[0.06em] text-[#303643]/72 mb-2"
                      >
                        Project brief *
                      </label>
                      <textarea
                        id="enquiry-message"
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder="Describe your site, intended build, timeline, or drawings available."
                        className="w-full resize-none border-b border-[#303643]/24 bg-transparent py-2.5 text-[15px] leading-relaxed text-[#303643] placeholder:text-[#303643]/35 focus:border-[#F89417] focus:outline-none transition-colors"
                      />
                      {errors.message && (
                        <p role="alert" className="mt-1.5 text-[12px] text-[#B84A00]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-3">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#303643] px-7 py-3 text-[13px] font-medium tracking-[0.02em] text-[#FAF8F4] transition-colors duration-200 hover:bg-[#F89417] hover:text-[#1F242E] cursor-pointer"
                      >
                        <span>Submit Enquiry</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      <span className="text-[12px] font-light text-[#303643]/58">
                        Direct desk: {COMPANY_INFO.phoneDisplay}
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet minimal footer */}
      <footer className="bg-[#1F242E] text-[#FAF8F4] py-12 border-t border-[#FAF8F4]/10">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-md bg-[#F5F5F5] px-2 py-1">
              <div className="relative h-10 w-[54px] overflow-hidden">
                <img
                  src={ARKA_ASSETS.logo}
                  alt="Arka Frame Contractors Ltd logo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain object-center scale-[1.76]"
                />
              </div>
            </div>
            <div className="text-[13px] leading-snug text-[#FAF8F4]/72">
              <p className="text-[#FAF8F4] font-medium">{COMPANY_INFO.name}</p>
              <p>{COMPANY_INFO.locationShort}</p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-[13px] text-[#FAF8F4]/68"
          >
            <a href="#scenes" className="hover:text-[#F89417] transition-colors">Story</a>
            <a href="#gallery" className="hover:text-[#F89417] transition-colors">Gallery</a>
            <a href="#services" className="hover:text-[#F89417] transition-colors">Services</a>
            <a href="#materials" className="hover:text-[#F89417] transition-colors">Materials</a>
            <a href="#contact" className="hover:text-[#F89417] transition-colors">Contact</a>
          </nav>

          <p className="text-[12px] text-[#FAF8F4]/50 tabular-nums">
            © {new Date().getFullYear()} {COMPANY_INFO.name}
          </p>
        </div>
      </footer>
    </>
  );
}
