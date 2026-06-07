export type Locale = "es" | "en";

export type Intent =
  | "saludo"
  | "agradecimiento"
  | "wifi"
  | "parking"
  | "agua_caliente"
  | "aire_acondicionado"
  | "piscina"
  | "basura"
  | "checkin"
  | "checkout"
  | "farmacia"
  | "supermercado"
  | "restaurantes"
  | "normas"
  | "acceso"
  | "llaves"
  | "emergencia"
  | "propietario"
  | "desconocido";

export type Priority = "Baja" | "Media" | "Alta" | "Urgente";

export type Sender = "guest" | "assistant";

export type MessageResource = {
  label: string;
  note?: string;
  type: "map" | "phone" | "web" | "image";
  url: string;
};

export type PropertyKnowledge = {
  id: string;
  name: string;
  location: string;
  language: Locale[];
  basics: {
    type: string;
    capacity: number;
    bedrooms: number;
    bathrooms: number;
    guestProfile: string[];
  };
  wifi: {
    network: string;
    password: string;
    troubleshooting: string[];
  };
  parking: {
    type: string;
    instructions: string;
  };
  checkin: {
    time: string;
    instructions: string;
  };
  checkout: {
    time: string;
    instructions: string;
  };
  access: {
    instructions: string;
    codeHelp: string[];
  };
  keys: {
    instructions: string;
  };
  rules: string[];
  facilities: Record<string, unknown>;
  localRecommendations: Record<string, unknown>;
  emergencyRules: string[];
  ownerContact: {
    label: string;
    instructions: string;
  };
};

export type Classification = {
  intent: Intent;
  confidence: number;
  matchedTerms: string[];
};

export type ChatMessage = {
  id: string;
  sender: Sender;
  text: string;
  createdAt: string;
  intent?: Intent;
  priority?: Priority;
  resources?: MessageResource[];
};

export type UnresolvedQuestion = {
  id: string;
  question: string;
  createdAt: string;
  note: "Añadir respuesta a la ficha del alojamiento";
  status: "pendiente";
};

export type OwnerAlert = {
  id: string;
  type: string;
  originalMessage: string;
  priority: Priority;
  actionSuggested: string;
  createdAt: string;
};

export type ResponseDecision = {
  text: string;
  priority: Priority;
  actionSuggested: string;
  createUnresolved?: boolean;
  createAlert?: Omit<OwnerAlert, "id" | "createdAt" | "originalMessage">;
  resources?: MessageResource[];
};

export type ConfirmedAnswer = {
  id: string;
  question: string;
  answer: string;
  createdAt: string;
};

export type PropertyOverrides = {
  name?: string;
  wifi?: { network?: string; password?: string };
  parking?: { instructions?: string };
  checkin?: { time?: string; instructions?: string };
  checkout?: { time?: string; instructions?: string };
};

export type DemoSnapshot = {
  messages: ChatMessage[];
  unresolvedQuestions: UnresolvedQuestion[];
  alerts: OwnerAlert[];
  lastIntent: Intent;
  lastPriority: Priority;
  suggestedAction: string;
  confirmedAnswers: ConfirmedAnswer[];
  propertyOverrides: PropertyOverrides;
};
