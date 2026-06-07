import type { ReactNode } from "react";

export type StatProps = {
  label: string;
  value: ReactNode;
  delta?: ReactNode;
  className?: string;
};

export function Stat({ label, value, delta, className }: StatProps) {
  const cls = [
    "rounded-lg border border-neutral-200 bg-white p-5",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cls}>
      <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
        {label}
      </p>
      <p className="mt-2 text-3xl font-semibold tabular-nums text-neutral-900">
        {value}
      </p>
      {delta ? (
        <p className="mt-1 text-xs text-neutral-500">{delta}</p>
      ) : null}
    </div>
  );
}
