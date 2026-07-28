import type { ReactNode } from "react";
import { SectionLabel } from "./SectionLabel";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  children?: ReactNode;
  wide?: boolean;
  hideKicker?: boolean;
};

export function SectionHeading({
  kicker,
  title,
  children,
  wide = false,
  hideKicker = false
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 md:mb-14 ${wide ? "max-w-[980px]" : "max-w-[840px]"}`} data-reveal>
      {hideKicker ? null : <SectionLabel>{kicker}</SectionLabel>}
      <h2
        className={`text-[clamp(2.375rem,8vw,4.75rem)] font-black leading-[1.03] tracking-normal text-ink md:text-[clamp(2.75rem,5.2vw,4.75rem)] ${
          hideKicker ? "" : "mt-7"
        }`}
      >
        {title}
      </h2>
      {children ? (
        <div className="mt-5 text-[19px] leading-[1.6] text-body md:text-xl md:leading-[1.65]">
          {children}
        </div>
      ) : null}
    </div>
  );
}
