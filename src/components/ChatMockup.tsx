import { AlertTriangle, CheckCircle2, MessageCircle, Send } from "lucide-react";

export function ChatMockup({ compact = false }: { compact?: boolean }) {
  const messages = compact
    ? [
        { from: "guest", text: "¿Cuál es la contraseña del WiFi?" },
        {
          from: "assistant",
          text: "La red es MarAzul_Guest y la contraseña es playa2026.",
        },
      ]
    : [
        { from: "guest", text: "Hola, ¿cuál es la contraseña del WiFi?" },
        {
          from: "assistant",
          text: "La red WiFi es MarAzul_Guest y la contraseña es playa2026. También la encontrarás en la tarjeta blanca junto al router del salón.",
        },
        { from: "guest", text: "¿Dónde puedo aparcar?" },
        {
          from: "assistant",
          text: "Puedes aparcar gratuitamente en la calle. Si no encuentras sitio, el parking público más cercano está a 4 minutos andando, en la Avenida del Mar.",
        },
        { from: "guest", text: "No sale agua caliente." },
        {
          from: "assistant",
          text: "Primero revisa que el interruptor del termo esté encendido, dentro del armario del lavadero. Si sigue sin funcionar, registraré una incidencia para avisar al propietario.",
          incident: true,
        },
      ];

  return (
    <div className="overflow-hidden rounded-lg border border-neutral-100 bg-white shadow-xs">
      <div className="flex items-center gap-3 border-b border-neutral-100 px-4 py-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500 to-emerald-400 text-white">
          <MessageCircle aria-hidden="true" size={18} />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-neutral-900">
            Mar Azul · Guía del huésped
          </p>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            En línea
          </p>
        </div>
      </div>
      <div
        className={`chat-scroll space-y-3 overflow-y-auto bg-neutral-50/70 p-4 ${
          compact ? "min-h-[220px]" : "h-[520px]"
        }`}
      >
        {messages.map((message, index) => (
          <div
            className={`flex ${
              message.from === "guest" ? "justify-end" : "justify-start"
            }`}
            key={`${message.from}-${index}`}
          >
            <div
              className={`max-w-[82%] rounded-lg px-3 py-2 text-sm leading-6 shadow-sm ${
                message.from === "guest"
                  ? "bg-accent-600 text-white"
                  : "border border-neutral-100 bg-white text-neutral-800"
              }`}
            >
              {message.text}
              {"incident" in message && message.incident ? (
                <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-red-500">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase">
                    <AlertTriangle aria-hidden="true" size={13} />
                    Incidencia detectada: Agua caliente
                  </p>
                  <button
                    className="mt-2 rounded-lg bg-red-500 px-3 py-1.5 text-xs font-bold text-white"
                    type="button"
                  >
                    Avisar al propietario
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        ))}
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            <CheckCircle2 aria-hidden="true" size={13} />
            Respuesta con información del alojamiento
          </span>
        </div>
      </div>
      <div className="border-t border-neutral-100 bg-white p-3">
        <div className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2">
          <span className="flex-1 text-sm text-neutral-400">Escribe un mensaje...</span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-600 text-white">
            <Send aria-hidden="true" size={15} />
          </span>
        </div>
      </div>
    </div>
  );
}
