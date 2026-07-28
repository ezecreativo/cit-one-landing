import Image from "next/image";
import type { CSSProperties } from "react";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LogoStrip } from "@/components/LogoStrip";
import { SectionHeading } from "@/components/SectionHeading";

const v2Navigation = [
  { label: "Incluye", href: "#incluye" },
  { label: "Planes", href: "#planes" },
  { label: "Experiencia", href: "#experiencia" }
];

const promises = [
  {
    title: "Predecible",
    text: "Sabés cuánto vas a invertir cada mes con un abono dimensionado según las necesidades de tu empresa.",
    image: "/promise-predecible-v2.png",
    tags: ["Costo mensual fijo", "Cobertura clara", "Sin gastos inesperados"]
  },
  {
    title: "Productivo",
    text: "Reducimos interrupciones y resolvemos los problemas técnicos para que tu equipo pueda concentrarse en su trabajo.",
    image: "/promise-productivo-v2.png",
    tags: ["Soporte diario", "Monitoreo 24/7", "Menos interrupciones"]
  },
  {
    title: "Seguro",
    text: "Protegemos tus equipos, accesos e información con controles permanentes y respaldos gestionados.",
    image: "/promise-seguro-v2.png",
    tags: ["Ciberseguridad", "Backups", "Continuidad operativa"]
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
  { value: "+70K", label: "Tickets resueltos" },
  { value: "+500", label: "Proyectos estratégicos completados" },
  { value: "+4000", label: "Equipos gestionados a nivel global" },
  { value: "98%", label: "Satisfacción del cliente" },
  { value: "35%", label: "Reducción promedio de costos de IT" }
];

const industryImages = [
  {
    title: "Agro y alimentación",
    image: "/industry-agro-v2.png"
  },
  {
    title: "Energía, petróleo y minería",
    image: "/industry-energy-v2.png"
  },
  {
    title: "Manufactura",
    image: "/industry-logistics-v2.png"
  },
  {
    title: "Logística",
    image: "/industry-logistics-only-v2.png"
  },
  {
    title: "Negocios inmobiliarios",
    image: "/industry-real-estate-v2.png"
  },
  {
    title: "Retail y venta minorista",
    image: "/industry-retail-v2.png"
  },
  {
    title: "Banca, finanzas y seguros",
    image: "/industry-finance-v2.png"
  },
  {
    title: "Servicios profesionales",
    image: "/industry-professional-v2.png"
  }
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
        <section className="bg-surface px-4 pb-16 pt-6 md:px-8 md:pb-20 md:pt-[112px]">
          <div className="mx-auto w-full max-w-[1320px]">
            <div className="relative isolate min-h-[620px] overflow-hidden rounded-[34px] bg-ink px-5 py-10 text-white shadow-card md:min-h-[680px] md:rounded-[44px] md:px-12 md:py-16 lg:px-16 lg:py-20">
              <Image
                src="/hero-v2-consulting.png"
                alt="Equipo de consultoría tecnológica reunido en una oficina"
                fill
                priority
                className="absolute inset-0 -z-20 h-full w-full object-cover"
                sizes="100vw"
              />
              <div
                className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,13,27,0.94)_0%,rgba(3,20,44,0.88)_28%,rgba(3,20,44,0.46)_48%,rgba(3,20,44,0.12)_62%,rgba(3,20,44,0)_78%)]"
                aria-hidden="true"
              />
              <div
                className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[linear-gradient(0deg,rgba(2,13,27,0.42)_0%,rgba(2,13,27,0)_100%)]"
                aria-hidden="true"
              />
              <div className="flex min-h-[540px] items-center md:min-h-[552px]">
                <div className="max-w-[690px]" data-reveal="left">
                  <h1 className="max-w-[690px] text-[clamp(2.25rem,4.1vw,4rem)] font-black leading-[1] tracking-normal">
                    <strong className="block font-black text-brand">Menos problemas</strong>
                    <strong className="block font-black">
                      <em className="not-italic text-brand">de IT.</em> Más tiempo
                    </strong>
                    <strong className="block font-black">para tu negocio.</strong>
                  </h1>
                  <p className="mt-6 max-w-[650px] text-xl leading-[1.55] text-white/78 md:text-[22px] md:leading-[1.55]">
                    Centralizamos el soporte, la infraestructura, la nube y la ciberseguridad de tu
                    empresa en un único equipo, con monitoreo 24/7 y un costo mensual previsible.
                  </p>
                  <div className="mt-9 grid gap-3.5 sm:flex sm:flex-wrap">
                    <Button
                      href="https://wa.me/5493412801694?text=Hola%2C%20quiero%20hablar%20con%20un%20especialista%20sobre%20CIT%20ONE"
                      variant="invert"
                      className="w-full gap-2.5 sm:w-auto"
                    >
                      <WhatsAppIcon />
                      Hablar con un especialista
                    </Button>
                    <Button href="#planes" variant="ghost" className="w-full sm:w-auto">
                      Ver planes
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <LogoStrip variant="partners" />

        <ExperienceSection />

        <section className="bg-white px-4 py-[72px] md:px-8 md:py-24">
          <div className="mx-auto w-full max-w-[1240px]">
            <div className="mx-auto max-w-[1040px] text-center" data-reveal>
              <h2 className="text-[clamp(2.375rem,8vw,4.75rem)] font-black leading-[1.03] tracking-normal text-ink md:text-[clamp(2.75rem,5.2vw,4.75rem)]">
                Menos urgencias. Más control. Un equipo que se ocupa.
              </h2>
              <p className="mx-auto mt-6 max-w-[760px] text-[19px] leading-[1.6] text-body md:text-xl md:leading-[1.65]">
                Sabés cuánto vas a invertir cada mes con un abono dimensionado según las
                necesidades de tu empresa.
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
                  <div className="relative min-h-[260px] overflow-hidden rounded-[26px] bg-white sm:min-h-[320px] md:min-h-[420px]">
                    <Image
                      src={promise.image}
                      alt={`Imagen de prueba para ${promise.title}`}
                      fill
                      className="h-full w-full object-cover object-center"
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
            <SectionHeading
              kicker="Qué incluye"
              title="Todo lo que tu empresa necesita, en un solo lugar"
              wide
              hideKicker
            >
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
            <SectionHeading kicker="Beneficios" title="Beneficios para tu empresa" wide hideKicker>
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
            <SectionHeading kicker="Planes" title="Un plan que crece con vos" wide hideKicker>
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

