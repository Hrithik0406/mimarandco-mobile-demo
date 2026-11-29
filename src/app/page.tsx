import Image from "next/image";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { InquiryForm } from "@/components/InquiryForm";
import {
  BASE_PATH,
  PROCESS_STEPS,
  STUDIO_INFO,
  STUDIO_STATS,
} from "@/data/mimar";

export default function HomePage() {
  const waQuickHref = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hi Mimar & Co., I'd like to book a site visit in Bengaluru."
  )}`;

  return (
    <>
      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#e4dfd6] bg-[#f8f6f2]/90 px-4 py-3 backdrop-blur-md">
        <a href="#" className="flex items-center gap-2.5">
          <Image
            src={`${BASE_PATH}/images/logo-dark.png`}
            alt="Mimar & Co. Logo"
            width={34}
            height={34}
            className="h-[34px] w-[34px] object-contain"
            priority
          />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-[19px] font-semibold tracking-[0.03em] text-[#141413]">
              {STUDIO_INFO.name}
            </span>
            <span className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-[#5c5953]">
              {STUDIO_INFO.tagline}
            </span>
          </div>
        </a>

        <a
          href="#enquiry"
          className="rounded-full bg-[#141413] px-3.5 py-2 text-xs font-bold tracking-[0.04em] text-white transition-colors hover:bg-[#2c2b28]"
        >
          Book Consultation
        </a>
      </header>

      <main className="mx-auto max-w-[960px] px-4 sm:px-6">
        {/* Hero */}
        <section className="pb-7 pt-5">
          <div className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#85603b]">
            {STUDIO_INFO.city} · {STUDIO_INFO.experience} · Architecture-Driven
            Interiors
          </div>
          <h1 className="font-serif text-[34px] font-semibold leading-[1.06] text-[#141413] sm:text-[52px]">
            Your Space, Designed with Intention. Delivered without Compromise.
          </h1>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-[#5c5953]">
            Mimar &amp; Co. is Bengaluru’s boutique interior architecture and
            project management studio — where every decision is deliberate,
            every BOQ is line-itemed, and every space is built to endure.
          </p>

          <div className="my-4 flex flex-wrap gap-2.5">
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center rounded-full bg-[#141413] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#2c2b28]"
            >
              Request Site Visit &amp; BOQ
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-full border border-[#e4dfd6] bg-white px-5 py-3 text-sm font-bold text-[#141413] transition-colors hover:border-[#141413]"
            >
              View Sample Layout
            </a>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#e6e0d5] shadow-[0_16px_36px_rgba(20,20,19,0.1)]">
            <Image
              src={`${BASE_PATH}/images/hero.jpg`}
              alt="Luxury residential interior by Mimar & Co. in Bengaluru"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 920px"
              className="object-cover"
            />
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-[10px] bg-[#141413]/80 px-3.5 py-2.5 text-xs text-white backdrop-blur-md">
              <span>{STUDIO_INFO.subhead}</span>
              <span className="font-bold text-[#e8c396]">
                Bengaluru Studio
              </span>
            </div>
          </div>
        </section>

        {/* Trust Metrics */}
        <section
          aria-label="Studio Metrics"
          className="mb-8 mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
        >
          {STUDIO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[#e4dfd6] bg-white p-3.5"
            >
              <div className="font-serif text-[28px] font-semibold leading-none text-[#141413]">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-[#5c5953]">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Filterable Portfolio */}
        <PortfolioGrid />

        {/* Studio Difference */}
        <section className="border-t border-[#e4dfd6] py-7">
          <div className="grid gap-5 rounded-[14px] bg-[#181715] p-5 text-[#f8f6f2] sm:grid-cols-[1.2fr_1fr] sm:items-center sm:p-7">
            <div>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e8c396]">
                Our Studio Standard
              </div>
              <h2 className="font-serif text-[30px] font-semibold leading-[1.1] sm:text-[34px]">
                We are not a platform. We are a studio.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#ccc5b9]">
                No call-center handoffs or generic catalogues. You work directly
                with a named designer and a named project manager across
                Bengaluru.
              </p>
              <ul className="mt-3 grid gap-2 text-[13px] text-[#ede8df]">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#e8c396]">✓</span>
                  Direct collaboration with a dedicated designer &amp; project
                  manager
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#e8c396]">✓</span>
                  Transparent, line-itemed BOQ — no vague lump sums
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#e8c396]">✓</span>
                  Structured vendor procurement and supervised site execution
                </li>
              </ul>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px]">
              <Image
                src={`${BASE_PATH}/images/brand.jpg`}
                alt="Mimar & Co. interior craftsmanship"
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, 400px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="border-t border-[#e4dfd6] py-7">
          <div className="mb-4">
            <h2 className="font-serif text-[28px] font-semibold leading-tight text-[#141413] sm:text-4xl">
              One Team. One Process.
            </h2>
            <p className="mt-1 text-sm text-[#5c5953]">
              Documented accountability from first measurement to final
              handover.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#e4dfd6] bg-white p-3.5"
              >
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#85603b]">
                  {item.step}
                </div>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#141413]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#5c5953]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Integrated Lead Form */}
        <InquiryForm />
      </main>

      <footer className="mt-7 bg-[#181715] px-4 py-6 text-center text-[13px] text-[#bfb8ac]">
        <Image
          src={`${BASE_PATH}/images/logo-light.png`}
          alt="Mimar & Co."
          width={38}
          height={38}
          className="mx-auto mb-2 h-[38px] w-[38px] object-contain"
        />
        <div>
          <strong className="text-white">Mimar &amp; Co.</strong> ·
          Architectural &amp; Interior Design Studio, Bengaluru
        </div>
        <div className="mt-1">
          {STUDIO_INFO.phoneDisplay} · {STUDIO_INFO.email} ·{" "}
          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#e8c396] underline-offset-2 hover:underline"
          >
            Instagram
          </a>
        </div>
      </footer>

      {/* Sticky Mobile Action Bar */}
      <nav
        aria-label="Quick mobile actions"
        className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-[#e4dfd6] bg-white/95 px-3 py-2.5 backdrop-blur-md md:hidden"
      >
        <a
          href={STUDIO_INFO.phoneHref}
          className="flex-1 rounded-[10px] bg-[#f1ede6] py-2.5 text-center text-[13px] font-bold text-[#141413]"
        >
          Call
        </a>
        <a
          href={waQuickHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-[10px] bg-[#1f7a4c] py-2.5 text-center text-[13px] font-bold text-white"
        >
          WhatsApp
        </a>
        <a
          href="#enquiry"
          className="flex-1 rounded-[10px] bg-[#141413] py-2.5 text-center text-[13px] font-bold text-white"
        >
          Enquire
        </a>
      </nav>
    </>
  );
}
