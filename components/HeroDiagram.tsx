import Image from "next/image";

export function HeroDiagram() {
  return (
    <div className="relative mx-auto w-full max-w-[720px] lg:max-w-none" data-reveal="right">
      <div className="absolute -inset-6 rounded-[42px] bg-[radial-gradient(circle_at_68%_22%,rgba(79,208,230,0.26),transparent_34%),radial-gradient(circle_at_20%_78%,rgba(11,124,244,0.18),transparent_32%)] blur-2xl" />
      <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white/72 p-2 shadow-[0_30px_70px_rgba(6,29,72,0.18)] backdrop-blur-2xl md:rounded-[38px] md:p-3">
        <div className="relative aspect-[1938/1380] overflow-hidden rounded-[22px] bg-[#edf3fb] md:rounded-[30px]">
          <Image
            src="/hero-dashboard.png"
            alt="Dashboard digital de gestión"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
