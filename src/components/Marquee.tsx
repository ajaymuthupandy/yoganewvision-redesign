import Image from "next/image";
import { GALLERY } from "@/lib/data";

export default function Marquee() {
  const row = [...GALLERY, ...GALLERY];
  return (
    <div className="marquee-wrap overflow-clip">
      <div className="marquee flex w-max gap-4">
        {row.map((src, k) => (
          <div key={k} aria-hidden={k >= GALLERY.length} className={`group relative h-[clamp(200px,24vw,320px)] shrink-0 overflow-hidden rounded-[22px] ${k % 3 === 1 ? "w-[clamp(160px,17vw,240px)]" : "w-[clamp(260px,30vw,440px)]"}`}>
            <Image src={src} alt={k < GALLERY.length ? "Life at Yoga New Vision, Ubud" : ""} fill sizes="440px" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
          </div>
        ))}
      </div>
    </div>
  );
}
