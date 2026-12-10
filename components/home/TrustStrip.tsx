import Reveal from "@/components/ui/Reveal";
import { liveCount, projects } from "@/lib/projects";

export default function TrustStrip() {
  const stats = [
    { value: liveCount, label: "Live projects shipped" },
    { value: projects.filter((p) => p.is3d).length, label: "3D experiences" },
    { value: projects.filter((p) => p.ai).length, label: "With AI assistants" },
  ];

  return (
    <section className="border-b border-white/[0.08]">
      <div className="site-container">
        <Reveal>
          <dl className="grid grid-cols-3 divide-x divide-white/[0.08] py-10 sm:py-12">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse px-4 text-center sm:px-8"
              >
                <dt className="mt-3 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-muted sm:text-xs">
                  {s.label}
                </dt>
                <dd className="tabular text-[clamp(2rem,5vw,3.6rem)] font-light leading-none tracking-[-0.04em] text-ivory">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
