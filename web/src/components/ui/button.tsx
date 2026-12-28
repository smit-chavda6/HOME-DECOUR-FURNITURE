import { cn } from "@/lib/utils";

const base =
  "relative inline-flex items-center justify-center gap-2 rounded font-semibold whitespace-nowrap transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:size-4 [&_svg]:shrink-0";

const variants = {
  /** Solid indigo: the one main action in a view. */
  primary: "bg-accent text-accent-ink hover:bg-accent-hover",
  /** Indigo outline for the second action beside a primary one. */
  outline: "border-[1.5px] border-accent text-accent hover:bg-accent/[0.07]",
  ghost: "text-ink hover:bg-ink/[0.07]",
  /** Cotton on indigo panels or dark imagery. */
  inverse: "bg-on-indigo text-indigo hover:bg-on-indigo/90",
} as const;

const sizes = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-[3.25rem] px-7 text-base",
  icon: "size-11",
} as const;

type ButtonStyle = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

/**
 * Class names for a button. Use directly on a <Link> when the "button" is
 * really navigation: <Link className={buttonStyles({ variant: "outline" })}>
 */
export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyle = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = React.ComponentProps<"button"> & ButtonStyle;

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}
