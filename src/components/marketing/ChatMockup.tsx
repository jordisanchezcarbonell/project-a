import { Check } from "lucide-react";

const mockConversation = [
  { sender: "guest", text: "Hola, ¿cuál es la contraseña del WiFi?" },
  {
    sender: "bot",
    text: "¡Hola! La red es MarAzul_Guest y la contraseña playa2026. También está en la tarjeta junto al router del salón.",
  },
  { sender: "guest", text: "¿Dónde puedo aparcar?" },
  {
    sender: "bot",
    text: "Puedes aparcar gratis en la calle del apartamento. Si no hay sitio, el parking público está a 4 min andando.",
  },
];

export function ChatMockup() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-lg border border-border bg-surface shadow-soft-lg">
      <div className="flex items-center gap-3 border-b border-border bg-primary px-4 py-3 text-primary-foreground">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/15 text-sm font-bold">
          MA
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">Apartamento Mar Azul</p>
          <p className="flex items-center gap-1.5 text-xs text-primary-foreground/80">
            <span className="h-2 w-2 rounded-full bg-aqua" aria-hidden="true" />
            Asistente en línea
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 bg-surface-2/50 p-4">
        {mockConversation.map((message, index) => {
          const isGuest = message.sender === "guest";
          return (
            <div
              key={index}
              className={`flex ${isGuest ? "justify-end" : "justify-start"}`}
            >
              <p
                className={`max-w-[82%] rounded-lg px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  isGuest
                    ? "rounded-br-sm bg-primary text-primary-foreground"
                    : "rounded-bl-sm border border-border bg-surface text-foreground"
                }`}
              >
                {message.text}
              </p>
            </div>
          );
        })}

        <div className="mt-1 flex items-center gap-2 self-start rounded-full bg-aqua/10 px-3 py-1.5 text-xs font-semibold text-aqua">
          <Check size={14} aria-hidden="true" />
          Respondido automáticamente
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-border bg-surface px-4 py-3">
        <div className="flex-1 rounded-full bg-surface-2 px-4 py-2 text-xs text-muted">
          Escribe un mensaje...
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-aqua text-aqua-foreground">
          {">"}
        </span>
      </div>
    </div>
  );
}
