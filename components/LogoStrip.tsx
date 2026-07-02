import { clientLogos } from "@/lib/content";

export function LogoStrip() {
  const marqueeLogos = [...clientLogos, ...clientLogos];

  return (
    <section
      className="bg-white py-14 md:py-[72px]"
      aria-label="Empresas que confían en CIT"
      data-reveal="fade"
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
        <p className="mb-7 text-center text-[22px] font-black text-body md:text-base">
          Empresas que confían en CIT
        </p>
        <div className="logo-marquee overflow-hidden">
          <div className="logo-marquee-track flex w-max gap-4 lg:gap-6">
          {marqueeLogos.map((logo, index) => (
            <div
              key={`${logo}-${index}`}
              aria-hidden={index >= clientLogos.length}
              className="grid min-h-[86px] w-[160px] shrink-0 place-items-center rounded-[22px] border border-line bg-white px-3 text-center text-sm font-black uppercase text-body md:min-h-[72px] md:w-[136px] md:rounded-[18px] md:text-[13px]"
            >
              <span className="hidden md:inline">{logo}</span>
              <span className="md:hidden">Logo {String((index % clientLogos.length) + 1).padStart(2, "0")}</span>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
