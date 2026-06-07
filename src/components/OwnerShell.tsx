"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";
import {
  LayoutDashboard,
  Settings2,
  TriangleAlert,
  HelpCircle,
  MessageCircle,
  Menu,
  X,
  Waves,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Panel", icon: LayoutDashboard },
  { href: "/configuracion", label: "Configuración", icon: Settings2 },
  { href: "/incidencias", label: "Incidencias", icon: TriangleAlert, badge: 2 },
  { href: "/preguntas", label: "Preguntas no resueltas", icon: HelpCircle, badge: 3 },
  { href: "/chat", label: "Chat del huésped", icon: MessageCircle },
];

export function OwnerShell({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const SidebarContent = (
    <nav className="flex flex-1 flex-col gap-1 px-3" aria-label="Navegación principal">
      {navItems.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center justify-between gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition ${
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted hover:bg-surface-2 hover:text-foreground"
            }`}
          >
            <span className="flex items-center gap-3">
              <Icon aria-hidden="true" size={18} />
              {item.label}
            </span>
            {item.badge ? (
              <span
                className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold ${
                  active ? "bg-primary-foreground/20 text-primary-foreground" : "bg-coral/15 text-coral"
                }`}
              >
                {item.badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-surface py-6 lg:flex">
        <Link href="/" className="mb-8 flex items-center gap-2 px-6 font-display text-lg font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Waves aria-hidden="true" size={18} />
          </span>
          StayGuide IA
        </Link>
        {SidebarContent}
        <div className="mt-4 px-3">
          <div className="rounded-lg border border-border bg-surface-2 p-4">
            <p className="text-sm font-semibold text-foreground">Apartamento Mar Azul</p>
            <p className="mt-1 text-xs text-muted">Castelldefels · Plan Pro</p>
          </div>
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/30"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="absolute left-0 top-0 flex h-full w-64 flex-col border-r border-border bg-surface py-6">
            <div className="mb-8 flex items-center justify-between px-6">
              <span className="flex items-center gap-2 font-display text-lg font-bold">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Waves aria-hidden="true" size={18} />
                </span>
                StayGuide
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-md p-1 text-muted hover:bg-surface-2"
                aria-label="Cerrar menú"
              >
                <X size={20} />
              </button>
            </div>
            {SidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex flex-col gap-4 border-b border-border bg-background/90 px-5 py-4 backdrop-blur md:px-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="mt-0.5 rounded-md border border-border bg-surface p-2 text-muted lg:hidden"
                aria-label="Abrir menú"
              >
                <Menu size={18} />
              </button>
              <div>
                <h1 className="font-display text-2xl font-bold leading-tight text-foreground md:text-3xl">
                  {title}
                </h1>
                {description ? (
                  <p className="mt-1 text-sm text-muted">{description}</p>
                ) : null}
              </div>
            </div>
            {actions ? <div className="hidden shrink-0 sm:block">{actions}</div> : null}
          </div>
          {actions ? <div className="sm:hidden">{actions}</div> : null}
        </header>
        <main className="flex-1 px-5 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
