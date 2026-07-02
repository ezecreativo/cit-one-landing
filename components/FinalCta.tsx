import { Button } from "./Button";
import { SectionLabel } from "./SectionLabel";

export function FinalCta() {
  return (
    <section className="grid gap-7 rounded-[28px] bg-[linear-gradient(100deg,#061d48,#0754b9_54%,#0b7cf4)] p-7 text-white shadow-cta md:grid-cols-[1fr_auto] md:items-center md:gap-10 md:rounded-[34px] md:p-16" data-reveal>
      <div>
        <SectionLabel light>Empezá hoy</SectionLabel>
        <h2 className="mt-7 text-[37px] font-black leading-[1.04] md:text-[clamp(2.375rem,4.3vw,3.875rem)]">
          ¿Listo para conocer Cit ONE?
        </h2>
        <p className="mt-4 max-w-[760px] text-[19px] leading-[1.6] text-white/80 md:text-xl md:leading-[1.65]">
          Agendá una demo con nuestro equipo y descubrí cuánto tiempo y costos puede ahorrar tu
          empresa.
        </p>
      </div>
      <div className="grid gap-3 md:min-w-[220px]">
        <Button href="mailto:info@consultoresenit.com.ar" variant="invert" className="w-full">
          Solicitar una demo
        </Button>
        <Button href="/casos-de-exito/" variant="ghost" className="w-full">
          Ver casos de éxito
        </Button>
      </div>
    </section>
  );
}
