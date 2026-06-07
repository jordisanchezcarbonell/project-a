import type { PropertyKnowledge } from "./types";

export const demoProperty: PropertyKnowledge = {
  id: "brisa-mediterranea-mojacar",
  name: "Apartamento Brisa Mediterránea",
  location: "Mojácar, Almería",
  language: ["es", "en"],
  basics: {
    type: "Apartamento de playa",
    capacity: 4,
    bedrooms: 2,
    bathrooms: 1,
    guestProfile: ["familias", "parejas"],
  },
  wifi: {
    network: "BrisaMediterranea_Guest",
    password: "Brisa2026!",
    troubleshooting: [
      "Comprueba que estás conectado a la red de invitados.",
      "Acércate al salón si la señal es baja.",
      "Si no aparece la red, espera un minuto y vuelve a buscar.",
    ],
  },
  parking: {
    type: "Aparcamiento gratuito en calles cercanas, sin plaza privada asignada",
    instructions:
      "El apartamento no tiene plaza privada. Normalmente hay aparcamiento gratuito cerca de la urbanización y junto a Mojácar Playa, pero en temporada alta puede requerir unos minutos de búsqueda. Evita vados, accesos a garajes y zonas reservadas.",
  },
  checkin: {
    time: "15:00",
    instructions:
      "La entrada está disponible desde las 15:00. Usa el enlace privado o el código de llegada enviado antes del check-in.",
  },
  checkout: {
    time: "11:00",
    instructions:
      "Antes de salir, apaga luces y aire acondicionado, baja la basura y deja las llaves en la caja indicada.",
  },
  access: {
    instructions:
      "El acceso se realiza con código y caja de llaves junto a la puerta del apartamento.",
    codeHelp: [
      "Introduce el código despacio.",
      "Comprueba que estás usando el código de entrada, no la contraseña WiFi.",
      "Cierra bien la puerta antes de repetir el intento.",
    ],
  },
  keys: {
    instructions:
      "La caja de llaves está junto a la puerta del apartamento. Abre la tapa, introduce el código y baja la pestaña frontal.",
  },
  rules: [
    "No fiestas.",
    "No fumar.",
    "Silencio de 22:00 a 09:00.",
  ],
  facilities: {
    piscina: {
      schedule: "10:00 a 21:00",
      instructions: "Piscina comunitaria abierta en temporada.",
    },
    aireAcondicionado: {
      location: "mando blanco en el salón",
      instructions:
        "Pulsa encendido, selecciona modo frío y ajusta la temperatura entre 23 y 25 grados.",
    },
    aguaCaliente: {
      system: "Termo eléctrico",
      location: "armario de la cocina",
      recoveryTime: "20 y 30 minutos",
    },
    basura: {
      location:
        "Contenedores al salir de la urbanización, junto a la puerta principal.",
    },
  },
  localRecommendations: {
    farmacia: {
      name: "Farmacia Playa Mojácar",
      distance: "6 minutos andando",
    },
    supermercado: {
      name: "Mercadona",
      distance: "8 minutos en coche",
    },
    restaurante: {
      name: "Restaurante Neptuno",
      location: "Frente al paseo marítimo",
    },
  },
  emergencyRules: [
    "Si hay peligro personal, llama primero al 112.",
    "Si hay fuego, humo, robo, fuga importante o emergencia médica, prioriza tu seguridad.",
    "El propietario debe recibir una alerta urgente.",
  ],
  ownerContact: {
    label: "Propietario",
    instructions:
      "Si necesitas contacto humano, puedo registrar una solicitud para que el propietario revise el caso.",
  },
};
