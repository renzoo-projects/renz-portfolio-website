import { BlurText } from "./BlurText";
import { TagPill } from "./TagPill";

export function ManifestoSection() {
  return (
    <section className="relative scroll-mt-20 border-t border-white/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <TagPill>Approach</TagPill>

        <BlurText
          as="h2"
          text="I build systems that are practical, reliable, and easy to use."
          mutedFrom={7}
          className="display mt-8 max-w-5xl text-[clamp(2rem,6vw,5rem)] font-bold uppercase leading-[0.98] text-white"
        />
      </div>
    </section>
  );
}
