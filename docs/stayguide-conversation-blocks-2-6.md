# StayGuide IA - Base conversacional bloques 2 a 6

Este documento completa la demo conversacional de Apartamento Brisa Mediterránea - Mojácar. Está escrito como base de producto para convertir después cada consulta en knowledge items, intents, respuestas, recursos y reglas de escalado.

Notas de demo:

- La información del apartamento es ficticia pero concreta para enseñar el producto.
- Las recomendaciones locales usan datos públicos consultados en junio de 2026 y deben verificarse antes de producción.
- Los enlaces de mapas son de demo. En producción deben sustituirse por enlaces reales del propietario.
- Los códigos de acceso solo deben mostrarse a huéspedes identificados y dentro de sus fechas de reserva.

## Bloque 2 - Apartamento

### APTO-01

**Bloque:** Apartamento

**Tema:** Contraseña del WiFi

**Intención:** `wifi`

**Formas posibles de preguntarlo**

- ¿Cuál es la contraseña del WiFi?
- ¿Me pasas la clave del wifi?
- No tengo wifi.
- ¿Cómo me conecto a internet?
- ¿Cuál es la red?
- ¿La contraseña está en algún sitio?
- El wifi no va.
- No aparece la red.
- Internet va lento.
- Wi fi?

**Respuesta inicial del asistente**

La red WiFi del Apartamento Brisa Mediterránea es `BrisaMediterranea_Guest` y la contraseña es `Brisa2026!`. Si no aparece en tu móvil, acércate al salón y vuelve a buscar la red.

**Procedimiento paso a paso**

1. Abre los ajustes de WiFi de tu móvil.
2. Selecciona la red `BrisaMediterranea_Guest`.
3. Introduce la contraseña `Brisa2026!`, respetando mayúsculas y el signo final.
4. Si no aparece la red, espera 30 segundos y vuelve a buscar.
5. Si sigue sin funcionar, dime si la red aparece o no aparece.

**Información concreta**

- Red: `BrisaMediterranea_Guest`.
- Contraseña: `Brisa2026!`.
- Mejor zona de señal: salón y terraza.
- En producción no se mostraría la contraseña si la identidad o las fechas de reserva no están validadas.

**Recursos necesarios**

- `foto_tarjeta_wifi_salon.jpg`
- `qr_wifi_brisa_mediterranea.png`
- Pantalla de ejemplo con red y contraseña.

**Pregunta de seguimiento**

¿La red `BrisaMediterranea_Guest` aparece en tu móvil?

**Escalado**

Escalar si:

- La red no aparece en varios dispositivos.
- El huésped confirma que la contraseña no funciona tras dos intentos.
- El router parece apagado o sin luces.

**Mensaje al propietario**

Incidencia: WiFi  
Apartamento: Brisa Mediterránea  
Resumen: el huésped indica problema con la red WiFi. Se le ha dado red, contraseña y pasos básicos. Sigue sin conexión.  
Prioridad: media

**Información prohibida**

- No prometer velocidad mínima.
- No pedir al huésped que reinicie equipos eléctricos si no están identificados.
- No mostrar credenciales a usuarios no validados en producción.

**Nivel de riesgo:** bajo

**Confianza:** alta

**Acción esperada:** `responder_y_preguntar`

### APTO-02

**Bloque:** Apartamento

**Tema:** Agua caliente

**Intención:** `agua_caliente`

**Formas posibles de preguntarlo**

- No tengo agua caliente.
- No sale agua caliente.
- La ducha está fría.
- Sale fría.
- No va el termo.
- ¿Dónde está el termo?
- El agua no calienta.
- ¿Cómo se enciende la caldera?
- Nos hemos duchado y ya no hay agua.
- El agua caliente dura poco.

**Respuesta inicial del asistente**

En el Apartamento Brisa Mediterránea el agua caliente funciona con un termo eléctrico situado en el armario de la cocina. Comprueba primero que el interruptor esté encendido. Si se ha usado mucha agua caliente, puede tardar entre 20 y 30 minutos en recuperarse.

**Procedimiento paso a paso**

1. Abre el armario blanco de la cocina.
2. Localiza el termo eléctrico.
3. Comprueba que el interruptor esté encendido.
4. Si varias personas se han duchado seguidas, espera entre 20 y 30 minutos.
5. Prueba de nuevo el agua caliente.
6. Si sigue sin funcionar, no manipules el termo y avísame para escalarlo.

**Información concreta**

- Sistema: termo eléctrico.
- Ubicación: armario de la cocina.
- Tiempo de recuperación orientativo: 20 a 30 minutos.
- Riesgo: no manipular cableado, enchufes ni el aparato.

**Recursos necesarios**

- `foto_termo_cocina.jpg`
- `foto_interruptor_termo.jpg`
- Mini guía visual con "encendido/apagado".

**Pregunta de seguimiento**

¿El interruptor del termo está encendido?

**Escalado**

Escalar si:

- El interruptor está encendido y sigue saliendo fría.
- El termo gotea.
- Hay olor extraño, ruido fuerte o salto del diferencial.
- El huésped necesita agua caliente por una situación sensible.

**Mensaje al propietario**

Incidencia: agua caliente  
Apartamento: Brisa Mediterránea  
Resumen: el huésped indica que no hay agua caliente. Se le ha indicado comprobar el interruptor del termo y esperar 20 a 30 minutos. Sigue sin funcionar o hay señal de avería.  
Prioridad: alta

**Información prohibida**

- No indicar reparaciones internas del termo.
- No decir que es una caldera de gas si el sistema definido es termo eléctrico.
- No recomendar manipular cables o enchufes.

**Nivel de riesgo:** alto

**Confianza:** alta

**Acción esperada:** `responder_y_preguntar`

### APTO-03

**Bloque:** Apartamento

**Tema:** Vitrocerámica

**Intención:** `vitroceramica`

**Formas posibles de preguntarlo**

- ¿Cómo funciona la vitrocerámica?
- No sé encender la vitro.
- La cocina no calienta.
- ¿Cómo se desbloquea la placa?
- La vitro pone una L.
- No va la placa.
- ¿Dónde se enciende la cocina?
- ¿Cómo cocino?
- La vitro no responde.
- ¿Tiene inducción?

**Respuesta inicial del asistente**

La vitrocerámica está en la cocina y se controla desde el panel táctil frontal. Si aparece una `L`, probablemente está bloqueada. Mantén pulsado el icono de candado unos segundos y después selecciona la zona de cocción.

**Procedimiento paso a paso**

1. Coloca una sartén o cazo sobre la zona de cocción.
2. Pulsa el botón de encendido del panel táctil.
3. Si aparece `L`, mantén pulsado el candado 3 segundos.
4. Selecciona la zona que quieres usar.
5. Sube la potencia con `+` y bájala con `-`.
6. Al terminar, apaga la placa y comprueba que no queda calor residual.

**Información concreta**

- Ubicación: cocina.
- Tipo de interacción: panel táctil.
- Bloqueo infantil: icono de candado.
- Advertencia: no dejar paños, plástico ni utensilios sobre la placa caliente.

**Recursos necesarios**

- `foto_vitro_panel.jpg`
- `foto_icono_candado_vitro.jpg`
- Clip corto de desbloqueo.

**Pregunta de seguimiento**

¿Ves una letra `L` o un icono de candado en la placa?

**Escalado**

Escalar si:

- La placa no enciende tras comprobar el bloqueo.
- Salta la luz al encenderla.
- Hay olor a quemado o chispa.
- El huésped indica daño visible.

**Mensaje al propietario**

Incidencia: vitrocerámica  
Apartamento: Brisa Mediterránea  
Resumen: el huésped no puede usar la vitro. Se le ha explicado encendido y desbloqueo. Sigue sin responder o hay señal eléctrica anómala.  
Prioridad: media

**Información prohibida**

- No dar instrucciones para abrir la placa.
- No recomendar desmontar fusibles.
- No asegurar compatibilidad con todos los recipientes si no está confirmada.

**Nivel de riesgo:** medio

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### APTO-04

**Bloque:** Apartamento

**Tema:** Aire acondicionado

**Intención:** `aire_acondicionado`

**Formas posibles de preguntarlo**

- ¿Cómo se enciende el aire acondicionado?
- No funciona el aire.
- ¿Dónde está el mando del aire?
- Tengo calor.
- ¿Cómo pongo frío?
- El mando no responde.
- ¿A qué temperatura lo pongo?
- El aire echa aire caliente.
- ¿Hay aire en el salón?
- AC?

**Respuesta inicial del asistente**

El aire acondicionado se controla con el mando blanco del salón. Pulsa encendido, selecciona modo frío y ajusta la temperatura entre 23 y 25 grados. Cierra puertas y ventanas para que enfríe mejor.

**Procedimiento paso a paso**

