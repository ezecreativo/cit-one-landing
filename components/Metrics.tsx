import { countries, metrics } from "@/lib/content";

export function Metrics() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.9fr_1fr]">
      <MetricCard value={metrics[0].value} label={metrics[0].label} tone="blue" />
      <article className="relative flex min-h-[280px] flex-col justify-between rounded-[30px] border border-ink bg-ink p-7 text-white shadow-soft md:p-11">
        <small className="text-sm font-black uppercase">Desde 2007</small>
        <strong className="static mt-5 text-[76px] font-semibold leading-none md:absolute md:right-12 md:top-10 md:mt-0">
          2007
        </strong>
        <p className="mt-auto max-w-[620px] text-2xl leading-[1.28] md:text-[28px]">
          Experiencia, escala operativa y presencia internacional reunidas en una misma plataforma de
          servicios.
        </p>
      </article>
      <MetricCard value={metrics[1].value} label={metrics[1].label} tone="white" />
      <MetricCard value={metrics[2].value} label={metrics[2].label} tone="white" />
      <MetricCard value={metrics[3].value} label={metrics[3].label} tone="blue" />
      <article className="min-h-[280px] rounded-[30px] border border-line bg-white p-7 shadow-soft md:p-11 lg:col-span-2">
        <div className="mb-7 flex flex-col gap-4 md:flex-row md:justify-between">
          <div>
            <h3 className="text-[28px] font-black leading-[1.15] text-ink">
              Presencia internacional
            </h3>
            <p className="mt-3 text-lg leading-[1.45] text-body">
              Proyectos en ejecución en Argentina, Chile, Uruguay, Costa Rica, Panamá, Colombia,
              Puerto Rico, España y Andorra.
            </p>
          </div>
          <strong className="text-2xl font-black text-brand">10 países</strong>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <span
              key={country.code}
              className="flex min-h-[50px] items-center gap-3 rounded-[14px] border border-line px-3.5 py-2.5 font-bold text-[#172033]"
            >
              <b className="min-w-[34px] rounded-lg bg-[#eaf4ff] px-1.5 py-1.5 text-center text-xs text-brand">
                {country.code}
              </b>
              {country.name}
            </span>
          ))}
        </div>
      </article>
    </div>
  );
}

function MetricCard({
  value,
  label,
  tone
}: {
  value: string;
  label: string;
  tone: "blue" | "white";
}) {
  return (
    <article
      className={`flex min-h-[280px] flex-col justify-end rounded-[30px] border p-7 shadow-soft md:p-11 ${
        tone === "blue" ? "border-brand bg-brand text-white" : "border-line bg-white text-[#111827]"
      }`}
    >
      <strong className="text-[78px] font-semibold leading-none md:text-[clamp(4.375rem,7vw,6.875rem)]">
        {value}
      </strong>
      <span className={`mt-6 text-[22px] font-semibold ${tone === "blue" ? "text-white/85" : "text-body"}`}>
        {label}
      </span>
    </article>
  );
}
