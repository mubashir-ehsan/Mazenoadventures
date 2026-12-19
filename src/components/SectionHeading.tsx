import Reveal from "@/components/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  inverted?: boolean;
}

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "center",
  inverted = false,
}: SectionHeadingProps) => {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <Reveal className={`max-w-3xl ${alignment} mb-12 md:mb-16`}>
      {eyebrow && (
        <span className={`eyebrow mb-4 ${inverted ? "!text-white/80" : ""}`}>
          <span className="h-px w-6 bg-current opacity-70" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`h2 font-display ${inverted ? "text-white" : "text-foreground"}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`lead mt-4 text-base md:text-lg ${
            inverted ? "!text-white/75" : ""
          }`}
        >
          {description}
        </p>
      )}
      {!inverted && (
        <div className={`mt-6 h-1 w-16 rounded-full bg-gradient-sunset ${align === "center" ? "mx-auto" : ""}`} />
      )}
    </Reveal>
  );
};

export default SectionHeading;
