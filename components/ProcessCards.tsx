import type { CSSProperties } from "react";
import { Code2, Compass, Layers, Rocket } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const index = (i: number) => ({ "--i": i }) as CSSProperties;

const steps = [
  {
    label: "Understand",
    Icon: Compass,
    body: "Read the existing system before changing it. Work out what actually has to be true for the feature to be useful.",
  },
  {
    label: "Architect",
    Icon: Layers,
    body: "Model the data first, then the interfaces that sit on top of it. Decide where the boundaries are early.",
  },
  {
    label: "Build",
    Icon: Code2,
    body: "Ship in small increments. Test the risky paths as I go instead of saving them for the end.",
  },
  {
    label: "Ship",
    Icon: Rocket,
    body: "Deploy, watch what breaks in production, and fix the things only real usage reveals.",
  },
];

export function ProcessCards() {
  return (
    <section
      id="process"
      className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="How I work"
          title={
            <>
              A process that
              <span className="text-slate-500"> holds up</span>
            </>
          }
        />

        <Reveal variant="group" className="mt-12">
          <ol className="stagger-cards grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li
                key={step.label}
                className="reveal-item surface hover-lift flex min-h-72 flex-col justify-between p-6"
                style={index(i)}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="label">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <step.Icon
                      size={18}
                      aria-hidden="true"
                      className="text-sky-300"
                    />
                  </div>

                  <h3 className="mt-6 text-sm font-semibold uppercase tracking-widest text-white">
                    {step.label}
                  </h3>
                </div>

                <p className="mt-8 text-xs leading-relaxed text-slate-400">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
