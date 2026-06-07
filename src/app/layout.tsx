import type { Metadata } from "next";
import { ClientThemeProvider } from "@/components/ClientThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "StayGuide IA | Demo Brisa Mediterránea",
  description:
    "Demo funcional de un asistente privado para alojamientos turísticos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <ClientThemeProvider>{children}</ClientThemeProvider>
      </body>
    </html>
  );
}
