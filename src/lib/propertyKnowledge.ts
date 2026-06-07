import type { PropertyKnowledge } from "./types";

export const demoProperty: PropertyKnowledge = {
  id: "apartamento-mar-azul-castelldefels",
  name: "Apartamento Mar Azul",
  location: "Castelldefels",
  language: ["es", "en"],
  basics: {
    type: "Apartamento de playa",
    capacity: 4,
    bedrooms: 2,
    bathrooms: 1,
    guestProfile: ["familias", "parejas"],
  },
  wifi: {
    network: "MarAzul_Guest",
    password: "playa2026",
    troubleshooting: [
      "Comprueba que estás conectado a la red de invitados.",
      "Acércate al salón si la señal es baja; el router está junto a la televisión.",
      "Si no aparece la red, espera un minuto y vuelve a buscar.",
    ],
  },
  parking: {
    type: "Aparcamiento gratuito en calles cercanas, sin plaza privada asignada",
    instructions:
      "Puedes aparcar gratuitamente en la calle del apartamento. Si no encuentras sitio, el parking público más cercano está a 4 minutos andando, en la Avenida del Mar. Evita vados, accesos a garajes y zonas reservadas.",
  },
  checkin: {
    time: "16:00",
    instructions:
      "La entrada está disponible desde las 16:00. Usa el enlace privado o las instrucciones de WhatsApp enviadas antes del check-in.",
  },
  checkout: {
    time: "11:00",
    instructions:
      "Antes de salir, apaga luces y aire acondicionado, baja la basura y deja las llaves en la caja indicada.",
  },
  access: {
    instructions:
      "El acceso se realiza con caja de llaves junto al portal principal. El código de ejemplo de la demo es 4421.",
    codeHelp: [
      "Introduce el código despacio.",
      "Comprueba que estás usando el código de entrada, no la contraseña WiFi.",
      "Cierra bien la puerta antes de repetir el intento.",
    ],
  },
  keys: {
    instructions:
      "La caja de llaves está junto al portal principal. Abre la tapa, introduce el código y baja la pestaña frontal.",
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
      location: "armario del lavadero",
      recoveryTime: "20 y 30 minutos",
    },
    basura: {
      location:
        "contenedores de la esquina de Avenida del Mar con Calle 12.",
    },
    electrodomesticos: {
      instructions:
        "Lavadora en el lavadero, lavavajillas bajo la encimera y cafetera de cápsulas en la cocina.",
    },
  },
  localRecommendations: {
    farmacia: {
      name: "Farmacia Mar",
      distance: "3 minutos andando",
    },
    supermercado: {
      name: "Carrefour Express",
      distance: "2 minutos andando",
    },
    restaurante: {
      name: "La Brisa",
      location: "a 5 minutos andando, cocina mediterránea",
    },
    playa: {
      name: "Playa de Castelldefels",
      distance: "3 minutos andando",
    },
    transporte: {
      instructions:
        "La estación de cercanías R2 está a 10 minutos andando y el autobús L97 pasa cerca del apartamento.",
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
