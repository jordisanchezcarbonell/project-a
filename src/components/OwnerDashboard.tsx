"use client";

import {
  AlertTriangle,
  Bell,
  Check,
  ClipboardCopy,
  KeyRound,
  MapPinned,
  MessageSquareText,
  Palette,
  RefreshCw,
  RotateCcw,
  Settings2,
  Wifi,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  applyClientTheme,
  clientThemes,
  defaultClientTheme,
  findClientTheme,
  persistClientThemeId,
  readStoredClientThemeId,
  themeChangeEventName,
  themeStorageKey,
} from "@/lib/branding";
import {
  formatDateTime,
  initialSnapshot,
  storageKey,
} from "@/lib/demoState";
import { demoProperty } from "@/lib/propertyKnowledge";
import type { ClientTheme } from "@/lib/branding";
import type {
  ChatMessage,
  DemoSnapshot,
  MessageResource,
  Priority,
} from "@/lib/types";

type ManagedPropertyDashboard = {
  id: string;
  name: string;
  location: string;
  source: "live" | "mock";
  snapshot: DemoSnapshot;
};

const priorityClasses: Record<Priority, string> = {
  Baja: "border-sage text-sage",
  Media: "border-muted text-muted",
  Alta: "border-terracotta text-terracotta",
  Urgente: "border-terracotta bg-terracotta text-paper",
};

const configurationGroups = [
  {
    icon: Settings2,
    title: "Datos básicos",
    fields: [
      ["Nombre", "Apartamento Mar Azul"],
      ["Dirección", "Avenida del Mar, 24 — Castelldefels"],
      ["Tipo", "Apartamento de playa · 2 habitaciones"],
      ["Tono", "Cercano, profesional y veraniego"],
    ],
  },
  {
    icon: KeyRound,
    title: "Llegada",
    fields: [
      ["Check-in", "16:00"],
      ["Check-out", "11:00"],
      ["Llaves", "Caja junto al portal principal · código 4421"],
      ["Emergencia", "+34 600 12 34 56"],
    ],
  },
  {
    icon: Wifi,
    title: "Apartamento",
    fields: [
      ["WiFi", "MarAzul_Guest · playa2026"],
      ["Agua caliente", "Termo en armario del lavadero"],
      ["Basura", "Contenedores en Av. del Mar con Calle 12"],
      ["Normas", "No fiestas · silencio de 22:00 a 09:00"],
    ],
  },
  {
    icon: MapPinned,
    title: "Guía local",
    fields: [
      ["Restaurante", "La Brisa · cocina mediterránea"],
      ["Farmacia", "Farmacia Mar · 3 minutos andando"],
      ["Supermercado", "Carrefour Express · 2 minutos andando"],
      ["Playas", "Playa de Castelldefels · 3 minutos andando"],
    ],
  },
  {
    icon: Bell,
    title: "Incidencias",
    fields: [
      ["Detectar", "Agua caliente, acceso, WiFi, emergencias"],
      ["Avisar", "Al instante si la prioridad es alta"],
      ["Mensaje", "Incidencia registrada. El propietario será avisado."],
      ["Canal", "WhatsApp + email del propietario"],
    ],
  },
];

