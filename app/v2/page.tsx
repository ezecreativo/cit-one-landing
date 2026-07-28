import Image from "next/image";
import type { CSSProperties } from "react";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LogoStrip } from "@/components/LogoStrip";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionLabel } from "@/components/SectionLabel";

const v2Navigation = [
  { label: "Incluye", href: "#incluye" },
  { label: "Planes", href: "#planes" },
  { label: "Experiencia", href: "#experiencia" }
];

const promises = [
  {
    title: "Predecible",
    text: "Sabés cuánto vas a gastar. Un abono fijo, dimensionado para tu empresa.",
    image: "/stack-predecible.svg",
    tags: ["Costo fijo", "Plan claro", "Sin sorpresas"]
  },
  {
    title: "Productivo",
    text: "Tu operación no se frena. Todo funciona, y tu gente se dedica a lo que suma.",
    image: "/stack-productivo.svg",
    tags: ["Soporte diario", "Monitoreo", "Menos urgencias"]
  },
  {
    title: "Seguro",
    text: "Tu información y tus equipos protegidos, cuidados de forma permanente.",
    image: "/stack-seguro.svg",
    tags: ["Protección", "Backup", "Continuidad"]
  }
];

const includedServices = [
  {
    title: "Mesa de ayuda",
    text: "Un solo lugar donde tu equipo pide ayuda, con especialistas certificados.",
    icon: "headset"
  },
  {
    title: "Monitoreo 24/7",
    text: "Vigilamos tus equipos y tu red todo el tiempo, con alertas tempranas.",
    icon: "signal"
  },
  {
    title: "Ciberseguridad avanzada",
    text: "Protección de equipos, inteligencia de amenazas y vigilancia gestionada.",
    icon: "shield"
  },
  {
    title: "Asesoramiento estratégico",
    text: "Planificación, presupuesto de tecnología y gestión de tus proveedores.",
    icon: "brief"
  },
  {
    title: "Administración de red",
    text: "Firewalls, accesos remotos, WiFi y conexiones, todo gestionado.",
    icon: "server"
  },
  {
    title: "Actualizaciones y parches",
    text: "Tus sistemas y aplicaciones siempre al día, sin interrumpir a nadie.",
    icon: "cloud"
  },
  {
    title: "Licencias y equipos",
    text: "Gestión y provisión de licencias y equipamiento informático.",
    icon: "doc"
  },
  {
    title: "Gestión en la nube",
    text: "Administramos tus servicios en la nube, usuarios y accesos.",
    icon: "cloud-lock"
  },
  {
    title: "Revisión de vulnerabilidades",
    text: "Buscamos los puntos débiles de forma periódica y los corregimos.",
    icon: "check"
  },
  {
    title: "Inteligencia artificial",
    text: "IA aplicada a las tareas diarias de tu negocio.",
    icon: "spark"
  },
  {
    title: "Backup y recuperación",
    text: "Respaldos confiables y tiempos de recuperación definidos.",
    icon: "restore"
  },
  {
    title: "Continuidad del negocio",
    text: "Tu operación sigue funcionando, con simulaciones programadas.",
    icon: "layers"
  }
];

const benefits = [
  {
    title: "Tu operación no se frena",
    text: "Los problemas se resuelven antes de que lleguen a tu gente."
  },
  {
    title: "Centraliza tus servicios tercerizados",
    text: "Un contrato, un equipo y un número al que llamar para todo lo que hoy tenés repartido entre proveedores."
  },
  {
    title: "Sabés cuánto vas a gastar",
    text: "Un abono fijo por mes. El presupuesto de tecnología deja de darte sorpresas."
  },
  {
    title: "Menos riesgo de perder plata o información",
    text: "Protección permanente y respaldos que se pueden recuperar de verdad."
  },
  {
    title: "Horas que tu equipo recupera",
    text: "Menos urgencias y menos tareas repetitivas. Tu gente se dedica a lo que suma."
  },
  {
    title: "Un equipo de expertos a tu alcance",
    text: "Una consultora con trayectoria y especialistas de todas las áreas cuidando tu empresa, a un costo pensado para una pyme."
  }
];