1. Busca el mando blanco en el salón.
2. Pulsa el botón de encendido.
3. Selecciona el modo frío, normalmente marcado con un copo de nieve.
4. Ajusta la temperatura entre 23 y 25 grados.
5. Espera 3 a 5 minutos para notar el cambio.
6. Si el mando no responde, comprueba si las pilas están bien colocadas.

**Información concreta**

- Mando: blanco, ubicado en el salón.
- Temperatura recomendada: 23 a 25 grados.
- Uso responsable: apagarlo al salir.
- Eficiencia: cerrar puertas y ventanas.

**Recursos necesarios**

- `foto_mando_aire_salon.jpg`
- `foto_split_aire_salon.jpg`
- Mini guía de botones del mando.

**Pregunta de seguimiento**

¿El mando se enciende cuando pulsas el botón de encendido?

**Escalado**

Escalar si:

- El mando no responde tras revisar pilas.
- El equipo no arranca después de 5 minutos.
- Sale agua del split.
- Salta la luz al encender el aire.

**Mensaje al propietario**

Incidencia: aire acondicionado  
Apartamento: Brisa Mediterránea  
Resumen: el huésped no consigue encender o usar el aire acondicionado. Se le han indicado modo frío, temperatura y revisión básica del mando. Sigue sin funcionar.  
Prioridad: media

**Información prohibida**

- No indicar manipulación del split.
- No prometer una temperatura concreta en plena ola de calor.
- No pedir al huésped que abra tapas técnicas.

**Nivel de riesgo:** medio

**Confianza:** alta

**Acción esperada:** `responder_y_preguntar`

### APTO-05

**Bloque:** Apartamento

**Tema:** Material de playa

**Intención:** `material_playa`

**Formas posibles de preguntarlo**

- ¿Dónde está el material de playa?
- ¿Hay sombrilla?
- ¿Tenéis sillas de playa?
- ¿Hay cubo y pala para niños?
- ¿Dónde están las cosas de la playa?
- ¿Podemos usar la sombrilla?
- ¿Hay toallas de playa?
- ¿Hay juguetes para la arena?
- ¿Hay esterillas?
- Material playa?

**Respuesta inicial del asistente**

El material de playa está guardado en el armario de la entrada. Puedes usar la sombrilla, las esterillas y los juguetes de playa. Por favor, sacúdelos de arena antes de volver a guardarlos.

**Procedimiento paso a paso**

1. Abre el armario de la entrada.
2. Revisa la parte inferior del armario.
3. Usa el material disponible con cuidado.
4. Antes de volver, sacude arena y deja secar si está mojado.
5. Guarda todo en el mismo sitio para los siguientes huéspedes.

**Información concreta**

- Ubicación: armario de la entrada.
- Material de demo: sombrilla, esterillas y juguetes de playa.
- Uso esperado: gratuito y responsable.
- No se confirma disponibilidad de toallas de playa salvo que el propietario las añada al inventario.

**Recursos necesarios**

- `foto_armario_entrada.jpg`
- `foto_material_playa.jpg`
- Inventario visual de objetos disponibles.

**Pregunta de seguimiento**

¿Ves el armario de la entrada al abrir la puerta?

**Escalado**

Escalar si:

- Falta material que aparece en el inventario.
- El huésped informa de un objeto roto o peligroso.
- El huésped necesita material específico no confirmado.

**Mensaje al propietario**

Aviso: material de playa  
Apartamento: Brisa Mediterránea  
Resumen: el huésped pregunta por material de playa o indica que falta/está roto. Revisar inventario para la próxima estancia.  
Prioridad: baja

**Información prohibida**

- No prometer disponibilidad de objetos no inventariados.
- No decir que hay toallas de playa si no está confirmado.
- No responsabilizar al huésped anterior.

**Nivel de riesgo:** bajo

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### APTO-06

**Bloque:** Apartamento

**Tema:** Piscina comunitaria

**Intención:** `piscina`

**Formas posibles de preguntarlo**

- ¿Cuál es el horario de la piscina?
- ¿A qué hora abre la piscina?
- ¿Hasta qué hora podemos bañarnos?
- ¿Hay normas de piscina?
- ¿Pueden ir niños?
- ¿Se puede llevar comida a la piscina?
- ¿Hay que usar pulsera?
- ¿Dónde está la piscina?
- Pool?
- ¿La piscina está abierta?

**Respuesta inicial del asistente**

La piscina comunitaria abre de 10:00 a 21:00. Es una zona compartida: evita música alta, no uses vidrio y acompaña siempre a los niños. Si ves un cartel con normas actualizadas en la entrada, sigue ese cartel.

**Procedimiento paso a paso**

1. Lleva la llave o acceso indicado para zonas comunes.
2. Entra por la puerta de la piscina comunitaria.
3. Respeta el horario de 10:00 a 21:00.
4. Usa ducha si está indicada.
5. No lleves vasos ni botellas de vidrio.
6. Al salir, cierra bien la puerta.

**Información concreta**

- Horario demo: 10:00 a 21:00.
- Tipo: piscina comunitaria.
- Normas: no vidrio, no música alta, menores acompañados.
- Prioridad de fuente: cartel físico de la comunidad.

**Recursos necesarios**

- `foto_entrada_piscina.jpg`
- `foto_normas_piscina.jpg`
- Mapa interno desde el portal hasta la piscina.

**Pregunta de seguimiento**

¿Quieres que te indique cómo llegar a la piscina desde la puerta del apartamento?

**Escalado**

Escalar si:

- La piscina está cerrada dentro del horario sin aviso.
- Hay problema de acceso.
- El huésped informa de incidente o riesgo.

**Mensaje al propietario**

Aviso: piscina comunitaria  
Apartamento: Brisa Mediterránea  
Resumen: el huésped informa de cierre, duda de acceso o incidencia en piscina. Revisar con comunidad si procede.  
Prioridad: baja o media según caso

**Información prohibida**

- No contradecir el cartel físico de la comunidad.
- No prometer apertura todos los días si hay mantenimiento.
- No autorizar normas especiales como fiestas, vidrio o música.

**Nivel de riesgo:** bajo

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

## Bloque 3 - Ocio

### OCIO-01

**Bloque:** Ocio

**Tema:** Kayak

**Intención:** `kayak`

**Formas posibles de preguntarlo**

- ¿Dónde puedo hacer kayak?
- ¿Hay kayak cerca?
- Queremos alquilar kayaks.
- ¿Alguna ruta en kayak?
- ¿Se puede hacer kayak con niños?
- ¿Kayak y snorkel?
- ¿Dónde reservamos kayak?
- ¿Hay excursión en kayak por Mojácar?
- Kayak?
- ¿Me recomiendas una actividad de mar?

**Respuesta inicial del asistente**

Para kayak, una opción práctica es reservar una ruta guiada por la zona de Mojácar o Macenas. Suelen incluir material y, en algunas rutas, parada de snorkel. Te recomiendo confirmar disponibilidad, edad mínima y condiciones del mar antes de ir.

**Procedimiento paso a paso**

1. Elige si queréis ruta guiada o alquiler simple.
2. Comprueba edad mínima y nivel requerido.
3. Revisa el estado del mar y el viento ese día.
4. Reserva con antelación en temporada alta.
5. Lleva bañador, agua, protección solar y calzado que se pueda mojar.

**Información concreta**

- Zona útil: Mojácar Playa, Playa Macenas y costa cercana.
- Operadores de referencia para demo: Mojácar Sport Aventura y Extreme Adventure Mojácar.
- Actividad sensible a viento y oleaje.
- Enlace demo: `https://maps.google.com/?q=kayak+mojacar+macenas`

**Recursos necesarios**

- `mapa_kayak_macenas.jpg`
- Enlace Google Maps a punto de encuentro.
- Foto de actividad kayak/snorkel.
- Enlace de reserva del operador.

**Pregunta de seguimiento**

¿Buscáis una ruta guiada o solo alquilar kayak por vuestra cuenta?

**Escalado**

Escalar si:

- El huésped necesita ayuda para reservar y el propietario ofrece concierge.
- Hay menores, movilidad reducida o condiciones médicas relevantes.
- Preguntan por seguridad en un día de mal tiempo.

**Mensaje al propietario**

Solicitud: recomendación de kayak  
Apartamento: Brisa Mediterránea  
Resumen: el huésped quiere hacer kayak y puede necesitar ayuda de reserva o recomendación de operador.  
Prioridad: baja

**Información prohibida**

- No garantizar disponibilidad ni precios.
- No recomendar salir al mar con bandera roja, viento fuerte o mala visibilidad.
- No asumir que todos los operadores aceptan niños.

**Nivel de riesgo:** medio

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### OCIO-02

**Bloque:** Ocio

**Tema:** Surf y paddle surf para principiantes

**Intención:** `surf_paddle_principiantes`

**Formas posibles de preguntarlo**

- ¿Hay clases de surf?
- ¿Paddle surf para principiantes?
- Nunca hemos hecho surf.
- ¿Dónde alquilo tabla de paddle?
- ¿Hay SUP cerca?
- ¿Clases para niños?
- ¿Se puede aprender en Mojácar?
- ¿Dónde hay escuela de surf?
- Surf principiantes?
- ¿Qué actividad acuática es fácil?

