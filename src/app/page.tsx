import Image from "next/image";
import Link from "next/link";
import HeroRing from "@/components/HeroRing";
import FlipCard from "@/components/FlipCard";
import ReviewSlider from "@/components/ReviewSlider";
import Marquee from "@/components/Marquee";
import Tilt from "@/components/Tilt";
import Words from "@/components/Words";
import { CALLINGS, PILLARS, CALENDLY } from "@/lib/data";

const INCLUDES = [
  ["22-day immersion", "Philosophy, alignment, adjustments, pranayama & meditation."],
  ["50-hr Yin Yoga online", "Post-training course, worth $599, yours on graduation."],
  ["Community of yogis", "WhatsApp support as you take your next steps."],
  ["Yoga Alliance certified", "Teach anywhere in the world with confidence."],
];

export default function Home() {
  return (
    <>
      <HeroRing />

      {/* Manifesto */}
      <section className="sec bg-ivory">
        <div className="wrap grid gap-[var(--gap)] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative min-h-[420px] overflow-hidden rounded-[22px]" data-wipe>
            <div data-depth className="absolute inset-0">
              <Image src="/img/camel-terrace.webp" alt="Student in camel pose on the shala terrace above the rice fields" fill quality={90} sizes="(min-width:1024px) 85vw, 160vw" className="object-cover" />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-[22px] bg-cream p-[clamp(16px,3.4vw,52px)] md:gap-8">
            <Words className="h-sec !leading-[1.15]" text="The new life you’re longing for is already within you. Yoga can spark the courage to awaken it." />
            <p className="lede max-w-2xl">A three-week journey to reconnect with your body, breath and energy — guided by master teachers from India, with <b className="font-medium text-ink"><span data-count="15000" data-suffix="+">15,000+</span> graduates</b> since 2009.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {INCLUDES.map(([t, d]) => (
                <div key={t} data-reveal className="group rounded-2xl border border-ink/10 bg-ivory p-4 transition-colors md:p-5 duration-500 hover:border-gold">
                  <h3 className="text-lg font-medium transition-colors group-hover:text-gold">{t}</h3>
                  <p className="mt-1 text-[15px] text-ink/65">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Callings — flip cards */}
      <section className="sec bg-cream">
        <div className="wrap">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 data-reveal className="h-sec max-w-[16ch]">If this feels <b>familiar…</b></h2>
            <p data-reveal className="lede max-w-md">You’re being called to change something — and yoga feels like the way. Tap or hover a card.</p>
          </div>
          <div className="grid gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-3">
            {CALLINGS.map((c, k) => (
              <FlipCard key={c.t} img={c.img} title={c.t} text={c.d} className="h-[clamp(240px,22vw,320px)]" tone={k % 2 ? "ink" : "gold"} />
            ))}
          </div>
        </div>
      </section>

      {/* Why YNV — bento */}
      <section className="sec bg-ivory">
        <div className="wrap">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 data-reveal className="h-sec max-w-[18ch]">Why <b>Yoga New Vision</b></h2>
            <Link data-reveal href="/trainings" className="btn btn-line w-fit">See the training <span className="arr">→</span></Link>
          </div>
          <div className="grid gap-[var(--gap)] md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[repeat(2,clamp(220px,19vw,290px))]">
            {PILLARS.map((p, k) => (
              <Tilt key={p.t} max={5} className={`${k === 0 ? "lg:col-span-2 lg:row-span-2" : ""} min-h-[260px]`}>
                <article data-rise3d className="group relative h-full overflow-hidden rounded-[22px] bg-ink-deep text-ivory">
                  <Image src={p.img} alt="" fill sizes={k === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 100vw"} className="object-cover opacity-90 transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500" />
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(400px circle at var(--gx,50%) var(--gy,50%), rgba(217,180,106,.25), transparent 60%)" }} />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className={`${k === 0 ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"} font-normal leading-tight`}>{p.t}</h3>
                    <p className={`overflow-hidden text-[15px] leading-relaxed text-ivory/85 transition-all duration-500 ${k === 0 ? "mt-3 max-w-md text-base" : "mt-0 max-h-0 opacity-0 group-hover:mt-2 group-hover:max-h-32 group-hover:opacity-100"}`}>{p.d}</p>
                  </div>
                </article>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews slider */}
      <section className="sec bg-cream">
        <div className="wrap">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 data-reveal className="h-sec max-w-[18ch]">These students have <b>changed their lives</b></h2>
            <p data-reveal className="lede max-w-sm">Trusted by 15,000+ students from over 100 countries.</p>
          </div>
          <ReviewSlider />
        </div>
      </section>

      {/* Trainings */}
      <section className="sec bg-ivory">
        <div className="wrap grid gap-[var(--gap)] lg:grid-cols-3">
          {[
            { t: "200-hour YTT", d: "Three weeks in Ubud for beginners and regular practitioners building a strong foundation.", img: "/img/hero-circle.webp", p: "From $1,999" },
            { t: "300-hour advanced YTT", d: "Advanced study for teachers ready to go deeper — pair with your 200 for RYT 500.", img: "/img/graduation.webp", p: "28 days" },
          ].map((c) => (
            <Tilt key={c.t} max={6}>
              <Link href="/trainings" data-rise3d className="group relative flex h-[clamp(420px,36vw,520px)] flex-col justify-end overflow-hidden rounded-[22px] text-ivory">
                <Image src={c.img} alt="" fill quality={90} sizes="(min-width:1024px) 45vw, 160vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <span className="absolute right-5 top-5 rounded-full bg-ivory/90 px-4 py-2 text-[15px] font-medium text-ink">{c.p}</span>
                <div className="relative p-7 [transform:translateZ(40px)]">
                  <h3 className="text-3xl font-normal">{c.t}</h3>
                  <p className="mt-2 max-w-sm text-[15px] text-ivory/85">{c.d}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-medium">Learn more <span className="transition-transform group-hover:translate-x-1">→</span></span>
                </div>
              </Link>
            </Tilt>
          ))}
          <div data-reveal className="flex flex-col justify-between gap-6 rounded-[22px] bg-ink-deep p-5 text-ivory md:p-8">
            <h2 className="text-[clamp(1.8rem,2.6vw,2.6rem)] font-light leading-tight">Recognised for excellence in <b className="font-medium text-gold-soft">yoga education</b></h2>
            <p className="text-ivory/75">Named among Bali’s 10 best yoga teacher trainings — Path2Yoga, 2026. 16+ years, 600+ five-star reviews.</p>
            <div className="flex items-center gap-4">
              <div className="grid h-24 w-24 place-items-center rounded-2xl bg-ivory p-2"><Image src="/img/ya-badge.webp" alt="Yoga Alliance RYS 200" width={415} height={415} className="h-full w-auto" /></div>
              <div className="grid h-24 w-24 place-items-center rounded-2xl bg-ivory p-2"><Image src="/img/ya-badge-300.webp" alt="Yoga Alliance RYS 300" width={415} height={415} className="h-full w-auto" /></div>
              <div className="grid h-24 flex-1 place-items-center rounded-2xl bg-ivory px-3"><Image src="/img/honeycombers.webp" alt="Featured on Honeycombers" width={657} height={288} className="h-14 w-auto" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery marquee */}
      <section className="sec bg-ink-deep text-ivory">
        <div className="wrap mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 data-reveal className="h-sec max-w-[18ch]">A glimpse into <b className="!text-gold-soft">life at YNV</b></h2>
          <p data-reveal className="max-w-sm text-ivory/70">Sacred ceremonies, rice-field mornings and a community that feels like family.</p>
        </div>
        <Marquee />
      </section>

      {/* CTA — last section, fits with footer */}
      <section className="fit-last relative overflow-clip bg-cream">
        <div className="wrap grid h-full gap-[var(--gap)] py-[var(--section-y)] lg:grid-cols-[1fr_1.1fr] lg:py-6">
          <div className="group relative min-h-[300px] overflow-hidden rounded-[22px]">
            <Image src="/img/sadhana-portrait.webp" alt="Sadhana Om, training director" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" style={{ objectPosition: "50% 22%" }} />
          </div>
          <div className="relative flex flex-col justify-center gap-5 overflow-clip rounded-[22px] bg-ivory p-[clamp(24px,3.4vw,52px)]">
            <h2 className="h-sec relative max-w-[16ch]">Feeling called? <b>Let’s talk.</b></h2>
            <p className="lede relative max-w-lg">A free call with Sadhana Om, our training director — a real conversation to see if this journey is right for you.</p>
            <div className="relative flex flex-wrap gap-3">
              <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn-gold">Book a free call <span className="arr">→</span></a>
              <Link href="/trainings" className="btn btn-line">Explore training</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
