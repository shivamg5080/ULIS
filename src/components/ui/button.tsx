import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-b from-amber-500 to-amber-600 text-white shadow-[0_6px_20px_-6px_rgba(217,119,6,0.55)] hover:shadow-[0_10px_28px_-8px_rgba(217,119,6,0.6)] hover:brightness-[1.03] hover:-translate-y-0.5",
        secondary:
          "border border-card-border bg-white text-foreground shadow-[0_1px_2px_rgba(28,25,23,0.05)] hover:bg-black/[0.03] hover:-translate-y-0.5",
        ghost: "text-muted hover:text-foreground hover:bg-black/[0.05]",
        accent:
          "bg-amber-500 text-white font-semibold shadow-[0_6px_18px_-6px_rgba(245,158,11,0.6)] hover:bg-amber-600 hover:-translate-y-0.5",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
