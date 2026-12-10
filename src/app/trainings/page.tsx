import Image from "next/image";
import Link from "next/link";
import FlipCard from "@/components/FlipCard";
import WeekTabs from "@/components/WeekTabs";
import { DAY, COMPARE, FAQ } from "@/lib/data";

export const metadata = { title: "Yoga Teacher Training in Bali — 200 & 300 Hour | Yoga New Vision" };

export default function Trainings() {
  return (
    <>
      {/* Hero: split with flipping certificates */}
      <section className="fit-screen relative min-h-[600px] overflow-clip bg-cream">
        <div className="wrap grid h-full gap-[var(--gap)] py-[var(--section-y)] lg:grid-cols-[1.05fr_1fr] lg:py-8">
          <div className="flex flex-col justify-center gap-6">
            <h1 data-reveal className="h-display !text-[clamp(2.6rem,5.4vw,5.4rem)]">Yoga teacher training in <b>Bali</b></h1>
            <p data-reveal className="lede max-w-xl">Yoga Alliance accredited 200 & 300-hour trainings at Omham Retreat, Ubud. Tuition, accommodation and meals from $1,999 to $4,599.</p>
            <div data-reveal className="flex flex-wrap gap-3">
              <Link href="/contact#book" className="btn btn-gold">Reserve with $500 <span className="arr">→</span></Link>
              <a href="#program" className="btn btn-line">See the program</a>
            </div>
            <p data-reveal className="text-[15px] text-ink/60">Next training: 5–26 January 2027. Save $100 with code NEWYOU100.</p>
          </div>
          <div className="grid min-h-[520px] grid-rows-2 gap-[var(--gap)] lg:min-h-0">
            <FlipCard img="/img/cert-200.webp" title="RYS 200" text="" contain sizes="(min-width:1024px) 45vw, 100vw" className="h-full"
              back={<div><h3 className="text-2xl font-medium">200-hour school</h3><p className="mt-3 text-ivory/90">Register as RYT 200 and teach anywhere in the world.</p></div>} />
            <FlipCard img="/img/cert-300.webp" title="RYS 300" text="" contain sizes="(min-width:1024px) 45vw, 100vw" tone="ink" className="h-full"
              back={<div><h3 className="text-2xl font-medium">300-hour school</h3><p className="mt-3 text-ivory/90">Pair with your 200-hour to qualify at RYT 500.</p></div>} />
          </div>
        </div>
      </section>

      {/* Program */}
      <section id="program" className="sec bg-ivory">
        <div className="wrap">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 data-reveal className="h-sec max-w-[18ch]">Three weeks, from <b>foundation to teaching</b></h2>
            <p data-reveal className="lede max-w-sm">Hover or tap a week to turn the page.</p>
          </div>
          <WeekTabs />
        </div>
      </section>

      {/* Day board */}
      <section className="sec bg-ink-deep text-ivory">
        <div className="wrap grid gap-[var(--gap)] lg:grid-cols-[1fr_1.2fr]">
          <div className="relative min-h-[380px] overflow-hidden rounded-[22px]" data-wipe>
            <div data-depth className="absolute inset-0"><Image src="/img/pool-dancer.webp" alt="Students practising dancer pose by the pool in Ubud" fill quality={90} sizes="(min-width:1024px) 60vw, 180vw" className="object-cover" /></div>
          </div>
          <div className="flex flex-col justify-center">
            <h2 data-reveal className="h-sec">How your <b className="!text-gold-soft">day flows</b></h2>
            <ol className="mt-6 divide-y divide-ivory/10 border-y border-ivory/10">
              {DAY.map(([t, d]) => (
                <li key={t} data-reveal className="group flex items-baseline gap-6 py-3.5 transition-colors hover:text-gold-soft">
                  <span className="w-16 shrink-0 font-medium text-gold-soft">{t}</span>
                  <span className="text-lg font-light transition-transform duration-500 group-hover:translate-x-2">{d}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section className="sec bg-cream">
        <div className="wrap">
          <h2 data-reveal className="h-sec mb-8 max-w-[20ch]">The difference you <b>feel on day one</b></h2>
          <div className="overflow-hidden rounded-[22px] border border-ink/10 bg-ivory">
            <div className="hidden grid-cols-[1fr_1fr_1.4fr] bg-ink-deep px-6 py-4 text-ivory md:grid">
              <span />
              <span className="text-ivory/60">Typical Bali YTT</span>
              <span className="font-medium text-gold-soft">Yoga New Vision</span>
            </div>
            {COMPARE.map(([a, b, c]) => (
              <div key={a} data-reveal className="grid gap-1 border-t border-ink/10 px-6 py-4 transition-colors hover:bg-cream/60 md:grid-cols-[1fr_1fr_1.4fr] md:gap-4">
                <span className="font-medium">{a}</span>
                <span className="text-ink/50 line-through decoration-ink/20">{b}</span>
                <span className="flex gap-2"><span className="text-gold">✓</span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec bg-ivory">
        <div className="wrap grid gap-[var(--gap)] lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-[320px] overflow-hidden rounded-[22px]">
            <Image src="/img/mala.webp" alt="Hands holding mala beads and an oracle card" fill sizes="(min-width:1024px) 75vw, 160vw" className="object-cover" />
            <h2 className="absolute bottom-0 left-0 p-7 text-[clamp(2rem,3.2vw,3rem)] font-light leading-tight text-ivory">Questions, <b className="font-medium">answered</b></h2>
          </div>
          <div className="flex flex-col gap-3">
            {FAQ.map(([q, a]) => (
              <details key={q} data-reveal className="group rounded-2xl border border-ink/10 bg-cream/50 px-6 py-4 transition-colors open:border-gold open:bg-ivory">
                <summary className="flex items-center justify-between gap-4 text-lg font-normal">
                  {q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/20 transition-transform duration-500 group-open:rotate-45 group-open:border-gold group-open:text-gold">+</span>
                </summary>
                <p className="mt-3 text-ink/70">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Last: reserve */}
      <section className="fit-last relative overflow-clip bg-ink-deep text-ivory">
        <Image src="/img/mandala-group.webp" alt="" fill sizes="100vw" className="object-cover opacity-40" style={{ objectPosition: "50% 45%" }} />
        <div className="wrap relative flex h-full flex-col items-start justify-center gap-5 py-[var(--section-y)] lg:py-6">
          <h2 className="h-sec max-w-[18ch]">Reserve your spot with a <b className="!text-gold-soft">$500 deposit</b></h2>
          <p className="max-w-lg text-lg font-light text-ivory/85">Transferable to another date within 12 months.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact#book" className="btn btn-gold">Apply now <span className="arr">→</span></Link>
            <Link href="/contact#book" className="btn btn-line text-ivory">Book a free call</Link>
          </div>
        </div>
      </section>
    </>
  );
}
