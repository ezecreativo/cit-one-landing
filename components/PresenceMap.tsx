import { countries } from "@/lib/content";

const countryPins = [
  { code: "AR", x: 318, y: 348 },
  { code: "CL", x: 292, y: 342 },
  { code: "UY", x: 338, y: 328 },
  { code: "CR", x: 262, y: 246 },
  { code: "PA", x: 282, y: 252 },
  { code: "CO", x: 298, y: 276 },
  { code: "PR", x: 360, y: 226 },
  { code: "ES", x: 500, y: 186 },
  { code: "AD", x: 516, y: 178 }
];

export function PresenceMap() {
  return (
    <article className="overflow-hidden text-center lg:col-span-3" data-reveal>
      <div className="mx-auto max-w-[860px]">
        <span className="text-sm font-black uppercase tracking-normal text-brand">
          Presencia internacional
        </span>
        <h3 className="mt-3 text-[36px] font-black leading-[1.06] text-ink md:text-[52px]">
          10 países con proyectos
        </h3>
        <p className="mx-auto mt-5 max-w-[790px] text-lg leading-[1.55] text-body md:text-xl">
          Proyectos en ejecución en Argentina, Chile, Uruguay, Costa Rica, Panamá, Colombia, Puerto
          Rico, España y Andorra.
        </p>
      </div>

      <div className="relative mx-auto mt-9 w-full max-w-[1240px]">
        <div className="relative h-[300px] md:h-[500px]">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1000 430"
            role="img"
            aria-label="Mapa con presencia internacional de CIT"
          >
            <defs>
              <pattern id="mapDot" width="9" height="9" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.7" fill="#c8d3e2" />
              </pattern>
              <pattern id="mapDotActive" width="9" height="9" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.9" fill="#0b7cf4" />
              </pattern>
              <filter id="pinShadow" x="-40%" y="-25%" width="180%" height="190%">
                <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#061d48" floodOpacity="0.16" />
              </filter>
            </defs>

            <g opacity="0.96">
              <path
                d="M44 224c34-38 76-57 127-55 39 1 68-34 109-27 30 6 50 29 79 31 24 2 45-9 66-1 21 8 31 31 22 52-11 26-45 24-69 30-46 12-75 49-121 57-45 8-82-17-123-26-34-8-67-3-103 10z"
                fill="url(#mapDot)"
              />
              <path
                d="M209 261c33 15 70 15 101 33 32 19 45 54 33 88-9 27-33 45-42 72-7 22 5 45-9 65-23-21-39-47-50-76-16-43-18-87-38-128-9-19-26-34-35-53 11-8 25-8 40-1z"
                fill="url(#mapDotActive)"
                opacity="0.36"
              />
              <path
                d="M470 164c41-25 88-28 133-13 38 13 73 8 112 3 68-8 139-4 201 28 22 12 41 30 50 54-36 12-74 8-111 6-41-2-78 8-119 14-53 7-101-12-153-15-38-2-75 9-113-2-26-8-46-24-58-48 15-9 36-11 58-27z"
                fill="url(#mapDot)"
              />
              <path
                d="M475 202c38-15 75-10 108 10 32 20 48 49 44 83-4 36-26 61-48 89-26-17-43-41-54-72-9-25-17-50-39-66-20-14-43-19-62-35 12-4 30-2 51-9z"
                fill="url(#mapDot)"
              />
              <path
                d="M812 296c36-14 78-10 111 11 25 16 41 42 45 72-52-7-102 5-151-9-30-9-55-26-78-48 20-7 46-16 73-26z"
                fill="url(#mapDot)"
              />
              <path
                d="M454 167c31-20 66-23 101-13-19 34-58 49-95 44-17-2-32-9-44-21 11-2 24-2 38-10z"
                fill="url(#mapDotActive)"
                opacity="0.42"
              />
              <path
                d="M190 208c55-22 112-26 170-9-31 43-89 64-140 52-28-7-52-22-73-43 13 2 27 5 43 0z"
                fill="url(#mapDotActive)"
                opacity="0.34"
              />
            </g>

            {countryPins.map((pin) => (
              <g key={pin.code} transform={`translate(${pin.x} ${pin.y})`} filter="url(#pinShadow)">
                <path
                  d="M0-35c-17 0-30 13-30 30 0 25 30 55 30 55S30 20 30-5c0-17-13-30-30-30z"
                  fill="#0b7cf4"
                />
                <circle cx="0" cy="-5" r="11" fill="#ffffff" opacity="0.95" />
                <text
                  x="0"
                  y="0"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill="#0b7cf4"
                  aria-hidden="true"
                >
                  {pin.code}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div className="mx-auto mt-8 grid max-w-[900px] gap-3 sm:grid-cols-2 md:grid-cols-3">
        {countries.map((country) => (
          <span
            key={country.code}
            className="flex min-h-[54px] items-center justify-center gap-3 rounded-[14px] border border-line bg-white px-3.5 py-2.5 font-bold text-[#172033] shadow-soft"
          >
            <FlatFlag code={country.code} />
            {country.name}
          </span>
        ))}
      </div>
    </article>
  );
}

function FlatFlag({ code }: { code: string }) {
  const baseClass =
    "relative h-5 w-8 shrink-0 overflow-hidden rounded-[3px] border border-black/10 bg-white shadow-[0_1px_2px_rgba(6,29,72,0.12)]";

  switch (code) {
    case "AR":
      return (
        <span className={baseClass} aria-hidden="true">
          <span className="absolute inset-x-0 top-0 h-1/3 bg-[#74acdf]" />
          <span className="absolute inset-x-0 top-1/3 h-1/3 bg-white" />
          <span className="absolute inset-x-0 bottom-0 h-1/3 bg-[#74acdf]" />
          <span className="absolute left-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f6b40e]" />
        </span>
      );
    case "CL":
      return (
        <span className={baseClass} aria-hidden="true">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-white" />
          <span className="absolute inset-x-0 bottom-0 h-1/2 bg-[#d52b1e]" />
          <span className="absolute left-0 top-0 h-1/2 w-[42%] bg-[#0039a6]" />
          <span className="absolute left-[18%] top-[11%] text-[7px] leading-none text-white">★</span>
        </span>
      );
    case "UY":
      return (
        <span className={baseClass} aria-hidden="true">
          <span className="absolute inset-0 bg-[linear-gradient(to_bottom,#fff_0_11%,#0038a8_11%_22%,#fff_22%_33%,#0038a8_33%_44%,#fff_44%_55%,#0038a8_55%_66%,#fff_66%_77%,#0038a8_77%_88%,#fff_88%_100%)]" />
          <span className="absolute left-0 top-0 h-[55%] w-[38%] bg-white" />
          <span className="absolute left-[11%] top-[16%] size-2 rounded-full bg-[#f6b40e]" />
        </span>
      );
    case "CR":
      return (
        <span className={baseClass} aria-hidden="true">
          <span className="absolute inset-0 bg-[linear-gradient(to_bottom,#002b7f_0_16%,#fff_16%_32%,#ce1126_32%_68%,#fff_68%_84%,#002b7f_84%_100%)]" />
        </span>
      );
    case "PA":
      return (
        <span className={baseClass} aria-hidden="true">
          <span className="absolute left-0 top-0 h-1/2 w-1/2 bg-white" />
          <span className="absolute right-0 top-0 h-1/2 w-1/2 bg-[#d21034]" />
          <span className="absolute bottom-0 left-0 h-1/2 w-1/2 bg-[#005293]" />
          <span className="absolute bottom-0 right-0 h-1/2 w-1/2 bg-white" />
          <span className="absolute left-[16%] top-[12%] text-[7px] leading-none text-[#005293]">★</span>
          <span className="absolute bottom-[9%] right-[14%] text-[7px] leading-none text-[#d21034]">★</span>
        </span>
      );
    case "CO":
      return (
        <span className={baseClass} aria-hidden="true">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-[#fcd116]" />
          <span className="absolute inset-x-0 top-1/2 h-1/4 bg-[#003893]" />
          <span className="absolute inset-x-0 bottom-0 h-1/4 bg-[#ce1126]" />
        </span>
      );
    case "PR":
      return (
        <span className={baseClass} aria-hidden="true">
          <span className="absolute inset-0 bg-[linear-gradient(to_bottom,#ed0000_0_20%,#fff_20%_40%,#ed0000_40%_60%,#fff_60%_80%,#ed0000_80%_100%)]" />
          <span className="absolute left-0 top-0 h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-[#0050a4]" />
          <span className="absolute left-[10%] top-[31%] text-[7px] leading-none text-white">★</span>
        </span>
      );
    case "ES":
      return (
        <span className={baseClass} aria-hidden="true">
          <span className="absolute inset-0 bg-[linear-gradient(to_bottom,#aa151b_0_25%,#f1bf00_25%_75%,#aa151b_75%_100%)]" />
        </span>
      );
    case "AD":
      return (
        <span className={baseClass} aria-hidden="true">
          <span className="absolute left-0 top-0 h-full w-1/3 bg-[#10069f]" />
          <span className="absolute left-1/3 top-0 h-full w-1/3 bg-[#fedd00]" />
          <span className="absolute right-0 top-0 h-full w-1/3 bg-[#d50032]" />
        </span>
      );
    default:
      return (
        <span
          className="grid h-5 w-8 shrink-0 place-items-center rounded-[3px] bg-[#eaf4ff] text-[10px] font-black text-brand"
          aria-hidden="true"
        >
          {code}
        </span>
      );
  }
}
