import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function Section({
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("py-14 md:py-20", className)}>
      <div className="mx-auto w-full max-w-7xl px-4 safe-px">
        <div className="max-w-2xl">
          {eyebrow ? (
            <div
              className="font-display text-xs font-semibold tracking-[0.18em] text-muted-foreground"
              data-testid="text-section-eyebrow"
            >
              {eyebrow}
            </div>
          ) : null}
          <h2
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance md:text-4xl"
            data-testid="text-section-title"
          >
            {title}
          </h2>
          {description ? (
            <p
              className="mt-3 text-base leading-relaxed text-muted-foreground"
              data-testid="text-section-description"
            >
              {description}
            </p>
          ) : null}
        </div>
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </section>
  );
}
