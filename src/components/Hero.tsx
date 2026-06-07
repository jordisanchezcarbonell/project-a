import { Building2, Link2, MessageCircle, QrCode } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { demoProperty } from "@/lib/propertyKnowledge";

const qrCells = new Set([
  0, 1, 2, 3, 4, 6, 8, 9, 12, 15, 17, 18, 21, 24, 25, 27, 28, 29, 30, 32, 35,
  36, 39, 41, 44, 45, 47, 49, 50, 53, 54, 56, 58, 60, 63, 64, 66, 67, 69, 72,
  73, 74, 75, 76, 78, 80,
]);

export function Hero() {
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-8 md:px-8 lg:grid-cols-[1fr_340px] lg:py-12">
        <div className="flex min-w-0 flex-col justify-between gap-10">
          <div>
            <p className="font-mono text-xs font-semibold uppercase text-terracotta">
              Guía privada para apartamentos turísticos
            </p>
            <h1 className="mt-4 max-w-4xl font-semibold text-5xl font-semibold leading-[0.95] text-ink md:text-7xl">
              StayGuide IA
            </h1>
            <p className="mt-5 max-w-3xl font-semibold text-3xl leading-tight text-ink md:text-5xl">
              La guía privada de tu apartamento turístico.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted md:text-lg">
              Tus huéspedes preguntan por WhatsApp o enlace privado y reciben
              información clara del alojamiento: llegada, WiFi, parking, normas,
              zona e incidencias.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                className="inline-flex min-h-11 items-center justify-center border border-terracotta bg-terracotta px-4 text-sm font-bold text-paper transition hover:bg-clay hover:text-ink"
                href="/propietario#configuracion"
              >
                Crear mi guía
              </a>
              <a
                className="inline-flex min-h-11 items-center justify-center border border-line bg-bone px-4 text-sm font-bold text-ink transition hover:bg-clay"
                href="#chat"
              >
                Ver demo
              </a>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <HeroFact
              icon={<Building2 aria-hidden="true" size={18} />}
              label="Demo activa"
              value={demoProperty.name}
            />
            <HeroFact
              icon={<Link2 aria-hidden="true" size={18} />}
              label="Acceso"
              value="WhatsApp o enlace privado"
            />
            <HeroFact
              icon={<MessageCircle aria-hidden="true" size={18} />}
              label="Personalización"
              value="Una ficha por alojamiento"
            />
          </div>
        </div>

        <aside className="border border-line bg-bone p-5" aria-label="QR simulado">
          <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase text-muted">
                Enlace huésped
              </p>
              <p className="mt-1 text-sm font-bold text-ink">
                stayguide.ia/g/mar-azul
              </p>
            </div>
            <QrCode aria-hidden="true" className="text-terracotta" size={24} />
          </div>
          <div className="mx-auto mt-6 grid aspect-square w-full max-w-[230px] grid-cols-9 gap-1 border border-line bg-paper p-3">
            {Array.from({ length: 81 }, (_, index) => (
              <span
                aria-hidden="true"
                className={qrCells.has(index) ? "bg-ink" : "bg-transparent"}
                key={index}
              />
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-muted">
            El huésped escanea el QR o abre el enlace mágico y obtiene
            respuestas específicas de este alojamiento.
          </p>
          <figure className="mt-5 overflow-hidden border border-line">
            <Image
              alt="Fotos de ejemplo del parking, caja de llaves y termo del apartamento"
              className="h-full w-full object-cover"
              height={941}
              priority
              src="/assets/marina-demo-photos.png"
              width={1672}
            />
          </figure>
        </aside>
      </div>
    </header>
  );
}

function HeroFact({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="border border-line bg-bone p-4">
      <div className="flex items-center gap-2 text-terracotta">{icon}</div>
      <p className="mt-3 font-mono text-[11px] font-semibold uppercase text-muted">
        {label}
      </p>
      <p className="mt-1 text-sm font-bold leading-5 text-ink">{value}</p>
    </div>
  );
}
