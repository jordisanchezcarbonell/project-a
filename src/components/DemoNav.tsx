"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminDemoScreens, guestDemoScreens, type DemoScreen } from "@/lib/screens";

export function DemoNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación de demo"
      className="fixed bottom-4 left-1/2 z-50 w-[calc(100vw-1rem)] max-w-3xl -translate-x-1/2 rounded-lg border border-neutral-200 bg-white/95 p-1.5 shadow-sm backdrop-blur"
    >
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <Group label="Usuario" screens={guestDemoScreens} pathname={pathname} />
        <span className="h-5 w-px bg-neutral-200" aria-hidden="true" />
        <Group label="Admin" screens={adminDemoScreens} pathname={pathname} />
      </div>
    </nav>
  );
}

function Group({
  label,
  pathname,
  screens,
}: {
  label: string;
  pathname: string;
  screens: DemoScreen[];
}) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      <span className="px-1.5 text-[10px] font-semibold uppercase tracking-wide text-neutral-400">
        {label}
      </span>
      {screens.map((screen) => {
        const active = pathname === screen.href;
        return (
          <Link
            key={screen.href}
            href={screen.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              active
                ? "bg-accent-600 text-white"
                : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
            }`}
          >
            {screen.label}
          </Link>
        );
      })}
    </div>
  );
}
