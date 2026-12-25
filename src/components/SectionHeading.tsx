interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  description?: string;
  dark?: boolean;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  dark = false,
  align = "left",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "mx-auto text-center" : "";

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      <div
        className={`flex items-center gap-2.5 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-[2px] w-6 rounded-full ${
            dark ? "bg-cyan-soft" : "bg-teal"
          }`}
        />
        <p
          className={`text-xs font-bold uppercase tracking-[0.16em] ${
            dark ? "text-cyan-soft" : "text-teal-dark"
          }`}
        >
          {eyebrow}
        </p>
      </div>
      <h2
        className={`mt-2.5 font-heading text-[25px] font-semibold leading-[1.18] tracking-[-0.015em] sm:mt-3 sm:text-[36px] ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p
          className={`mt-3 text-[14.5px] leading-[1.68] sm:mt-3.5 sm:text-[17px] sm:leading-[1.7] ${
            dark ? "text-[#d4e6ee]" : "text-[#3f5567]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
