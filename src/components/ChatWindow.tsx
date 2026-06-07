import { ExternalLink, ImageIcon, MapPin, Phone, SendHorizontal } from "lucide-react";
import type { ChatMessage, MessageResource } from "@/lib/types";
import { formatDateTime } from "@/lib/demoState";

const quickPrompts = [
  "¿Cuál es el WiFi?",
  "¿Dónde puedo aparcar?",
  "No sale agua caliente",
  "¿Dónde está la piscina?",
  "¿Dónde está la farmacia?",
  "¿A qué hora es el check-out?",
  "Quiero hablar con el propietario",
];

export function ChatWindow({
  apartmentName,
  inputValue,
  isTyping,
  messages,
  onInputChange,
  onSubmit,
}: {
  apartmentName: string;
  inputValue: string;
  isTyping: boolean;
  messages: ChatMessage[];
  onInputChange: (value: string) => void;
  onSubmit: (message: string) => void;
}) {
  return (
    <section className="grid min-h-[720px] grid-rows-[auto_minmax(0,1fr)_auto] border border-line bg-paper">
      <header className="border-b border-line p-5">
        <p className="font-mono text-[11px] font-semibold uppercase text-terracotta">
          Chat del huésped
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-semibold text-3xl font-semibold leading-tight text-ink">
              {apartmentName}
            </h2>
            <p className="mt-1 text-sm text-muted">
              Guía privada · WhatsApp + enlace privado · Respuestas en español
            </p>
          </div>
          <span className="border border-terracotta px-3 py-2 font-mono text-[11px] font-semibold uppercase text-terracotta">
            Online
          </span>
        </div>
      </header>

      <div className="chat-scrollbar flex flex-col gap-4 overflow-y-auto bg-bone p-5">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isTyping ? <TypingBubble /> : null}
      </div>

      <div className="border-t border-line bg-paper p-5">
        <div className="mb-4 flex flex-wrap gap-2">
          {quickPrompts.map((prompt) => (
            <button
              className="border border-line bg-bone px-3 py-2 font-mono text-[11px] font-semibold uppercase text-ink transition hover:bg-clay disabled:opacity-50"
              disabled={isTyping}
              key={prompt}
              onClick={() => onSubmit(prompt)}
              type="button"
            >
              {prompt.replace("¿", "").replace("?", "")}
            </button>
          ))}
        </div>

        <form
          className="grid gap-3 md:grid-cols-[1fr_auto]"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(inputValue);
          }}
        >
          <label className="sr-only" htmlFor="guest-message">
            Pregunta del huésped
          </label>
          <input
            className="min-h-12 min-w-0 border border-line bg-bone px-4 text-base text-ink outline-none transition placeholder:text-muted focus:border-terracotta disabled:opacity-60"
            disabled={isTyping}
            id="guest-message"
            onChange={(event) => onInputChange(event.target.value)}
            placeholder="Escribe una pregunta: wifi, parking, fuga de agua..."
            type="text"
            value={inputValue}
          />
          <button
            className="inline-flex min-h-12 items-center justify-center gap-2 border border-terracotta bg-terracotta px-5 font-bold text-paper transition hover:bg-clay hover:text-ink disabled:opacity-50"
            disabled={isTyping || inputValue.trim().length === 0}
            type="submit"
          >
            Enviar
            <SendHorizontal aria-hidden="true" size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isAssistant = message.sender === "assistant";

  return (
    <article
      className={`flex flex-col ${isAssistant ? "items-start" : "items-end"}`}
    >
      <div
        className={`max-w-[88%] border p-4 md:max-w-[76%] ${
          isAssistant
            ? "border-line bg-paper text-ink"
            : "border-terracotta bg-terracotta text-paper"
        }`}
      >
        <div
          className={`mb-2 flex items-center justify-between gap-4 font-mono text-[10px] font-semibold uppercase ${
            isAssistant ? "text-muted" : "text-paper"
          }`}
        >
          <span>{isAssistant ? "Mar Azul" : "Huésped"}</span>
          <time dateTime={message.createdAt}>{formatDateTime(message.createdAt)}</time>
        </div>
        <p className="whitespace-pre-line text-sm leading-6">{message.text}</p>
        {message.resources && message.resources.length > 0 ? (
          <MessageResources resources={message.resources} />
        ) : null}
      </div>
    </article>
  );
}

function MessageResources({ resources }: { resources: MessageResource[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {resources.map((resource) => (
        <a
          className="inline-flex min-h-9 items-center gap-2 border border-line bg-bone px-3 py-2 font-mono text-[10px] font-semibold uppercase text-ink transition hover:bg-clay"
          href={resource.url}
          key={`${resource.type}-${resource.label}`}
          rel={resource.type === "phone" ? undefined : "noreferrer"}
          target={resource.type === "phone" ? undefined : "_blank"}
          title={resource.note}
        >
          <ResourceIcon type={resource.type} />
          {resource.label}
        </a>
      ))}
    </div>
  );
}

function ResourceIcon({ type }: { type: MessageResource["type"] }) {
  if (type === "map") {
    return <MapPin aria-hidden="true" size={14} />;
  }

  if (type === "phone") {
    return <Phone aria-hidden="true" size={14} />;
  }

  if (type === "image") {
    return <ImageIcon aria-hidden="true" size={14} />;
  }

  return <ExternalLink aria-hidden="true" size={14} />;
}

function TypingBubble() {
  return (
    <article className="flex items-start">
      <div className="border border-line bg-paper p-4">
        <p className="font-mono text-[10px] font-semibold uppercase text-muted">
          Mar Azul está escribiendo
        </p>
        <div className="mt-3 flex gap-1" aria-hidden="true">
          <span className="h-2 w-2 animate-pulse bg-terracotta" />
          <span className="h-2 w-2 animate-pulse bg-terracotta delay-75" />
          <span className="h-2 w-2 animate-pulse bg-terracotta delay-150" />
        </div>
      </div>
    </article>
  );
}
