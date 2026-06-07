"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Car,
  Edit3,
  Play,
  Share2,
  ThermometerSun,
  Utensils,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { DemoNav } from "@/components/DemoNav";
import { Badge } from "@/components/ui/Badge";
import { Button, LinkButton } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Stat } from "@/components/ui/Stat";
import { storageKey } from "@/lib/demoState";
import { fullPropertyName, privateLink } from "@/lib/screens";
import type { DemoSnapshot } from "@/lib/types";

const fallbackKpis: Array<{ label: string; value: string; delta: string }> = [
  {
    label: "Preguntas respondidas",
    value: "48",
    delta: "+18% vs semana anterior",
  },
  {
    label: "Incidencias abiertas",
    value: "2",
    delta: "1 de prioridad alta",
  },
  {
    label: "Preguntas no resueltas",
    value: "3",
    delta: "Pendientes de revisar",
  },
];

type Question = {
  icon: LucideIcon;
  guest: string;
  text: string;
  answer: string;
  time: string;
  status: "Resuelto" | "Incidencia";
};

const recentQuestions: Question[] = [
  {
    icon: Wifi,
    guest: "Laura García",
    text: "¿Cuál es la contraseña del WiFi?",
    answer: "MarAzul_Guest · playa2026",
    time: "hace 12 min",
    status: "Resuelto",
  },
  {
    icon: Car,
    guest: "Marc Soler",
    text: "¿Dónde puedo aparcar?",
    answer: "Parking gratuito en calle y público a 4 min.",
    time: "hace 38 min",
    status: "Resuelto",
  },
  {
    icon: ThermometerSun,
    guest: "Sofía Cano",
    text: "No sale agua caliente.",
    answer: "Registrada incidencia para revisar el termo.",
    time: "hace 1 h",
    status: "Incidencia",
  },
  {
    icon: Utensils,
    guest: "Andrés Ros",
    text: "¿Qué restaurante recomiendas cerca?",
    answer: "La Brisa, cocina mediterránea a 5 min.",
    time: "hace 2 h",
    status: "Resuelto",
  },
];

