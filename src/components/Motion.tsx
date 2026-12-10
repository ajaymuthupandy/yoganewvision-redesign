"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

export default function Motion() {
  const path = usePathname();

  // Smooth scroll, created once
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname === location.pathname && url.hash) {
        const el = document.querySelector(url.hash);
        if (el) {
          e.preventDefault();
          const off = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 76;
          lenis?.scrollTo(el as HTMLElement, { offset: -off });
        }
      }
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Per-page scroll animations
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
    if (location.hash) {
      const el = document.querySelector(location.hash);
      const off = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 76;
      if (el) setTimeout(() => lenis ? lenis.scrollTo(el as HTMLElement, { offset: -off, immediate: true }) : el.scrollIntoView(), 50);
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Rise + fade reveals, batched per section
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(els, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });
      // 3D tilt-in cards
      ScrollTrigger.batch("[data-rise3d]", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(els, { rotateX: -24, y: 60, opacity: 0, transformPerspective: 1200, transformOrigin: "50% 100%" },
            { rotateX: 0, y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.1, overwrite: true }),
      });
      // Clip-path image wipes
      gsap.utils.toArray<HTMLElement>("[data-wipe]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(0 0 100% 0 round 22px)" }, {
          clipPath: "inset(0 0 0% 0 round 22px)", duration: 1.3, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
      // Image depth: image scales/moves inside its own clipped frame (never outside the section)
      gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -6, scale: 1.14 }, {
          yPercent: 6, scale: 1.14, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      // Scroll-scrubbed word lighting (no pin)
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        const words = el.querySelectorAll("span");
        gsap.fromTo(words, { opacity: 0.16 }, {
          opacity: 1, stagger: 0.05, ease: "none",
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        });
      });
      // Count-up numbers
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        gsap.to(o, {
          v: end, duration: 1.8, ease: "power2.out",
          onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString("en-US") + (el.dataset.suffix || "")),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    const t = setTimeout(refresh, 600);
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [path]);

  return null;
}
