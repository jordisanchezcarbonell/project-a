import Link from "next/link";
import { Waves, MessageCircle } from "lucide-react";

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Waves aria-hidden="true" size={18} />
          </span>
          StayGuide IA
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
          <a href="#beneficios" className="transition hover:text-foreground">
            Beneficios
          </a>
          <a href="#como-funciona" className="transition hover:text-foreground">
            Cómo funciona
          </a>
          <a href="#ejemplos" className="transition hover:text-foreground">
            Ejemplos
          </a>
          <Link href="/dashboard" className="transition hover:text-foreground">
            Panel
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/chat"
            className="hidden rounded-full px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-surface-2 sm:inline-flex"
          >
            Ver demo
          </Link>
          <Link
            href="/configuracion"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition hover:opacity-90"
          >
            <MessageCircle aria-hidden="true" size={16} />
            Crear mi asistente
          </Link>
        </div>
      </div>
    </header>
  );
}