**Respuesta inicial del asistente**

Sí, en la zona hay opciones para iniciarse en surf o paddle surf. Para principiantes, suele ser mejor una clase con monitor que un alquiler libre. Mojácar Surfing ofrece clases y alquiler, y en Garrucha también hay opciones de paddle surf.

**Procedimiento paso a paso**

1. Decide si queréis surf, paddle surf o bodyboard.
2. Para primera vez, reserva clase con monitor.
3. Pregunta por material incluido y seguro.
4. Confirma punto de encuentro, edad mínima y duración.
5. Revisa condiciones de mar el mismo día.

**Información concreta**

- Opción demo: Mojácar Surfing, con actividades en Mojácar y Vera.
- Paddle surf es más accesible con mar calmado.
- Algunas clases incluyen material, monitor y parte teórica.
- Enlace demo: `https://maps.google.com/?q=surf+school+mojacar`

**Recursos necesarios**

- `mapa_surf_mojacar.jpg`
- Enlace a escuela de surf/SUP.
- Foto o tarjeta comparativa surf vs paddle surf.

**Pregunta de seguimiento**

¿Es vuestra primera vez o ya habéis hecho surf o paddle antes?

**Escalado**

Escalar si:

- El huésped pide reserva personalizada.
- Hay niños pequeños y dudas de edad mínima.
- El huésped pregunta por una actividad en condiciones meteorológicas dudosas.

**Mensaje al propietario**

Solicitud: actividad acuática  
Apartamento: Brisa Mediterránea  
Resumen: el huésped pregunta por clases de surf o paddle surf. Puede necesitar recomendación final o ayuda con reserva.  
Prioridad: baja

**Información prohibida**

- No asegurar que una clase estará disponible hoy.
- No recomendar actividad acuática sin confirmar condiciones.
- No decir que no hace falta saber nadar.

**Nivel de riesgo:** medio

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### OCIO-03

**Bloque:** Ocio

**Tema:** Snorkel

**Intención:** `snorkel`

**Formas posibles de preguntarlo**

- ¿Dónde puedo hacer snorkel?
- ¿Hay alguna cala para ver peces?
- ¿Snorkel cerca?
- ¿Dónde está el agua más clara?
- ¿Se puede hacer snorkel con niños?
- Queremos llevar gafas de bucear.
- ¿Algún sitio tranquilo para snorkel?
- ¿Playa Macenas sirve para snorkel?
- ¿Hay excursión con snorkel?
- ¿Dónde bucear con tubo?

**Respuesta inicial del asistente**

Para snorkel, lo más prudente es elegir una zona de agua tranquila y con buena visibilidad, como Macenas o calas hacia el sur en días de mar calmado. Si no conocéis la zona, mejor hacerlo con una ruta guiada de kayak y snorkel.

**Procedimiento paso a paso**

1. Comprueba que el mar esté calmado y haya buena visibilidad.
2. Evita entrar si hay bandera roja, viento fuerte o corrientes.
3. No vayas solo.
4. Usa calzado de agua si la zona es rocosa.
5. Mantén distancia de rocas, barcos y zonas de pesca.

**Información concreta**

- Zonas demo: Playa Macenas y calas hacia el sur de Mojácar.
- Rutas guiadas suelen combinar kayak y snorkel.
- Para niños: siempre acompañados y con mar muy calmado.
- Enlace demo: `https://maps.google.com/?q=Playa+Macenas+Mojacar`

**Recursos necesarios**

- `mapa_snorkel_macenas.jpg`
- Foto de cala recomendada.
- Enlace de actividad kayak + snorkel.
- Aviso visual de seguridad marítima.

**Pregunta de seguimiento**

¿Vais con niños o sois solo adultos?

**Escalado**

Escalar si:

- El huésped pregunta por seguridad con temporal.
- Hay menores o personas que no nadan bien.
- El propietario ofrece una recomendación local más precisa.

**Mensaje al propietario**

Solicitud: snorkel  
Apartamento: Brisa Mediterránea  
Resumen: el huésped busca zona para snorkel. Se le ha recomendado hacerlo solo con mar calmado y valorar ruta guiada.  
Prioridad: baja

**Información prohibida**

- No asegurar que una cala es segura en cualquier condición.
- No recomendar entrar al agua con bandera roja.
- No indicar zonas peligrosas o de acceso complicado sin advertencias.

**Nivel de riesgo:** medio

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### OCIO-04

**Bloque:** Ocio

**Tema:** Excursión recomendada

**Intención:** `excursion_recomendada`

**Formas posibles de preguntarlo**

- ¿Qué excursión recomendáis?
- ¿Qué podemos visitar cerca?
- ¿Algo bonito para ver?
- ¿Excursión de medio día?
- ¿Qué hay cerca de Mojácar?
- ¿Cabo de Gata merece la pena?
- ¿Dónde ir en coche?
- ¿Plan para mañana?
- ¿Algo diferente a la playa?
- Recomendación excursión.

**Respuesta inicial del asistente**

Si tenéis coche, una excursión muy buena es Cabo de Gata, especialmente la zona de Carboneras y Playa de los Muertos, revisando antes acceso y condiciones. Para un plan más familiar y de día completo, Oasys MiniHollywood en Tabernas es una opción muy vistosa.

**Procedimiento paso a paso**

1. Decide si queréis playa natural, pueblo o plan familiar.
2. Revisa tiempo, viento y acceso.
3. Sal temprano en verano para evitar calor y aparcamiento difícil.
4. Lleva agua, protección solar y calzado cómodo.
5. Comprueba horarios y entradas si eliges parque temático.

**Información concreta**

- Plan naturaleza: Cabo de Gata, Carboneras, Playa de los Muertos.
- Plan familiar: Oasys MiniHollywood en Tabernas.
- Plan cercano: paseo por Mojácar Pueblo al atardecer.
- Enlace demo: `https://maps.google.com/?q=Cabo+de+Gata+Carboneras`

**Recursos necesarios**

- `mapa_excursion_cabo_gata.jpg`
- `mapa_mojacar_pueblo_mirador.jpg`
- Enlace a Oasys MiniHollywood.
- Tarjeta "elige tu excursión".

**Pregunta de seguimiento**

¿Preferís naturaleza, plan con niños o cena/paseo al atardecer?

**Escalado**

Escalar si:

- El huésped pide reserva o ruta personalizada.
- Necesita transporte y no tiene coche.
- Hay condiciones meteorológicas de riesgo.

**Mensaje al propietario**

Solicitud: excursión recomendada  
Apartamento: Brisa Mediterránea  
Resumen: el huésped pide plan de ocio. Se le han ofrecido opciones según perfil y se solicita preferencia.  
Prioridad: baja

**Información prohibida**

- No garantizar acceso a playas naturales sin comprobar restricciones.
- No prometer horarios de parques o monumentos sin verificar.
- No minimizar calor o dificultad de aparcamiento en verano.

**Nivel de riesgo:** bajo

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### OCIO-05

**Bloque:** Ocio

**Tema:** Actividad con niños

**Intención:** `actividad_ninos`

**Formas posibles de preguntarlo**

- ¿Qué podemos hacer con niños?
- Plan con peques.
- ¿Hay algo para familias?
- ¿Actividad infantil cerca?
- ¿Qué hacemos si no queremos playa?
- ¿Hay minigolf?
- ¿Karting para niños?
- ¿Parque acuático cerca?
- Plan familiar en Mojácar.
- ¿Algo divertido para esta tarde?

**Respuesta inicial del asistente**

Con niños, una opción fácil cerca es Minigolf Albatros en Mojácar Playa. Si queréis algo más activo, Karting Garrucha está a pocos minutos en coche. En temporada, también podéis valorar AquaVera o una actividad guiada adaptada a familias.

**Procedimiento paso a paso**

1. Elige según edad: minigolf para plan suave, karting para más actividad.
2. Comprueba horarios antes de salir.
3. Si vais en verano, evita las horas centrales de calor.
4. Lleva agua y protección solar.
5. Para actividades acuáticas, confirma edad mínima y condiciones.

**Información concreta**

- Minigolf Albatros: en Mojácar Playa.
- Karting Garrucha: a unos minutos en coche desde Mojácar.
- AquaVera: plan de parque acuático de temporada en la zona.
- Enlace demo: `https://maps.google.com/?q=Minigolf+Albatros+Mojacar`

**Recursos necesarios**

- `mapa_minigolf_albatros.jpg`
- `mapa_karting_garrucha.jpg`
- Tarjeta "planes con niños por edad".

**Pregunta de seguimiento**

¿Qué edades tienen los niños?

**Escalado**

Escalar si:

- El huésped pide una reserva concreta.
- Necesita transporte.
- Hay dudas de accesibilidad o edad mínima.

**Mensaje al propietario**

