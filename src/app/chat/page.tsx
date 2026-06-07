'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCheck,
  MoreVertical,
  RotateCcw,
  Send,
} from 'lucide-react';
import { DemoNav } from '@/components/DemoNav';
import { useDemoSnapshot } from '@/hooks/useDemoSnapshot';
import { classifyGuestMessage } from '@/lib/classifier';
import { createId, getMergedProperty } from '@/lib/demoState';
import { buildAssistantResponse } from '@/lib/responses';
import type {
  ChatMessage,
  Intent,
  MessageResource,
  OwnerAlert,
  UnresolvedQuestion,
} from '@/lib/types';

const quickPrompts = [
  '¿A qué hora es el check-out?',
  '¿Hay farmacia cerca?',
  '¿Restaurantes recomendados?',
  'No puedo entrar al apartamento',
];

const intentLabels: Record<Intent, string> = {
  acceso: 'Acceso',
  agradecimiento: 'Gracias',
  agua_caliente: 'Agua caliente',
  aire_acondicionado: 'Aire acondicionado',
  basura: 'Basura',
  checkin: 'Check-in',
  checkout: 'Check-out',
  desconocido: 'Pregunta pendiente',
  emergencia: 'Emergencia',
  farmacia: 'Farmacia',
  llaves: 'Llaves',
  normas: 'Normas',
  parking: 'Parking',
  piscina: 'Piscina',
  propietario: 'Contacto propietario',
  restaurantes: 'Restaurantes',
  saludo: 'Saludo',
  supermercado: 'Supermercado',
  wifi: 'WiFi',
};

export default function ChatPage() {
  const {
    snapshot,
    ready,
    appendMessage,
    appendAlert,
    appendUnresolved,
    setLastClassification,
    reset,
  } = useDemoSnapshot();

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const messages = snapshot.messages;
  const property = useMemo(
    () => getMergedProperty(snapshot.propertyOverrides),
    [snapshot.propertyOverrides],
  );

  useEffect(() => {
    scrollRef.current?.scrollTo({
      behavior: 'smooth',
      top: scrollRef.current.scrollHeight,
    });
  }, [messages.length, isTyping]);

  const showQuickPrompts =
    ready && messages.filter((m) => m.sender === 'guest').length === 0;

  function resetDemo() {
    reset();
    setInput('');
    setIsTyping(false);
    setMenuOpen(false);
  }

  function sendMessage(value = input) {
    const trimmed = value.trim();
    if (!trimmed) return;

    const createdAt = new Date().toISOString();
    const classification = classifyGuestMessage(trimmed);
    const decision = buildAssistantResponse(classification, property, {
      confirmedAnswers: snapshot.confirmedAnswers,
      rawQuestion: trimmed,
    });

    const guestMessage: ChatMessage = {
      createdAt,
      id: createId('guest'),
      intent: classification.intent,
      sender: 'guest',
      text: trimmed,
    };

    setInput('');
    appendMessage(guestMessage);
    setIsTyping(true);

    window.setTimeout(() => {
      const assistantMessage: ChatMessage = {
        createdAt: new Date().toISOString(),
        id: createId('guide'),
        intent: classification.intent,
        priority: decision.priority,
        resources: decision.resources,
        sender: 'assistant',
        text: decision.text,
      };
      appendMessage(assistantMessage);
      setIsTyping(false);
    }, 650);

    setLastClassification(
      classification.intent,
      decision.priority,
      decision.actionSuggested,
    );

    if (decision.createUnresolved) {
      const question: UnresolvedQuestion = {
        createdAt,
        id: createId('question'),
        note: 'Añadir respuesta a la ficha del alojamiento',
        question: trimmed,
        status: 'pendiente',
      };
      appendUnresolved(question);
    }

    const shouldCreateAlert =
      decision.createAlert ||
      decision.priority === 'Alta' ||
      decision.priority === 'Urgente';

    if (shouldCreateAlert) {
      const alert: OwnerAlert = {
        actionSuggested:
          decision.createAlert?.actionSuggested ?? decision.actionSuggested,
        createdAt,
        id: createId('alert'),
        originalMessage: trimmed,
        priority: decision.createAlert?.priority ?? decision.priority,
        type: decision.createAlert?.type ?? intentLabels[classification.intent],
      };
      appendAlert(alert);
    }
  }

  return (
    <main className='min-h-screen bg-neutral-200 pb-28'>
      <div className='mx-auto flex min-h-[calc(100vh-7rem)] max-w-md flex-col px-0 sm:px-6 sm:py-6 lg:py-10'>
        <div className='flex h-[calc(100vh-7rem)] min-h-[640px] flex-col overflow-hidden bg-[#ECE5DD] sm:rounded-xl sm:shadow-sm'>
          <ChatHeader
            menuOpen={menuOpen}
            onMenuToggle={() => setMenuOpen((value) => !value)}
            onReset={resetDemo}
            propertyName={property.name}
          />

          <div
            ref={scrollRef}
            className='chat-scroll flex-1 space-y-2 overflow-y-auto px-3 py-3 sm:px-4'
          >
            <DayDivider />
            {messages.map((message, index) => {
              const prev = messages[index - 1];
              const grouped = prev?.sender === message.sender;
              return (
                <Bubble key={message.id} message={message} grouped={grouped} />
              );
            })}
            {isTyping ? <TypingBubble /> : null}
          </div>

          <Composer
            input={input}
            onChange={setInput}
            onSend={() => sendMessage()}
            quickPrompts={showQuickPrompts ? quickPrompts : []}
            onQuickPrompt={(value) => sendMessage(value)}
          />
        </div>
      </div>
      <DemoNav />
    </main>
  );
}

