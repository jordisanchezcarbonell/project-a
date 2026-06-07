import type { Incident, UnresolvedQuestion } from "./types";

export const propertyDisplayName = "Apartamento Mar Azul";
export const propertyLocation = "Castelldefels, Barcelona";
export const guestLinkSlug = "stayguide.ai/mar-azul";

export type RecentQuestion = {
  id: string;
  guest: string;
  question: string;
  topic: string;
  answeredAt: string;
  resolved: boolean;
};

export const dashboardStats = {
  answeredThisWeek: 48,
  openIncidents: 2,
  unresolved: 3,
  timeSaved: "4h 30min",
  knowledgeCompletion: 82,
};

export const recentQuestions: RecentQuestion[] = [
  {
    id: "rq-1",
    guest: "Laura G.",
    question: "¿Cuál es la contraseña del WiFi?",
    topic: "WiFi",
    answeredAt: "Hoy · 10:24",
    resolved: true,
  },
  {
    id: "rq-2",
    guest: "Marc P.",
    question: "¿Dónde puedo aparcar el coche?",
    topic: "Parking",
    answeredAt: "Hoy · 09:51",
    resolved: true,
  },
  {
    id: "rq-3",
    guest: "Sophie L.",
    question: "No sale agua caliente en la ducha",
    topic: "Agua caliente",
    answeredAt: "Ayer · 22:08",
    resolved: false,
  },
  {
    id: "rq-4",
    guest: "Daniel R.",
    question: "¿A qué hora es el check-out?",
    topic: "Check-out",
    answeredAt: "Ayer · 18:40",
    resolved: true,
  },
  {
    id: "rq-5",
    guest: "Emma T.",
    question: "¿Hay una farmacia cerca?",
    topic: "Guía local",
    answeredAt: "Ayer · 12:15",
    resolved: true,
  },
];

export const seedIncidents: Incident[] = [
  {
    id: "inc-1",
    type: "Agua caliente no funciona",
    property: propertyDisplayName,
    guest: "Sophie L.",
    priority: "Alta",
    status: "pendiente",
    lastMessage: "El huésped indica que no sale agua caliente.",
    actionSuggested:
      "Revisar el termo del lavadero o avisar a mantenimiento hoy mismo.",
    createdAt: "Ayer · 22:08",
  },
  {
    id: "inc-2",
    type: "Problema con el check-in",
    property: propertyDisplayName,
    guest: "Andrea M.",
    priority: "Media",
    status: "en_revision",
    lastMessage: "El huésped no encuentra la caja de llaves.",
    actionSuggested:
      "Enviar foto de la ubicación de la caja y confirmar el código de acceso.",
    createdAt: "Ayer · 16:30",
  },
  {
    id: "inc-3",
    type: "Pregunta sobre parking privado",
    property: propertyDisplayName,
    guest: "Tomás V.",
    priority: "Baja",
    status: "pendiente_kb",
    lastMessage:
      "El huésped pregunta si existe una plaza de parking privada incluida.",
    actionSuggested:
      "Añadir información de parking privado a la base de conocimiento.",
    createdAt: "Hace 2 días · 11:05",
  },
];

export const seedUnresolved: UnresolvedQuestion[] = [
  {
    id: "unr-1",
    question: "¿El apartamento tiene plaza de parking privada incluida?",
    provisionalAnswer:
      "No tengo información confirmada sobre parking privado en este alojamiento. He registrado tu pregunta para que el propietario la revise.",
    createdAt: "Hace 2 días · 11:05",
    status: "pendiente",
  },
  {
    id: "unr-2",
    question: "¿Se admiten mascotas pequeñas?",
    provisionalAnswer:
      "No tengo confirmado si se admiten mascotas en este apartamento. Voy a registrar la pregunta para el propietario.",
    createdAt: "Hace 3 días · 19:42",
    status: "pendiente",
  },
  {
    id: "unr-3",
    question: "¿Hay cuna disponible para bebé?",
    provisionalAnswer:
      "No dispongo de esa información todavía. Registro tu pregunta para que el propietario pueda responderte.",
    createdAt: "Hace 4 días · 08:17",
    status: "pendiente",
  },
];
