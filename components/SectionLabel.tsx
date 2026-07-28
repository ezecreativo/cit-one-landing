import type { ReactNode } from "react";

type SectionLabelProps = {
  children: ReactNode;
  light?: boolean;
};

export function SectionLabel({ children, light = false }: SectionLabelProps) {
  return (
    <div
      className={`inline-flex min-h-11 w-fit items-center rounded-full border px-[18px] py-3 text-[15px] font-black shadow-soft md:text-base ${
        light
          ? "border-white bg-white text-[#10203d] shadow-none"
          : "border-line bg-white text-[#111827]"
      }`}
    >
      <i className="mr-2 text-xl not-italic leading-none" aria-hidden="true">
        ↗
      </i>
      {children}
    </div>
  );
}
