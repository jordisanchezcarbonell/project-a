"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Filter,
  Flame,
  HelpCircle,
  KeyRound,
  MessageSquare,
  Phone,
  Wifi,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { DemoNav } from "@/components/DemoNav";

type Priority = "alta" | "media" | "baja";
type Status = "pendiente" | "revision" | "resuelta";

const incidents = [
  {
    id: "INC-024",
    icon: Flame,
    type: "Agua caliente no funciona",
    property: "Apartamento Mar Azul — Castelldefels",
    guest: "Laura García",
    date: "Hoy, 16:38",
    status: "pendiente" as Status,
    priority: "alta" as Priority,
    lastMessage: "El huésped indica que no sale agua caliente.",
    action: "Revisar interruptor del termo o contactar con técnico.",
  },
  {
    id: "INC-023",
    icon: KeyRound,
    type: "Problema con check-in",
    property: "Apartamento Mar Azul — Castelldefels",
    guest: "Marc Soler",
    date: "Hoy, 14:12",
    status: "revision" as Status,
    priority: "media" as Priority,
    lastMessage: "El huésped no encuentra la caja de llaves.",
    action: "Llamar al huésped para guiarle al portal correcto.",
  },
  {
    id: "INC-022",
    icon: HelpCircle,
    type: "Pregunta no resuelta sobre parking privado",
    property: "Apartamento Mar Azul — Castelldefels",
    guest: "Eva Fons",
    date: "Ayer, 21:05",
    status: "pendiente" as Status,
    priority: "baja" as Priority,
    lastMessage: "¿Hay opción de parking privado bajo el edificio?",
    action: "Añadir respuesta a la ficha del alojamiento.",
  },
  {
    id: "INC-021",
    icon: Wifi,
    type: "WiFi caído en el salón",
    property: "Brisa Cala — Sitges",
    guest: "Andrés Ros",
    date: "Ayer, 18:44",
    status: "resuelta" as Status,
    priority: "media" as Priority,
    lastMessage: "Reseteo del router solucionó el problema.",
    action: "Sin acción pendiente.",
  },
];

const filters = [
  { id: "todas", label: "Todas" },
  { id: "pendiente", label: "Pendientes" },
  { id: "revision", label: "En revisión" },
  { id: "resuelta", label: "Resueltas" },
];

