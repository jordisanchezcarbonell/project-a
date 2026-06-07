import { Loader2, type LucideIcon } from "lucide-react";
import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-50 disabled:cursor-not-allowed disabled:opacity-50";

const variantClass: Record<Variant, string> = {
  primary:
    "bg-neutral-900 text-white hover:bg-neutral-800 disabled:hover:bg-neutral-900",
  secondary:
    "border border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50 disabled:hover:bg-white",
  ghost: "text-neutral-700 hover:bg-neutral-100 disabled:hover:bg-transparent",
  danger: "bg-danger-500 text-white hover:bg-danger-700 disabled:hover:bg-danger-500",
};

const sizeClass: Record<Size, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-9 px-3.5 text-sm",
};

const iconSize: Record<Size, number> = { sm: 14, md: 15 };

type CommonProps = {
  variant?: Variant;
  size?: Size;
  leadingIcon?: LucideIcon;
  trailingIcon?: LucideIcon;
  loading?: boolean;
  children?: ReactNode;
  className?: string;
};

export type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    leadingIcon: LeadingIcon,
    trailingIcon: TrailingIcon,
    loading,
    children,
    className,
    type,
    disabled,
    ...rest
  },
  ref,
) {
  const cls = [base, variantClass[variant], sizeClass[size], className]
    .filter(Boolean)
    .join(" ");
  const iconPx = iconSize[size];
  return (
    <button
      ref={ref}
      type={type ?? "button"}
      className={cls}
      disabled={disabled || loading}
      aria-disabled={disabled || loading || undefined}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <Loader2 aria-hidden="true" className="animate-spin" size={iconPx} />
      ) : LeadingIcon ? (
        <LeadingIcon aria-hidden="true" size={iconPx} />
      ) : null}
      {children}
      {TrailingIcon ? <TrailingIcon aria-hidden="true" size={iconPx} /> : null}
    </button>
  );
});

export type LinkButtonProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
  function LinkButton(
    {
      variant = "primary",
      size = "md",
      leadingIcon: LeadingIcon,
      trailingIcon: TrailingIcon,
      children,
      className,
      ...rest
    },
    ref,
  ) {
    const cls = [base, variantClass[variant], sizeClass[size], className]
      .filter(Boolean)
      .join(" ");
    const iconPx = iconSize[size];
    return (
      <a ref={ref} className={cls} {...rest}>
        {LeadingIcon ? <LeadingIcon aria-hidden="true" size={iconPx} /> : null}
        {children}
        {TrailingIcon ? <TrailingIcon aria-hidden="true" size={iconPx} /> : null}
      </a>
    );
  },
);
