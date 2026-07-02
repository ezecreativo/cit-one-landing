import Link from "next/link";

type BrandProps = {
  href?: string;
};

export function Brand({ href = "#inicio" }: BrandProps) {
  return (
    <Link href={href} className="inline-flex min-w-0 items-center gap-3">
      <span className="grid size-14 shrink-0 place-items-center rounded-[18px] bg-ink text-2xl font-black text-white md:size-[52px] md:rounded-[14px]">
        C
      </span>
      <span className="min-w-0">
        <strong className="block text-[28px] font-black leading-none text-ink md:text-[17px]">
          CIT
        </strong>
        <small className="mt-1 block whitespace-nowrap text-[18px] font-semibold leading-none text-body md:text-[13px]">
          Consultores en IT
        </small>
      </span>
    </Link>
  );
}
