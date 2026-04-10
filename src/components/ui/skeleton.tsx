import { cn } from "@/lib/utils";

/**
 * Basic Skeleton component with a pulse animation.
 */
function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-surface-container-highest/50",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };
