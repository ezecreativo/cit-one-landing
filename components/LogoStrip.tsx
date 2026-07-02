import { clientLogos } from "@/lib/content";

export function LogoStrip() {
  return (
    <section className="bg-white py-14 md:py-[72px]" aria-label="Empresas que confían en CIT">
      <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
        <p className="mb-7 text-center text-[22px] font-black text-body md:text-base">
          Empresas que confían en CIT
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8 lg:gap-6">
          {clientLogos.map((logo, index) => (
            <div
              key={logo}
              className="grid min-h-[86px] place-items-center rounded-[22px] border border-line px-3 text-center text-sm font-black uppercase text-body md:min-h-[72px] md:rounded-[18px] md:text-[13px]"
            >
              <span className="hidden md:inline">{logo}</span>
              <span className="md:hidden">Logo {String(index + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
