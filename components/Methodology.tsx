import { frameworks, processSteps } from "@/lib/content";
import { SectionLabel } from "./SectionLabel";

export function Methodology() {
  return (
    <div className="rounded-[28px] border border-[#d3deec] bg-panel p-7 md:rounded-[34px] md:p-11" data-reveal>
      <div className="flex flex-col gap-8 border-b border-[#d3deec] pb-10 md:flex-row md:items-center md:justify-between">
        <div>
          <SectionLabel>Fast Deploy</SectionLabel>
          <h3 className="mt-6 text-[38px] font-black leading-[1.12] text-ink md:text-[42px]">
            Fast Deploy
          </h3>
          <p className="mt-5 max-w-[790px] text-[19px] leading-[1.6] text-body md:text-xl md:leading-[1.65]">
            Nuestra metodología exclusiva integra las mejores prácticas de la industria con casi dos
            décadas de experiencia, para entregar productos y servicios de mayor calidad de manera
            rápida, eficiente y económica.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          {frameworks.map((framework) => (
            <span
              key={framework}
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-6 py-3 font-black text-ink"
            >
              {framework}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-4" data-reveal-group>
        {processSteps.map((step) => (
          <article key={step.number} className="rounded-[22px] border border-line bg-white p-7" data-reveal>
            <span className="text-sm font-black uppercase text-brand">{step.number}</span>
            <h4 className="mt-5 text-[26px] font-black leading-tight text-ink">{step.title}</h4>
            <p className="mt-3 text-[17px] leading-[1.55] text-body">{step.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
