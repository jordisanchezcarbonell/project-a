import type { HTMLAttributes, ReactNode } from "react";

function cn(...parts: Array<string | undefined | false>) {
  return parts.filter(Boolean).join(" ");
}

type DivProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, children, ...rest }: DivProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-neutral-200 bg-white",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

function CardHeader({
  className,
  children,
  title,
  action,
  ...rest
}: DivProps & { title?: ReactNode; action?: ReactNode }) {
  if (title || action) {
    return (
      <div
        className={cn(
          "flex items-center justify-between gap-3 border-b border-neutral-200 px-5 py-3.5",
          className,
        )}
        {...rest}
      >
        {title ? (
          <h2 className="text-sm font-semibold text-neutral-900">{title}</h2>
        ) : null}
        {action}
        {children}
      </div>
    );
  }
  return (
    <div
      className={cn(
        "border-b border-neutral-200 px-5 py-3.5",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

function CardBody({ className, children, ...rest }: DivProps) {
  return (
    <div className={cn("p-5", className)} {...rest}>
      {children}
    </div>
  );
}

function CardFooter({ className, children, ...rest }: DivProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-end gap-2 border-t border-neutral-200 px-5 py-3.5",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
