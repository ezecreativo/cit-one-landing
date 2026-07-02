const moduleCards = [
  { title: "RPA", text: "Automatización", className: "left-3 top-20 md:left-0 md:top-6" },
  { title: "IA", text: "Inteligencia", className: "right-3 top-20 md:right-0 md:top-4" },
  { title: "CLOUD", text: "Infraestructura", className: "bottom-7 left-2 md:bottom-0 md:left-0" },
  { title: "SECURITY", text: "Protección", className: "bottom-7 right-2 md:bottom-0 md:right-0" }
];

export function HeroDiagram() {
  return (
    <div className="relative min-h-[610px] overflow-hidden rounded-[30px] bg-[radial-gradient(circle_at_52%_52%,rgba(255,255,255,0.24)_0_28%,transparent_29%),linear-gradient(135deg,#061d48_0%,#0b62d9_55%,#55d6e4_100%)] shadow-[0_32px_70px_rgba(6,29,72,0.26)] md:min-h-[590px] md:rounded-[44px]">
      <span className="absolute left-7 top-7 z-10 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-lg font-black text-ink md:left-9 md:top-9 md:text-base">
        <span className="size-3 rounded-full bg-mint" />
        Cit ONE · Live
      </span>

      <div className="absolute inset-x-5 bottom-7 top-24 md:inset-x-[54px] md:bottom-[54px] md:top-[92px]">
        <span className="absolute left-[14%] top-1/2 h-0.5 w-[72%] bg-white/25 md:left-[18%] md:w-[64%]" />
        <span className="absolute left-1/2 top-[13%] h-[74%] w-0.5 bg-white/25 md:top-[16%] md:h-[68%]" />
        <span className="absolute left-1/2 top-1/2 size-[70vw] max-h-[420px] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/15 md:size-[480px]" />

        {moduleCards.map((card) => (
          <div
            key={card.title}
            className={`absolute z-10 rounded-[22px] bg-white/90 p-4 shadow-[0_12px_35px_rgba(6,29,72,0.12)] md:rounded-[18px] md:px-6 md:py-5 ${card.className}`}
          >
            <strong className="block text-xl font-black text-ink md:text-[22px]">{card.title}</strong>
            <small className="mt-2 block text-[13px] font-bold text-body md:text-sm">{card.text}</small>
          </div>
        ))}

        <div className="absolute left-1/2 top-[47%] z-10 min-w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-[26px] bg-white px-9 py-7 shadow-[0_12px_35px_rgba(6,29,72,0.12)] md:top-[42%] md:min-w-[210px] md:rounded-[18px]">
          <strong className="block text-[34px] font-black leading-none text-ink md:text-3xl">
            Cit ONE
          </strong>
          <small className="mt-3 block text-lg font-bold text-body md:text-sm">
            Plataforma integrada
          </small>
        </div>

        <div className="absolute bottom-[15%] right-2 z-10 min-w-[220px] rounded-[26px] bg-white px-8 py-5 shadow-[0_12px_35px_rgba(6,29,72,0.12)] md:bottom-[26%] md:right-0 md:min-w-[245px] md:rounded-[18px] md:px-6">
          <strong className="block text-[44px] font-black leading-none text-brand md:text-[42px]">
            +500
          </strong>
          <small className="mt-2 block text-base font-bold text-body md:text-sm">
            Procesos automatizados
          </small>
        </div>
      </div>
    </div>
  );
}
