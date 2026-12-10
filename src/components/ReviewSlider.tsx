"use client";
import { useEffect, useRef, useState } from "react";
import { REVIEWS } from "@/lib/data";

export default function ReviewSlider() {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const go = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = (card?.offsetWidth ?? 400) + 20;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 4800);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div ref={ref} className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain" data-lenis-prevent-wheel="false">
        {REVIEWS.map((r) => (
          <figure key={r.n} data-card className="group relative flex w-[86%] shrink-0 snap-start flex-col justify-between rounded-[22px] border border-ink/10 bg-ivory p-7 transition-[transform,background-color,border-color] duration-500 hover:-translate-y-1 hover:border-gold/50 sm:w-[46%] lg:w-[calc((100%-40px)/3)]">
            <div>
              <div className="text-gold" aria-label="5 stars">★★★★★</div>
              <blockquote className="mt-4 text-xl font-normal leading-snug text-ink">“{r.t}”</blockquote>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{r.q}</p>
            </div>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-ivory">{r.n[0]}</span>
              <span className="font-medium">{r.n}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-3">
        <button onClick={() => go(-1)} aria-label="Previous review" className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition-colors hover:border-gold hover:bg-gold hover:text-ivory">←</button>
        <button onClick={() => go(1)} aria-label="Next review" className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition-colors hover:border-gold hover:bg-gold hover:text-ivory">→</button>
        <span className="ml-3 text-[15px] text-ink/60">600+ five-star reviews on Google, Yoga Alliance & Facebook</span>
      </div>
    </div>
  );
}
