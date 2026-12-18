import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  titleClassName,
  id,
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  titleClassName?: string;
  id?: string;
  light?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <p className={cn("eyebrow mb-5", light && "eyebrow-light")}>{eyebrow}</p>
      ) : null}
      <h2
        id={id}
        className={cn(
          "section-title",
          light && "text-on-panel",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "subtitle mt-5 max-w-2xl text-ink-muted",
            light && "text-on-panel-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