const mockProperties: ManagedPropertyDashboard[] = [
  {
    id: "casa-arena-garrucha",
    name: "Casa Arena",
    location: "Garrucha, Almería",
    source: "mock",
    snapshot: {
      messages: [
        {
          id: "arena-welcome",
          sender: "assistant",
          text: "Hola, soy la guía privada de Casa Arena. Puedo ayudarte con llegada, WiFi, llaves y servicios cercanos.",
          createdAt: "2026-06-07T14:05:00.000Z",
        },
        {
          id: "arena-guest-1",
          sender: "guest",
          text: "No puedo entrar, la caja de llaves no abre",
          createdAt: "2026-06-07T14:08:00.000Z",
          intent: "emergencia",
        },
        {
          id: "arena-assistant-1",
          sender: "assistant",
          text: "Esto parece una incidencia importante de acceso. No fuerces la caja ni la puerta. Registro una alerta para el propietario.",
          createdAt: "2026-06-07T14:08:30.000Z",
          intent: "emergencia",
          priority: "Urgente",
        },
      ],
      unresolvedQuestions: [],
      alerts: [
        {
          id: "arena-alert-1",
          type: "Acceso bloqueado",
          originalMessage: "No puedo entrar, la caja de llaves no abre",
          priority: "Urgente",
          actionSuggested:
            "Contactar con el huésped y revisar caja de llaves o alternativa de acceso.",
          createdAt: "2026-06-07T14:08:35.000Z",
        },
      ],
      lastIntent: "emergencia",
      lastPriority: "Urgente",
      suggestedAction:
        "Contactar con el huésped cuanto antes y resolver acceso.",
      confirmedAnswers: [],
      propertyOverrides: {},
    },
  },
  {
    id: "atico-sol-vera",
    name: "Ático Sol",
    location: "Vera Playa, Almería",
    source: "mock",
    snapshot: {
      messages: [
        {
          id: "atico-welcome",
          sender: "assistant",
          text: "Hola, soy la guía privada de Ático Sol. Puedo ayudarte con la estancia y recomendaciones cercanas.",
          createdAt: "2026-06-07T13:22:00.000Z",
        },
        {
          id: "atico-guest-1",
          sender: "guest",
          text: "¿Hay cuna para bebé?",
          createdAt: "2026-06-07T13:25:00.000Z",
          intent: "desconocido",
        },
        {
          id: "atico-assistant-1",
          sender: "assistant",
          text: "No tengo información confirmada sobre eso en este alojamiento. Lo registro para que el propietario lo revise.",
          createdAt: "2026-06-07T13:25:20.000Z",
          intent: "desconocido",
          priority: "Media",
        },
        {
          id: "atico-guest-2",
          sender: "guest",
          text: "¿Tenéis cafetera de cápsulas?",
          createdAt: "2026-06-07T13:27:00.000Z",
          intent: "desconocido",
        },
      ],
      unresolvedQuestions: [
        {
          id: "atico-unresolved-1",
          question: "¿Hay cuna para bebé?",
          createdAt: "2026-06-07T13:25:20.000Z",
          note: "Añadir respuesta a la ficha del alojamiento",
          status: "pendiente",
        },
        {
          id: "atico-unresolved-2",
          question: "¿Tenéis cafetera de cápsulas?",
          createdAt: "2026-06-07T13:27:20.000Z",
          note: "Añadir respuesta a la ficha del alojamiento",
          status: "pendiente",
        },
      ],
      alerts: [],
      lastIntent: "desconocido",
      lastPriority: "Media",
      suggestedAction:
        "Completar la plantilla del alojamiento con extras disponibles.",
      confirmedAnswers: [],
      propertyOverrides: {},
    },
  },
];

