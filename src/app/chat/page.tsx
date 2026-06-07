"use client";

import Link from "next/link";
import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  CheckCircle2,
  Link2,
  MessageCircle,
  MoreVertical,
  Paperclip,
  RotateCcw,
  Send,
  Shield,
  Smile,
} from "lucide-react";
import { DemoNav } from "@/components/DemoNav";
import { classifyGuestMessage } from "@/lib/classifier";
import { createId, storageKey } from "@/lib/demoState";
import { demoProperty } from "@/lib/propertyKnowledge";
import { buildAssistantResponse } from "@/lib/responses";
import { fullPropertyName } from "@/lib/screens";
import type {
  ChatMessage,
  DemoSnapshot,
  Intent,
  MessageResource,
  OwnerAlert,
  Priority,
  UnresolvedQuestion,
} from "@/lib/types";

const initialChatMessages: ChatMessage[] = [
  {
    id: "chat-welcome",
    sender: "assistant",
    text: "Hola Laura, bienvenida a Mar Azul. Soy la guía del apartamento. Puedes preguntarme sobre WiFi, llegada, parking, normas o la zona.",
    createdAt: "2026-06-07T16:02:00.000Z",
    priority: "Baja",
  },
  {
    id: "chat-wifi-guest",
    sender: "guest",
    text: "Hola, ¿cuál es la contraseña del WiFi?",
    createdAt: "2026-06-07T16:04:00.000Z",
    intent: "wifi",
  },
  {
    id: "chat-wifi-guide",
    sender: "assistant",
    text: "La red WiFi es MarAzul_Guest y la contraseña es playa2026. También la encontrarás en la tarjeta blanca junto al router del salón.",
    createdAt: "2026-06-07T16:04:20.000Z",
    intent: "wifi",
    priority: "Baja",
  },
  {
    id: "chat-parking-guest",
    sender: "guest",
    text: "¿Dónde puedo aparcar?",
    createdAt: "2026-06-07T16:06:00.000Z",
    intent: "parking",
  },
  {
    id: "chat-parking-guide",
    sender: "assistant",
    text: "Puedes aparcar gratuitamente en la calle del apartamento. Si no encuentras sitio, el parking público más cercano está a 4 minutos andando, en la Avenida del Mar.",
    createdAt: "2026-06-07T16:06:20.000Z",
    intent: "parking",
    priority: "Baja",
  },
  {
    id: "chat-hotwater-guest",
    sender: "guest",
    text: "No sale agua caliente.",
    createdAt: "2026-06-07T16:38:00.000Z",
    intent: "agua_caliente",
  },
  {
    id: "chat-hotwater-guide",
    sender: "assistant",
    text: "Siento la molestia. Primero revisa que el interruptor del termo esté encendido; está dentro del armario del lavadero. Si sigue sin funcionar, voy a registrar una incidencia para avisar al propietario.",
    createdAt: "2026-06-07T16:38:20.000Z",
    intent: "agua_caliente",
    priority: "Alta",
  },
];

const initialAlerts: OwnerAlert[] = [
  {
    id: "alert-hotwater",
    type: "Agua caliente",
    originalMessage: "No sale agua caliente.",
    priority: "Alta",
    actionSuggested: "Revisar interruptor del termo o contactar con técnico.",
    createdAt: "2026-06-07T16:38:20.000Z",
  },
];

const quickPrompts = [
  "¿A qué hora es el check-out?",
  "¿Hay farmacia cerca?",
  "¿Restaurantes recomendados?",
  "No puedo entrar al apartamento",
];

