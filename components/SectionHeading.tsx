/**
 * Editorial section heading — eyebrow + display title.
 * Used at the top of every major section for visual rhythm.
 */
export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  align?: "left" | "center";
  children?: React.ReactNode;
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-3xl"}>
      {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
      <h2 className="font-display text-display-md text-ivory">{title}</h2>
      {children && <div className="mt-5 font-serif text-lg text-parchment leading-relaxed">{children}</div>}
    </div>
  );
}