export default function IncidentsPage() {
  const [active, setActive] = useState("todas");
  const [selectedId, setSelectedId] = useState("INC-024");
  const visible =
    active === "todas"
      ? incidents
      : incidents.filter((incident) => incident.status === active);
  const selected =
    incidents.find((incident) => incident.id === selectedId) ?? incidents[0];
  const SelectedIcon = selected.icon;
  const handleFilterChange = (filterId: string) => {
    setActive(filterId);
    const nextIncident =
      filterId === "todas"
        ? incidents[0]
        : incidents.find((incident) => incident.status === filterId);

    if (nextIncident) {
      setSelectedId(nextIncident.id);
    }
  };

  return (
    <>
      <AppShell
        title="Incidencias"
        subtitle="Revisa problemas importantes antes de que se conviertan en una mala reseña."
        actions={
          <button
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-bold text-neutral-800 hover:border-accent-300"
            type="button"
          >
            <Filter aria-hidden="true" size={16} />
            Filtrar
          </button>
        }
      >
        <section className="mb-5 grid gap-4 sm:grid-cols-3">
          <Summary icon={AlertTriangle} label="Pendientes" value="2" tone="coral" />
          <Summary icon={Clock} label="En revisión" value="1" tone="sea" />
          <Summary icon={CheckCircle2} label="Resueltas este mes" value="12" tone="aqua" />
        </section>

        <section className="overflow-hidden rounded-lg border border-neutral-100 bg-white shadow-xs">
          <div className="flex gap-2 overflow-x-auto border-b border-neutral-100 bg-neutral-50 p-3">
            {filters.map((filter) => (
              <button
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold ${
                  active === filter.id
                    ? "bg-accent-600 text-white"
                    : "border border-neutral-200 bg-white text-neutral-700"
                }`}
                key={filter.id}
                onClick={() => handleFilterChange(filter.id)}
                type="button"
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-[minmax(0,1fr)_380px]">
            <div className="divide-y divide-neutral-100">
              {visible.map((incident) => {
                const Icon = incident.icon;
                return (
                  <button
                    className={`grid w-full gap-3 p-4 text-left transition hover:bg-neutral-50 lg:grid-cols-[minmax(0,1fr)_160px_150px] lg:items-center ${
                      selectedId === incident.id ? "bg-accent-50" : ""
                    }`}
                    key={incident.id}
                    onClick={() => setSelectedId(incident.id)}
                    type="button"
                  >
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500">
                        <Icon aria-hidden="true" size={20} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-neutral-400">{incident.id}</p>
                        <p className="truncate font-bold text-neutral-900">
                          {incident.type}
                        </p>
                        <p className="truncate text-sm text-neutral-500">
                          {incident.property}
                        </p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-neutral-700">
                        {incident.guest}
                      </p>
                      <p className="text-xs text-neutral-500">{incident.date}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 lg:justify-end">
                      <PriorityPill priority={incident.priority} />
                      <StatusPill status={incident.status} />
                    </div>
                  </button>
                );
              })}
            </div>

            <aside className="border-t border-neutral-100 bg-neutral-50 p-5 lg:border-l lg:border-t-0">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-red-50 text-red-500">
                  <SelectedIcon aria-hidden="true" size={20} />
                </span>
                <div>
                  <p className="text-xs font-bold text-neutral-500">{selected.id}</p>
                  <h2 className="font-semibold text-2xl font-semibold text-neutral-900">
                    {selected.type}
                  </h2>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <PriorityPill priority={selected.priority} />
                <StatusPill status={selected.status} />
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <Detail label="Alojamiento" value={selected.property} />
                <Detail label="Huésped" value={selected.guest} />
                <Detail label="Fecha" value={selected.date} />
              </dl>
              <div className="mt-5 rounded-lg border border-neutral-100 bg-white p-4">
                <p className="text-xs font-bold uppercase text-neutral-500">
                  Último mensaje
                </p>
                <p className="mt-2 text-sm leading-6 text-neutral-800">
                  {selected.lastMessage}
                </p>
              </div>
              <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-xs font-bold uppercase text-emerald-700">
                  Acción recomendada
                </p>
                <p className="mt-2 text-sm leading-6 text-emerald-900">
                  {selected.action}
                </p>
              </div>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                <button
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-600 px-4 py-2.5 text-sm font-bold text-white"
                  type="button"
                >
                  <CheckCircle2 aria-hidden="true" size={16} />
                  Resolver
                </button>
                <button
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-bold text-neutral-800"
                  type="button"
                >
                  <MessageSquare aria-hidden="true" size={16} />
                  Responder
                </button>
                <button
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-bold text-neutral-800 sm:col-span-2"
                  type="button"
                >
                  <Phone aria-hidden="true" size={16} />
                  Llamar al huésped
                </button>
              </div>
            </aside>
          </div>
        </section>
      </AppShell>
      <DemoNav />
    </>
  );
}

function Summary({
  icon: Icon,
  label,
  tone,
  value,
}: {
  icon: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
  label: string;
  tone: "sea" | "aqua" | "coral";
  value: string;
}) {
  const toneClass =
    tone === "sea"
      ? "bg-accent-50 text-accent-600"
      : tone === "aqua"
        ? "bg-emerald-50 text-emerald-700"
        : "bg-red-50 text-red-500";
  return (
    <article className="flex items-center gap-4 rounded-lg border border-neutral-100 bg-white p-5 shadow-xs">
      <span className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${toneClass}`}>
        <Icon aria-hidden={true} size={20} />
      </span>
      <div>
        <p className="font-semibold text-3xl font-semibold text-neutral-900">{value}</p>
        <p className="text-sm font-semibold text-neutral-500">{label}</p>
      </div>
    </article>
  );
}

function PriorityPill({ priority }: { priority: Priority }) {
  const className =
    priority === "alta"
      ? "bg-red-100 text-red-500"
      : priority === "media"
        ? "bg-neutral-200 text-neutral-700"
        : "bg-neutral-100 text-neutral-600";
  return (
    <span className={`rounded-full px-2 py-1 text-[11px] font-bold uppercase ${className}`}>
      {priority}
    </span>
  );
}

function StatusPill({ status }: { status: Status }) {
  const labels = {
    pendiente: "Pendiente",
    revision: "En revisión",
    resuelta: "Resuelta",
  };
  const className =
    status === "pendiente"
      ? "border-red-200 bg-red-50 text-red-500"
      : status === "revision"
        ? "border-accent-200 bg-accent-50 text-accent-700"
        : "border-emerald-200 bg-emerald-50 text-emerald-700";
  return (
    <span className={`rounded-full border px-2 py-1 text-[11px] font-bold ${className}`}>
      {labels[status]}
    </span>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="text-xs font-bold uppercase text-neutral-500">{label}</dt>
      <dd className="text-right font-semibold text-neutral-900">{value}</dd>
    </div>
  );
}
