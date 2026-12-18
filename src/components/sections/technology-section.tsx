import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ConnectionDiagram } from "./connection-diagram";

const points = [
  {
    title: "A single platform",
    body: "Customers reach multiple institutions through one team, without starting again each time.",
  },
  {
    title: "Digital processes",
    body: "Technical operations are led by our Chief Technical Officer, to keep processing smooth.",
  },
  {
    title: "Information handled with care",
    body: "We take security measures to protect personal data, and we do not sell it to third parties.",
  },
];

export function TechnologySection() {
  return (
    <section aria-labelledby="technology-title" className="bg-navy-deep py-24 text-white lg:py-36">
      <div className="shell">
        <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Eyebrow tone="dark">How we work</Eyebrow>
            <h2 id="technology-title" className="display-lg mt-3">
              Many institutions, reached through one connected platform
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-white/75">
              Digital processes carry the information. People make sense of it. Together they bridge the
              gap between customers and financial institutions.
            </p>
          </Reveal>
        </div>
        <Reveal className="mt-14 lg:mt-20">
          <ConnectionDiagram />
        </Reveal>
        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-3 lg:gap-14">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-white/75">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
