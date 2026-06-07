"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell } from "lucide-react";
import type { ReactNode } from "react";
import { ownerScreens } from "@/lib/screens";
import { Logo } from "./Logo";

export function AppShell({
  actions,
  children,
  subtitle,
  title,
}: {
  actions?: ReactNode;
  children: ReactNode;
  subtitle?: string;
  title: string;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-neutral-50 pb-28 text-neutral-900">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 border-r border-neutral-200 bg-white lg:flex lg:flex-col">
        <div className="px-5 py-5">
          <Logo />
        </div>
        <nav className="flex-1 space-y-0.5 px-3">
          {ownerScreens.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-accent-50 text-accent-700"
                    : "text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className={active ? "text-accent-600" : "text-neutral-500"}
                  size={16}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white">
          <div className="flex h-14 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <div className="lg:hidden">
              <Logo compact />
            </div>
            <div className="flex-1" />
            <button
              aria-label="Notificaciones"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-neutral-600 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40"
              type="button"
            >
              <Bell aria-hidden="true" size={16} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-danger-500" />
            </button>
          </div>
          <div className="px-4 pb-5 pt-3 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 text-balance">
                  {title}
                </h1>
                {subtitle ? (
                  <p className="mt-1 max-w-2xl text-sm leading-6 text-neutral-500">
                    {subtitle}
                  </p>
                ) : null}
              </div>
              {actions ? (
                <div className="flex flex-wrap gap-2">{actions}</div>
              ) : null}
            </div>
            <nav className="mt-4 flex gap-1 overflow-x-auto lg:hidden">
              {ownerScreens.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-accent-50 text-accent-700"
                        : "bg-neutral-100 text-neutral-700"
                    }`}
                  >
                    <Icon aria-hidden="true" size={14} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </header>
        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
