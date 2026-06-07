import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      className="inline-flex items-center gap-2 text-neutral-900 transition-colors hover:text-neutral-700"
      href="/"
      aria-label="StayGuide IA — Inicio"
    >
      <MessageCircle aria-hidden="true" size={compact ? 16 : 18} />
      <span className={`font-semibold ${compact ? "text-sm" : "text-[15px]"}`}>
        StayGuide IA
      </span>
    </Link>
  );
}