const plans = [
  {
    name: "Essential",
    text: "Lo esencial para que tu empresa funcione tranquila todos los días",
    items: [
      "Mesa de ayuda para tu equipo",
      "Protección contra virus y amenazas",
      "Control de navegación web",
      "Vigilancia de tus equipos 24/7",
      "Actualizaciones y parches al día",
      "Respaldo automático de tu información"
    ]
  },
  {
    name: "Standard",
    text: "Sumás una mirada estratégica y el control de toda tu infraestructura",
    intro: "Todo lo de Essential, más",
    featured: true,
    items: [
      "Asesoramiento estratégico para tu negocio",
      "Planificación y presupuesto de tecnología",
      "Gestión de tus proveedores tecnológicos",
      "Administración de tu red y conexiones",
      "Gestión de tus servicios en la nube",
      "Administración de usuarios y accesos"
    ]
  },
  {
    name: "Secure",
    text: "Máxima protección, continuidad garantizada y automatización",
    intro: "Todo lo de Standard, más",
    items: [
      "Vigilancia de seguridad permanente",
      "Revisión periódica de puntos débiles",
      "Respaldo reforzado con recuperación garantizada",
      "Simulaciones de recuperación programadas",
      "Automatización de tareas repetitivas",
      "Inteligencia artificial aplicada a tu operación"
    ]
  }
];

const metrics = [
  { value: "70K+", label: "Tickets resueltos" },
  { value: "500+", label: "Proyectos estratégicos completados" },
  { value: "4000+", label: "Equipos gestionados a nivel global" },
  { value: "98%", label: "Satisfacción del cliente" },
  { value: "35%", label: "Reducción promedio de costos de IT" }
];

const industries = [
  "Agro y alimentación",
  "Energía, petróleo y minería",
  "Manufactura",
  "Logística",
  "Negocios inmobiliarios",
  "Retail y venta minorista",
  "Banca, finanzas y seguros",
  "Servicios profesionales"
];

