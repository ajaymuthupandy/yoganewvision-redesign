"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/data";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="sticky top-0 z-50 h-[var(--header-h)] bg-ivory border-b border-ink/10">
      <div className="wrap flex h-full items-center justify-between gap-6">
        <Link href="/" aria-label="Yoga New Vision home" className="shrink-0" onClick={() => setOpen(false)}>
          <Image src="/img/logo.webp" alt="Yoga New Vision — Living the Heart of Yoga" width={1500} height={369} priority className="h-12 w-auto" />
        </Link>
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {NAV.map((n) => {
            const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} className={`text-[length:var(--nav-size)] font-medium transition-colors hover:text-gold ${active ? "text-gold" : "text-ink"}`}>
                {n.label}
              </Link>
            );
          })}
          <Link href="/contact#book" className="btn btn-gold !h-11 !px-5">Apply now</Link>
        </nav>
        <button onClick={() => setOpen((o) => !o)} className="relative grid h-11 w-11 place-items-center lg:hidden" aria-label="Menu" aria-expanded={open}>
          <span className={`absolute h-[1.5px] w-6 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
          <span className={`absolute h-[1.5px] w-6 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
        </button>
      </div>
      <div className={`fixed inset-x-0 top-[var(--header-h)] bottom-0 bg-ivory transition-[opacity,visibility] duration-300 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"}`}>
        <nav className="wrap flex flex-col gap-2 pt-8" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-ink/10 py-4 text-2xl font-light">{n.label}</Link>
          ))}
          <Link href="/contact#book" onClick={() => setOpen(false)} className="btn btn-gold mt-6 w-fit">Apply now</Link>
        </nav>
      </div>
    </header>
  );
}
