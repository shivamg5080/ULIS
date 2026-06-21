import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
  {
    variants: {
      variant: {
        default: "border-card-border bg-black/[0.04] text-muted",
        primary: "border-primary/20 bg-primary/10 text-primary",
        accent: "border-accent/30 bg-accent/10 text-amber-600",
        success: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600",
        warning: "border-amber-500/20 bg-amber-500/10 text-amber-600",
        danger: "border-rose-500/20 bg-rose-500/10 text-rose-600",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