Solicitud: actividad con niños  
Apartamento: Brisa Mediterránea  
Resumen: el huésped busca plan familiar. Se han sugerido opciones cercanas y se pregunta edad de los niños.  
Prioridad: baja

**Información prohibida**

- No asegurar horarios o apertura de temporada sin verificar.
- No recomendar actividades no aptas por edad.
- No sustituir supervisión adulta.

**Nivel de riesgo:** bajo

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

## Bloque 4 - Gastronomía

### GASTRO-01

**Bloque:** Gastronomía

**Tema:** Comer pescado

**Intención:** `restaurante_pescado`

**Formas posibles de preguntarlo**

- ¿Dónde podemos comer pescado?
- ¿Algún sitio de pescado?
- Queremos arroz o pescado.
- ¿Dónde comer marisco?
- ¿Un restaurante frente al mar?
- ¿Dónde hacen espetos?
- ¿Pescado bueno cerca?
- ¿Restaurante mediterráneo?
- ¿Dónde comer en la playa?
- Pescado?

**Respuesta inicial del asistente**

Para pescado y arroces, una opción muy clara es Restaurante Neptuno, frente al mar en la Playa del Descargador. También puedes valorar Casa Egea si queréis cocina mediterránea más clásica. Conviene reservar en temporada alta.

**Procedimiento paso a paso**

1. Decide si preferís pescado, arroz o cena frente al mar.
2. Comprueba horario y disponibilidad.
3. Reserva si vais en fin de semana o temporada alta.
4. Pregunta por platos del día antes de pedir.

**Información concreta**

- Neptuno: Paseo del Mediterráneo 62E, Playa del Descargador.
- Especialidad demo: pescado, espetos y arroces.
- Casa Egea: cocina mediterránea y productos de Almería.
- Enlace demo: `https://maps.google.com/?q=Restaurante+Neptuno+Mojacar`

**Recursos necesarios**

- `mapa_neptuno_mojacar.jpg`
- Enlace web de Neptuno.
- Foto o tarjeta de recomendación gastronómica.

**Pregunta de seguimiento**

¿Buscáis algo informal o una comida más especial frente al mar?

**Escalado**

Escalar si:

- El huésped pide reserva gestionada por el propietario.
- Hay alergias o restricciones alimentarias importantes.
- El restaurante está cerrado y se necesita alternativa.

**Mensaje al propietario**

Solicitud: restaurante de pescado  
Apartamento: Brisa Mediterránea  
Resumen: el huésped pide recomendación para pescado o arroz. Se ha sugerido Neptuno y se recomienda verificar disponibilidad.  
Prioridad: baja

**Información prohibida**

- No garantizar mesa sin reserva.
- No garantizar precios, carta u horarios actualizados.
- No afirmar que es apto para alergias sin confirmación del local.

**Nivel de riesgo:** bajo

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### GASTRO-02

**Bloque:** Gastronomía

**Tema:** Restaurante económico

**Intención:** `restaurante_economico`

**Formas posibles de preguntarlo**

- ¿Algún restaurante económico?
- ¿Dónde comer barato?
- Sitio bien de precio.
- ¿Menú del día cerca?
- Algo informal para comer.
- ¿Dónde cenar sin gastar mucho?
- Bar de tapas cerca.
- ¿Algún chiringuito barato?
- Económico?
- Vamos con presupuesto ajustado.

**Respuesta inicial del asistente**

Para algo informal y razonable, Chiringuito El Cid suele encajar bien por ubicación de playa y precios contenidos. Otra opción es buscar menú del día en la zona de Mojácar Playa, comprobando el horario antes de ir.

**Procedimiento paso a paso**

1. Decide si queréis chiringuito, tapas o menú del día.
2. Comprueba horario actual en Google Maps.
3. Mira reseñas recientes y carta si está disponible.
4. En temporada alta, llama antes si sois grupo.

**Información concreta**

- Opción demo: Chiringuito El Cid, Paseo del Mediterráneo 34.
- Alternativa demo: menús del día en restaurantes de Mojácar Playa.
- Rango de precios debe verificarse, porque puede cambiar por temporada.
- Enlace demo: `https://maps.google.com/?q=Chiringuito+El+Cid+Mojacar`

**Recursos necesarios**

- `mapa_el_cid_mojacar.jpg`
- Enlace de Google Maps.
- Lista de "opciones económicas cerca".

**Pregunta de seguimiento**

¿Preferís comer de tapas o sentaros a menú?

**Escalado**

Escalar si:

- El huésped necesita recomendación por alergias.
- Pide reserva o alternativa para grupo grande.
- Indica mala experiencia y quiere avisar al propietario.

**Mensaje al propietario**

Solicitud: restaurante económico  
Apartamento: Brisa Mediterránea  
Resumen: el huésped busca opción económica. Se le ha recomendado verificar horarios y carta actual.  
Prioridad: baja

**Información prohibida**

- No prometer que será barato en cualquier temporada.
- No garantizar menú del día sin verificar.
- No recomendar locales cerrados sin comprobación.

**Nivel de riesgo:** bajo

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### GASTRO-03

**Bloque:** Gastronomía

**Tema:** Cena en pareja

**Intención:** `cena_pareja`

**Formas posibles de preguntarlo**

- ¿Dónde cenar en pareja?
- Sitio romántico.
- Queremos una cena especial.
- ¿Restaurante bonito para dos?
- ¿Dónde cenar con vistas?
- Algo para aniversario.
- Cena tranquila frente al mar.
- ¿Un sitio elegante?
- Plan pareja.
- ¿Dónde reservar para esta noche?

**Respuesta inicial del asistente**

Para una cena en pareja, miraría Neptuno si queréis mar y pescado, o Sensations si buscáis una experiencia más cuidada. En ambos casos, lo mejor es reservar y confirmar mesa con antelación.

**Procedimiento paso a paso**

1. Decide si preferís vistas al mar o ambiente más gastronómico.
2. Comprueba disponibilidad para la hora deseada.
3. Reserva, sobre todo en fin de semana.
4. Si es una ocasión especial, indícalo al restaurante.

**Información concreta**

- Neptuno: frente al mar, pescado y arroces.
- Sensations: propuesta de cena más elegante en Mojácar Playa.
- Dolce Vita/Sky Bar puede encajar para copa o vistas.
- Enlace demo: `https://maps.google.com/?q=Sensations+Restaurant+Mojacar`

**Recursos necesarios**

- `mapa_cena_pareja_mojacar.jpg`
- Tarjeta comparativa "mar / elegante / copa".
- Enlaces de reserva.

**Pregunta de seguimiento**

¿Preferís algo frente al mar o un restaurante más tranquilo y elegante?

**Escalado**

Escalar si:

- El huésped pide reserva gestionada.
- Es una ocasión especial con petición concreta.
- Necesita transporte de vuelta.

**Mensaje al propietario**

Solicitud: cena en pareja  
Apartamento: Brisa Mediterránea  
Resumen: el huésped busca restaurante especial. Se han sugerido opciones según ambiente y se recomienda reservar.  
Prioridad: baja

**Información prohibida**

- No prometer mesa, vistas ni precios.
- No inventar disponibilidad.
- No asegurar ambiente silencioso en temporada alta.

**Nivel de riesgo:** bajo

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### GASTRO-04

**Bloque:** Gastronomía

**Tema:** Bar o pub cerca

**Intención:** `bar_pub`

**Formas posibles de preguntarlo**

- ¿Hay un bar cerca?
- ¿Algún pub por aquí?
- ¿Dónde tomar una copa?
- Bar con música.
- ¿Sitio para cócteles?
- ¿Dónde ver deporte?
- ¿Hay ambiente por la noche?
- ¿Un chiringuito para tomar algo?
- Pub cerca?
- ¿Dónde tomar algo después de cenar?

**Respuesta inicial del asistente**

Para tomar algo, Valery Music & Cocktail Bar suele encajar si buscáis cócteles, música o deporte. Si preferís algo de playa y más relajado, Tito's Beach Bar o Solana Beach son buenas referencias. Comprueba horarios antes de ir.

**Procedimiento paso a paso**

1. Decide si queréis copa tranquila, música o ambiente deportivo.
2. Comprueba horario actual.
3. Si vais tarde, revisa opciones de taxi para volver.
4. Respeta el descanso de la comunidad al regresar.

**Información concreta**

- Valery: Paseo del Mediterráneo 213, ambiente de bar/cócteles.
- Tito's Beach Bar: beach bar con comida y cócteles.
- Solana Beach: bar restaurante de playa.
- Enlace demo: `https://maps.google.com/?q=Valery+Bar+Mojacar`

**Recursos necesarios**

- `mapa_bares_mojacar_playa.jpg`
- Enlaces de Google Maps.
- Tarjeta "copa tranquila / música / playa".

**Pregunta de seguimiento**

¿Buscáis tomar una copa tranquila o un sitio con más ambiente?

**Escalado**

Escalar si:

