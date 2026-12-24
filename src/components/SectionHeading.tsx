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
      <p
        className={`text-xs font-bold uppercase tracking-[0.16em] ${
          dark ? "text-cyan-soft" : "text-teal-dark"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2.5 font-heading text-3xl font-bold leading-[1.15] tracking-tight sm:text-[34px] ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[17px] ${
            dark ? "text-[#d2e4ec]" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
