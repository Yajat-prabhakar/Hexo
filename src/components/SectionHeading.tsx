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
        className={`mt-3 font-heading text-3xl font-semibold leading-[1.16] tracking-[-0.015em] sm:text-[36px] ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p
          className={`mt-3.5 text-[15.5px] leading-[1.7] sm:text-[17px] ${
            dark ? "text-[#d4e6ee]" : "text-[#3f5567]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