export default function VersionTwo() {
  return (
    <>
      <Header
        items={v2Navigation}
        brandHref="/v2#inicio"
        ctaHref="mailto:info@consultoresenit.com.ar?subject=Demo%20Cit%20ONE"
      />
      <main id="inicio">
        <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#020d1b_0%,#061d48_52%,#0b7cf4_100%)] px-4 pb-24 pt-16 text-white md:px-8 md:pb-32 md:pt-[118px]">
          <div className="hero-gradient-motion absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 mx-auto w-full max-w-[1240px]">
            <div className="max-w-[860px]" data-reveal="left">
              <SectionLabel light>Versión 2</SectionLabel>
              <h1 className="mt-10 text-[clamp(3.625rem,16vw,6.9rem)] font-black leading-[0.92] tracking-normal">
                CIT ONE
              </h1>
              <p className="mt-6 max-w-[760px] text-[30px] font-semibold leading-tight text-white md:text-[clamp(2.2rem,4vw,4.35rem)]">
                Todo tu IT en un solo plan
              </p>
              <p className="mt-6 max-w-[720px] text-xl leading-[1.6] text-white/72 md:text-2xl md:leading-[1.55]">
                Servicio, consultoría y ciberseguridad para tu empresa, con un equipo completo
                que cuida tu operación todos los días.
              </p>
              <div className="mt-9 grid gap-3.5 sm:flex sm:flex-wrap">
                <Button href="#planes" variant="invert" className="w-full sm:w-auto">
                  Ver planes
                </Button>
                <Button href="#incluye" variant="ghost" className="w-full sm:w-auto">
                  Qué incluye
                </Button>
              </div>
            </div>
          </div>
        </section>

        <LogoStrip />

        <ExperienceSection />

        <section className="bg-white px-4 py-[72px] md:px-8 md:py-24">
          <div className="mx-auto w-full max-w-[1240px]">
            <div className="max-w-[1120px]" data-reveal>
              <SectionLabel>Todo tu IT en un solo plan</SectionLabel>
              <h2 className="mt-7 text-[clamp(2.375rem,8vw,4.75rem)] font-black leading-[1.03] tracking-normal text-ink md:text-[clamp(2.75rem,5.2vw,4.75rem)]">
                Todas tus necesidades de tecnología, en un solo plan
              </h2>
              <p className="mt-6 max-w-[900px] text-[19px] leading-[1.6] text-body md:text-xl md:leading-[1.65]">
                Un plan simple, con servicio ilimitado y un costo fijo por mes. Sin proveedores
                dispersos, sin facturas sorpresa, sin urgencias que frenen tu operación.
              </p>
            </div>

            <div className="mt-12 grid gap-7 pb-8 md:gap-8 md:pb-12">
              {promises.map((promise, index) => (
                <article
                  key={promise.title}
                  className="stack-card grid min-h-[560px] self-start overflow-hidden rounded-[34px] border border-line bg-[#eef8ff] p-4 shadow-card sm:min-h-[620px] md:min-h-[500px] md:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] md:gap-8 md:p-6 lg:min-h-[540px]"
                  style={
                    {
                      "--stack-offset": `${index * 18}px`,
                      zIndex: index + 10
                    } as CSSProperties
                  }
                >
                  <div className="overflow-hidden rounded-[26px] bg-white">
                    <Image
                      src={promise.image}
                      alt={`Imagen de prueba para ${promise.title}`}
                      width={960}
                      height={720}
                      className="h-full min-h-[230px] w-full object-cover sm:min-h-[280px] md:min-h-[390px]"
                      sizes="(min-width: 1024px) 42vw, 100vw"
                    />
                  </div>
                  <div className="flex flex-col justify-center px-2 py-7 md:px-2 md:py-8 lg:py-12">
                    <h3 className="text-[clamp(2.25rem,7vw,4.4rem)] font-black leading-[0.98] text-ink md:text-[clamp(2.6rem,4.6vw,4.8rem)]">
                      {promise.title}
                    </h3>
                    <p className="mt-6 max-w-[560px] text-lg leading-[1.6] text-body md:text-xl">
                      {promise.text}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      {promise.tags.map((tag) => (
                        <div
                          key={tag}
                          className="rounded-full border border-line bg-white px-4 py-2 text-sm font-black text-ink shadow-soft"
                        >
                          {tag}
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="incluye" className="bg-surface px-4 py-[72px] md:px-8 md:py-28">
          <div className="mx-auto w-full max-w-[1240px]">
            <SectionHeading kicker="Qué incluye" title="Todo lo que tu empresa necesita, en un solo lugar" wide>
              <p>
                CIT ONE ordena tus necesidades de tecnología bajo una cobertura rentable,
                productiva y segura.
              </p>
            </SectionHeading>
            <ServiceGrid items={includedServices} />
          </div>
        </section>

        <section className="bg-white px-4 py-[72px] md:px-8 md:py-28">
          <div className="mx-auto w-full max-w-[1240px]">
            <SectionHeading kicker="Beneficios" title="Beneficios para tu empresa" wide>
              <p>
                CIT ONE reduce urgencias, centraliza proveedores y protege información crítica
                con una operación mensual previsible.
              </p>
            </SectionHeading>
            <NumberedList items={benefits} />
          </div>
        </section>

        <section id="planes" className="bg-surface px-4 py-[72px] md:px-8 md:py-28">
          <div className="mx-auto w-full max-w-[1240px]">
            <SectionHeading kicker="Planes" title="Un plan que crece con vos" wide>
              <p>
                Empezás por lo esencial y sumás cobertura cuando tu empresa lo necesita. Cada plan
                incluye todo lo del anterior.
              </p>
            </SectionHeading>
            <div className="grid gap-7 lg:grid-cols-3" data-reveal-group>
              {plans.map((plan) => (
                <PlanCard key={plan.name} {...plan} />
              ))}
            </div>
            <p className="mt-10 text-xl leading-[1.5] text-body" data-reveal>
              Coordinamos una reunión para ver cuál se ajusta mejor a tu empresa.
            </p>
          </div>
        </section>

        <section className="bg-white px-4 py-[72px] md:px-8 md:py-24">
          <div className="mx-auto w-full max-w-[1240px]">
            <div className="relative isolate overflow-hidden rounded-[34px] bg-[linear-gradient(180deg,#0b8fce_0%,#0b7cf4_70%,#2459d8_100%)] px-5 py-12 text-white shadow-card md:rounded-[44px] md:px-10 md:py-16 lg:px-14">
              <CircuitBackground light />
              <div className="relative z-10 grid gap-9 md:grid-cols-[minmax(0,0.88fr)_minmax(0,1fr)] md:items-center lg:gap-12">
                <div
                  className="overflow-hidden rounded-[26px] border border-white/24 bg-white/12 shadow-soft"
                  data-reveal="left"
                >
                  <Image
                    src="/stack-productivo.svg"
                    alt="Equipo trabajando con soporte tecnológico"
                    width={960}
                    height={720}
                    className="h-full min-h-[260px] w-full object-cover md:min-h-[420px]"
                    sizes="(min-width: 1024px) 42vw, 100vw"
                  />
                </div>
                <div className="flex flex-col items-center text-center md:items-start md:text-left" data-reveal>
                  <h2 className="text-[clamp(2.5rem,8vw,4.4rem)] font-black leading-[1.02] lg:text-[clamp(3.4rem,4.7vw,5rem)]">
                    Transformá tu empresa hoy
                  </h2>
                  <p className="mt-6 max-w-[620px] text-[24px] font-medium leading-tight text-white/82 md:text-[34px] lg:text-[38px]">
                    Más tecnología, más productividad, más futuro.
                  </p>
                  <div className="mt-10">
                    <Button href="mailto:info@consultoresenit.com.ar?subject=Demo%20Cit%20ONE" variant="invert">
                      Solicitar una reunión
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function NumberedList({
  items,
  dark = false
}: {
  items: Array<{ title: string; text: string }>;
  dark?: boolean;
}) {
  return (
    <div className="grid gap-8" data-reveal-group>
      {items.map((item, index) => (
        <article
          key={item.title}
          className="grid gap-4 md:grid-cols-[150px_1fr] md:items-start"
          data-reveal
        >
          <strong
            className={`text-[64px] font-black leading-none md:text-[86px] ${
              dark ? "text-white/18" : "text-[#e8edf4]"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </strong>
          <div className="border-l-4 border-cyan pl-5">
            <h3 className={`text-[24px] font-black leading-tight ${dark ? "text-white" : "text-ink"}`}>
              {item.title}
            </h3>
            <p className={`mt-3 text-lg leading-[1.6] md:text-xl ${dark ? "text-white/74" : "text-body"}`}>
              {item.text}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

function ExperienceSection() {
  return (
    <section id="experiencia" className="bg-white px-4 py-[72px] md:px-8 md:py-28">
      <div className="mx-auto w-full max-w-[1240px]">
        <SectionHeading kicker="Nuestra experiencia" title="Un respaldo que da tranquilidad" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5 md:gap-0" data-reveal-group>
          {metrics.map((metric) => (
            <article
              key={metric.value}
              className="rounded-[24px] border border-line bg-white px-3 py-6 text-center shadow-soft md:rounded-none md:border-y-0 md:border-l-0 md:border-r md:px-5 md:py-7 md:shadow-none md:last:border-r-0"
              data-reveal
            >
              <strong className="block text-[42px] font-black leading-none text-brand sm:text-[48px] md:text-[clamp(2.35rem,4.25vw,3.85rem)]">
                {metric.value}
              </strong>
              <p className="mt-4 text-base font-semibold leading-tight text-body sm:text-lg md:text-[17px] lg:text-lg">
                {metric.label}
              </p>
            </article>
          ))}
        </div>
        <h3 className="mt-16 text-[26px] font-black text-ink md:text-[32px]" data-reveal>
          Empresas de todos los rubros confían en nosotros
        </h3>
        <div className="mt-7 grid gap-x-16 md:grid-cols-2" data-reveal-group>
          {industries.map((industry) => (
            <div
              key={industry}
              className="flex min-h-[72px] items-center border-b border-line text-xl text-body"
              data-reveal
            >
              <i className="mr-4 text-3xl not-italic leading-none text-cyan" aria-hidden="true">
                •
              </i>
              {industry}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceGrid({ items }: { items: typeof includedServices }) {
  return (
    <div className="grid gap-x-10 gap-y-11 md:grid-cols-2 lg:grid-cols-3" data-reveal-group>
      {items.map((item) => (
        <ServiceCard key={item.title} {...item} compact />
      ))}
    </div>
  );
}

function ServiceCard({
  title,
  text,
  icon,
  compact = false,
  wide = false
}: {
  title: string;
  text: string;
  icon: string;
  compact?: boolean;
  wide?: boolean;
}) {
  return (
    <article
      className={`rounded-[26px] border border-line bg-white p-6 shadow-soft ${
        compact ? "shadow-none" : "md:p-8"
      } ${wide ? "md:col-span-2" : ""}`}
      data-reveal
    >
      <IconGlyph type={icon} />
      <h3 className="mt-5 text-[24px] font-black leading-tight text-ink md:text-[28px]">{title}</h3>
      <p className="mt-4 text-lg leading-[1.55] text-body">{text}</p>
    </article>
  );
}

function PlanCard({
  name,
  text,
  intro,
  items,
  featured = false
}: {
  name: string;
  text: string;
  intro?: string;
  items: string[];
  featured?: boolean;
}) {
  return (
    <article
      className={`flex h-full flex-col rounded-[28px] border p-7 shadow-soft md:p-8 ${
        featured ? "border-[#cbe7ff] bg-[#eef8ff]" : "border-line bg-white"
      }`}
      data-reveal
    >
      <h3 className="text-[32px] font-black leading-tight text-ink">{name}</h3>
      <p className="mt-4 min-h-[72px] text-lg leading-[1.5] text-body">{text}</p>
      {intro ? (
        <p className="mt-7 text-sm font-black uppercase tracking-[0.18em] text-brand">{intro}</p>
      ) : null}
      <ul className="mt-7 grid gap-4 text-lg leading-[1.42] text-body">
        {items.map((item) => (
          <li key={item} className="grid grid-cols-[18px_1fr] gap-3">
            <i className="pt-0.5 text-xl not-italic leading-none text-cyan" aria-hidden="true">
              •
            </i>
            <p>{item}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}

function IconGlyph({ type }: { type: string }) {
  const bars = type === "signal";
  const shield = type === "shield";
  const cloud = type.includes("cloud");

  return (
    <div className="relative grid size-[58px] place-items-center rounded-[14px] border-2 border-brand text-brand">
      {bars ? (
        <i className="flex h-8 items-end gap-1.5" aria-hidden="true">
          <i className="h-2 w-1.5 rounded-full bg-brand" />
          <i className="h-4 w-1.5 rounded-full bg-brand" />
          <i className="h-6 w-1.5 rounded-full bg-brand" />
          <i className="h-8 w-1.5 rounded-full bg-brand" />
        </i>
      ) : shield ? (
        <i
          className="grid size-8 place-items-center rounded-[50%_50%_45%_45%] border-2 border-brand [clip-path:polygon(50%_0,88%_18%,78%_84%,50%_100%,22%_84%,12%_18%)]"
          aria-hidden="true"
        >
          <i className="size-2 rounded-full bg-brand" />
        </i>
      ) : cloud ? (
        <i
          className="h-4 w-8 rounded-full border-2 border-brand before:absolute before:left-[18px] before:top-[18px] before:size-4 before:rounded-full before:border-2 before:border-brand before:bg-white after:absolute after:left-[27px] after:top-[14px] after:size-5 after:rounded-full after:border-2 after:border-brand after:bg-white"
          aria-hidden="true"
        />
      ) : (
        <strong className="text-2xl font-black leading-none">{glyphFor(type)}</strong>
      )}
    </div>
  );
}

function glyphFor(type: string) {
  const glyphs: Record<string, string> = {
    headset: "H",
    brief: "▤",
    server: "▭",
    doc: "□",
    check: "✓",
    spark: "✦",
    restore: "↻",
    layers: "▱",
    award: "◎"
  };

  return glyphs[type] ?? "•";
}

function CircuitBackground({ light = false }: { light?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <i
        className={`absolute left-[-8%] top-[14%] hidden h-px w-[70%] md:block ${
          light ? "bg-white/16" : "bg-[#d8ecfb]"
        }`}
      />
      <i
        className={`absolute right-[-10%] top-[25%] h-px w-[65%] ${
          light ? "bg-white/14" : "bg-[#d8ecfb]"
        }`}
      />
      <i
        className={`absolute bottom-[20%] left-[-8%] h-px w-[92%] ${
          light ? "bg-white/14" : "bg-[#d8ecfb]"
        }`}
      />
      <i
        className={`absolute left-[20%] top-[13%] hidden size-14 rounded-full border md:block ${
          light ? "border-white/14" : "border-[#d8ecfb]"
        }`}
      />
      <i
        className={`absolute right-[17%] top-[18%] size-11 rounded-full border ${
          light ? "border-white/14" : "border-[#d8ecfb]"
        }`}
      />
      <i
        className={`absolute bottom-[18%] right-[25%] size-3 rounded-full ${
          light ? "bg-white/14" : "bg-[#d8ecfb]"
        }`}
      />
    </div>
  );
}
