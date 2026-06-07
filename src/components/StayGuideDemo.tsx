"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Clock,
  Link2,
  MessageSquareText,
  Settings2,
  Share2,
  Smartphone,
} from "lucide-react";
import { ChatWindow } from "./ChatWindow";
import { Hero } from "./Hero";
import { OwnerPanel } from "./OwnerPanel";
import { classifyGuestMessage } from "@/lib/classifier";
import {
  createId,
  initialSnapshot,
  storageKey,
} from "@/lib/demoState";
import { demoProperty } from "@/lib/propertyKnowledge";
import { buildAssistantResponse } from "@/lib/responses";
import type {
  ChatMessage,
  DemoSnapshot,
  OwnerAlert,
  UnresolvedQuestion,
} from "@/lib/types";

const benefits = [
  {
    icon: Clock,
    title: "Respuestas 24/7",
    text: "WiFi, check-in, parking, normas y recomendaciones sin esperar a que el propietario conteste.",
  },
  {
    icon: MessageSquareText,
    title: "Menos mensajes repetitivos",
    text: "La guía resuelve las dudas frecuentes y deja al gestor solo lo que requiere revisión humana.",
  },
  {
    icon: BookOpen,
    title: "Ficha personalizada",
    text: "Cada alojamiento tiene su información: llaves, termo, basura, restaurantes, playas y tono de respuesta.",
  },
  {
    icon: AlertTriangle,
    title: "Incidencias detectadas",
    text: "Agua caliente, acceso, emergencias o solicitudes humanas se registran como alertas para el propietario.",
  },
  {
    icon: CheckCircle2,
    title: "Mejora con respuestas confirmadas",
    text: "Si falta información confirmada, la pregunta queda pendiente para añadirla a la ficha del alojamiento.",
  },
  {
    icon: Smartphone,
    title: "WhatsApp o enlace mágico",
    text: "El huésped entra desde el canal que ya usa, sin descargar una app ni crear una cuenta.",
  },
];

const steps = [
  {
    icon: Settings2,
    title: "Configura tu alojamiento",
    text: "Añade datos básicos, llegada, WiFi, normas, incidencias y guía local.",
  },
  {
    icon: Share2,
    title: "Comparte WhatsApp o enlace",
    text: "Inclúyelo en el welcome pack, email de bienvenida, QR o mensaje previo al check-in.",
  },
  {
    icon: Link2,
    title: "Responde y te avisa",
    text: "Resuelve lo normal y marca lo importante como incidencia o pregunta pendiente.",
  },
];

const exampleQuestions = [
  "¿Cuál es la contraseña del WiFi?",
  "¿Dónde puedo aparcar?",
  "No sale agua caliente, ¿qué hago?",
  "¿Hay una farmacia cerca?",
  "¿A qué hora es el check-out?",
];

export function StayGuideDemo() {
  const [snapshot, setSnapshot] = useState<DemoSnapshot>(initialSnapshot);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const typingTimer = useRef<number | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (saved) {
      try {
        setSnapshot(JSON.parse(saved) as DemoSnapshot);
      } catch {
        window.localStorage.removeItem(storageKey);
      }
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      window.localStorage.setItem(storageKey, JSON.stringify(snapshot));
    }
  }, [isHydrated, snapshot]);

  useEffect(() => {
    return () => {
      if (typingTimer.current) {
        window.clearTimeout(typingTimer.current);
      }
    };
  }, []);

  const handleSubmit = useCallback(
    (rawMessage: string) => {
      const guestText = rawMessage.trim();
      if (!guestText || isTyping) {
        return;
      }

      const classification = classifyGuestMessage(guestText);
      const now = new Date().toISOString();
      const guestMessage: ChatMessage = {
        id: createId("guest"),
        sender: "guest",
        text: guestText,
        createdAt: now,
        intent: classification.intent,
      };

      setInputValue("");
      setCopied(false);
      setIsTyping(true);
      setSnapshot((current) => ({
        ...current,
        messages: [...current.messages, guestMessage],
        lastIntent: classification.intent,
        lastPriority: "Media",
        suggestedAction: "Clasificando la pregunta del huésped...",
      }));

      typingTimer.current = window.setTimeout(() => {
        const decision = buildAssistantResponse(classification, demoProperty);
        const responseTime = new Date().toISOString();
        const assistantMessage: ChatMessage = {
          id: createId("assistant"),
          sender: "assistant",
          text: decision.text,
          createdAt: responseTime,
          intent: classification.intent,
          priority: decision.priority,
          resources: decision.resources,
        };

        setSnapshot((current) => {
          const unresolvedQuestions = decision.createUnresolved
            ? [
                ...current.unresolvedQuestions,
                createUnresolvedQuestion(guestText, responseTime),
              ]
            : current.unresolvedQuestions;

          const alerts = decision.createAlert
            ? [
                ...current.alerts,
                createOwnerAlert(decision.createAlert, guestText, responseTime),
              ]
            : current.alerts;

          return {
            ...current,
            messages: [...current.messages, assistantMessage],
            unresolvedQuestions,
            alerts,
            lastIntent: classification.intent,
            lastPriority: decision.priority,
            suggestedAction: decision.actionSuggested,
          };
        });
        setIsTyping(false);
      }, 640);
    },
    [isTyping]
  );

  const resetDemo = useCallback(() => {
    if (typingTimer.current) {
      window.clearTimeout(typingTimer.current);
    }
    setSnapshot(initialSnapshot);
    setInputValue("");
    setIsTyping(false);
    setCopied(false);
    window.localStorage.removeItem(storageKey);
  }, []);

  const summary = useMemo(() => buildOwnerSummary(snapshot), [snapshot]);

  const copySummary = useCallback(() => {
    void navigator.clipboard?.writeText(summary);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }, [summary]);

  return (
    <main>
      <Hero />
      <LandingSections />
      <section
        className="mx-auto grid w-full max-w-7xl gap-5 px-5 py-5 md:px-8 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-start"
        id="chat"
      >
        <ChatWindow
          apartmentName={`${demoProperty.name} — ${demoProperty.location}`}
          inputValue={inputValue}
          isTyping={isTyping}
          messages={snapshot.messages}
          onInputChange={setInputValue}
          onSubmit={handleSubmit}
        />
        <OwnerPanel
          copied={copied}
          propertyName={demoProperty.name}
          snapshot={snapshot}
          onCopySummary={copySummary}
          onReset={resetDemo}
        />
      </section>
    </main>
  );
}

