# StayGuide IA demo

Demo funcional de un asistente inteligente para apartamentos turísticos.

## Arquitectura

```txt
src/
  app/
    globals.css          Estilos Tailwind globales y tokens visuales
    layout.tsx           Metadata y layout raíz
    page.tsx             Entrada de la demo
  components/
    ChatWindow.tsx       Chat del huésped, prompts rápidos y typing
    ClientThemeProvider.tsx Aplica el tema visual guardado por cliente
    Hero.tsx             Hero comercial con QR simulado
    OwnerPanel.tsx       Panel interno del propietario
    StayGuideDemo.tsx    Estado local, persistencia y orquestación
  lib/
    branding.ts          Temas de marca por cliente y variables CSS
    classifier.ts        Motor de clasificación por intención
    demoState.ts         Estado inicial, storage y helpers
    propertyKnowledge.ts Base de conocimiento mock del apartamento
    responses.ts         Respuestas y reglas de alertas/no resueltas
    types.ts             Tipos de producto
```

## Ejecutar

Usa Node 20+.

```bash
npm install
npm run dev
```

Abre `http://127.0.0.1:3000`.

Rutas principales:

- `/` chat del huésped y resumen lateral.
- `/propietario` panel completo multi-alojamiento con cartera, conversaciones, alertas/incidencias, preguntas no resueltas y personalización visual por cliente.

La demo guarda el tema seleccionado en `localStorage` con la clave
`stayguide-ia-client-theme-v1` y en una cookie `stayguide_client_theme` para que
la marca sobreviva a navegación y recargas. Los colores Tailwind (`bone`,
`paper`, `terracotta`, etc.) apuntan a variables CSS, por lo que cada cliente
puede tener su propia paleta sin duplicar componentes.

Comandos de verificación:

```bash
npm run lint
npm run typecheck
npm run build
```

## Siguiente paso técnico

1. Sustituir `localStorage` por Supabase: tablas `properties`, `knowledge_items`, `guest_sessions`, `messages`, `alerts` y `unresolved_questions`.
2. Convertir `classifier.ts` en un clasificador híbrido: reglas rápidas primero, llamada IA solo cuando la confianza sea baja.
3. Añadir multiidioma real con respuestas por `Locale` y detección automática del idioma del huésped.
4. Crear una ruta privada por alojamiento: `/p/[propertyId]`.
5. Mover los temas de `branding.ts` a una tabla `client_branding` editable desde dashboard.
6. Añadir autenticación simple para propietario y vista separada `/dashboard`.
7. Preparar integración WhatsApp Cloud API como canal adicional, reutilizando el mismo motor de clasificación/respuestas.

## Documentos de producto

- [Decisiones de MVP desde WhatsApp](docs/mvp-decisions-from-whatsapp.md)
- [Plantilla maestra vacía del alojamiento](docs/property-master-template.md)
- [Bloques conversacionales 2 a 6](docs/stayguide-conversation-blocks-2-6.md)