function WhatsAppIcon() {
  return (
    <svg
      className="size-5 shrink-0"
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.02 3.2A12.66 12.66 0 0 0 5.1 22.27L3.5 28.8l6.68-1.56A12.65 12.65 0 1 0 16.02 3.2Zm0 22.98a10.28 10.28 0 0 1-5.24-1.43l-.38-.22-3.96.93.95-3.86-.25-.4a10.28 10.28 0 1 1 8.88 4.98Zm5.64-7.7c-.31-.16-1.83-.9-2.11-1-.28-.11-.49-.16-.7.16-.2.3-.8 1-.98 1.2-.18.2-.36.23-.67.08-.31-.16-1.31-.49-2.5-1.54-.92-.82-1.55-1.84-1.73-2.15-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.54.15-.18.2-.31.31-.52.1-.2.05-.39-.03-.54-.08-.16-.7-1.68-.95-2.3-.25-.6-.5-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.31-1.08 1.05-1.08 2.57s1.1 2.98 1.26 3.19c.16.2 2.17 3.31 5.25 4.64.73.32 1.3.51 1.75.65.73.23 1.4.2 1.93.12.59-.09 1.83-.75 2.09-1.47.26-.72.26-1.34.18-1.47-.08-.13-.28-.2-.59-.36Z" />
    </svg>
  );
}

function ExperienceSection() {
  return (
    <section id="experiencia" className="bg-white px-4 py-[72px] md:px-8 md:py-28">
      <div className="mx-auto w-full max-w-[1240px]">
        <SectionHeading
          kicker="Nuestra experiencia"
          title="Resultados que respaldan nuestro trabajo"
          hideKicker
        >
          <p>
            Desde 2007 ayudamos a empresas de diferentes industrias a gestionar su tecnología,
            proteger su información y mejorar su operación.
          </p>
        </SectionHeading>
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
        <div className="mt-16">
          <h3 className="text-[26px] font-black text-ink md:text-[32px]" data-reveal>
            Experiencia en diferentes industrias
          </h3>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
            {industryImages.map((item) => (
              <article
                key={item.title}
                className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-ink shadow-soft"
                data-reveal
              >
                <Image
                  src={item.image}
                  alt={`Imagen de ${item.title}`}
                  fill
                  className="h-full w-full object-cover object-center"
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(0deg,rgba(2,13,27,0.72)_0%,rgba(2,13,27,0.32)_48%,rgba(2,13,27,0)_100%)]"
                  aria-hidden="true"
                />
                <strong className="absolute bottom-4 left-5 right-5 text-[18px] font-black leading-tight text-white">
                  {item.title}
                </strong>
              </article>
            ))}
          </div>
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
