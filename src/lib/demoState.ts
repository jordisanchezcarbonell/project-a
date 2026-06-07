import type { ChatMessage, DemoSnapshot } from "./types";

export const initialAssistantMessage: ChatMessage = {
  id: "assistant-welcome",
  sender: "assistant",
  text: "Hola, soy el asistente virtual de Apartamento Brisa Mediterránea. Puedo ayudarte con WiFi, parking, check-out, agua caliente, piscina, acceso y recomendaciones cercanas.",
  createdAt: new Date(2026, 0, 1, 15, 0, 0).toISOString(),
};

export const initialSnapshot: DemoSnapshot = {
  messages: [initialAssistantMessage],
  unresolvedQuestions: [],
  alerts: [],
  lastIntent: "desconocido",
  lastPriority: "Baja",
  suggestedAction: "Esperando la primera pregunta del huésped.",
};

export const storageKey = "stayguide-ia-demo-state-v1";

export function createId(prefix: string): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
