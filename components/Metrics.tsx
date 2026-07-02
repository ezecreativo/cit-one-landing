import { metrics } from "@/lib/content";
import { PresenceMap } from "./PresenceMap";

export function Metrics() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.9fr_1fr]" data-reveal-group>
      <MetricCard value={metrics[0].value} label={metrics[0].label} tone="blue" />
      <article className="relative flex min-h-[280px] flex-col justify-between rounded-[30px] border border-ink bg-ink p-7 text-white shadow-soft md:p-11" data-reveal>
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
      <PresenceMap />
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
  const target = value.replace(/[^\d]/g, "");
  const prefix = value.trim().startsWith("+") ? "+" : "";

  return (
    <article
      data-reveal
      className={`flex min-h-[280px] flex-col justify-end rounded-[30px] border p-7 shadow-soft md:p-11 ${
        tone === "blue" ? "border-brand bg-brand text-white" : "border-line bg-white text-[#111827]"
      }`}
    >
      <strong
        className="text-[78px] font-semibold leading-none md:text-[clamp(4.375rem,7vw,6.875rem)]"
        data-countup
        data-count-target={target}
        data-count-prefix={prefix}
        aria-label={value}
      >
        {value}
      </strong>
      <span className={`mt-6 text-[22px] font-semibold ${tone === "blue" ? "text-white/85" : "text-body"}`}>
        {label}
      </span>
    </article>
  );
}
