"use client";
import Image from "next/image";
import { useState } from "react";

export default function FlipCard({ img, title, text, pos = "50% 50%", className = "", tone = "gold", back, contain = false, sizes = "(min-width:1024px) 40vw, 120vw" }: {
  img: string; title: string; text: string; pos?: string; className?: string; tone?: "gold" | "ink"; back?: React.ReactNode; contain?: boolean; sizes?: string;
}) {
  const [f, setF] = useState(false);
  return (
    <div data-rise3d className={`flip ${f ? "is-flipped" : ""} ${className}`} onClick={() => setF((v) => !v)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setF((v) => !v)} role="button" tabIndex={0} aria-pressed={f} aria-label={title}>
      <div className="flip-inner">
        <div className={`flip-face ${contain ? "bg-ivory" : ""}`}>
          <Image src={img} alt="" fill sizes={sizes} className={contain ? "object-contain p-3" : "object-cover"} style={{ objectPosition: pos }} />
          <div className={`absolute inset-0 ${contain ? "bg-gradient-to-t from-black/55 via-transparent to-transparent" : "bg-gradient-to-t from-black/70 via-black/10 to-transparent"}`} />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-ivory">
            <h3 className="text-xl font-normal leading-tight md:text-2xl">{title}</h3>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ivory/50 text-lg">↻</span>
          </div>
        </div>
        <div className={`flip-face flip-back flex flex-col justify-end p-6 ${tone === "gold" ? "bg-gold text-ivory" : "bg-ink-deep text-ivory"}`}>
          {back ?? (
            <div>
              <h3 className="text-xl font-medium md:text-2xl">{title}</h3>
              <p className="mt-3 text-base leading-relaxed text-ivory/90 md:text-lg">{text}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