function ChatHeader({
  menuOpen,
  onMenuToggle,
  onReset,
  propertyName,
}: {
  menuOpen: boolean;
  onMenuToggle: () => void;
  onReset: () => void;
  propertyName: string;
}) {
  return (
    <header className='relative flex items-center gap-3 bg-[#075E54] px-3 py-2.5 text-white'>
      <Link
        href='/'
        aria-label='Volver'
        className='inline-flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10'
      >
        <ArrowLeft aria-hidden='true' size={18} />
      </Link>
      <div className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#128C7E] text-sm font-semibold'>
        MA
      </div>
      <div className='min-w-0 flex-1'>
        <p className='truncate text-[15px] font-medium leading-tight'>
          {propertyName} · Guía
        </p>
        <p className='truncate text-xs text-white/75'>en línea</p>
      </div>
      <button
        type='button'
        aria-label='Más opciones'
        aria-expanded={menuOpen}
        onClick={onMenuToggle}
        className='inline-flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10'
      >
        <MoreVertical aria-hidden='true' size={18} />
      </button>
      {menuOpen ? (
        <div
          role='menu'
          className='absolute right-2 top-14 z-10 w-48 overflow-hidden rounded-md border border-neutral-200 bg-white text-neutral-800 shadow-sm'
        >
          <button
            type='button'
            role='menuitem'
            onClick={onReset}
            className='flex w-full items-center gap-2 px-3 py-2.5 text-sm font-medium hover:bg-neutral-50'
          >
            <RotateCcw aria-hidden='true' size={15} />
            Reiniciar demo
          </button>
        </div>
      ) : null}
    </header>
  );
}

function Bubble({
  message,
  grouped,
}: {
  message: ChatMessage;
  grouped: boolean;
}) {
  const guest = message.sender === 'guest';
  return (
    <div
      className={`flex ${guest ? 'justify-end' : 'justify-start'} ${
        grouped ? '' : 'mt-2'
      }`}
    >
      <div
        className={`relative max-w-[82%] rounded-lg px-2.5 py-1.5 shadow-xs ${
          guest ? 'bg-[#DCF8C6] text-neutral-900' : 'bg-white text-neutral-900'
        }`}
      >
        <p className='whitespace-pre-line break-words pr-12 text-[14.5px] leading-snug'>
          {message.text}
        </p>
        {message.resources?.length ? (
          <ResourceLinks resources={message.resources} />
        ) : null}
        <span className='float-right -mr-1 -mb-0.5 ml-2 mt-1 inline-flex items-center gap-1 text-[10.5px] text-neutral-500 tabular-nums'>
          {formatTime(message.createdAt)}
          {guest ? (
            <CheckCheck
              aria-label='Leído'
              className='text-[#4FC3F7]'
              size={14}
            />
          ) : null}
        </span>
      </div>
    </div>
  );
}

function ResourceLinks({ resources }: { resources: MessageResource[] }) {
  return (
    <div className='mt-2 flex flex-wrap gap-1.5'>
      {resources.map((resource) => (
        <a
          key={`${resource.type}-${resource.label}`}
          href={resource.url}
          target={resource.type === 'phone' ? undefined : '_blank'}
          rel='noreferrer'
          className='inline-flex items-center rounded-full bg-white/70 px-2 py-0.5 text-[11.5px] font-medium text-[#075E54] hover:bg-white'
        >
          {resource.label}
        </a>
      ))}
    </div>
  );
}

function TypingBubble() {
  return (
    <div className='mt-2 flex justify-start' aria-live='polite'>
      <div
        className='rounded-lg bg-white px-3 py-2 shadow-xs'
        aria-label='La guía está escribiendo'
      >
        <span className='flex items-center gap-1'>
          <Dot delay='0ms' />
          <Dot delay='120ms' />
          <Dot delay='240ms' />
        </span>
      </div>
    </div>
  );
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      aria-hidden='true'
      className='block h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400'
      style={{ animationDelay: delay, animationDuration: '0.9s' }}
    />
  );
}

function DayDivider() {
  return (
    <div className='flex justify-center py-2'>
      <span className='rounded-md bg-white/70 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-neutral-600 shadow-xs'>
        Hoy
      </span>
    </div>
  );
}

function Composer({
  input,
  onChange,
  onSend,
  quickPrompts,
  onQuickPrompt,
}: {
  input: string;
  onChange: (value: string) => void;
  onSend: () => void;
  quickPrompts: string[];
  onQuickPrompt: (value: string) => void;
}) {
  const hasText = input.trim().length > 0;
  return (
    <div className='space-y-2 bg-transparent px-2 pb-3 pt-2'>
      {quickPrompts.length > 0 ? (
        <div className='flex flex-wrap gap-1.5 px-1'>
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type='button'
              onClick={() => onQuickPrompt(prompt)}
              className='rounded-full bg-white px-3 py-1 text-xs font-medium text-[#075E54] shadow-xs transition-colors hover:bg-white/80'
            >
              {prompt}
            </button>
          ))}
        </div>
      ) : null}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSend();
        }}
        className='flex items-end gap-2'
      >
        <div className='flex flex-1 items-end rounded-full bg-white px-4 py-1.5 shadow-xs'>
          <textarea
            aria-label='Mensaje'
            placeholder='Mensaje'
            value={input}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                onSend();
              }
            }}
            rows={1}
            className='max-h-32 min-h-[28px] flex-1 resize-none bg-transparent py-1.5 text-[14.5px] leading-snug outline-none placeholder:text-neutral-400'
          />
        </div>
        <button
          type='submit'
          aria-label='Enviar'
          disabled={!hasText}
          className='inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-xs transition-colors hover:bg-[#075E54] disabled:opacity-50'
        >
          <Send aria-hidden='true' size={18} />
        </button>
      </form>
    </div>
  );
}

function formatTime(value: string): string {
  return new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}
