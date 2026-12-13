import { BlurText } from "./BlurText";
import { TagPill } from "./TagPill";

export function ManifestoSection() {
  return (
    <section className="relative scroll-mt-20 border-t border-white/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-3 lg:pt-3">
          <TagPill>Approach</TagPill>
        </div>

        <BlurText
          as="h2"
          text="I build systems that are practical, reliable, and easy to use."
          mutedFrom={7}
          className="display text-[clamp(2rem,5.2vw,4.75rem)] lg:col-span-9 font-bold uppercase leading-[0.98] text-white"
        />
      </div>
    </section>
  );
}
