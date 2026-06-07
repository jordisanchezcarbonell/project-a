"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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

function createUnresolvedQuestion(
  question: string,
  createdAt: string
): UnresolvedQuestion {
  return {
    id: createId("unresolved"),
    question,
    createdAt,
    note: "Añadir respuesta a la base de conocimiento",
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
