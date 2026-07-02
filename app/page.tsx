import { Button } from "@/components/Button";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroDiagram } from "@/components/HeroDiagram";
import { Industries } from "@/components/Industries";
import { LogoStrip } from "@/components/LogoStrip";
import { Methodology } from "@/components/Methodology";
import { Metrics } from "@/components/Metrics";
import { ModuleRow } from "@/components/ModuleRow";
import { PillarCard } from "@/components/PillarCard";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionLabel } from "@/components/SectionLabel";
import { modules, pillars } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main id="inicio">
        <section className="px-4 pb-24 pt-16 md:px-8 md:pb-28 md:pt-[104px]">
          <div className="mx-auto grid w-full max-w-[1240px] items-center gap-12 lg:grid-cols-[minmax(420px,0.86fr)_minmax(0,1.14fr)] lg:gap-[64px]">
            <div data-reveal="left">
              <SectionLabel>Nueva plataforma</SectionLabel>
              <h1 className="mt-11 text-[clamp(3.875rem,18vw,5.75rem)] font-black leading-[0.92] tracking-normal text-ink md:mt-9 md:text-[clamp(4.5rem,8vw,7.5rem)]">
                Cit ONE
              </h1>
              <p className="mt-5 text-[25px] font-black leading-tight text-brand md:text-[clamp(1.5rem,2.4vw,2.25rem)]">
                Automatización · IT · Seguridad
              </p>
              <p className="mt-6 max-w-[640px] text-[19px] leading-[1.6] text-body md:text-xl md:leading-[1.65]">
                Toda la potencia de CIT en una sola plataforma: RPA + IA para automatizar tus
                procesos, gestión de tu infraestructura IT y ciberseguridad en un único servicio
                integrado.
              </p>
              <div className="mt-8 grid gap-3.5 sm:flex sm:flex-wrap">
                <Button href="mailto:info@consultoresenit.com.ar" className="w-full sm:w-auto">
                  Solicitar una demo
                </Button>
                <Button href="#que-es" variant="secondary" className="w-full sm:w-auto">
                  Conocer más
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-y-3 text-lg font-bold text-body md:text-base">
                <span
                  className="relative size-[34px] overflow-hidden rounded-full border-[3px] border-surface bg-[linear-gradient(to_bottom,#74acdf_0_33%,#fff_33%_66%,#74acdf_66%_100%)]"
                  aria-label="Argentina"
                >
                  <span className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f6b40e]" />
                </span>
                <span
                  className="-ml-2 size-[34px] overflow-hidden rounded-full border-[3px] border-surface bg-[linear-gradient(to_bottom,#fcd116_0_50%,#003893_50%_75%,#ce1126_75%_100%)]"
                  aria-label="Colombia"
                />
                <span
                  className="-ml-2 size-[34px] overflow-hidden rounded-full border-[3px] border-surface bg-[linear-gradient(to_bottom,#aa151b_0_25%,#f1bf00_25%_75%,#aa151b_75%_100%)]"
                  aria-label="España"
                />
                <span
                  className="-ml-2 mr-5 size-[34px] overflow-hidden rounded-full border-[3px] border-surface bg-[linear-gradient(to_bottom,#002b7f_0_16%,#fff_16%_32%,#ce1126_32%_68%,#fff_68%_84%,#002b7f_84%_100%)]"
                  aria-label="Costa Rica"
                />
                <span>+200 clientes confían en CIT</span>
              </div>
            </div>

            <HeroDiagram />
          </div>
        </section>

        <LogoStrip />

        <section id="que-es" className="bg-white px-4 py-[72px] md:px-8 md:py-28">
          <div className="mx-auto w-full max-w-[1240px]">
            <SectionHeading
              kicker="Qué es Cit ONE"
              title="Una sola solución para optimizar tu presente y multiplicar tu futuro"
              wide
            >
              <p>
                Cit ONE reúne las unidades de negocio de Consultores en IT en una propuesta
                integral: automatizamos tus procesos con robots de software potenciados por IA,
                mientras implementamos, soportamos y aseguramos tu infraestructura tecnológica.
              </p>
            </SectionHeading>

            <div className="grid gap-7 lg:grid-cols-3" data-reveal-group>
              {pillars.map((pillar) => (
                <PillarCard key={pillar.number} {...pillar} />
              ))}
            </div>

            <div className="mt-11 grid gap-3.5 sm:flex sm:justify-center" data-reveal>
              <Button href="/casos-de-exito/" className="w-full sm:w-auto">
                Nuestros clientes
              </Button>
              <Button href="#modulos" variant="secondary" className="w-full sm:w-auto">
                Ver módulos
              </Button>
            </div>
          </div>
        </section>

        <section id="modulos" className="bg-surface px-4 py-[72px] md:px-8 md:py-28">
          <div className="mx-auto w-full max-w-[1240px]">
            <SectionHeading kicker="Módulos" title="Todo lo que incluye Cit ONE">
              <p>
                Tres unidades especializadas que operan integradas para cubrir la transformación
                digital de tu empresa de punta a punta.
              </p>
            </SectionHeading>

            <div className="grid gap-10" data-reveal-group>
              {modules.map((module) => (
                <ModuleRow key={module.eyebrow} {...module} />
              ))}
            </div>
          </div>
        </section>

        <section id="resultados" className="bg-surface px-4 py-[72px] md:px-8 md:py-28">
          <div className="mx-auto w-full max-w-[1240px]">
            <SectionHeading
              kicker="Resultados que nos respaldan"
              title="Trayectoria comprobada desde 2007"
            />
            <Metrics />
          </div>
        </section>

        <section id="metodologia" className="bg-white px-4 py-[72px] md:px-8 md:py-28">
          <div className="mx-auto w-full max-w-[1240px]">
            <SectionHeading kicker="Metodología propia" title="Cómo entregamos resultados" />
            <Methodology />
          </div>
        </section>

        <section className="bg-surface px-4 py-[72px] md:px-8 md:py-28">
          <div className="mx-auto w-full max-w-[1240px]">
            <SectionHeading
              kicker="Experiencia multisectorial"
              title="Industrias donde operamos"
            />
            <Industries />
            <FinalCta />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
