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
  provisionalAnswer: string;
  createdAt: string;
  status: "pendiente" | "resuelto";
};

export type IncidentStatus =
  | "pendiente"
  | "en_revision"
  | "resuelto"
  | "pendiente_kb";

export type Incident = {
  id: string;
  type: string;
  property: string;
  guest: string;
  priority: Priority;
  status: IncidentStatus;
  lastMessage: string;
  actionSuggested: string;
  createdAt: string;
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

export type DemoSnapshot = {
  messages: ChatMessage[];
  unresolvedQuestions: UnresolvedQuestion[];
  alerts: OwnerAlert[];
  lastIntent: Intent;
  lastPriority: Priority;
  suggestedAction: string;
};
