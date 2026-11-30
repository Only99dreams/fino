import { Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

type GovSealProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
  subdued?: boolean;
};

const sizeClasses: Record<NonNullable<GovSealProps["size"]>, string> = {
  sm: "h-9 w-9",
  md: "h-11 w-11",
  lg: "h-24 w-24 md:h-32 md:w-32",
};

const GovSeal = ({ size = "md", className, subdued = false }: GovSealProps) => {
  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/5 text-primary",
        sizeClasses[size],
        subdued && "opacity-30",
        className,
      )}
      aria-hidden="true"
    >
      <span className="absolute inset-[3px] rounded-full border border-dashed border-primary/25" />
      <span className="absolute inset-[7px] rounded-full border border-primary/20" />

      {size === "lg" ? (
        <span className="relative flex flex-col items-center">
          <Landmark className="mb-1 h-7 w-7 md:h-9 md:w-9" strokeWidth={1.25} />
          <span className="font-mono text-[8px] tracking-[0.28em] text-primary/80 md:text-[9px]">
            FAI
          </span>
        </span>
      ) : (
        <Landmark className="h-4 w-4 md:h-5 md:w-5" strokeWidth={1.5} />
      )}
    </div>
  );
};

export default GovSeal;
