import { industries } from "@/lib/content";

export function Industries() {
  return (
    <div className="mb-[72px] flex flex-wrap gap-3 md:mb-[120px]" data-reveal-group>
      {industries.map((industry) => (
        <span
          key={industry}
          data-reveal
          className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-5 py-3 text-base font-black text-[#172033] md:px-6"
        >
          <span className="mr-3 size-2 rounded-full bg-brand" />
          {industry}
        </span>
      ))}
    </div>
  );
}
