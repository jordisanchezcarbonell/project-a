import {
  AlertTriangle,
  ClipboardCopy,
  Link2,
  MessageSquareText,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { DemoSnapshot, Intent, Priority } from "@/lib/types";
import { formatDateTime } from "@/lib/demoState";

const priorityClasses: Record<Priority, string> = {
  Baja: "border-sage text-sage",
  Media: "border-muted text-muted",
  Alta: "border-terracotta text-terracotta",
  Urgente: "border-terracotta bg-terracotta text-paper",
};

export function OwnerPanel({
  copied,
  propertyName,
  snapshot,
  onCopySummary,
  onReset,
}: {
  copied: boolean;
  propertyName: string;
  snapshot: DemoSnapshot;
  onCopySummary: () => void;
  onReset: () => void;
}) {
  return (
    <aside className="grid gap-4 border border-line bg-paper p-5 lg:sticky lg:top-5 lg:max-h-[calc(100vh-40px)] lg:overflow-y-auto">
      <div className="border-b border-line pb-4">
        <p className="font-mono text-[11px] font-semibold uppercase text-terracotta">
          Panel propietario
        </p>
        <h2 className="mt-2 font-semibold text-3xl font-semibold leading-tight text-ink">
          {propertyName}
        </h2>
        <div className="mt-4 grid gap-2 text-sm">
          <StatusPill label="Estado de la guía" value="Activo" />
          <StatusPill label="Canal conectado" value="WhatsApp + enlace privado" />
          <StatusPill label="Base de conocimiento" value="78% completa" />
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        <MiniKpi label="Respondidas semana" value="48" />
        <MiniKpi label="Incidencias abiertas" value={snapshot.alerts.length} />
        <MiniKpi label="No resueltas" value={snapshot.unresolvedQuestions.length} />
        <MiniKpi label="Tiempo ahorrado" value="4h 30min" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <StatusBlock label="Última intención" value={labelIntent(snapshot.lastIntent)} />
        <div className="border border-line bg-bone p-4">
          <p className="font-mono text-[11px] font-semibold uppercase text-muted">
            Prioridad
          </p>
          <span
            className={`mt-3 inline-flex border px-3 py-2 font-mono text-[11px] font-semibold uppercase ${priorityClasses[snapshot.lastPriority]}`}
          >
            {snapshot.lastPriority}
          </span>
        </div>
      </div>

      <section className="border border-line bg-bone p-4">
        <p className="font-mono text-[11px] font-semibold uppercase text-muted">
          Acción sugerida
        </p>
        <p className="mt-3 text-sm leading-6 text-ink">{snapshot.suggestedAction}</p>
      </section>

      <PanelList
        empty="Sin alertas activas."
        title="Alertas activas"
      >
        {snapshot.alerts.map((alert) => (
          <article className="border border-terracotta bg-paper p-3" key={alert.id}>
            <div className="flex items-start gap-2">
              <AlertTriangle
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-terracotta"
                size={17}
              />
              <div>
                <p className="text-sm font-bold text-ink">{alert.type}</p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  {alert.originalMessage}
                </p>
              </div>
            </div>
            <p className="mt-3 font-mono text-[10px] font-semibold uppercase text-terracotta">
              {alert.priority} · {formatDateTime(alert.createdAt)}
            </p>
            <p className="mt-2 text-xs leading-5 text-ink">{alert.actionSuggested}</p>
            <button
              className="mt-3 inline-flex items-center gap-2 border border-terracotta bg-terracotta px-3 py-2 font-mono text-[10px] font-semibold uppercase text-paper transition hover:bg-clay hover:text-ink"
              type="button"
            >
              <AlertTriangle aria-hidden="true" size={13} />
              Avisar al propietario
            </button>
          </article>
        ))}
      </PanelList>

      <PanelList
        empty="No hay preguntas pendientes."
        title="Preguntas no resueltas"
      >
        {snapshot.unresolvedQuestions.map((question) => (
          <article className="border border-line bg-paper p-3" key={question.id}>
            <p className="text-sm font-bold leading-5 text-ink">
              {question.question}
            </p>
            <p className="mt-2 text-xs leading-5 text-muted">{question.note}</p>
            <p className="mt-3 font-mono text-[10px] font-semibold uppercase text-muted">
              {question.status} · {formatDateTime(question.createdAt)}
            </p>
            <div className="mt-3 grid gap-2">
              <button
                className="inline-flex items-center gap-2 border border-line bg-bone px-3 py-2 font-mono text-[10px] font-semibold uppercase text-ink transition hover:bg-clay"
                type="button"
              >
                <MessageSquareText aria-hidden="true" size={13} />
                Añadir respuesta
              </button>
            </div>
          </article>
        ))}
      </PanelList>

      <section className="border border-line bg-bone p-4">
        <p className="font-mono text-[11px] font-semibold uppercase text-muted">
          Historial resumido
        </p>
        <div className="mt-3 grid max-h-52 gap-2 overflow-y-auto pr-1">
          {snapshot.messages.slice(-6).map((message) => (
            <p className="text-xs leading-5 text-muted" key={message.id}>
              <strong className="text-ink">
                {message.sender === "assistant" ? "Asistente" : "Huésped"}:
              </strong>{" "}
              {message.text}
            </p>
          ))}
        </div>
      </section>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        <Link
          className="inline-flex items-center justify-center border border-line bg-bone px-4 py-3 text-sm font-bold text-ink transition hover:bg-clay"
          href="/propietario#configuracion"
        >
          Editar información
        </Link>
        <Link
          className="inline-flex items-center justify-center gap-2 border border-line bg-bone px-4 py-3 text-sm font-bold text-ink transition hover:bg-clay"
          href="/propietario"
        >
          <Link2 aria-hidden="true" size={17} />
          Compartir enlace
        </Link>
        <button
          className="inline-flex items-center justify-center gap-2 border border-line bg-bone px-4 py-3 text-sm font-bold text-ink transition hover:bg-clay"
          onClick={onCopySummary}
          type="button"
        >
          <ClipboardCopy aria-hidden="true" size={17} />
          {copied ? "Resumen copiado" : "Copiar resumen"}
        </button>
        <button
          className="inline-flex items-center justify-center gap-2 border border-terracotta bg-terracotta px-4 py-3 text-sm font-bold text-paper transition hover:bg-clay hover:text-ink"
          onClick={onReset}
          type="button"
        >
          <RotateCcw aria-hidden="true" size={17} />
          Reiniciar demo
        </button>
      </div>
    </aside>
  );
}

function StatusPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border border-line bg-bone px-3 py-2">
      <span className="font-mono text-[10px] font-semibold uppercase text-muted">
        {label}
      </span>
      <span className="text-right text-xs font-bold text-ink">{value}</span>
    </div>
  );
}

function MiniKpi({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="border border-line bg-bone p-3">
      <p className="font-mono text-[10px] font-semibold uppercase text-muted">
        {label}
      </p>
      <p className="mt-1 font-semibold text-2xl font-semibold text-ink">{value}</p>
    </div>
  );
}

function StatusBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-line bg-bone p-4">
      <p className="font-mono text-[11px] font-semibold uppercase text-muted">
        {label}
      </p>
      <p className="mt-3 text-lg font-bold leading-6 text-ink">{value}</p>
    </div>
  );
}

function PanelList({
  children,
  empty,
  title,
}: {
  children: ReactNode;
  empty: string;
  title: string;
}) {
  const isEmpty = Array.isArray(children) && children.length === 0;

  return (
    <section className="border border-line bg-bone p-4">
      <p className="font-mono text-[11px] font-semibold uppercase text-muted">
        {title}
      </p>
      <div className="mt-3 grid gap-3">
        {isEmpty ? <p className="text-sm text-muted">{empty}</p> : children}
      </div>
    </section>
  );
}

function labelIntent(intent: Intent): string {
  return intent.replace("_", " ");
}