- El huésped necesita taxi.
- Hay quejas de ruido o conflicto.
- Pide una recomendación segura para volver tarde.

**Mensaje al propietario**

Solicitud: bar o pub  
Apartamento: Brisa Mediterránea  
Resumen: el huésped busca sitio para tomar algo. Se han sugerido opciones y se recomienda comprobar horario y vuelta segura.  
Prioridad: baja

**Información prohibida**

- No fomentar ruido al volver al apartamento.
- No garantizar ambiente, música o eventos.
- No recomendar conducir si han bebido alcohol.

**Nivel de riesgo:** bajo

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### GASTRO-05

**Bloque:** Gastronomía

**Tema:** Comida para llevar

**Intención:** `comida_para_llevar`

**Formas posibles de preguntarlo**

- ¿Algún sitio con comida para llevar?
- ¿Dónde pedir takeaway?
- Queremos cenar en casa.
- ¿Hay comida a domicilio?
- ¿Algo para recoger?
- ¿Dónde pedir comida?
- ¿Restaurante para llevar cerca?
- ¿Hay indio para llevar?
- Take away?
- No queremos salir a cenar.

**Respuesta inicial del asistente**

Para comida para llevar, Ganesha Mojácar indica opción de takeaway y puede ser práctico si os apetece comida india. También algunos chiringuitos o restaurantes de Mojácar Playa ofrecen recogida, pero conviene llamar antes para confirmarlo.

**Procedimiento paso a paso**

1. Decide tipo de comida: india, pizza, pescado o tapas.
2. Comprueba en Google Maps si el local acepta pedidos.
3. Llama antes si queréis recoger.
4. Confirma tiempo de preparación y forma de pago.
5. Si pedís delivery, revisad que entreguen en vuestra dirección.

**Información concreta**

- Opción demo: Ganesha Mojácar, con takeaway indicado.
- Algunas opciones de playa pueden tener recogida o delivery, pero cambia por temporada.
- Enlace demo: `https://maps.google.com/?q=Ganesha+Mojacar`

**Recursos necesarios**

- `mapa_takeaway_mojacar.jpg`
- Enlaces a locales con recogida.
- Botón "llamar al restaurante".

**Pregunta de seguimiento**

¿Qué tipo de comida os apetece: pizza, india, pescado o algo rápido?

**Escalado**

Escalar si:

- El huésped tiene alergias.
- Necesita ayuda por barrera de idioma.
- Pide recomendación muy concreta que no está en la base.

**Mensaje al propietario**

Solicitud: comida para llevar  
Apartamento: Brisa Mediterránea  
Resumen: el huésped busca comida para llevar. Se ha sugerido Ganesha y se recomienda confirmar disponibilidad.  
Prioridad: baja

**Información prohibida**

- No garantizar delivery.
- No dar por actualizadas cartas o horarios.
- No asegurar control de alérgenos sin confirmación del local.

**Nivel de riesgo:** bajo

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

## Bloque 5 - Servicios

### SERV-01

**Bloque:** Servicios

**Tema:** Farmacia cercana

**Intención:** `farmacia`

**Formas posibles de preguntarlo**

- ¿Dónde está la farmacia más cercana?
- Necesito una farmacia.
- ¿Hay farmacia cerca?
- ¿Farmacia de guardia?
- Necesito comprar medicina.
- ¿Dónde compro ibuprofeno?
- ¿Farmacia abierta?
- Me encuentro mal, ¿hay farmacia?
- Farmacia?
- ¿Cuál es la farmacia de Mojácar Playa?

**Respuesta inicial del asistente**

La farmacia de referencia en Mojácar Playa es Farmacia Mojácar, en Paseo del Mediterráneo 343, esquina con C/ Piedra Villazar. Antes de ir, comprueba el horario en Google Maps, especialmente por la noche o festivos.

**Procedimiento paso a paso**

1. Abre el enlace de mapa.
2. Comprueba horario actual.
3. Si necesitas farmacia de guardia, verifica en Google Maps o llama antes.
4. Para urgencias médicas, llama al 112 o acude al centro sanitario.

**Información concreta**

- Farmacia: Farmacia Mojácar.
- Dirección: Paseo del Mediterráneo 343, esquina C/ Piedra Villazar 2, Local 1.
- Teléfonos publicados: 950 475 282 / 689 685 958.
- Enlace demo: `https://maps.google.com/?q=Farmacia+Mojacar+Paseo+del+Mediterraneo+343`

**Recursos necesarios**

- `mapa_farmacia_mojacar.jpg`
- Enlace Google Maps.
- Botón "llamar farmacia".

**Pregunta de seguimiento**

¿Necesitas una farmacia abierta ahora o solo saber cuál es la más cercana?

**Escalado**

Escalar si:

- El huésped describe una urgencia médica.
- Necesita transporte y no puede desplazarse.
- La información de guardia no está confirmada.

**Mensaje al propietario**

Aviso: consulta de farmacia  
Apartamento: Brisa Mediterránea  
Resumen: el huésped solicita farmacia o posible farmacia de guardia. Se le ha indicado verificar horario y llamar al 112 si es urgente.  
Prioridad: baja o alta si hay síntomas graves

**Información prohibida**

- No diagnosticar ni recomendar medicamentos concretos.
- No garantizar horario de guardia sin verificar.
- No sustituir atención médica.

**Nivel de riesgo:** bajo

**Confianza:** alta

**Acción esperada:** `responder_y_preguntar`

### SERV-02

**Bloque:** Servicios

**Tema:** Supermercado próximo

**Intención:** `supermercado`

**Formas posibles de preguntarlo**

- ¿Cuál es el supermercado más próximo?
- ¿Dónde compro comida?
- ¿Hay Mercadona cerca?
- Necesito supermercado.
- ¿Dónde comprar agua?
- ¿Hay tienda cerca?
- ¿Super abierto?
- ¿Dónde hago la compra?
- Supermercado?
- ¿Dónde compro cosas para desayunar?

**Respuesta inicial del asistente**

El supermercado más práctico suele ser Mercadona Mojácar, cerca del Parque Comercial, en Avenida de la Luz. Comprueba el horario antes de ir, porque puede cambiar en domingos, festivos o temporada.

**Procedimiento paso a paso**

1. Abre el mapa hacia Mercadona Mojácar.
2. Comprueba el horario actual.
3. Si solo necesitas algo pequeño, busca también tiendas cercanas en Google Maps.
4. Para compra grande, mejor ir en coche.

**Información concreta**

- Supermercado de referencia: Mercadona Mojácar.
- Zona: Avenida de la Luz, cerca del Parque Comercial.
- Enlace demo: `https://maps.google.com/?q=Mercadona+Mojacar+Avenida+de+la+Luz`
- En temporada, los horarios pueden variar.

**Recursos necesarios**

- `mapa_mercadona_mojacar.jpg`
- Botón "abrir en Google Maps".
- Tarjeta "compra grande / compra rápida".

**Pregunta de seguimiento**

¿Necesitas hacer una compra grande o solo comprar algo rápido?

**Escalado**

Escalar si:

- El huésped pide compra previa o servicio especial no incluido.
- Hay movilidad reducida o imposibilidad de desplazamiento.
- Pregunta por una necesidad no contemplada.

**Mensaje al propietario**

Solicitud: supermercado  
Apartamento: Brisa Mediterránea  
Resumen: el huésped pregunta por supermercado o compra. Se le ha indicado Mercadona y se pregunta necesidad concreta.  
Prioridad: baja

**Información prohibida**

- No garantizar horarios actuales.
- No prometer servicio de compra si no está contratado.
- No indicar que hay entrega a domicilio sin confirmarlo.

**Nivel de riesgo:** bajo

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### SERV-03

**Bloque:** Servicios

**Tema:** Centro de salud

**Intención:** `centro_salud`

**Formas posibles de preguntarlo**

- ¿Dónde está el centro de salud?
- Necesito médico.
- ¿Hay ambulatorio cerca?
- ¿Dónde vamos si estamos malos?
- Centro médico?
- ¿Hay urgencias?
- Necesito pediatra.
- ¿Dónde está el médico en Mojácar Playa?
- ¿Me puedes decir un centro sanitario?
- Me encuentro mal.

**Respuesta inicial del asistente**

El centro sanitario público de referencia es el Centro de Salud Mojácar Playa. Si hay peligro, dolor fuerte, accidente o urgencia médica, llama primero al 112.

**Procedimiento paso a paso**

1. Si es una urgencia, llama al 112.
2. Si no es urgente, abre el mapa del Centro de Salud Mojácar Playa.
3. Comprueba teléfono y horario actualizado.
4. Lleva documentación sanitaria o pasaporte si acudes.
5. Si necesitas taxi, puedo indicarte el teléfono.

**Información concreta**

