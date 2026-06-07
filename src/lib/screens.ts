import {
  AlertTriangle,
  HelpCircle,
  LayoutDashboard,
  Settings2,
} from "lucide-react";

export const propertyName = "Apartamento Mar Azul";
export const propertyLocation = "Castelldefels";
export const fullPropertyName = `${propertyName} — ${propertyLocation}`;
export const privateLink = "stayguide.ia/g/mar-azul";

export const ownerScreens = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Configuración", href: "/configurar", icon: Settings2 },
  { label: "Incidencias", href: "/incidencias", icon: AlertTriangle },
  { label: "Preguntas", href: "/preguntas", icon: HelpCircle },
];

export type DemoScreen = { label: string; href: string };

export const guestDemoScreens: DemoScreen[] = [
  { label: "Landing", href: "/" },
  { label: "Chat huésped", href: "/chat" },
];

export const adminDemoScreens: DemoScreen[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Configuración", href: "/configurar" },
  { label: "Incidencias", href: "/incidencias" },
  { label: "Preguntas", href: "/preguntas" },
];

export const demoScreens: DemoScreen[] = [
  ...guestDemoScreens,
  ...adminDemoScreens,
];
