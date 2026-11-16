import { Asterisk } from "lucide-react";

type MarqueeProps = {
  items: string[];
};

function Strip({ items, hidden }: { items: string[]; hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden ? "true" : undefined}
      className="flex shrink-0 items-center"
    >
      {items.map((item) => (
        <li key={item} className="flex shrink-0 items-center gap-5 px-5">
          <Asterisk size={12} aria-hidden="true" className="text-sky-300" />
          <span className="label whitespace-nowrap text-slate-300">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Marquee({ items }: MarqueeProps) {
  return (
    <section
      aria-label="Tools I work with"
      className="relative overflow-hidden border-y border-white/10 py-5"
    >
      <div className="marquee-mask">
        <div className="marquee-track">
          <Strip items={items} />
          <Strip items={items} hidden />
        </div>
      </div>
    </section>
  );
}