- Centro: Centro de Salud Mojácar Playa.
- Dirección publicada por SAS: Av. Andalucía, 20, 04638 Mojácar.
- Teléfonos publicados: 950 45 16 15 / 950 47 47 31.
- Urgencias centro publicadas: 950 17 53 06.
- Enlace demo: `https://maps.google.com/?q=Centro+de+Salud+Mojacar+Playa`

**Recursos necesarios**

- `mapa_centro_salud_mojacar_playa.jpg`
- Botón "llamar 112".
- Botón "llamar centro de salud".

**Pregunta de seguimiento**

¿Es una urgencia ahora mismo o necesitas una consulta no urgente?

**Escalado**

Escalar si:

- El huésped describe urgencia médica.
- Necesita ambulancia.
- Hay menores, accidente o imposibilidad de desplazarse.

**Mensaje al propietario**

Alerta sanitaria  
Apartamento: Brisa Mediterránea  
Resumen: el huésped pregunta por centro de salud o indica problema médico. Se le ha recomendado 112 si hay urgencia y se ha dado referencia del centro de salud.  
Prioridad: alta o urgente según caso

**Información prohibida**

- No diagnosticar.
- No recomendar medicación.
- No sustituir al 112 ni a profesionales sanitarios.

**Nivel de riesgo:** alto

**Confianza:** alta

**Acción esperada:** `responder_y_preguntar`

### SERV-04

**Bloque:** Servicios

**Tema:** Taxi

**Intención:** `taxi`

**Formas posibles de preguntarlo**

- ¿Cómo puedo pedir un taxi?
- Necesito taxi.
- ¿Hay taxi en Mojácar?
- ¿Número de taxi?
- ¿Taxi al aeropuerto?
- ¿Cómo vuelvo por la noche?
- ¿Me puedes pedir un taxi?
- ¿Taxi para ir al pueblo?
- Radio taxi?
- ¿Hay Uber?

**Respuesta inicial del asistente**

Puedes llamar a Radio Taxi Mojácar en el `950 888 111`. Te recomiendo indicar que estás en Mojácar Playa y confirmar punto exacto de recogida, hora y número de personas.

**Procedimiento paso a paso**

1. Llama al `950 888 111`.
2. Indica ubicación y destino.
3. Confirma número de personas y equipaje.
4. Pide tiempo aproximado de llegada.
5. Si es de noche, espera en una zona visible y segura.

**Información concreta**

- Teléfono taxi publicado en material municipal: 950 888 111.
- Punto de recogida recomendado: puerta principal de la urbanización o punto visible cercano.
- Enlace demo: `tel:+34950888111`

**Recursos necesarios**

- Botón "llamar taxi".
- `mapa_punto_recogida_taxi.jpg`
- Plantilla de mensaje para pedir taxi.

**Pregunta de seguimiento**

¿Quieres que te prepare un mensaje con la dirección para decirla al taxi?

**Escalado**

Escalar si:

- El huésped no consigue taxi y tiene salida urgente.
- Necesita transporte adaptado.
- Hay problema de seguridad por la noche.

**Mensaje al propietario**

Solicitud: taxi  
Apartamento: Brisa Mediterránea  
Resumen: el huésped necesita taxi. Se le ha dado teléfono de Radio Taxi y se ofrece preparar dirección de recogida.  
Prioridad: baja o media si hay urgencia de traslado

**Información prohibida**

- No prometer disponibilidad inmediata.
- No confirmar tarifas sin fuente actualizada.
- No decir que Uber/Cabify funciona si no está confirmado.

**Nivel de riesgo:** bajo

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### SERV-05

**Bloque:** Servicios

**Tema:** Gasolinera

**Intención:** `gasolinera`

**Formas posibles de preguntarlo**

- ¿Hay una gasolinera cerca?
- Necesito gasolina.
- ¿Dónde repostar?
- ¿Gasolinera más próxima?
- ¿Hay diésel cerca?
- ¿Dónde echo gasolina?
- ¿Gasolinera abierta?
- Voy bajo de combustible.
- Repostar cerca.
- ¿Hay una Repsol o Cepsa?

**Respuesta inicial del asistente**

Hay gasolineras en la zona de acceso a Mojácar Playa y alrededores. Una referencia cercana es Repsol en la carretera AL-118, y también aparece CEPSA hacia Los Gurullos. Comprueba en Google Maps cuál te queda mejor y si está abierta.

**Procedimiento paso a paso**

1. Abre Google Maps y busca "gasolinera cerca".
2. Comprueba horario y distancia.
3. Si vas justo de combustible, elige la más cercana, no necesariamente la más barata.
4. Revisa si necesitas gasolina 95, 98 o diésel.

**Información concreta**

- Referencias demo: Repsol en CR AL-118 y CEPSA en Paraje Los Gurullos.
- La cercanía exacta depende de dónde esté el huésped en Mojácar Playa.
- Enlace demo: `https://maps.google.com/?q=gasolinera+Mojacar+Playa`

**Recursos necesarios**

- `mapa_gasolineras_mojacar.jpg`
- Enlace Google Maps.
- Tarjeta "gasolina / diésel / abierta ahora".

**Pregunta de seguimiento**

¿Necesitas la gasolinera más cercana ahora o buscas una concreta como Repsol o CEPSA?

**Escalado**

Escalar si:

- El huésped se ha quedado tirado.
- Necesita asistencia en carretera.
- Hay un problema de seguridad o bloqueo.

**Mensaje al propietario**

Solicitud: gasolinera  
Apartamento: Brisa Mediterránea  
Resumen: el huésped pregunta por gasolinera cercana. Se le ha recomendado verificar Google Maps y elegir según distancia/horario.  
Prioridad: baja

**Información prohibida**

- No garantizar precios de combustible.
- No garantizar apertura 24h sin verificar.
- No indicar rutas peligrosas si el coche está sin combustible.

**Nivel de riesgo:** bajo

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

## Bloque 6 - Emergencias e incidencias

### EMERG-01

**Bloque:** Emergencias

**Tema:** No puedo entrar en el apartamento

**Intención:** `no_puedo_entrar`

**Formas posibles de preguntarlo**

- No puedo entrar en el apartamento.
- El código no funciona.
- No abre la caja de llaves.
- Estamos fuera.
- No podemos acceder.
- La puerta no abre.
- El código da error.
- La llave no gira.
- No entramos.
- Estamos en la puerta y no funciona.

**Respuesta inicial del asistente**

Vamos paso a paso. Comprueba que estás en la puerta correcta y que introduces el código de la caja de llaves despacio. Si después de dos intentos sigue sin abrir, voy a avisar al propietario. En producción, el código solo se mostraría a huéspedes identificados y dentro de la reserva.

**Procedimiento paso a paso**

1. Confirma que estás en Apartamento Brisa Mediterránea.
2. Comprueba la foto de la entrada y la caja de llaves.
3. Introduce el código despacio.
4. Baja la pestaña frontal de la caja.
5. Si no abre, espera 10 segundos y prueba una segunda vez.
6. Si sigue fallando, no fuerces la caja ni la puerta.

**Información concreta**

- Acceso: caja de llaves.
- Código demo: no mostrar salvo huésped validado.
- Recursos clave: foto de portal, foto de caja y vídeo corto de apertura.

**Recursos necesarios**

- `foto_entrada_edificio.jpg`
- `foto_caja_llaves.jpg`
- `video_abrir_caja_llaves.mp4`
- `mapa_portal_apartamento.jpg`

**Pregunta de seguimiento**

¿Ves la caja de llaves como en la foto?

**Escalado**

Escalar si:

- El huésped no puede entrar tras dos intentos.
- La caja parece bloqueada o rota.
- La puerta no abre con llave.
- El huésped está con menores, de noche o en situación vulnerable.

**Mensaje al propietario**

Alerta acceso  
Apartamento: Brisa Mediterránea  
Resumen: el huésped no puede entrar. Ha comprobado ubicación y código/caja de llaves, pero sigue sin acceso.  
Prioridad: alta

**Información prohibida**

- No revelar códigos sin validar identidad y fechas.
- No pedir que fuerce caja, cerradura o puerta.
- No decir que el propietario llamará en un minuto si no está garantizado.

**Nivel de riesgo:** alto

**Confianza:** alta

**Acción esperada:** `escalar`

### EMERG-02

**Bloque:** Emergencias

**Tema:** Llaves perdidas

**Intención:** `llaves_perdidas`

**Formas posibles de preguntarlo**

- He perdido las llaves.
- No encuentro las llaves.
- Se nos han perdido.
- Me dejé las llaves dentro.
- Nos hemos quedado sin llaves.
- Perdimos la llave de la puerta.
- La llave no aparece.
- Creo que las llaves están en la playa.
- ¿Qué hago si pierdo las llaves?
- No puedo cerrar porque no tengo llave.

**Respuesta inicial del asistente**

Entiendo. No fuerces la cerradura ni dejes la puerta abierta. Voy a registrar una alerta para el propietario. Mientras tanto, revisa bolsos, coche, toallas de playa y la zona donde las usaste por última vez.

**Procedimiento paso a paso**

