import { findConfirmedAnswer } from "./demoState";
import type {
  Classification,
  ConfirmedAnswer,
  MessageResource,
  Priority,
  PropertyKnowledge,
  ResponseDecision,
} from "./types";

const priorityByIntent: Record<Classification["intent"], Priority> = {
  saludo: "Baja",
  agradecimiento: "Baja",
  wifi: "Baja",
  parking: "Baja",
  agua_caliente: "Alta",
  aire_acondicionado: "Media",
  piscina: "Baja",
  basura: "Baja",
  checkin: "Baja",
  checkout: "Baja",
  farmacia: "Baja",
  supermercado: "Baja",
  restaurantes: "Baja",
  normas: "Baja",
  acceso: "Alta",
  llaves: "Media",
  emergencia: "Urgente",
  propietario: "Alta",
  desconocido: "Media",
};

export function buildAssistantResponse(
  classification: Classification,
  property: PropertyKnowledge,
  context: { confirmedAnswers?: ConfirmedAnswer[]; rawQuestion?: string } = {},
): ResponseDecision {
  const priority = priorityByIntent[classification.intent];

  if (classification.intent === "desconocido" && context.rawQuestion) {
    const match = findConfirmedAnswer(
      context.rawQuestion,
      context.confirmedAnswers ?? [],
    );
    if (match) {
      return {
        priority: "Baja",
        actionSuggested:
          "Respuesta confirmada por el propietario en una pregunta previa.",
        text: match.answer,
      };
    }
  }

  switch (classification.intent) {
    case "saludo":
      return {
        priority,
        actionSuggested: "Sin acción. Mensaje social de bienvenida.",
        text: `Hola, soy la guía privada de ${property.name}. Puedo ayudarte con llegada, WiFi, aparcamiento, agua caliente, servicios cercanos o avisar al propietario si hace falta.`,
      };
    case "agradecimiento":
      return {
        priority,
        actionSuggested: "Sin acción. Conversación cerrada correctamente.",
        text: "De nada. Si necesitas cualquier otra cosa del apartamento, pregúntame por aquí.",
      };
    case "wifi":
      return {
        priority,
        actionSuggested: "Sin acción. Respuesta directa sobre WiFi.",
        text: `La red WiFi es ${property.wifi.network} y la contraseña es ${property.wifi.password}. Si no aparece, acércate al salón y vuelve a buscar la red.`,
      };
    case "parking":
      return {
        priority,
        actionSuggested: "Sin acción. Respuesta directa sobre parking.",
        text: `Sobre el aparcamiento: ${property.parking.instructions}`,
        resources: [
          mapResource(
            "Ver zonas de aparcamiento",
            "Avenida del Mar Castelldefels aparcamiento público"
          ),
          mapResource(
            "Abrir ubicación aproximada",
            "Apartamento Mar Azul Castelldefels"
          ),
        ],
      };
    case "agua_caliente": {
      const hotWater = property.facilities.aguaCaliente as {
        location: string;
        recoveryTime: string;
      };

      return {
        priority,
        actionSuggested:
          "Comprobar si el huésped confirma que el termo sigue sin funcionar.",
        text: `En ${property.name} el termo eléctrico está dentro del ${hotWater.location}. Comprueba primero que el interruptor esté encendido. Si se ha usado mucha agua caliente, espera entre ${hotWater.recoveryTime} para que el depósito vuelva a calentarse. Si después sigue sin funcionar, puedo avisar al propietario.`,
      };
    }
    case "aire_acondicionado": {
      const air = property.facilities.aireAcondicionado as {
        location: string;
        instructions: string;
      };

      return {
        priority,
        actionSuggested:
          "Sin acción inicial. Revisar solo si el huésped indica fallo persistente.",
        text: `El aire acondicionado se controla con el ${air.location}. ${air.instructions}`,
      };
    }
    case "piscina": {
      const pool = property.facilities.piscina as {
        schedule: string;
        instructions: string;
      };

      return {
        priority,
        actionSuggested: "Sin acción. Respuesta directa sobre piscina.",
        text: `La piscina está abierta de ${pool.schedule}. ${pool.instructions}`,
        resources: [
          {
            label: "Foto/ubicación piscina",
            note: "Recurso demo pendiente de subir",
            type: "image",
            url: "/assets/marina-demo-photos.png",
          },
        ],
      };
    }
    case "basura": {
      const trash = property.facilities.basura as { location: string };

      return {
        priority,
        actionSuggested: "Sin acción. Respuesta directa sobre basura.",
        text: `Puedes tirar la basura en ${trash.location} Antes del check-out, deja el apartamento sin bolsas dentro.`,
        resources: [
          mapResource(
            "Ver punto de contenedores",
            "contenedores Avenida del Mar Castelldefels"
          ),
        ],
      };
    }
    case "checkin":
      return {
        priority,
        actionSuggested: "Sin acción. Respuesta directa sobre check-in.",
        text: `El check-in es desde las ${property.checkin.time}. ${property.checkin.instructions}`,
      };
    case "checkout":
      return {
        priority,
        actionSuggested: "Sin acción. Respuesta directa sobre check-out.",
        text: `El check-out es hasta las ${property.checkout.time}. ${property.checkout.instructions}`,
      };
    case "farmacia": {
      const pharmacy = property.localRecommendations.farmacia as {
        name: string;
        distance: string;
      };

      return {
        priority,
        actionSuggested: "Sin acción. Respuesta directa sobre farmacia.",
        text: `La farmacia cercana es ${pharmacy.name}, a ${pharmacy.distance}. Si necesitas una farmacia de guardia, lo mejor es confirmarlo antes de ir.`,
        resources: [
          mapResource(
            "Abrir farmacia en Maps",
            "Farmacia Mar Castelldefels Avenida del Mar"
          ),
          phoneResource("Llamar farmacia", "+34936600000"),
        ],
      };
    }
    case "supermercado": {
      const market = property.localRecommendations.supermercado as {
        name: string;
        distance: string;
      };

      return {
        priority,
        actionSuggested: "Sin acción. Respuesta directa sobre supermercado.",
        text: `El supermercado recomendado es ${market.name}, a ${market.distance}.`,
        resources: [
          mapResource(
            "Abrir supermercado en Maps",
            "Carrefour Express Castelldefels Avenida del Mar"
          ),
        ],
      };
    }
    case "restaurantes": {
      const restaurant = property.localRecommendations.restaurante as {
        name: string;
        location: string;
      };

      return {
        priority,
        actionSuggested: "Sin acción. Respuesta directa sobre restaurantes.",
        text: `Para comer cerca, recomendamos ${restaurant.name}, ${restaurant.location}. Suele encajar bien para una cena tranquila cerca del mar.`,
        resources: [
          mapResource("Abrir restaurante en Maps", "La Brisa Castelldefels"),
        ],
      };
    }
    case "normas":
      return {
        priority,
        actionSuggested: "Sin acción. Respuesta directa sobre normas.",
        text: `Normas principales: ${property.rules.join(" ")} Gracias por cuidar el apartamento y respetar el descanso de la comunidad.`,
      };
    case "acceso":
      return {
        priority,
        actionSuggested:
          "Revisar acceso si el huésped confirma que el código o mando no funciona.",
        text: `${property.access.instructions} Si el código no responde, introdúcelo despacio y comprueba que no estás usando la contraseña WiFi. Si sigues sin poder acceder, puedo avisar al propietario.`,
        resources: [
          mapResource(
            "Abrir ubicación del alojamiento",
            "Apartamento Mar Azul Castelldefels"
          ),
          {
            label: "Foto caja de llaves",
            note: "Imagen demo para orientar al huésped",
            type: "image",
            url: "/assets/marina-demo-photos.png",
          },
        ],
      };
    case "llaves":
      return {
        priority,
        actionSuggested: "Sin acción inicial. Revisar si el huésped no encuentra la caja.",
        text: property.keys.instructions,
        resources: [
          {
            label: "Foto caja de llaves",
            note: "Imagen demo para orientar al huésped",
            type: "image",
            url: "/assets/marina-demo-photos.png",
          },
        ],
      };
    case "emergencia":
      return {
        priority,
        actionSuggested:
          "Contactar con el huésped cuanto antes y revisar la incidencia.",
        createAlert: {
          type: "Incidencia urgente",
          priority: "Urgente",
          actionSuggested:
            "Llamar al huésped y valorar intervención inmediata.",
        },
        text: "Esto parece una incidencia importante. Si hay peligro personal, fuego, humo, robo, fuga importante o emergencia médica, llama primero al 112. También voy a registrar una alerta urgente para el propietario.",
      };
    case "propietario":
      return {
        priority,
        actionSuggested:
          "Responder personalmente. Si el tema es pago, reclamación o devolución, no automatizar la respuesta.",
        createAlert: {
          type: "Solicitud de contacto humano",
          priority: "Alta",
          actionSuggested:
            "Revisar la conversación y contactar con el huésped. No responder sin revisión a pagos, reclamaciones o devoluciones.",
        },
        text: "Registro tu solicitud para que el propietario revise el caso. Para temas de pagos, reclamaciones o devoluciones prefiero esperar revisión humana y evitar indicaciones incorrectas. Si es urgente o hay peligro, llama primero al 112.",
      };
    case "desconocido":
      return {
        priority,
        actionSuggested: "Añadir esta respuesta a la ficha del alojamiento.",
        createUnresolved: true,
        text: "No tengo información confirmada sobre eso en este alojamiento. Para evitar darte una indicación incorrecta, voy a registrar la pregunta para que el propietario pueda revisarla.",
      };
  }
}

function mapResource(label: string, query: string): MessageResource {
  return {
    label,
    note: "Enlace orientativo de demo",
    type: "map",
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      query
    )}`,
  };
}

function phoneResource(label: string, phoneNumber: string): MessageResource {
  return {
    label,
    type: "phone",
    url: `tel:${phoneNumber}`,
  };
}