const intentLabels: Record<Intent, string> = {
  acceso: "Acceso",
  agradecimiento: "Gracias",
  agua_caliente: "Agua caliente",
  aire_acondicionado: "Aire acondicionado",
  basura: "Basura",
  checkin: "Check-in",
  checkout: "Check-out",
  desconocido: "Pregunta pendiente",
  emergencia: "Emergencia",
  farmacia: "Farmacia",
  llaves: "Llaves",
  normas: "Normas",
  parking: "Parking",
  piscina: "Piscina",
  propietario: "Contacto propietario",
  restaurantes: "Restaurantes",
  saludo: "Saludo",
  supermercado: "Supermercado",
  wifi: "WiFi",
};

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [alerts, setAlerts] = useState<OwnerAlert[]>(initialAlerts);
  const [unresolved, setUnresolved] = useState<UnresolvedQuestion[]>([]);
  const [input, setInput] = useState("");
  const [lastIntent, setLastIntent] = useState<Intent>("agua_caliente");
  const [lastPriority, setLastPriority] = useState<Priority>("Alta");
  const [suggestedAction, setSuggestedAction] = useState(
    "Revisar interruptor del termo o contactar con técnico."
  );
  const [ownerNotified, setOwnerNotified] = useState(false);
  const [hasLoadedStoredState, setHasLoadedStoredState] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        const snapshot = JSON.parse(stored) as Partial<DemoSnapshot>;
        if (snapshot.messages?.length) {
          setMessages(snapshot.messages);
          setAlerts(snapshot.alerts ?? []);
          setUnresolved(snapshot.unresolvedQuestions ?? []);
          setLastIntent(snapshot.lastIntent ?? "desconocido");
          setLastPriority(snapshot.lastPriority ?? "Baja");
          setSuggestedAction(
            snapshot.suggestedAction ?? "Esperando la siguiente pregunta."
          );
        }
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    } finally {
      setHasLoadedStoredState(true);
    }
  }, []);

  useEffect(() => {
    if (!hasLoadedStoredState) {
      return;
    }

    const snapshot: DemoSnapshot = {
      alerts,
      lastIntent,
      lastPriority,
      messages,
      suggestedAction,
      unresolvedQuestions: unresolved,
    };
    window.localStorage.setItem(storageKey, JSON.stringify(snapshot));
  }, [
    alerts,
    hasLoadedStoredState,
    lastIntent,
    lastPriority,
    messages,
    suggestedAction,
    unresolved,
  ]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      behavior: "smooth",
      top: scrollRef.current.scrollHeight,
    });
  }, [messages.length]);

  const stats = useMemo(
    () => ({
      incidents: alerts.length,
      messages: messages.length,
      resolved: messages.filter((message) => message.sender === "assistant")
        .length,
      unresolved: unresolved.length,
    }),
    [alerts.length, messages, unresolved.length]
  );

  const latestAlert = alerts[0];

  function resetDemo() {
    setMessages(initialChatMessages);
    setAlerts(initialAlerts);
    setUnresolved([]);
    setInput("");
    setLastIntent("agua_caliente");
    setLastPriority("Alta");
    setSuggestedAction("Revisar interruptor del termo o contactar con técnico.");
    setOwnerNotified(false);
    window.localStorage.removeItem(storageKey);
  }

  function sendMessage(value = input) {
    const trimmed = value.trim();
    if (!trimmed) {
      return;
    }

    const createdAt = new Date().toISOString();
    const classification = classifyGuestMessage(trimmed);
    const decision = buildAssistantResponse(classification, demoProperty);
    const guestMessage: ChatMessage = {
      createdAt,
      id: createId("guest"),
      intent: classification.intent,
      sender: "guest",
      text: trimmed,
    };
    const assistantMessage: ChatMessage = {
      createdAt: new Date(Date.now() + 400).toISOString(),
      id: createId("guide"),
      intent: classification.intent,
      priority: decision.priority,
      resources: decision.resources,
      sender: "assistant",
      text: decision.text,
    };

    setInput("");
    setMessages((current) => [...current, guestMessage, assistantMessage]);
    setLastIntent(classification.intent);
    setLastPriority(decision.priority);
    setSuggestedAction(decision.actionSuggested);

    if (decision.createUnresolved) {
      setUnresolved((current) => [
        {
          createdAt,
          id: createId("question"),
          note: "Añadir respuesta a la ficha del alojamiento",
          question: trimmed,
          status: "pendiente",
        },
        ...current,
      ]);
    }

    const shouldCreateAlert =
      decision.createAlert ||
      decision.priority === "Alta" ||
      decision.priority === "Urgente";

    if (shouldCreateAlert) {
      const alert: OwnerAlert = {
        actionSuggested:
          decision.createAlert?.actionSuggested ?? decision.actionSuggested,
        createdAt,
        id: createId("alert"),
        originalMessage: trimmed,
        priority: decision.createAlert?.priority ?? decision.priority,
        type: decision.createAlert?.type ?? intentLabels[classification.intent],
      };
      setAlerts((current) => [alert, ...current]);
      setOwnerNotified(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  return (
    <main className="min-h-screen bg-neutral-50 pb-28 text-neutral-900">
      <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <Link
          className="inline-flex items-center gap-1.5 text-sm font-bold text-neutral-600 hover:text-accent-700"
          href="/dashboard"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Volver al dashboard
        </Link>
        <div className="mt-4">
          <p className="text-xs font-bold uppercase text-accent-600">
            Conversación demo
          </p>
          <h1 className="mt-2 font-semibold text-3xl font-semibold leading-tight text-neutral-900 sm:text-4xl">
            Chat huésped
          </h1>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-neutral-600">
            Escribe como huésped y la guía responde con la información de{" "}
            {fullPropertyName}. Las incidencias y preguntas pendientes se
            registran durante la demo.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:px-8">
        <aside className="space-y-4">
          <section className="rounded-lg border border-neutral-100 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-red-400 text-lg font-bold text-white">
                L
              </div>
              <div>
                <p className="font-bold text-neutral-900">Laura García</p>
                <p className="text-sm text-neutral-500">3 noches · 2 huéspedes</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Info label="Llegada" value="Hoy, 16:00" />
              <Info label="Salida" value="Vie, 11:00" />
            </div>
            <div className="mt-3 rounded-lg border border-neutral-200 bg-neutral-50 p-3">
              <p className="text-xs font-bold uppercase text-neutral-500">
                Alojamiento
              </p>
              <p className="mt-1 text-sm font-bold text-neutral-900">
                {fullPropertyName}
              </p>
            </div>
          </section>

          <section className="rounded-lg border border-emerald-200 bg-emerald-50 p-5">
            <p className="flex items-center gap-2 text-xs font-bold uppercase text-emerald-700">
              <MessageCircle aria-hidden="true" size={15} />
              Estado de la guía
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <Stat value={String(stats.messages)} label="Mensajes" />
              <Stat value={String(stats.resolved)} label="Resueltos" />
              <Stat value={String(stats.incidents)} label="Incidencias" />
            </div>
            <div className="mt-4 rounded-lg bg-white/70 p-3 text-sm leading-6 text-emerald-900">
              <p>
                Última intención: <b>{intentLabels[lastIntent]}</b>
              </p>
              <p>
                Prioridad: <b>{lastPriority}</b>
              </p>
              {stats.unresolved > 0 ? (
                <p>
                  Preguntas pendientes: <b>{stats.unresolved}</b>
                </p>
              ) : null}
            </div>
          </section>

          {latestAlert ? (
            <section className="rounded-lg border border-red-200 bg-red-50 p-5">
              <p className="flex items-center gap-2 font-bold text-neutral-900">
                <AlertTriangle
                  aria-hidden="true"
                  className="text-red-500"
                  size={18}
                />
                Incidencia detectada
              </p>
              <p className="mt-1 text-sm text-neutral-600">
                {latestAlert.type} · prioridad {latestAlert.priority.toLowerCase()}
              </p>
              <p className="mt-3 text-sm leading-6 text-neutral-700">
                {latestAlert.actionSuggested}
              </p>
              <button
                className={`mt-3 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-white ${
                  ownerNotified
                    ? "bg-emerald-600"
                    : "bg-red-500 hover:bg-red-600"
                }`}
                onClick={() => setOwnerNotified(true)}
                type="button"
              >
                <Bell aria-hidden="true" size={15} />
                {ownerNotified ? "Propietario avisado" : "Avisar al propietario"}
              </button>
            </section>
          ) : null}

          <button
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-bold text-neutral-800 hover:border-accent-300 hover:text-accent-700"
            onClick={resetDemo}
            type="button"
          >
            <RotateCcw aria-hidden="true" size={16} />
            Reiniciar demo
          </button>
        </aside>

        <section className="flex min-h-[720px] flex-col overflow-hidden rounded-lg border border-neutral-100 bg-white shadow-xs">
          <header className="flex items-center gap-3 border-b border-neutral-100 px-5 py-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500 to-emerald-400 text-white">
              <MessageCircle aria-hidden="true" size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold text-neutral-900">
                Mar Azul · Guía del huésped
              </p>
              <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                En línea · responde al instante
              </p>
            </div>
            <button
              aria-label="Más opciones"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100"
              type="button"
            >
              <MoreVertical aria-hidden="true" size={18} />
            </button>
          </header>

          <div
            className="chat-scroll flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-neutral-50 to-white px-4 py-5 sm:px-6"
            ref={scrollRef}
          >
            <DayDivider />
            {messages.map((message) => (
              <Bubble key={message.id} message={message} />
            ))}
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-600">
                <Shield aria-hidden="true" size={13} />
                Solo el propietario verá esta conversación
              </span>
            </div>
          </div>

          <footer className="border-t border-neutral-100 bg-white p-4">
            <form onSubmit={handleSubmit}>
              <div className="flex items-end gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2">
                <button
                  aria-label="Adjuntar"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-white"
                  type="button"
                >
                  <Paperclip aria-hidden="true" size={17} />
                </button>
                <textarea
                  aria-label="Mensaje del huésped"
                  className="max-h-32 min-h-9 flex-1 resize-none bg-transparent py-2 text-sm outline-none"
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Escribe un mensaje..."
                  rows={1}
                  value={input}
                />
                <button
                  aria-label="Emoji"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-white"
                  type="button"
                >
                  <Smile aria-hidden="true" size={17} />
                </button>
                <button
                  aria-label="Enviar"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent-600 text-white transition hover:bg-accent-700 disabled:opacity-40"
                  disabled={!input.trim()}
                  type="submit"
                >
                  <Send aria-hidden="true" size={17} />
                </button>
              </div>
            </form>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {quickPrompts.map((item) => (
                <button
                  className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-200"
                  key={item}
                  onClick={() => sendMessage(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </footer>
        </section>
      </div>
      <DemoNav />
    </main>
  );
}

function Bubble({ message }: { message: ChatMessage }) {
  const guest = message.sender === "guest";
  const isIncident =
    !guest && (message.priority === "Alta" || message.priority === "Urgente");

  return (
    <article className={`flex ${guest ? "justify-end" : "justify-start"}`}>
      <div className="max-w-[82%]">
        <div
          className={`rounded-lg px-4 py-2.5 text-sm leading-6 shadow-sm ${
            guest
              ? "bg-accent-600 text-white"
              : "border border-neutral-100 bg-white text-neutral-800"
          }`}
        >
          <p className="whitespace-pre-line">{message.text}</p>
          {message.resources?.length ? (
            <ResourceLinks resources={message.resources} />
          ) : null}
          {isIncident ? (
            <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-red-500">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase">
                <AlertTriangle aria-hidden="true" size={13} />
                Incidencia detectada: {intentLabels[message.intent ?? "desconocido"]}
              </p>
            </div>
          ) : null}
        </div>
        <p className={`mt-1 text-xs text-neutral-400 ${guest ? "text-right" : ""}`}>
          {formatTime(message.createdAt)}
          {!guest ? (
            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-1.5 py-0.5 font-bold text-emerald-700">
              <CheckCircle2 aria-hidden="true" size={11} />
              Respondido
            </span>
          ) : null}
        </p>
      </div>
    </article>
  );
}

function ResourceLinks({ resources }: { resources: MessageResource[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {resources.map((resource) => (
        <a
          className="inline-flex items-center gap-1.5 rounded-lg border border-accent-100 bg-accent-50 px-2.5 py-1.5 text-xs font-bold text-accent-700 hover:bg-accent-100"
          href={resource.url}
          key={`${resource.type}-${resource.label}`}
          rel="noreferrer"
          target={resource.type === "phone" ? undefined : "_blank"}
        >
          <Link2 aria-hidden="true" size={13} />
          {resource.label}
        </a>
      ))}
    </div>
  );
}

function DayDivider() {
  return (
    <div className="flex items-center gap-3">
      <div className="h-px flex-1 bg-neutral-100" />
      <span className="text-xs font-bold uppercase text-neutral-400">Hoy</span>
      <div className="h-px flex-1 bg-neutral-100" />
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2">
      <p className="text-[10px] font-bold uppercase text-neutral-500">{label}</p>
      <p className="mt-1 text-sm font-bold text-neutral-900">{value}</p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-emerald-100 bg-white p-2">
      <p className="font-semibold text-2xl font-semibold text-emerald-700">{value}</p>
      <p className="text-[10px] font-bold uppercase text-neutral-500">{label}</p>
    </div>
  );
}

function formatTime(value: string): string {
  return new Intl.DateTimeFormat("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
