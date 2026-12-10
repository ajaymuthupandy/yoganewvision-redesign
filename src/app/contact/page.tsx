import Image from "next/image";
import { CALENDLY, WHATSAPP, EMAIL } from "@/lib/data";

export const metadata = { title: "Contact & Book a Free Call | Yoga New Vision Bali" };

const ROWS = [
  { t: "Book a free 15-min call", d: "With Sadhana Om, training director", href: CALENDLY },
  { t: "WhatsApp", d: "+62 821 4549 8596", href: WHATSAPP },
  { t: "Email", d: EMAIL, href: `mailto:${EMAIL}` },
  { t: "Omham Retreat, Ubud", d: "Where the training takes place", href: "https://maps.google.com/?q=Omham+Retreat+Ubud+Bali" },
];

export default function Contact() {
  return (
    <section id="book" className="fit-last relative overflow-clip bg-cream">
      <div className="wrap grid h-full gap-[var(--gap)] py-[var(--section-y)] lg:grid-cols-[1.1fr_1fr] lg:py-6">
        <div className="flex flex-col justify-center gap-4">
          <h1 data-reveal className="h-sec !text-[clamp(2rem,3.4vw,3.4rem)]">Let’s talk about <b>your journey</b></h1>
          <p data-reveal className="lede max-w-lg">A real human conversation, not an automated reply. Next training: 5–26 January 2027.</p>
          <div className="grid gap-x-6 sm:grid-cols-2">
            {ROWS.map((r) => (
              <a key={r.t} data-reveal href={r.href} target={r.href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer"
                className="group flex items-center justify-between gap-4 border-t border-ink/15 py-[clamp(8px,1.4svh,16px)]">
                <span>
                  <span className="block text-lg font-normal md:text-xl transition-colors group-hover:text-gold">{r.t}</span>
                  <span className="text-[15px] text-ink/60">{r.d}</span>
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/20 transition-all duration-500 group-hover:-rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ivory">→</span>
              </a>
            ))}
          </div>
        </div>
        <div className="relative min-h-[320px] overflow-hidden rounded-[22px]" data-wipe>
          <Image src="/img/women-circle.webp" alt="Students sharing in the circle at Yoga New Vision" fill priority quality={90} sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
