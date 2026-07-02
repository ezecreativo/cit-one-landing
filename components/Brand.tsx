import Link from "next/link";
import Image from "next/image";

type BrandProps = {
  href?: string;
};

export function Brand({ href = "#inicio" }: BrandProps) {
  return (
    <Link href={href} className="inline-flex min-w-0 items-center" aria-label="CIT Consultores en IT">
      <Image
        src="/logo.svg"
        alt="CIT Consultores en IT"
        width={190}
        height={63}
        priority
        className="h-[52px] w-auto max-w-[168px] md:h-[56px] md:max-w-[190px]"
      />
    </Link>
  );
}
