# StayGuide IA - Decisiones de MVP desde WhatsApp

Este documento resume las decisiones de producto acordadas en la conversación con Sara y las convierte en criterios de implementación.

## Dirección principal

StayGuide IA no debe empezar como "un bot de WhatsApp". Debe empezar como un **manual inteligente personalizado por alojamiento**:

1. Se crea una plantilla maestra vacía con toda la información que necesita el asistente.
2. Esa plantilla se convierte en cuestionario para que el propietario rellene o revise datos.
3. Con esa información se decide:
   - qué responde el asistente;
   - qué pregunta de seguimiento hace;
   - qué imagen, mapa o enlace muestra;
   - qué no debe decir;
   - cuándo avisa al propietario.
4. Primero se valida la lógica en chat web.
5. Si funciona, se conecta el mismo motor a WhatsApp Cloud API.

## MVP actual

Objetivo: probar la lógica con el menor coste posible.

Incluye:

- Chat web.
- 1 apartamento ficticio.
- Español.
- 5 a 10 preguntas típicas para primera demo.
- Panel simple de propietario con conversaciones, alertas y preguntas no resueltas.
- Base de conocimiento mockeada.
- Escalado cuando hay incidencias, emergencias o temas delicados.

No incluye:

- WhatsApp Cloud API en la primera fase.
- Integración Airbnb.
- Integración Booking.
- Facturación automática.
- Pagos.
- Reclamaciones/devoluciones automatizadas.
- App móvil propia.
- Panel complejo multiempresa.
- Apertura de cerraduras inteligentes.
- CRM.
- Interpretación de notas de voz.
- Predicción de incidencias.
- Automatización para cientos de propiedades.

## Fase 1 - Validar lógica en chat web

Alcance recomendado:

- 1 apartamento ficticio: Apartamento Brisa Mediterránea - Mojácar.
- 6 bloques:
  - Llegada.
  - Apartamento.
  - Ocio.
  - Servicios.
  - Gastronomía.
  - Emergencias.
- 4 o 5 preguntas bien resueltas por bloque.
- Respuestas cortas, específicas y seguras.
- Registro de no resueltas.
- Alertas al propietario.
- Sin coste de WhatsApp.

Criterio: mejor 5 respuestas muy buenas que 500 respuestas flojas.

## Fase 2 - Canal WhatsApp

Solo cuando el modelo lógico esté validado:

- Alta Meta Business.
- Verificación del negocio.
- Número dedicado.
- Webhook de WhatsApp Cloud API.
- Plantilla de bienvenida aprobada.
- Manejo de ventana de 24 horas.
- Mismo motor de clasificación/respuestas que el chat web.
- Seguir con 1 apartamento antes de escalar.

Riesgo: WhatsApp Cloud API tiene coste y configuración operativa. Conviene no entrar ahí hasta que la demo web ya demuestre valor.

## Seguridad y temas delicados

### Códigos, cajas de llaves y acceso

En demo pueden existir códigos ficticios, pero en producción:

- Solo se muestran a huésped identificado.
- Solo se muestran durante fechas de reserva válidas.
- Nunca se envían si la identidad no está validada.
- Si el código falla, se guía con pasos básicos y se escala.
- No se dan instrucciones para forzar caja, puerta o cerradura.

### Pagos, reclamaciones y devoluciones

No automatizar:

- pagos;
- cobros;
- fianzas;
- reclamaciones;
- devoluciones;
- reembolsos;
- compensaciones.

Regla de producto:

> Si el chat detecta que el huésped habla de dinero, reclamación o devolución, responde de forma prudente y deriva al propietario.

## Modelo operativo

Hay dos formas de rellenar alojamientos:

1. **Servicio gestionado:** el equipo de StayGuide rellena la plantilla del propietario.
2. **Autoservicio simple:** el gestor entra en una web y añade o revisa la información de sus pisos.

Para MVP conviene priorizar:

- que el propietario pueda revisar la información;
- que el equipo pueda importarla de una plantilla;
- dejar el autoservicio completo para más adelante.

## Idea de producto vendible

Mensaje comercial:

> "Nos rellenas o revisas una plantilla de tu apartamento y el asistente ya puede responder las preguntas repetitivas de tus huéspedes. Si no sabe algo o hay un problema, te avisa."

Valor:

- Menos mensajes repetitivos.
- Menos riesgo de respuestas inventadas.
- Mejor experiencia para el huésped.
- Propietario solo interviene cuando hace falta.

## Próxima decisión

Antes de seguir ampliando código, elegir:

1. ¿La demo web debe enseñar un **chat de huésped** solamente?
2. ¿O debe enseñar también una **vista gestor** donde se ve/revisa la plantilla de información?

Recomendación: añadir una vista simple de "Base de información del alojamiento" en la demo, no un login real todavía.
