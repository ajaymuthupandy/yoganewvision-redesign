import Image from "next/image";
import Link from "next/link";
import FlipCard from "@/components/FlipCard";
import { TEACHERS } from "@/lib/data";

export const metadata = { title: "About Yoga New Vision — Teachers & Story | Ubud, Bali" };

const STORY = [
  ["2008", "The vision begins", "Deep Kumar starts shaping a way to bring Eastern yoga wisdom and Western understanding together."],
  ["2018", "Yoga East West", "He brings his complete teaching system — curriculum, method and manual — to lead the original training."],
  ["2022", "Yoga New Vision", "The work continues with Sadhana Om, under a new name."],
];
const ES = [
  ["Experience", "Yoga in your body, breath and awareness — beyond information."],
  ["Evolve", "Expand your perspective into a more balanced, conscious life."],
  ["Embody", "Let what you learn become part of who you are, on and off the mat."],
  ["Express", "Share yoga with confidence, in your own authentic voice."],
];

export default function About() {
  return (
    <>
      {/* Hero: full-bleed founders */}
      <section className="fit-screen relative min-h-[600px] overflow-clip bg-ink-deep text-ivory">
        <div className="absolute inset-0 overflow-hidden"><div className="absolute inset-0" style={{ animation: "kenburns 9s cubic-bezier(.2,.6,.2,1) both" }}>
          <Image src="/img/pool-dancer.webp" alt="Students in dancer pose by the pool at Omham Retreat, Ubud" fill priority quality={90} sizes="(max-width:768px) 260vw, 100vw" className="object-cover" style={{ objectPosition: "50% 40%" }} />
        </div></div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(26,24,22,.85)_0%,rgba(26,24,22,.2)_55%,transparent_100%)]" />
        <div className="wrap relative flex h-full flex-col justify-end gap-5 pb-[clamp(32px,5vw,64px)]">
          <h1 data-reveal className="h-display max-w-[14ch]">Living the heart <b className="!text-gold-soft">of yoga</b></h1>
          <p data-reveal className="max-w-2xl text-lg font-light text-ivory/90">Since 2009, our Indian teachers, scholars and monks have guided 15,000+ students from over 100 countries.</p>
        </div>
      </section>

      {/* Story */}
      <section className="sec bg-cream">
        <div className="wrap">
          <h2 data-reveal className="h-sec mb-8 max-w-[18ch]">From East & West to <b>Yoga New Vision</b></h2>
          <div className="relative grid gap-[var(--gap)] md:grid-cols-3">
            {STORY.map(([y, t, d]) => (
              <article key={y} data-rise3d className="relative rounded-[22px] border border-ink/10 bg-ivory p-5 transition-colors md:p-7 duration-500 hover:border-gold">
                <span className="relative z-10 inline-grid h-14 place-items-center rounded-full bg-gold px-5 text-lg font-medium text-ivory">{y}</span>
                <h3 className="mt-5 text-2xl font-normal">{t}</h3>
                <p className="mt-2 text-ink/70">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers — flip */}
      <section className="sec bg-ivory">
        <div className="wrap">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 data-reveal className="h-sec max-w-[16ch]">Meet your <b>teachers</b></h2>
            <p data-reveal className="lede max-w-sm">They hold the space from your first morning to graduation. Hover or tap to read.</p>
          </div>
          <div className="grid gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4">
            {TEACHERS.map((t, k) => (
              <FlipCard key={t.n} img={t.img} title={t.n} text="" pos={t.pos} tone={k % 2 ? "ink" : "gold"} sizes="(min-width:1024px) 45vw, (min-width:640px) 75vw, 160vw" className="h-[clamp(380px,30vw,460px)]"
                back={<div><h3 className="text-2xl font-medium">{t.n}</h3><p className="text-[15px] text-ivory/75">{t.r}</p><p className="mt-4 leading-relaxed text-ivory/95">{t.b}</p></div>} />
            ))}
          </div>
        </div>
      </section>

      {/* 4 E's */}
      <section className="sec bg-cream">
        <div className="wrap grid gap-[var(--gap)] lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-[var(--gap)]">
            <h2 data-reveal className="h-sec max-w-[16ch]">Why this <b>journey matters</b></h2>
            <div className="grid flex-1 gap-[var(--gap)] sm:grid-cols-2">
              {ES.map(([t, d]) => (
                <div key={t} data-reveal className="group flex flex-col justify-end rounded-[22px] bg-ivory p-6 transition-colors duration-500 hover:bg-gold hover:text-ivory">
                  <h3 className="text-2xl font-normal">{t}</h3>
                  <p className="mt-2 text-[15px] text-ink/70 transition-colors group-hover:text-ivory/90">{d}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-[22px]" data-wipe>
            <div data-depth className="absolute inset-0"><Image src="/img/lotus.webp" alt="Pink lotus in bloom" fill sizes="(min-width:1024px) 48vw, 100vw" className="object-cover" /></div>
          </div>
        </div>
      </section>

      {/* Last */}
      <section className="fit-last relative overflow-clip bg-ivory">
        <div className="wrap grid h-full gap-[var(--gap)] py-[var(--section-y)] lg:grid-cols-[1.3fr_1fr] lg:py-6">
          <div className="relative min-h-[260px] overflow-hidden rounded-[22px]">
            <Image src="/img/certificate.webp" alt="Graduate holding her Yoga New Vision certificate" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" style={{ objectPosition: "50% 30%" }} />
          </div>
          <div className="flex flex-col justify-center gap-5 rounded-[22px] bg-gold p-[clamp(24px,3vw,48px)] text-ivory">
            <h2 className="text-[clamp(1.8rem,3vw,3rem)] font-light leading-tight">Join a global community of <b className="font-medium">YNV graduates</b></h2>
            <div className="flex flex-wrap gap-3">
              <Link href="/trainings" className="btn bg-ivory text-ink before:!bg-ink-deep hover:text-ivory">See trainings <span className="arr">→</span></Link>
              <Link href="/contact#book" className="btn btn-line text-ivory">Talk to us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