export default function DashboardPage() {
  const [snapshot, setSnapshot] = useState<DemoSnapshot | null>(null);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      setSnapshot(stored ? (JSON.parse(stored) as DemoSnapshot) : null);
    } catch {
      setSnapshot(null);
    }
  }, []);

  const kpis = useMemo(() => {
    if (!snapshot) {
      return fallbackKpis;
    }

    return [
      {
        label: "Preguntas respondidas",
        value: String(
          snapshot.messages.filter((message) => message.sender === "assistant")
            .length,
        ),
        delta: `${snapshot.messages.length} mensajes en la conversación`,
      },
      {
        label: "Incidencias abiertas",
        value: String(snapshot.alerts.length),
        delta:
          snapshot.alerts[0]?.actionSuggested ?? "Sin incidencias nuevas",
      },
      {
        label: "Preguntas no resueltas",
        value: String(snapshot.unresolvedQuestions.length),
        delta:
          snapshot.unresolvedQuestions[0]?.question ?? "No hay pendientes",
      },
    ];
  }, [snapshot]);

  function shareGuestMessage() {
    void navigator.clipboard?.writeText(
      `Hola, aquí tienes la guía privada de ${fullPropertyName}: ${privateLink}`,
    );
    setShared(true);
    window.setTimeout(() => setShared(false), 1800);
  }

  return (
    <>
      <AppShell
        title="Dashboard"
        subtitle={`${fullPropertyName} está activo con su guía disponible por WhatsApp y enlace privado.`}
        actions={
          <>
            <LinkButton variant="secondary" href="/chat" leadingIcon={Play}>
              Probar guía
            </LinkButton>
            <Button
              onClick={shareGuestMessage}
              leadingIcon={Share2}
              aria-live="polite"
            >
              {shared ? "Mensaje copiado" : "Compartir enlace"}
            </Button>
          </>
        }
      >
        <Card>
          <Card.Body className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                Alojamiento activo
              </p>
              <h2 className="mt-1 text-lg font-semibold text-neutral-900">
                {fullPropertyName}
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                2 habitaciones · hasta 4 huéspedes ·{" "}
                <span className="text-neutral-700">WhatsApp + enlace privado</span>
              </p>
              <code className="mt-3 inline-flex items-center rounded-md border border-neutral-200 bg-neutral-50 px-2 py-1 font-mono text-xs text-neutral-700">
                {privateLink}
              </code>
            </div>
            <LinkButton
              variant="secondary"
              href="/configurar"
              leadingIcon={Edit3}
              size="sm"
            >
              Editar información
            </LinkButton>
          </Card.Body>
        </Card>

        <section className="mt-5 grid gap-4 sm:grid-cols-3">
          {kpis.map((kpi) => (
            <Stat
              key={kpi.label}
              label={kpi.label}
              value={kpi.value}
              delta={kpi.delta}
            />
          ))}
        </section>

        <section className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <Card>
            <Card.Header>
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold text-neutral-900">
                  Últimas preguntas
                </h2>
                <Link
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent-700 transition-colors hover:text-accent-800"
                  href="/preguntas"
                >
                  Ver todas
                  <ArrowUpRight aria-hidden="true" size={13} />
                </Link>
              </div>
            </Card.Header>
            <ul className="divide-y divide-neutral-200">
              {recentQuestions.map((question) => {
                const Icon = question.icon;
                return (
                  <li key={question.text} className="flex gap-3 px-5 py-4">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-neutral-200 bg-neutral-50 text-neutral-600">
                      <Icon aria-hidden="true" size={16} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-medium text-neutral-500">
                          {question.guest}
                        </p>
                        <p className="text-xs tabular-nums text-neutral-400">
                          {question.time}
                        </p>
                      </div>
                      <p className="mt-1 text-sm font-medium text-neutral-900">
                        {question.text}
                      </p>
                      <p className="mt-1 text-sm text-neutral-500">
                        {question.answer}
                      </p>
                      {question.status === "Incidencia" ? (
                        <Badge variant="danger" className="mt-2">
                          Incidencia
                        </Badge>
                      ) : (
                        <Badge variant="neutral" className="mt-2">
                          Resuelto
                        </Badge>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Card>

          <Card>
            <Card.Header
              title="Incidencias abiertas"
              action={
                <Link
                  className="text-xs font-medium text-accent-700 transition-colors hover:text-accent-800"
                  href="/incidencias"
                >
                  Ver todas
                </Link>
              }
            />
            <ul className="divide-y divide-neutral-200">
              {[
                { issue: "Agua caliente no funciona", priority: "Alta" },
                { issue: "Problema con check-in", priority: "Media" },
              ].map(({ issue, priority }) => (
                <li
                  key={issue}
                  className="flex items-center justify-between gap-3 px-5 py-3"
                >
                  <p className="text-sm font-medium text-neutral-900">{issue}</p>
                  <Badge
                    variant={priority === "Alta" ? "danger" : "warning"}
                  >
                    {priority}
                  </Badge>
                </li>
              ))}
            </ul>
            <Card.Header
              title="Preguntas no resueltas"
              className="border-t"
            />
            <ul className="divide-y divide-neutral-200">
              {[
                "¿Hay cuna para bebé en el apartamento?",
                "¿Se puede llegar con bicicleta?",
                "¿Aceptáis perros pequeños?",
              ].map((text) => (
                <li
                  key={text}
                  className="px-5 py-3 text-sm text-neutral-700"
                >
                  {text}
                </li>
              ))}
            </ul>
            <Card.Footer>
              <LinkButton variant="secondary" size="sm" href="/preguntas">
                Completar ficha
              </LinkButton>
            </Card.Footer>
          </Card>
        </section>
      </AppShell>
      <DemoNav />
    </>
  );
}
