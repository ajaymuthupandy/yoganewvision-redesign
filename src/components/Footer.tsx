"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { NAV, WHATSAPP, EMAIL } from "@/lib/data";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="relative bg-ink-deep text-ivory">
      <div className="wrap flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <Link href="/" aria-label="Yoga New Vision home" className="shrink-0">
          <Image src="/img/logo-gold.png" alt="Yoga New Vision" width={1500} height={369} className="h-12 w-auto" />
        </Link>
        <nav className="flex flex-wrap gap-x-8 gap-y-2" aria-label="Footer">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-[length:var(--nav-size)] text-ivory transition-colors hover:text-gold-soft">{n.label}</Link>
          ))}
        </nav>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[length:var(--nav-size)]">
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="hover:text-gold-soft">WhatsApp</a>
          <a href={`mailto:${EMAIL}`} className="hover:text-gold-soft">{EMAIL}</a>
          <a href="https://www.instagram.com/yoganewvision/" target="_blank" rel="noreferrer" className="hover:text-gold-soft">Instagram</a>
          <a href="https://www.youtube.com/@yoganewvisionteachertraining" target="_blank" rel="noreferrer" className="hover:text-gold-soft">YouTube</a>
        </div>
      </div>
      <div className="wrap border-t border-ivory/10 py-3 text-[13px] text-ivory/50">© {new Date().getFullYear()} Yoga New Vision. All rights reserved.</div>
    </footer>
  );
}