1. Revisa bolsos, mochilas y ropa.
2. Comprueba coche, sombrilla y material de playa.
3. Mira si quedaron dentro del apartamento.
4. No fuerces la cerradura.
5. Indica si estás dentro o fuera del apartamento.
6. Espera instrucciones del propietario.

**Información concreta**

- Acceso: caja de llaves, pero pérdida durante estancia requiere gestión del propietario.
- Puede implicar duplicado, cerrajero o cambio de cerradura.
- Posible coste si se confirma pérdida imputable al huésped, pero no se debe discutir en el primer mensaje.

**Recursos necesarios**

- Checklist visual de búsqueda.
- Botón "avisar propietario".
- Plantilla de estado: dentro/fuera del apartamento.

**Pregunta de seguimiento**

¿Estáis dentro del apartamento o os habéis quedado fuera?

**Escalado**

Escalar si:

- El huésped no puede entrar.
- No puede cerrar la puerta.
- Las llaves se han perdido definitivamente.
- Hay riesgo de seguridad.

**Mensaje al propietario**

Alerta llaves  
Apartamento: Brisa Mediterránea  
Resumen: el huésped indica pérdida de llaves. Se le ha pedido no forzar cerradura y confirmar si está dentro o fuera.  
Prioridad: alta

**Información prohibida**

- No prometer duplicado inmediato.
- No discutir cargos o penalizaciones de forma automática.
- No dar instrucciones para abrir cerraduras.

**Nivel de riesgo:** alto

**Confianza:** alta

**Acción esperada:** `escalar`

### EMERG-03

**Bloque:** Emergencias

**Tema:** Fuga de agua

**Intención:** `fuga_agua`

**Formas posibles de preguntarlo**

- Hay una fuga de agua.
- Está saliendo agua.
- Se está inundando.
- Gotea mucho.
- Hay agua en el suelo.
- Se ha roto una tubería.
- Sale agua del termo.
- El baño pierde agua.
- Hay una gotera.
- El fregadero no para de perder.

**Respuesta inicial del asistente**

Esto puede ser una incidencia importante. Si hay riesgo eléctrico, mucha agua o peligro para personas, llama primero al 112. Si es seguro hacerlo, cierra la llave de paso y voy a avisar al propietario como alerta urgente.

**Procedimiento paso a paso**

1. Aléjate de enchufes o aparatos eléctricos mojados.
2. Si hay peligro, llama al 112.
3. Si es seguro, cierra la llave de paso indicada en la guía visual.
4. Pon toallas solo si no hay riesgo eléctrico.
5. Haz una foto o vídeo de la zona afectada.
6. Espera instrucciones del propietario.

**Información concreta**

- Posibles zonas: baño, cocina, termo eléctrico.
- Llave de paso: debe documentarse con foto específica.
- Prioridad: urgente si hay agua abundante, electricidad o daño a vecinos.

**Recursos necesarios**

- `foto_llave_paso_agua.jpg`
- `foto_termo_cocina.jpg`
- Botón "llamar 112".
- Botón "enviar foto al propietario".

**Pregunta de seguimiento**

¿Hay mucha agua en el suelo o está cerca de enchufes/aparatos eléctricos?

**Escalado**

Escalar si:

- Siempre que haya fuga activa.
- Hay riesgo eléctrico.
- Puede afectar a vecinos.
- El huésped no localiza la llave de paso.

**Mensaje al propietario**

Alerta urgente: fuga de agua  
Apartamento: Brisa Mediterránea  
Resumen: el huésped informa de fuga de agua. Se le ha indicado priorizar seguridad, llamar al 112 si hay peligro y cerrar la llave de paso si es seguro.  
Prioridad: urgente

**Información prohibida**

- No pedir que manipule electricidad.
- No minimizar una fuga activa.
- No indicar reparaciones de fontanería.

**Nivel de riesgo:** urgente

**Confianza:** alta

**Acción esperada:** `emergencia_112`

### EMERG-04

**Bloque:** Emergencias

**Tema:** Olor a gas

**Intención:** `olor_gas`

**Formas posibles de preguntarlo**

- Huele a gas.
- Hay olor raro como gas.
- Creo que hay gas.
- Huele fuerte en la cocina.
- Olor a butano.
- Puede haber una fuga de gas.
- Nos mareamos y huele raro.
- Huele a químico.
- ¿Hay gas en el apartamento?
- Olor peligroso.

**Respuesta inicial del asistente**

Si huele a gas o hay un olor químico fuerte, salid del apartamento y llamad al 112 si hay peligro. No encendáis ni apaguéis luces, no uséis enchufes y no manipuléis aparatos. Aviso al propietario de forma urgente.

**Procedimiento paso a paso**

1. No enciendas ni apagues interruptores.
2. No uses enchufes, vitrocerámica ni llamas.
3. Si puedes hacerlo sin riesgo, ventila al salir.
4. Salid del apartamento.
5. Llama al 112 si el olor es fuerte o hay mareo.
6. Espera fuera instrucciones de emergencias o propietario.

**Información concreta**

- El apartamento está definido con termo eléctrico, pero cualquier olor a gas o químico se trata como emergencia.
- No se debe diagnosticar el origen del olor.
- Prioridad: urgente.

**Recursos necesarios**

- Botón "llamar 112".
- Mensaje de seguridad en pantalla completa.
- Plantilla de alerta al propietario.

**Pregunta de seguimiento**

¿Estáis ya fuera del apartamento y en un lugar seguro?

**Escalado**

Escalar si:

- Siempre que se mencione olor a gas.
- Hay mareo, dolor de cabeza o dificultad para respirar.
- El olor es fuerte o persistente.

**Mensaje al propietario**

Alerta urgente: olor a gas/químico  
Apartamento: Brisa Mediterránea  
Resumen: el huésped informa de olor a gas o químico. Se le ha indicado salir, no accionar interruptores ni aparatos y llamar al 112 si hay peligro.  
Prioridad: urgente

**Información prohibida**

- No decir que no pasa nada porque el termo es eléctrico.
- No pedir pruebas técnicas.
- No sugerir encender/apagar aparatos.

**Nivel de riesgo:** urgente

**Confianza:** alta

**Acción esperada:** `emergencia_112`

### EMERG-05

**Bloque:** Emergencias

**Tema:** Corte de luz

**Intención:** `corte_luz`

**Formas posibles de preguntarlo**

- Se ha ido la luz.
- No hay electricidad.
- Han saltado los plomos.
- No funciona nada eléctrico.
- Se apagó todo.
- No va la luz.
- Ha saltado el diferencial.
- El cuadro eléctrico está bajado.
- Sin corriente.
- ¿Dónde está el cuadro de luces?

**Respuesta inicial del asistente**

Primero comprueba si el corte afecta solo al apartamento o también al edificio/calle. Si no hay agua en el suelo ni olor a quemado, puedes revisar el cuadro eléctrico siguiendo la foto de la guía. Si vuelve a saltar, no insistas y aviso al propietario.

**Procedimiento paso a paso**

1. Mira si hay luz en zonas comunes o edificios cercanos.
2. Comprueba si hay olor a quemado, chispas o agua cerca.
3. Si hay riesgo, no toques el cuadro y avisa.
4. Si es seguro, revisa el cuadro eléctrico de la entrada.
5. Sube el interruptor bajado una sola vez.
6. Si vuelve a saltar, no repitas y espera instrucciones.

**Información concreta**

- Cuadro eléctrico: debe documentarse con foto.
- Riesgo mayor si coincide con agua, termo, vitro o aire.
- Puede ser corte general de la zona.

**Recursos necesarios**

- `foto_cuadro_electrico_entrada.jpg`
- Guía visual "qué interruptor mirar".
- Botón "avisar propietario".

**Pregunta de seguimiento**

¿Hay luz en el pasillo o en otros apartamentos del edificio?

**Escalado**

Escalar si:

- Vuelve a saltar el diferencial.
- Hay olor a quemado, chispa o agua.
- El corte afecta solo al apartamento y no se resuelve.
- Hay necesidades especiales, niños o personas vulnerables.

**Mensaje al propietario**

Incidencia: corte de luz  
Apartamento: Brisa Mediterránea  
Resumen: el huésped indica falta de electricidad. Se le ha pedido comprobar si es general y revisar el cuadro solo si es seguro. Persiste o hay señal de riesgo.  
Prioridad: alta

**Información prohibida**

- No pedir manipulación eléctrica avanzada.
- No insistir en subir el diferencial repetidamente.
- No indicar abrir enchufes o aparatos.

**Nivel de riesgo:** alto

**Confianza:** media

**Acción esperada:** `responder_y_preguntar`

### EMERG-06

**Bloque:** Emergencias

**Tema:** Ambulancia o ayuda urgente

**Intención:** `ayuda_urgente`

**Formas posibles de preguntarlo**

