import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandMark({
  light = false,
  href = "/",
  className,
}: {
  light?: boolean;
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 text-ink",
        light && "text-on-panel",
        className,
      )}
      aria-label="RYPA — home"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 28 28"
        className="h-7 w-7 shrink-0"
        fill="none"
      >
        <rect
          x="1"
          y="1"
          width="26"
          height="26"
          stroke="currentColor"
          strokeWidth="1.4"
          opacity="0.55"
        />
        <path
          d="M7 19V9M12 19V12M17 19V7M22 19V14"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="square"
        />
        <path d="M5 22H23" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
      </svg>
      <span className="text-[1.15rem] font-semibold tracking-[-0.055em]">
        RYPA
      </span>
    </Link>
  );
}
