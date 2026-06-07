import { demoProperty } from "./propertyKnowledge";
import type {
  ChatMessage,
  ConfirmedAnswer,
  DemoSnapshot,
  PropertyKnowledge,
  PropertyOverrides,
} from "./types";

export const initialChatMessages: ChatMessage[] = [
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

export const initialAlerts: DemoSnapshot["alerts"] = [
  {
    id: "alert-hotwater",
    type: "Agua caliente",
    originalMessage: "No sale agua caliente.",
    priority: "Alta",
    actionSuggested: "Revisar interruptor del termo o contactar con técnico.",
    createdAt: "2026-06-07T16:38:20.000Z",
  },
];

export const initialSnapshot: DemoSnapshot = {
  messages: initialChatMessages,
  unresolvedQuestions: [],
  alerts: initialAlerts,
  lastIntent: "agua_caliente",
  lastPriority: "Alta",
  suggestedAction: "Revisar interruptor del termo o contactar con técnico.",
  confirmedAnswers: [],
  propertyOverrides: {},
};

export const storageKey = "stayguide-ia-demo-state-v1";
export const snapshotEventName = "stayguide-snapshot-change";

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

export function applyPropertyOverrides(
  property: PropertyKnowledge,
  overrides: PropertyOverrides,
): PropertyKnowledge {
  return {
    ...property,
    name: overrides.name ?? property.name,
    wifi: {
      ...property.wifi,
      network: overrides.wifi?.network ?? property.wifi.network,
      password: overrides.wifi?.password ?? property.wifi.password,
    },
    parking: {
      ...property.parking,
      instructions:
        overrides.parking?.instructions ?? property.parking.instructions,
    },
    checkin: {
      time: overrides.checkin?.time ?? property.checkin.time,
      instructions:
        overrides.checkin?.instructions ?? property.checkin.instructions,
    },
    checkout: {
      time: overrides.checkout?.time ?? property.checkout.time,
      instructions:
        overrides.checkout?.instructions ?? property.checkout.instructions,
    },
  };
}

export function getMergedProperty(
  overrides: PropertyOverrides,
): PropertyKnowledge {
  return applyPropertyOverrides(demoProperty, overrides);
}

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function findConfirmedAnswer(
  question: string,
  confirmed: ConfirmedAnswer[],
): ConfirmedAnswer | null {
  if (confirmed.length === 0) return null;
  const normalizedQuestion = normalizeText(question);
  const questionWords = new Set(
    normalizedQuestion.split(" ").filter((word) => word.length >= 4),
  );
  if (questionWords.size === 0) return null;

  let bestMatch: ConfirmedAnswer | null = null;
  let bestScore = 0;

  for (const entry of confirmed) {
    const normalizedEntry = normalizeText(entry.question);
    if (normalizedQuestion === normalizedEntry) {
      return entry;
    }
    if (
      normalizedQuestion.includes(normalizedEntry) ||
      normalizedEntry.includes(normalizedQuestion)
    ) {
      return entry;
    }
    const entryWords = normalizedEntry.split(" ").filter((w) => w.length >= 4);
    const overlap = entryWords.filter((word) => questionWords.has(word)).length;
    if (overlap > bestScore) {
      bestScore = overlap;
      bestMatch = entry;
    }
  }

  return bestScore >= 2 ? bestMatch : null;
}