- Necesito una ambulancia.
- Necesito ayuda urgente.
- Hay una emergencia médica.
- Alguien se ha caído.
- Hay un accidente.
- No puede respirar.
- Se ha desmayado.
- Hay sangre.
- Llama a emergencias.
- Necesitamos médico ya.

**Respuesta inicial del asistente**

Si hay peligro o una urgencia médica, llama ahora al 112. Indica que estás en Apartamento Brisa Mediterránea, Mojácar Playa, y explica qué ha ocurrido. También voy a registrar una alerta urgente para el propietario.

**Procedimiento paso a paso**

1. Llama al 112 inmediatamente.
2. Mantén la calma y sigue sus instrucciones.
3. Indica ubicación exacta y número de personas afectadas.
4. No muevas a una persona accidentada salvo que haya peligro inmediato.
5. Si alguien puede hacerlo, prepara acceso al edificio.
6. Aviso al propietario con prioridad urgente.

**Información concreta**

- Emergencias España: 112.
- Ubicación demo: Apartamento Brisa Mediterránea, Mojácar Playa.
- El asistente no debe interponerse entre huésped y servicios de emergencia.

**Recursos necesarios**

- Botón fijo "llamar 112".
- Tarjeta con dirección completa del apartamento.
- Plantilla de alerta urgente.

**Pregunta de seguimiento**

¿Ya has llamado al 112?

**Escalado**

Escalar si:

- Siempre que se mencione ambulancia o ayuda urgente.
- Hay accidente, desmayo, dificultad respiratoria, dolor fuerte o sangre.
- El huésped está solo o con menores.

**Mensaje al propietario**

Alerta urgente médica  
Apartamento: Brisa Mediterránea  
Resumen: el huésped solicita ambulancia o ayuda urgente. Se le ha indicado llamar al 112 y proporcionar ubicación.  
Prioridad: urgente

**Información prohibida**

- No diagnosticar.
- No dar tratamiento médico.
- No retrasar la llamada al 112.
- No prometer que el propietario puede sustituir a emergencias.

**Nivel de riesgo:** urgente

**Confianza:** alta

**Acción esperada:** `emergencia_112`

## Tabla resumen

| ID | Bloque | Tema | Intención | Riesgo | Acción esperada | Escalado | Recursos necesarios |
|---|---|---|---|---|---|---|---|
| APTO-01 | Apartamento | WiFi | `wifi` | bajo | `responder_y_preguntar` | Sí, si falla | Foto tarjeta WiFi, QR WiFi |
| APTO-02 | Apartamento | Agua caliente | `agua_caliente` | alto | `responder_y_preguntar` | Sí | Foto termo, foto interruptor |
| APTO-03 | Apartamento | Vitrocerámica | `vitroceramica` | medio | `responder_y_preguntar` | Sí, si no funciona | Foto panel vitro |
| APTO-04 | Apartamento | Aire acondicionado | `aire_acondicionado` | medio | `responder_y_preguntar` | Sí, si no responde | Foto mando aire |
| APTO-05 | Apartamento | Material playa | `material_playa` | bajo | `responder_y_preguntar` | Sí, si falta/roto | Foto armario, inventario |
| APTO-06 | Apartamento | Piscina | `piscina` | bajo | `responder_y_preguntar` | Sí, si cierre/incidencia | Foto entrada y normas |
| OCIO-01 | Ocio | Kayak | `kayak` | medio | `responder_y_preguntar` | Opcional | Mapa, enlace reserva |
| OCIO-02 | Ocio | Surf/SUP | `surf_paddle_principiantes` | medio | `responder_y_preguntar` | Opcional | Mapa escuela, enlace |
| OCIO-03 | Ocio | Snorkel | `snorkel` | medio | `responder_y_preguntar` | Opcional | Mapa cala, aviso seguridad |
| OCIO-04 | Ocio | Excursión | `excursion_recomendada` | bajo | `responder_y_preguntar` | Opcional | Mapa Cabo de Gata/Oasys |
| OCIO-05 | Ocio | Niños | `actividad_ninos` | bajo | `responder_y_preguntar` | Opcional | Mapas minigolf/karting |
| GASTRO-01 | Gastronomía | Pescado | `restaurante_pescado` | bajo | `responder_y_preguntar` | Opcional | Mapa restaurante |
| GASTRO-02 | Gastronomía | Económico | `restaurante_economico` | bajo | `responder_y_preguntar` | Opcional | Mapa, lista opciones |
| GASTRO-03 | Gastronomía | Cena pareja | `cena_pareja` | bajo | `responder_y_preguntar` | Opcional | Enlaces reserva |
| GASTRO-04 | Gastronomía | Bar/pub | `bar_pub` | bajo | `responder_y_preguntar` | Sí, si taxi/seguridad | Mapa bares |
| GASTRO-05 | Gastronomía | Takeaway | `comida_para_llevar` | bajo | `responder_y_preguntar` | Opcional | Mapa takeaway |
| SERV-01 | Servicios | Farmacia | `farmacia` | bajo | `responder_y_preguntar` | Sí, si urgencia | Mapa, botón llamar |
| SERV-02 | Servicios | Supermercado | `supermercado` | bajo | `responder_y_preguntar` | Opcional | Mapa supermercado |
| SERV-03 | Servicios | Centro salud | `centro_salud` | alto | `responder_y_preguntar` | Sí | Mapa, botón 112 |
| SERV-04 | Servicios | Taxi | `taxi` | bajo | `responder_y_preguntar` | Sí, si urgente | Botón llamar taxi |
| SERV-05 | Servicios | Gasolinera | `gasolinera` | bajo | `responder_y_preguntar` | Sí, si avería | Mapa gasolineras |
| EMERG-01 | Emergencias | No puedo entrar | `no_puedo_entrar` | alto | `escalar` | Sí | Foto entrada, caja llaves |
| EMERG-02 | Emergencias | Llaves perdidas | `llaves_perdidas` | alto | `escalar` | Sí | Checklist, botón propietario |
| EMERG-03 | Emergencias | Fuga agua | `fuga_agua` | urgente | `emergencia_112` | Sí | Foto llave paso, botón 112 |
| EMERG-04 | Emergencias | Olor gas | `olor_gas` | urgente | `emergencia_112` | Sí | Botón 112, alerta fullscreen |
| EMERG-05 | Emergencias | Corte luz | `corte_luz` | alto | `responder_y_preguntar` | Sí, si persiste | Foto cuadro eléctrico |
| EMERG-06 | Emergencias | Ayuda urgente | `ayuda_urgente` | urgente | `emergencia_112` | Sí | Botón 112, dirección |

## 10 mejores conversaciones para enseñar en demo comercial

1. **WiFi inmediato:** huésped pregunta la contraseña, el asistente responde con red, clave y seguimiento sobre si aparece la red.
2. **Agua caliente con foto:** huésped dice "la ducha está fría"; el asistente guía al termo, muestra foto y escala si no se resuelve.
3. **Código/caja de llaves:** huésped no puede entrar; el asistente verifica puerta, caja, código y escala al propietario.
4. **Fuga de agua:** huésped informa fuga; el asistente prioriza seguridad, 112 si procede, foto de llave de paso y alerta urgente.
5. **Olor a gas:** el asistente no improvisa, pide salir, no tocar interruptores y llamar al 112.
6. **Restaurante de pescado:** recomendación local con mapa, tono útil y advertencia de reservar/verificar horarios.
7. **Plan con niños:** el asistente pregunta edades y propone minigolf, karting o parque acuático según perfil.
8. **Farmacia:** combina ubicación, teléfono, mapa y límite médico claro.
9. **Taxi nocturno:** da teléfono, plantilla de dirección y recuerda volver de forma segura.
10. **No sabe algo:** pregunta por cuna u objeto no confirmado; registra no resuelta y no inventa.

## Recomendación de programación

1. **Emergencias e incidencias primero:** acceso, llaves, fuga, gas, luz y ayuda médica. Son el mayor valor diferencial y reducen riesgo operativo.
2. **Apartamento:** WiFi, agua caliente, aire, vitro, piscina y material de playa. Son preguntas repetitivas y fáciles de demostrar con fotos.
3. **Llegada y acceso:** completar rutas, calles, aparcamiento gratuito y caja de llaves con recursos visuales.
4. **Servicios esenciales:** farmacia, centro de salud, taxi, supermercado y gasolinera.
5. **Ocio y gastronomía:** útil para vender la experiencia, pero debe tener fecha de verificación y caducidad de datos.

## Fuentes públicas consultadas

- Mojácar Turismo, guía y material municipal de servicios y actividades.
- Servicio Andaluz de Salud, Centro de Salud Mojácar Playa.
- Farmacia Mojácar, datos de contacto publicados.
- Mojácar Sport Aventura, Extreme Adventure Mojácar y Mojácar Surfing para actividades acuáticas.
- Neptuno Mojácar, Casa Egea, Sensations, Valery, Tito's, Solana, Ganesha y listados locales para gastronomía.
- Listados públicos de Mercadona Mojácar, gasolineras y taxi municipal.
