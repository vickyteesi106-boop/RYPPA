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
      aria-label="RYPPA — home"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-7 w-7 shrink-0"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M4 3h5.2A4.3 4.3 0 0 1 9.2 11.6H6.4V21H4V3Zm2.4 2.2v4.2h2.8a2.1 2.1 0 1 0 0-4.2H6.4Zm4.6 2.2h5.2A4.3 4.3 0 0 1 16.2 16H13.4V21H11V7.4Zm2.4 2.2v4.2h2.8a2.1 2.1 0 1 0 0-4.2h-2.8Z"
          clipRule="evenodd"
        />
      </svg>
      <span className="text-[1.15rem] font-semibold tracking-[-0.055em]">
        RYPPA
      </span>
    </Link>
  );
}
