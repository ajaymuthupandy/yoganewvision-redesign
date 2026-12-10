"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WEEKS } from "@/lib/data";

export default function WeekTabs() {
  const [i, setI] = useState(0);
  const w = WEEKS[i];
  return (
    <div className="grid gap-[var(--gap)] lg:grid-cols-[1fr_1.15fr] lg:items-stretch">
      <div className="flex flex-col gap-3">
        {WEEKS.map((x, k) => (
          <button key={x.t} onClick={() => setI(k)} onMouseEnter={() => setI(k)}
            className={`group rounded-[22px] border p-6 text-left transition-colors duration-500 ${k === i ? "border-gold bg-gold text-ivory" : "border-ink/12 bg-ivory hover:border-gold/60"}`}>
            <span className={`text-[15px] ${k === i ? "text-ivory/80" : "text-gold"}`}>Week {k + 1}</span>
            <h3 className="mt-1 text-2xl font-normal">{x.t}</h3>
            <p className={`mt-2 text-[15px] ${k === i ? "text-ivory/90" : "text-ink/65"}`}>{x.d}</p>
          </button>
        ))}
      </div>
      <div className="relative min-h-[360px] overflow-hidden rounded-[22px] [perspective:1400px]">
        <AnimatePresence mode="wait">
          <motion.div key={i} className="absolute inset-0"
            initial={{ rotateY: -70, opacity: 0, scale: 0.96 }} animate={{ rotateY: 0, opacity: 1, scale: 1 }} exit={{ rotateY: 70, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.7, ease: [0.2, 0.75, 0.15, 1] }}>
            <Image src={w.img} alt="" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-6">
              {w.tags.map((t) => (
                <span key={t} className="rounded-full border border-ivory/40 bg-black/25 px-4 py-2 text-[15px] text-ivory backdrop-blur-md">{t}</span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