export function OwnerDashboard() {
  const [snapshot, setSnapshot] = useState<DemoSnapshot>(initialSnapshot);
  const [selectedPropertyId, setSelectedPropertyId] = useState(demoProperty.id);
  const [selectedThemeId, setSelectedThemeId] = useState(defaultClientTheme.id);
  const [copied, setCopied] = useState(false);

  const loadSnapshot = useCallback(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) {
      setSnapshot(initialSnapshot);
      return;
    }

    try {
      setSnapshot(JSON.parse(saved) as DemoSnapshot);
    } catch {
      window.localStorage.removeItem(storageKey);
      setSnapshot(initialSnapshot);
    }
  }, []);

  useEffect(() => {
    loadSnapshot();

    const handleStorage = (event: StorageEvent) => {
      if (event.key === storageKey) {
        loadSnapshot();
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [loadSnapshot]);

  const loadTheme = useCallback(() => {
    const theme = findClientTheme(readStoredClientThemeId());
    applyClientTheme(theme);
    setSelectedThemeId(theme.id);
  }, []);

  useEffect(() => {
    loadTheme();

    const handleStorage = (event: StorageEvent) => {
      if (event.key === themeStorageKey) {
        loadTheme();
      }
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(themeChangeEventName, loadTheme);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(themeChangeEventName, loadTheme);
    };
  }, [loadTheme]);

  const selectTheme = useCallback((theme: ClientTheme) => {
    persistClientThemeId(theme.id);
    applyClientTheme(theme);
    setSelectedThemeId(theme.id);
    window.dispatchEvent(new Event(themeChangeEventName));
  }, []);

  const portfolio = useMemo<ManagedPropertyDashboard[]>(
    () => [
      {
        id: demoProperty.id,
        name: demoProperty.name,
        location: demoProperty.location,
        source: "live",
        snapshot,
      },
      ...mockProperties,
    ],
    [snapshot]
  );

  const selectedProperty =
    portfolio.find((property) => property.id === selectedPropertyId) ??
    portfolio[0];
  const selectedTheme = findClientTheme(selectedThemeId);
  const selectedSnapshot = selectedProperty.snapshot;
  const aggregateMetrics = useMemo(() => getAggregateMetrics(portfolio), [portfolio]);
  const summary = useMemo(
    () => buildDashboardSummary(selectedProperty, selectedSnapshot),
    [selectedProperty, selectedSnapshot]
  );

  const copySummary = useCallback(() => {
    void navigator.clipboard?.writeText(summary);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }, [summary]);

  const resetDashboard = useCallback(() => {
    window.localStorage.removeItem(storageKey);
    setSnapshot(initialSnapshot);
    setSelectedPropertyId(demoProperty.id);
    setCopied(false);
  }, []);

  return (
    <main className="min-h-screen bg-bone text-ink">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-7 md:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase text-terracotta">
              Panel propietario
            </p>
            <h1 className="mt-3 font-semibold text-5xl font-semibold leading-none md:text-6xl">
              Tus alojamientos conectados
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              WhatsApp, enlace privado, ficha del alojamiento e incidencias en
              una misma vista para propietarios y gestores de apartamentos
              turísticos.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              className="inline-flex min-h-11 items-center justify-center border border-line bg-bone px-4 text-sm font-bold text-ink transition hover:bg-clay"
              href="/"
            >
              Volver al chat
            </Link>
            <button
              className="inline-flex min-h-11 items-center justify-center gap-2 border border-line bg-bone px-4 text-sm font-bold text-ink transition hover:bg-clay"
              onClick={loadSnapshot}
              type="button"
            >
              <RefreshCw aria-hidden="true" size={17} />
              Actualizar
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-7xl gap-5 px-5 py-5 md:px-8">
        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard label="Alojamientos" value={portfolio.length} />
          <MetricCard label="Preguntas respondidas" value={48} />
          <MetricCard
            label="Alertas/incidencias"
            value={aggregateMetrics.alerts}
          />
          <MetricCard
            label="No resueltas"
            value={aggregateMetrics.unresolved}
          />
        </div>

        <section className="border border-line bg-paper p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-terracotta">
                <Palette aria-hidden="true" size={18} />
                <p className="font-mono text-[11px] font-semibold uppercase">
                  Personalización cliente
                </p>
              </div>
              <h2 className="mt-2 font-semibold text-3xl font-semibold leading-tight">
                Personalización por alojamiento
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                Cada cliente puede tener su propia paleta, nombre comercial,
                tono de la guía y ficha del alojamiento sin duplicar la web ni
                la guía.
              </p>
            </div>
            <div className="border border-line bg-bone px-4 py-3 text-sm">
              <p className="font-mono text-[10px] font-semibold uppercase text-muted">
                Tema actual
              </p>
              <p className="mt-1 font-bold text-ink">{selectedTheme.clientName}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 lg:grid-cols-3">
            {clientThemes.map((theme) => (
              <ThemeCard
                isSelected={theme.id === selectedTheme.id}
                key={theme.id}
                onSelect={() => selectTheme(theme)}
                theme={theme}
              />
            ))}
          </div>
        </section>

        <section className="border border-line bg-paper p-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase text-terracotta">
                Mis alojamientos
              </p>
              <h2 className="mt-2 font-semibold text-3xl font-semibold leading-tight">
                Selecciona una propiedad
              </h2>
            </div>
            <button
              className="border border-line bg-bone px-4 py-3 text-sm font-bold text-muted"
              disabled
              type="button"
            >
              Añadir alojamiento · siguiente fase
            </button>
          </div>
          <div className="mt-5 grid gap-3 lg:grid-cols-3">
            {portfolio.map((property) => (
              <PropertyCard
                isSelected={property.id === selectedProperty.id}
                key={property.id}
                onSelect={() => setSelectedPropertyId(property.id)}
                property={property}
              />
            ))}
          </div>
        </section>

        <section className="border border-line bg-paper p-5" id="configuracion">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase text-terracotta">
                Configuración del alojamiento
              </p>
              <h2 className="mt-2 font-semibold text-3xl font-semibold leading-tight">
                Base de conocimiento de Mar Azul
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                La demo lo muestra como un formulario visual por pasos: fácil
                para propietarios poco técnicos, completo para gestores.
              </p>
            </div>
            <div className="border border-line bg-bone px-4 py-3 text-sm">
              <p className="font-mono text-[10px] font-semibold uppercase text-muted">
                Completitud
              </p>
              <p className="mt-1 font-semibold text-3xl font-semibold text-ink">
                78%
              </p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 lg:grid-cols-5">
            {configurationGroups.map((group, index) => (
              <ConfigGroupCard
                group={group}
                index={index}
                key={group.title}
              />
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              className="border border-terracotta bg-terracotta px-4 py-3 text-sm font-bold text-paper transition hover:bg-clay hover:text-ink"
              type="button"
            >
              Guardar ficha del alojamiento
            </button>
            <button
              className="border border-line bg-bone px-4 py-3 text-sm font-bold text-ink transition hover:bg-clay"
              type="button"
            >
              Probar guía
            </button>
          </div>
        </section>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-start">
          <section className="border border-line bg-paper">
            <div className="border-b border-line p-5">
              <p className="font-mono text-[11px] font-semibold uppercase text-terracotta">
                Conversación completa
              </p>
              <h2 className="mt-2 font-semibold text-3xl font-semibold leading-tight">
                {selectedProperty.name}
              </h2>
              <p className="mt-1 text-sm text-muted">{selectedProperty.location}</p>
            </div>
            <div className="grid gap-3 p-5">
              {selectedSnapshot.messages.length === 0 ? (
                <EmptyState text="Todavía no hay conversación." />
              ) : (
                selectedSnapshot.messages.map((message) => (
                  <ConversationRow key={message.id} message={message} />
                ))
              )}
            </div>
          </section>

          <aside className="grid gap-5 lg:sticky lg:top-5">
            <section className="border border-line bg-paper p-5">
              <p className="font-mono text-[11px] font-semibold uppercase text-muted">
                Estado actual
              </p>
              <div className="mt-4 grid gap-3">
                <StatusLine
                  label="Última intención"
                  value={selectedSnapshot.lastIntent}
                />
                <div className="border border-line bg-bone p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase text-muted">
                    Prioridad
                  </p>
                  <span
                    className={`mt-3 inline-flex border px-3 py-2 font-mono text-[11px] font-semibold uppercase ${priorityClasses[selectedSnapshot.lastPriority]}`}
                  >
                    {selectedSnapshot.lastPriority}
                  </span>
                </div>
                <StatusLine
                  label="Acción sugerida"
                  value={selectedSnapshot.suggestedAction}
                />
              </div>
            </section>

            <section className="border border-line bg-paper p-5">
              <p className="font-mono text-[11px] font-semibold uppercase text-muted">
                Acciones
              </p>
              <div className="mt-4 grid gap-2">
                <button
                  className="inline-flex items-center justify-center gap-2 border border-line bg-bone px-4 py-3 text-sm font-bold text-ink transition hover:bg-clay"
                  onClick={copySummary}
                  type="button"
                >
                  <ClipboardCopy aria-hidden="true" size={17} />
                  {copied ? "Resumen copiado" : "Copiar resumen"}
                </button>
                <button
                  className="inline-flex items-center justify-center gap-2 border border-terracotta bg-terracotta px-4 py-3 text-sm font-bold text-paper transition hover:bg-clay hover:text-ink"
                  onClick={resetDashboard}
                  type="button"
                >
                  <RotateCcw aria-hidden="true" size={17} />
                  Reiniciar demo
                </button>
              </div>
            </section>
          </aside>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <section className="border border-line bg-paper p-5">
            <div className="flex items-center gap-2 text-terracotta">
              <AlertTriangle aria-hidden="true" size={18} />
              <p className="font-mono text-[11px] font-semibold uppercase">
                Alertas e incidencias
              </p>
            </div>
            <div className="mt-4 grid gap-3">
              {selectedSnapshot.alerts.length === 0 ? (
                <EmptyState text="Sin alertas activas." />
              ) : (
                selectedSnapshot.alerts.map((alert) => (
                  <article
                    className="border border-terracotta bg-bone p-4"
                    key={alert.id}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-base font-bold text-ink">{alert.type}</p>
                        <p className="mt-1 text-sm leading-6 text-muted">
                          {alert.originalMessage}
                        </p>
                      </div>
                      <span
                        className={`border px-3 py-2 font-mono text-[11px] font-semibold uppercase ${priorityClasses[alert.priority]}`}
                      >
                        {alert.priority}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-ink">
                      {alert.actionSuggested}
                    </p>
                    <p className="mt-3 font-mono text-[10px] font-semibold uppercase text-muted">
                      {formatDateTime(alert.createdAt)}
                    </p>
                  </article>
                ))
              )}
            </div>
          </section>

          <section className="border border-line bg-paper p-5">
            <div className="flex items-center gap-2 text-terracotta">
              <MessageSquareText aria-hidden="true" size={18} />
              <p className="font-mono text-[11px] font-semibold uppercase">
                Preguntas no resueltas
              </p>
            </div>
            <div className="mt-4 grid gap-3">
              {selectedSnapshot.unresolvedQuestions.length === 0 ? (
                <EmptyState text="No hay preguntas pendientes." />
              ) : (
                selectedSnapshot.unresolvedQuestions.map((question) => (
                  <article className="border border-line bg-bone p-4" key={question.id}>
                    <p className="text-base font-bold leading-6 text-ink">
                      {question.question}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {question.note}
                    </p>
                    <p className="mt-3 font-mono text-[10px] font-semibold uppercase text-muted">
                      {question.status} · {formatDateTime(question.createdAt)}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        className="border border-line bg-paper px-3 py-2 font-mono text-[10px] font-semibold uppercase text-ink transition hover:bg-clay"
                        type="button"
                      >
                        Añadir respuesta
                      </button>
                      <button
                        className="border border-line bg-paper px-3 py-2 font-mono text-[10px] font-semibold uppercase text-ink transition hover:bg-clay"
                        type="button"
                      >
                        Responder manualmente
                      </button>
                      <button
                        className="border border-terracotta bg-terracotta px-3 py-2 font-mono text-[10px] font-semibold uppercase text-paper transition hover:bg-clay hover:text-ink"
                        type="button"
                      >
                        Marcar resuelto
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>

        <section className="border border-line bg-paper p-5">
          <p className="font-mono text-[11px] font-semibold uppercase text-muted">
            Resumen operativo
          </p>
          <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap border border-line bg-bone p-4 font-mono text-xs leading-6 text-ink">
            {summary}
          </pre>
        </section>
      </section>
    </main>
  );
}

function PropertyCard({
  isSelected,
  onSelect,
  property,
}: {
  isSelected: boolean;
  onSelect: () => void;
  property: ManagedPropertyDashboard;
}) {
  const metrics = getSnapshotMetrics(property.snapshot);

  return (
    <button
      className={`border p-4 text-left transition hover:bg-clay ${
        isSelected ? "border-terracotta bg-clay" : "border-line bg-bone"
      }`}
      onClick={onSelect}
      type="button"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase text-muted">
            {property.source === "live" ? "Demo activa" : "Ejemplo mock"}
          </p>
          <h3 className="mt-2 font-semibold text-2xl font-semibold leading-tight">
            {property.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{property.location}</p>
        </div>
        {metrics.alerts > 0 ? (
          <span className="border border-terracotta bg-terracotta px-2 py-1 font-mono text-[10px] font-semibold uppercase text-paper">
            {metrics.alerts} alerta
          </span>
        ) : null}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <MiniMetric label="Msgs" value={metrics.messages} />
        <MiniMetric label="Alertas" value={metrics.alerts} />
        <MiniMetric label="Pend." value={metrics.unresolved} />
      </div>
    </button>
  );
}

function ThemeCard({
  isSelected,
  onSelect,
  theme,
}: {
  isSelected: boolean;
  onSelect: () => void;
  theme: ClientTheme;
}) {
  const swatches = [
    { label: "Fondo", value: theme.colors.bone },
    { label: "Papel", value: theme.colors.paper },
    { label: "Acento", value: theme.colors.accent },
    { label: "Apoyo", value: theme.colors.support },
  ];

  return (
    <button
      aria-pressed={isSelected}
      className={`border p-4 text-left transition hover:bg-clay ${
        isSelected ? "border-terracotta bg-clay" : "border-line bg-bone"
      }`}
      onClick={onSelect}
      type="button"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase text-muted">
            {theme.accentName}
          </p>
          <h3 className="mt-2 font-semibold text-2xl font-semibold leading-tight">
            {theme.clientName}
          </h3>
          <p className="mt-1 text-sm font-bold text-ink">{theme.productLabel}</p>
          <p className="mt-1 text-xs leading-5 text-muted">
            {theme.propertyLabel}
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-1 border px-2 py-1 font-mono text-[10px] font-semibold uppercase ${
            isSelected
              ? "border-terracotta bg-terracotta text-paper"
              : "border-line text-muted"
          }`}
        >
          {isSelected ? <Check aria-hidden="true" size={13} /> : null}
          {isSelected ? "Aplicado" : "Aplicar"}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2">
        {swatches.map((swatch) => (
          <span
            className="h-9 border border-line"
            key={`${theme.id}-${swatch.label}`}
            style={{ backgroundColor: `rgb(${swatch.value})` }}
            title={swatch.label}
          />
        ))}
      </div>
    </button>
  );
}

function ConfigGroupCard({
  group,
  index,
}: {
  group: (typeof configurationGroups)[number];
  index: number;
}) {
  const Icon = group.icon;

  return (
    <article className="border border-line bg-bone p-4">
      <div className="flex items-start justify-between gap-3">
        <Icon aria-hidden="true" className="text-terracotta" size={19} />
        <span className="font-mono text-[10px] font-semibold uppercase text-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-3 text-base font-bold leading-6 text-ink">
        {group.title}
      </h3>
      <dl className="mt-3 grid gap-2">
        {group.fields.map(([label, value]) => (
          <div className="border border-line bg-paper p-2" key={label}>
            <dt className="font-mono text-[9px] font-semibold uppercase text-muted">
              {label}
            </dt>
            <dd className="mt-1 text-xs font-bold leading-5 text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function MiniMetric({ label, value }: { label: string; value: number }) {
  return (
    <span className="border border-line bg-paper p-2">
      <span className="block font-mono text-[9px] font-semibold uppercase text-muted">
        {label}
      </span>
      <span className="mt-1 block text-lg font-bold text-ink">{value}</span>
    </span>
  );
}

function MetricCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="border border-line bg-paper p-5">
      <p className="font-mono text-[11px] font-semibold uppercase text-muted">
        {label}
      </p>
      <p className="mt-3 font-semibold text-4xl font-semibold text-ink">{value}</p>
    </div>
  );
}

function ConversationRow({ message }: { message: ChatMessage }) {
  const isAssistant = message.sender === "assistant";

  return (
    <article
      className={`border p-4 ${
        isAssistant ? "border-line bg-bone" : "border-terracotta bg-paper"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] font-semibold uppercase text-muted">
          {isAssistant ? "Asistente" : "Huésped"}
        </p>
        <div className="flex flex-wrap gap-2">
          {message.intent ? (
            <span className="border border-line px-2 py-1 font-mono text-[10px] font-semibold uppercase text-muted">
              {message.intent}
            </span>
          ) : null}
          {message.priority ? (
            <span
              className={`border px-2 py-1 font-mono text-[10px] font-semibold uppercase ${priorityClasses[message.priority]}`}
            >
              {message.priority}
            </span>
          ) : null}
          <time
            className="border border-line px-2 py-1 font-mono text-[10px] font-semibold uppercase text-muted"
            dateTime={message.createdAt}
          >
            {formatDateTime(message.createdAt)}
          </time>
        </div>
      </div>
      <p className="mt-3 whitespace-pre-line text-sm leading-6 text-ink">
        {message.text}
      </p>
      {message.resources && message.resources.length > 0 ? (
        <ResourceList resources={message.resources} />
      ) : null}
    </article>
  );
}

function ResourceList({ resources }: { resources: MessageResource[] }) {
  return (
    <div className="mt-3 grid gap-2">
      {resources.map((resource) => (
        <a
          className="inline-flex items-center justify-between gap-3 border border-line bg-paper px-3 py-2 text-xs font-bold text-ink transition hover:bg-clay"
          href={resource.url}
          key={`${resource.type}-${resource.label}`}
          rel={resource.type === "phone" ? undefined : "noreferrer"}
          target={resource.type === "phone" ? undefined : "_blank"}
        >
          <span>{resource.label}</span>
          <span className="font-mono text-[10px] font-semibold uppercase text-muted">
            {resource.type}
          </span>
        </a>
      ))}
    </div>
  );
}

function StatusLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-line bg-bone p-4">
      <p className="font-mono text-[11px] font-semibold uppercase text-muted">
        {label}
      </p>
      <p className="mt-3 text-sm font-bold leading-6 text-ink">{value}</p>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <p className="border border-line bg-bone p-4 text-sm leading-6 text-muted">
      {text}
    </p>
  );
}

function getSnapshotMetrics(snapshot: DemoSnapshot) {
  return {
    alerts: snapshot.alerts.length,
    messages: snapshot.messages.length,
    unresolved: snapshot.unresolvedQuestions.length,
  };
}

function getAggregateMetrics(portfolio: ManagedPropertyDashboard[]) {
  return portfolio.reduce(
    (totals, property) => {
      const metrics = getSnapshotMetrics(property.snapshot);

      return {
        alerts: totals.alerts + metrics.alerts,
        messages: totals.messages + metrics.messages,
        unresolved: totals.unresolved + metrics.unresolved,
      };
    },
    { alerts: 0, messages: 0, unresolved: 0 }
  );
}

function buildDashboardSummary(
  property: ManagedPropertyDashboard,
  snapshot: DemoSnapshot
): string {
  const lines = [
    "Resumen StayGuide IA",
    `Alojamiento: ${property.name} - ${property.location}`,
    `Última intención: ${snapshot.lastIntent}`,
    `Prioridad: ${snapshot.lastPriority}`,
    `Acción sugerida: ${snapshot.suggestedAction}`,
    "",
    `Mensajes totales: ${snapshot.messages.length}`,
    `Alertas/incidencias: ${snapshot.alerts.length}`,
    `Preguntas no resueltas: ${snapshot.unresolvedQuestions.length}`,
    "",
    "Alertas:",
    ...snapshot.alerts.map(
      (alert) =>
        `- ${alert.priority}: ${alert.type}. Mensaje: "${alert.originalMessage}". Acción: ${alert.actionSuggested}`
    ),
    "",
    "No resueltas:",
    ...snapshot.unresolvedQuestions.map(
      (question) => `- "${question.question}" · ${question.note}`
    ),
    "",
    "Conversación:",
    ...snapshot.messages.map((message) => {
      const role = message.sender === "assistant" ? "Asistente" : "Huésped";
      const resources =
        message.resources && message.resources.length > 0
          ? ` Recursos: ${message.resources
              .map((resource) => `${resource.label} (${resource.url})`)
              .join(", ")}`
          : "";
      return `- ${role}: ${message.text}${resources}`;
    }),
  ];

  return lines.join("\n");
}
