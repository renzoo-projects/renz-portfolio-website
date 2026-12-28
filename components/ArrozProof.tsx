import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import counterImage from "@/public/images/ARROZ-POS-Moon-Sip.webp";

/** ARROZ POS in real shops: client photo, clients and testimonial, all as published on arrozpos.com. */
export function ArrozProof() {
  return (
    <div className="surface grid overflow-hidden lg:grid-cols-2">
      <Image
        src={counterImage}
        alt="Staff at the Moon Sip Café counter in Iloilo City, which runs ARROZ POS"
        placeholder="blur"
        sizes="(min-width: 1024px) 36rem, 100vw"
        className="h-full w-full object-cover"
      />

      <div className="flex flex-col justify-between gap-8 p-6 sm:p-8">
        <div>
          <p className="label">In daily use</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Lucky 8 Coffee, Moon Sip Café, and The Box Coffee run their counters
            on ARROZ POS every day.
          </p>
        </div>

        <figure>
          <blockquote className="text-lg leading-relaxed text-white">
            “Now every drink deducts ingredients automatically, and scanning
            supplier receipts with AI saves us hours of manual encoding.”
          </blockquote>
          <figcaption className="mt-4 text-xs text-slate-400">
            Joshua James Yu, Owner of Lucky 8 Coffee
          </figcaption>
        </figure>

        <a
          href="https://arrozpos.com/demo/"
          target="_blank"
          rel="noreferrer noopener"
          className="group inline-flex min-h-11 items-center gap-2 self-start border border-white/15 bg-white/[0.03] px-5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-sky-400/50 hover:text-sky-300"
        >
          Try the live demo
          <ArrowUpRight
            size={14}
            aria-hidden="true"
            className="text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
