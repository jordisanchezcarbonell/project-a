import Link from "next/link";
import type { ReactNode } from "react";
import { Waves } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 font-display text-xl font-bold text-foreground ${className}`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Waves aria-hidden="true" size={18} />
      </span>
      StayGuide IA
    </Link>
  );
}

export function Pill({
  children,
  tone = "aqua",
}: {
  children: ReactNode;
  tone?: "aqua" | "primary" | "coral" | "muted";
}) {
  const tones: Record<string, string> = {
    aqua: "bg-aqua/10 text-aqua",
    primary: "bg-primary/10 text-primary",
    coral: "bg-coral/15 text-coral",
    muted: "bg-surface-2 text-muted",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
