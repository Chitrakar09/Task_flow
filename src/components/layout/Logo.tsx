import { CheckCircle2 } from "lucide-react";
import { cn } from "../../lib/cn";

export function Logo({ hideText }: { hideText?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className={cn("text-lg font-semibold tracking-tight text-ink", hideText && "sr-only sm:not-sr-only")}>
        TaskFlow
      </span>
    </div>
  );
}