function LandingSections() {
  return (
    <section className="border-b border-line bg-bone">
      <div className="mx-auto grid w-full max-w-7xl gap-5 px-5 py-5 md:px-8">
        <div className="border border-line bg-paper p-5">
          <p className="font-mono text-[11px] font-semibold uppercase text-terracotta">
            Beneficios principales
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article className="border border-line bg-bone p-4" key={benefit.title}>
                  <Icon aria-hidden="true" className="text-terracotta" size={20} />
                  <h2 className="mt-3 text-base font-bold leading-6 text-ink">
                    {benefit.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {benefit.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_390px]">
          <section className="border border-line bg-paper p-5">
            <p className="font-mono text-[11px] font-semibold uppercase text-terracotta">
              Cómo funciona
            </p>
            <h2 className="mt-2 font-semibold text-3xl font-semibold leading-tight text-ink">
              Tu alojamiento, siempre disponible para tus huéspedes.
            </h2>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <article className="border border-line bg-bone p-4" key={step.title}>
                    <div className="flex items-center justify-between gap-3">
                      <Icon aria-hidden="true" className="text-terracotta" size={20} />
                      <span className="font-mono text-[11px] font-semibold uppercase text-muted">
                        Paso {index + 1}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold leading-6 text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <aside className="border border-line bg-paper p-5">
            <p className="font-mono text-[11px] font-semibold uppercase text-terracotta">
              Preguntas típicas
            </p>
            <div className="mt-4 grid gap-2">
              {exampleQuestions.map((question) => (
                <a
                  className="border border-line bg-bone p-3 text-sm font-bold leading-5 text-ink transition hover:bg-clay"
                  href="#chat"
                  key={question}
                >
                  {question}
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">
              Si falta una respuesta confirmada, no improvisa: lo registra para
              que el propietario complete la ficha del alojamiento.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function createUnresolvedQuestion(
  question: string,
  createdAt: string
): UnresolvedQuestion {
  return {
    id: createId("unresolved"),
    question,
    createdAt,
    note: "Añadir respuesta a la ficha del alojamiento",
    status: "pendiente",
  };
}

function createOwnerAlert(
  alert: Omit<OwnerAlert, "id" | "createdAt" | "originalMessage">,
  originalMessage: string,
  createdAt: string
): OwnerAlert {
  return {
    ...alert,
    id: createId("alert"),
    originalMessage,
    createdAt,
  };
}

function buildOwnerSummary(snapshot: DemoSnapshot): string {
  const lines = [
    "Resumen StayGuide IA",
    `Alojamiento: ${demoProperty.name} — ${demoProperty.location}`,
    `Última intención: ${snapshot.lastIntent}`,
    `Prioridad: ${snapshot.lastPriority}`,
    `Acción sugerida: ${snapshot.suggestedAction}`,
    "",
    `Alertas activas: ${snapshot.alerts.length}`,
    ...snapshot.alerts.map(
      (alert) =>
        `- ${alert.priority}: ${alert.type}. Mensaje: "${alert.originalMessage}". Acción: ${alert.actionSuggested}`
    ),
    "",
    `Preguntas no resueltas: ${snapshot.unresolvedQuestions.length}`,
    ...snapshot.unresolvedQuestions.map(
      (question) => `- "${question.question}" · ${question.note}`
    ),
    "",
    "Historial reciente:",
    ...snapshot.messages.slice(-8).map((message) => {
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
