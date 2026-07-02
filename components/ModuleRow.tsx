type ModuleRowProps = {
  eyebrow: string;
  title: string;
  text: string;
  items: string[];
  dark?: boolean;
};

export function ModuleRow({ eyebrow, title, text, items, dark = false }: ModuleRowProps) {
  return (
    <article
      data-reveal
      className={`grid gap-7 rounded-[28px] border p-7 shadow-soft lg:grid-cols-[minmax(0,0.8fr)_minmax(340px,1fr)] lg:gap-14 lg:rounded-[30px] lg:p-12 ${
        dark ? "border-ink bg-ink text-white" : "border-line bg-white text-ink"
      }`}
    >
      <div>
        <span className={`text-sm font-black uppercase ${dark ? "text-[#c5def7]" : "text-brand"}`}>
          {eyebrow}
        </span>
        <h3 className="mt-4 text-[34px] font-black leading-[1.15] md:text-[38px]">{title}</h3>
        <p
          className={`mt-5 text-[19px] leading-[1.6] md:text-xl md:leading-[1.65] ${
            dark ? "text-[#c5def7]" : "text-body"
          }`}
        >
          {text}
        </p>
      </div>
      <ul className="grid gap-5">
        {items.map((item) => (
          <li
            key={item}
            className={`grid grid-cols-[30px_1fr] items-start gap-3.5 text-lg font-black ${
              dark ? "text-white" : "text-[#172033]"
            }`}
          >
            <span
              className={`grid size-[30px] place-items-center rounded-full text-base font-black ${
                dark ? "bg-brand text-white" : "bg-[#eaf4ff] text-brand"
              }`}
              aria-hidden="true"
            >
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
