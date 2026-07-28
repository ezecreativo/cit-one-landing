import { clientLogos } from "@/lib/content";

const partnerLogos = [
  { name: "Aster", tone: "text-[#4285f4]", mark: "✦" },
  { name: "Prismic", tone: "text-ink", mark: "▣" },
  { name: "Netline", tone: "text-cyan", mark: "◆" },
  { name: "Lattice", tone: "text-[#17b26a]", mark: "⌁" },
  { name: "Attio", tone: "text-[#704cf7]", mark: "▪" },
  { name: "Clearbit", tone: "text-[#2d9cdb]", mark: "■" },
  { name: "Hotjar", tone: "text-[#ff6b3d]", mark: "≈" },
  { name: "Draftbit", tone: "text-[#704cf7]", mark: "⬡" },
  { name: "Gem", tone: "text-brand", mark: "◢" },
  { name: "Hopin", tone: "text-[#2459d8]", mark: "✺" },
  { name: "Outline", tone: "text-ink", mark: "▱" },
  { name: "HelpScout", tone: "text-[#2094f3]", mark: "▰" }
];

type LogoStripProps = {
  variant?: "marquee" | "partners";
};

export function LogoStrip({ variant = "marquee" }: LogoStripProps) {
  if (variant === "partners") {
    return (
      <section
        className="bg-white px-4 py-16 md:px-8 md:py-24"
        aria-label="Empresas que confían en CIT"
      >
        <div className="mx-auto grid w-full max-w-[1240px] gap-10 md:grid-cols-[360px_1fr] md:gap-12 lg:grid-cols-[430px_1fr]">
          <div className="flex items-center md:border-r md:border-line md:pr-12">
            <h2 className="max-w-[390px] text-[clamp(2rem,5.2vw,2.85rem)] font-black leading-[1.12] tracking-normal text-ink md:text-[clamp(2.2rem,2.6vw,3rem)]">
              Empresas que
              <br />
              confían en nosotros
            </h2>
          </div>
          <div className="grid border-y border-line md:border-y-0">
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="grid min-h-[116px] grid-cols-2 items-center border-b border-line last:border-b-0 sm:grid-cols-4 md:min-h-[132px]"
              >
                {partnerLogos.slice(row * 4, row * 4 + 4).map((logo) => (
                  <div
                    key={logo.name}
                    className="flex min-h-[116px] items-center gap-3 px-3 py-6 sm:px-5 md:min-h-[132px] lg:px-8"
                  >
                    <strong
                      className={`grid size-9 shrink-0 place-items-center text-[30px] leading-none ${logo.tone}`}
                      aria-hidden="true"
                    >
                      {logo.mark}
                    </strong>
                    <p className="text-[22px] font-black leading-none text-ink md:text-[24px] lg:text-[27px]">
                      {logo.name}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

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
              <p className="hidden md:block">{logo}</p>
              <p className="md:hidden">Logo {String((index % clientLogos.length) + 1).padStart(2, "0")}</p>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
