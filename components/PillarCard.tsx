type PillarCardProps = {
  number: string;
  title: string;
  text: string;
  art: string;
};

export function PillarCard({ number, title, text, art }: PillarCardProps) {
  return (
    <article className="rounded-[28px] border border-line bg-white p-7 shadow-soft" data-reveal>
      <Illustration type={art} />
      <span className="mb-7 grid size-[54px] place-items-center rounded-2xl bg-[#eaf4ff] text-[21px] font-black text-brand">
        {number}
      </span>
      <h3 className="text-[28px] font-black leading-[1.15] text-ink">{title}</h3>
      <p className="mt-6 text-lg leading-[1.55] text-body">{text}</p>
    </article>
  );
}

function Illustration({ type }: { type: string }) {
  if (type === "services") {
    return (
      <div className="relative mb-7 h-[165px] overflow-hidden rounded-[20px] border border-[#d4deeb] bg-[#eaf4ff]">
        <span className="absolute bottom-[-40px] right-6 size-[150px] rounded-full bg-cyan/25" />
        <span className="absolute left-[20%] top-8 h-[34px] w-[62%] rounded-full bg-white shadow-soft before:absolute before:left-7 before:top-3.5 before:h-[5px] before:w-[42%] before:rounded-full before:bg-brand before:shadow-[16px_0_0_#b8cfe8]" />
        <span className="absolute left-[27%] top-[72px] h-[34px] w-[62%] rounded-full bg-white shadow-soft before:absolute before:left-7 before:top-3.5 before:h-[5px] before:w-[42%] before:rounded-full before:bg-brand before:shadow-[16px_0_0_#b8cfe8]" />
        <span className="absolute left-[34%] top-[110px] h-[34px] w-[62%] rounded-full bg-ink shadow-soft before:absolute before:left-7 before:top-3.5 before:h-[5px] before:w-[42%] before:rounded-full before:bg-cyan before:shadow-[16px_0_0_rgba(255,255,255,0.45)]" />
      </div>
    );
  }

  if (type === "security") {
    return (
      <div className="relative mb-7 h-[165px] overflow-hidden rounded-[20px] border border-[#d4deeb] bg-[#eaf4ff]">
        <span className="absolute inset-x-[30%] top-[18px] h-[128px] rounded-full border-2 border-[#b7cfe7]" />
        <span className="absolute inset-x-[36%] top-[38px] h-[88px] rounded-full border-2 border-[#b7cfe7]" />
        <span className="absolute left-[18%] right-[15%] top-[94px] h-[3px] bg-[#b7cfe7]" />
        <span className="absolute left-1/2 top-[45px] grid size-[74px] -translate-x-1/2 place-items-center rounded-full bg-brand">
          <span className="h-9 w-8 rounded-[50%_50%_45%_45%] bg-white [clip-path:polygon(50%_0,90%_18%,78%_86%,50%_100%,22%_86%,10%_18%)]" />
        </span>
        <Dot className="left-[20%] top-[74px] bg-mint" />
        <Dot className="right-[20%] top-[74px] bg-cyan" />
        <Dot className="bottom-6 right-[8%] bg-brand" />
      </div>
    );
  }

  return (
    <div className="relative mb-7 h-[165px] overflow-hidden rounded-[20px] border border-[#d4deeb] bg-[#eaf4ff]">
      <span className="absolute bottom-[-40px] right-6 size-[150px] rounded-full bg-cyan/25" />
      <span className="absolute left-[43%] top-8 h-[46px] w-[150px] rounded-full bg-ink after:absolute after:left-[38px] after:top-[18px] after:h-1.5 after:w-20 after:rounded-full after:bg-cyan" />
      <span className="absolute left-[18%] right-[15%] top-[94px] h-[3px] bg-[#b7cfe7]" />
      <Dot className="left-[18%] top-20 bg-brand" />
      <Dot className="left-[45%] top-20 bg-[#704cf7]" />
      <Dot className="right-[18%] top-20 bg-mint" />
    </div>
  );
}

function Dot({ className }: { className: string }) {
  return (
    <span
      className={`absolute z-10 size-6 rounded-full border-[5px] border-white ${className}`}
    />
  );
}
