import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  children?: ReactNode;
}

/** Consistent, modern page header used across inner pages. */
const PageHero = ({ eyebrow, title, description, image, children }: PageHeroProps) => {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-sky">
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-15 dark:opacity-10"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/70 via-background/85 to-background" />
        </>
      )}
      {/* Decorative glows */}
      <div className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 -z-10 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />

      <div className="container mx-auto px-4 max-w-7xl py-16 md:py-24 text-center">
        {eyebrow && (
          <span className="eyebrow mb-5">
            <span className="h-px w-6 bg-current opacity-70" />
            {eyebrow}
          </span>
        )}
        <h1 className="h1 font-display text-foreground">{title}</h1>
        {description && (
          <p className="lead mx-auto mt-5 max-w-3xl text-base md:text-xl">{description}</p>
        )}
        <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-sunset" />
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
};

export default PageHero;
