import type { Classification, Intent } from "./types";

const emergencyTerms = [
  "fuego",
  "incendio",
  "humo",
  "inundacion",
  "fuga de agua",
  "fuga",
  "olor a gas",
  "gas",
  "robo",
  "ladron",
  "accidente",
  "emergencia medica",
  "medico",
  "ambulancia",
  "no puedo entrar",
  "no entramos",
  "cerradura rota",
  "puerta rota",
];

const intentTerms: Record<
  Exclude<Intent, "emergencia" | "desconocido">,
  string[]
> = {
  saludo: [
    "hola",
    "buenas",
    "buenos dias",
    "buenos días",
    "buenas tardes",
    "buenas noches",
    "hey",
    "holi",
    "hello",
    "ola",
  ],
  agradecimiento: [
    "gracias",
    "muchas gracias",
    "mil gracias",
    "perfecto",
    "genial",
    "ok",
    "okay",
    "vale",
    "de acuerdo",
    "todo bien",
    "listo",
  ],
  wifi: [
    "wifi",
    "wi fi",
    "internet",
    "contrasena wifi",
    "contraseña wifi",
    "clave wifi",
    "red",
    "no tengo wifi",
  ],
  parking: [
    "parking",
    "aparcamiento",
    "aparcar",
    "aparcamos",
    "garaje",
    "coche",
    "plaza",
    "donde aparco",
  ],
  agua_caliente: [
    "agua caliente",
    "ducha fria",
    "ducha fría",
    "no sale agua caliente",
    "termo",
    "caldera",
    "agua fria",
  ],
  aire_acondicionado: [
    "aire acondicionado",
    "aire",
    "mando blanco",
    "frio",
    "calor",
    "climatizacion",
    "ac",
  ],
  piscina: ["piscina", "pool", "banarme", "bañarme", "tumbona", "socorrista"],
  basura: ["basura", "contenedor", "contenedores", "reciclaje", "tirar basura"],
  checkin: ["check in", "check-in", "entrada", "llegada", "a que hora entro"],
  checkout: [
    "check out",
    "check-out",
    "checkout",
    "salida",
    "a que hora me voy",
    "hora me voy",
    "dejar apartamento",
  ],
  farmacia: ["farmacia", "medicina", "medicamento", "farmaceutico", "ibuprofeno"],
  supermercado: ["supermercado", "mercadona", "comprar comida", "super", "compra"],
  restaurantes: ["restaurante", "restaurantes", "cenar", "comer", "tapas", "neptuno"],
  normas: ["normas", "fiesta", "fumar", "silencio", "ruido", "mascotas"],
  acceso: ["codigo", "código", "pin", "puerta", "entrada", "no abre", "abre"],
  llaves: ["llave", "llaves", "caja", "cajetin", "cajetín", "lockbox"],
  propietario: [
    "propietario",
    "dueno",
    "dueño",
    "contactar",
    "contacto",
    "hablar con alguien",
    "persona",
    "humano",
    "llamar",
    "telefono",
    "pago",
    "pagos",
    "pagar",
    "dinero",
    "cobro",
    "cobrado",
    "fianza",
    "reclamacion",
    "reclamación",
    "reclamar",
    "devolucion",
    "devolución",
    "reembolso",
    "refund",
    "compensacion",
    "compensación",
  ],
};

export function classifyGuestMessage(message: string): Classification {
  const normalizedMessage = normalize(message);

  if (!normalizedMessage) {
    return { intent: "desconocido", confidence: 0, matchedTerms: [] };
  }

  const emergencyMatches = collectMatches(normalizedMessage, emergencyTerms);
  if (emergencyMatches.length > 0) {
    return {
      intent: "emergencia",
      confidence: 0.96,
      matchedTerms: emergencyMatches,
    };
  }

  const ranked = Object.entries(intentTerms)
    .map(([intent, terms]) => {
      const matchedTerms = collectMatches(normalizedMessage, terms);
      return {
        intent: intent as Exclude<Intent, "emergencia" | "desconocido">,
        matchedTerms,
        score: matchedTerms.length,
      };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const winner = ranked[0];
  if (!winner) {
    return { intent: "desconocido", confidence: 0.2, matchedTerms: [] };
  }

  return {
    intent: winner.intent,
    confidence: Math.min(0.92, 0.58 + winner.score * 0.12),
    matchedTerms: winner.matchedTerms,
  };
}

export function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function collectMatches(message: string, terms: string[]): string[] {
  const words = new Set(message.split(" ").filter(Boolean));

  return terms.filter((term) => {
    const normalizedTerm = normalize(term);
    if (!normalizedTerm) {
      return false;
    }

    return normalizedTerm.includes(" ")
      ? message.includes(normalizedTerm)
      : words.has(normalizedTerm) ||
          Array.from(words).some((word) => isCloseWord(word, normalizedTerm));
  });
}

function isCloseWord(word: string, target: string): boolean {
  if (target.length < 5 || word.length < 5) {
    return false;
  }

  return levenshtein(word, target) <= 1;
}

function levenshtein(a: string, b: string): number {
  const previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  const current = Array.from({ length: b.length + 1 }, () => 0);

  for (let i = 1; i <= a.length; i += 1) {
    current[0] = i;

    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + cost
      );
    }

    previous.splice(0, previous.length, ...current);
  }

  return previous[b.length];
}
