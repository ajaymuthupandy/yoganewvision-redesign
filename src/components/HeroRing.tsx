"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const CARDS = ["mandala", "white-dress", "acro", "leis", "camel", "banner-circle", "certificate", "pool", "lotus", "friends", "teacher", "five", "mala", "banner-group", "adjust", "mic", "flowers", "graduation", "palms", "feminine", "joy", "teachers", "hands-up", "circle"].map(
  (n) => `/img/ring/${n}.webp`
);

export default function HeroRing() {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const st = stage.current!, rg = ring.current!;
    const n = CARDS.length, step = 360 / n;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0, vel = 0, R = 400, tiltX = 0, tiltY = 0, tx = 0, ty = 0;
    let dragging = false, lastX = 0, hover = false, raf = 0;

    const layout = () => {
      const W = st.clientWidth, H = st.clientHeight;
      const w = Math.min(W * (W < 768 ? 0.6 : 0.24), H * 0.92 * 0.75);
      R = (n * w * 1.05) / (2 * Math.PI);
      st.style.perspective = `${Math.max(W * 1.4, R * 2.4)}px`;
      cards.current.forEach((c, k) => {
        if (!c) return;
        c.style.width = `${w}px`;
        c.style.height = `${(w * 4) / 3}px`;
        c.style.margin = `${(-w * 2) / 3}px 0 0 ${-w / 2}px`;
        c.style.transform = `rotateY(${k * step}deg) translateZ(${R}px)`;
      });
    };

    const frame = () => {
      if (!dragging) {
        vel *= 0.94;
        if (!hover && !reduce && Math.abs(vel) < 0.03) angle -= 0.045;
        angle += vel;
      }
      tiltX += (tx - tiltX) * 0.06;
      tiltY += (ty - tiltY) * 0.06;
      rg.style.transform = `translateZ(${-R}px) rotateX(${tiltY}deg) rotateY(${angle + tiltX}deg)`;
      cards.current.forEach((c, k) => {
        if (!c) return;
        const a = (((k * step + angle + tiltX) % 360) + 540) % 360 - 180; // -180..180, 0 = front
        const f = Math.cos((a * Math.PI) / 180); // 1 front, -1 back
        c.style.opacity = String(Math.max(0.3, Math.min(1, 0.35 + f * 0.75)));
        c.style.filter = `brightness(${0.62 + Math.max(0, f) * 0.38})`;
      });
      raf = requestAnimationFrame(frame);
    };

    layout();
    raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(layout);
    ro.observe(st);

    const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; vel = 0; st.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      const r = st.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 10;
      ty = ((e.clientY - r.top) / r.height - 0.5) * -1.5;
      if (!dragging) return;
      const d = ((e.clientX - lastX) / (R * Math.PI)) * 180;
      angle += d; vel = d; lastX = e.clientX;
    };
    const up = () => { dragging = false; };
    const enter = () => (hover = true);
    const leave = () => { hover = false; tx = 0; ty = 0; };
    st.addEventListener("pointerdown", down);
    st.addEventListener("pointermove", move);
    st.addEventListener("pointerup", up);
    st.addEventListener("pointercancel", up);
    st.addEventListener("pointerenter", enter);
    st.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      st.removeEventListener("pointerdown", down);
      st.removeEventListener("pointermove", move);
      st.removeEventListener("pointerup", up);
      st.removeEventListener("pointercancel", up);
      st.removeEventListener("pointerenter", enter);
      st.removeEventListener("pointerleave", leave);
    };
  }, []);

  const words = ["Yoga", "teacher", "training", "in", "Bali"];

  return (
    <section className="fit-screen relative flex min-h-[640px] flex-col overflow-clip bg-ink-deep text-ivory">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_105%,rgba(183,136,51,.38),transparent_70%),radial-gradient(40%_50%_at_8%_0%,rgba(217,180,106,.12),transparent_70%)]" />
      <div className="wrap relative grid gap-5 pt-[clamp(20px,2.6vw,40px)] lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <h1 className="h-display !text-[clamp(2.5rem,5.6vw,5.6rem)]">
          {words.map((w, k) => (
            <span key={k} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span className={`inline-block ${w === "Bali" ? "font-medium text-gold-soft" : ""}`}
                initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.1 + k * 0.08, duration: 1, ease: [0.2, 0.75, 0.15, 1] }}>
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }} className="flex flex-col gap-5 lg:pb-3">
          <p className="max-w-md text-[clamp(1rem,1.15vw,1.15rem)] leading-relaxed text-ivory/80">Where Eastern wisdom meets Western science. Next training starts <b className="font-medium text-gold-soft">5 January 2027</b> — from $1,999.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact#book" className="btn btn-gold">Apply now <span className="arr">→</span></Link>
            <Link href="/contact#book" className="btn btn-line text-ivory">Book a free call</Link>
          </div>
        </motion.div>
      </div>

      <motion.div ref={stage} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 1.4, ease: [0.2, 0.75, 0.15, 1] }}
        className="relative min-h-[350px] flex-1 cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing" aria-label="Life at Yoga New Vision — drag to spin">
        <div ref={ring} className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]">
          {CARDS.map((src, k) => (
            <div key={src} ref={(el) => { cards.current[k] = el; }}
              className="absolute left-0 top-0 overflow-hidden rounded-[20px] shadow-[0_30px_70px_-20px_rgba(0,0,0,.7)] [backface-visibility:hidden]">
              <Image src={src} alt="" fill draggable={false} sizes="340px" priority={k < 6} className="pointer-events-none object-cover" />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
