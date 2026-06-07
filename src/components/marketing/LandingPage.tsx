import Link from "next/link";
import Image from "next/image";
import {
  Clock,
  MessageSquareDashed,
  Sparkles,
  ClipboardList,
  TriangleAlert,
  QrCode,
  ArrowRight,
  Settings2,
  Share2,
  Bot,
  Wifi,
  Car,
  Droplets,
  Cross,
  Clock4,
} from "lucide-react";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import { ChatMockup } from "@/components/marketing/ChatMockup";
import { Pill } from "@/components/Brand";

const benefits = [
  {
    icon: Clock,
    title: "Respuestas automáticas 24/7",
    text: "Tus huéspedes reciben respuesta al instante, de día o de noche, sin que tengas que estar pendiente del móvil.",
  },
  {
    icon: MessageSquareDashed,
    title: "Menos mensajes repetitivos",
    text: "El WiFi, el parking o el check-out se responden solos. Recuperas tiempo para gestionar mejor.",
  },
  {
    icon: Sparkles,
    title: "Información personalizada",
    text: "El asistente conoce tu apartamento y tu zona: nada de respuestas genéricas de chatbot.",
  },
  {
    icon: ClipboardList,
    title: "Registro de dudas no resueltas",
    text: "Si la IA no sabe algo, lo guarda para que lo añadas a la base de conocimiento. El sistema mejora con el tiempo.",
  },
  {
    icon: TriangleAlert,
    title: "Gestión de incidencias",
    text: "Detecta incidencias importantes antes de que se conviertan en un problema y te avisa al momento.",
  },
  {
    icon: QrCode,
    title: "WhatsApp o enlace mágico",
    text: "Comparte un enlace privado o conéctalo a WhatsApp. El huésped accede sin instalar nada.",
  },
];

const steps = [
  {
    icon: Settings2,
    step: "01",
    title: "Configura tu alojamiento",
    text: "Rellena un formulario sencillo con la información de tu apartamento y de la zona. Sin tecnicismos.",
  },
  {
    icon: Share2,
    step: "02",
    title: "Comparte el enlace o WhatsApp",
    text: "Envía el enlace privado o el QR a tus huéspedes antes de su llegada.",
  },
  {
    icon: Bot,
    step: "03",
    title: "La IA responde y te avisa",
    text: "El asistente contesta las dudas y solo te avisa cuando hay algo importante que requiere tu atención.",
  },
];

const exampleQuestions = [
  { icon: Wifi, text: "¿Cuál es la contraseña del WiFi?" },
  { icon: Car, text: "¿Dónde puedo aparcar?" },
  { icon: Droplets, text: "No sale agua caliente, ¿qué hago?" },
  { icon: Cross, text: "¿Hay una farmacia cerca?" },
  { icon: Clock4, text: "¿A qué hora es el check-out?" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div>
            <Pill tone="aqua">
              <Sparkles size={14} aria-hidden="true" />
              SaaS para alojamientos turísticos
            </Pill>
            <h1 className="mt-5 text-balance font-display text-4xl font-bold leading-[1.05] text-foreground md:text-6xl">
              El asistente inteligente de tu apartamento turístico
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted">
              Responde automáticamente a tus huéspedes por WhatsApp o enlace
              privado con información personalizada de tu alojamiento y de la
              zona.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/configuracion"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-soft transition hover:opacity-90"
              >
                Crear mi asistente
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/chat"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-base font-semibold text-foreground transition hover:bg-surface-2"
              >
                Ver demo
              </Link>
            </div>
            <p className="mt-6 text-sm text-muted">
              Tu alojamiento, siempre disponible para tus huéspedes.
            </p>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -right-6 -top-8 hidden h-64 w-64 overflow-hidden rounded-lg border border-border shadow-soft lg:block">
              <Image
                src="/images/mediterranean-coast.png"
                alt="Terraza de apartamento mediterráneo frente al mar"
                width={400}
                height={400}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div className="relative z-10 lg:mt-20">
              <ChatMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="beneficios" className="border-t border-border bg-surface/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="max-w-2xl">
            <h2 className="text-balance font-display text-3xl font-bold text-foreground md:text-4xl">
              Menos mensajes repetitivos. Más tiempo para gestionar mejor.
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">
              Convierte la información de tu apartamento en un asistente
              inteligente que trabaja por ti.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.title}
                  className="rounded-lg border border-border bg-surface p-6 shadow-soft transition hover:-translate-y-0.5"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-aqua/10 text-aqua">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {benefit.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="como-funciona" className="border-t border-border">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="text-center">
            <Pill tone="primary">Cómo funciona</Pill>
            <h2 className="mx-auto mt-4 max-w-2xl text-balance font-display text-3xl font-bold text-foreground md:text-4xl">
              Listo en tres pasos sencillos
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.step}
                  className="relative rounded-lg border border-border bg-surface p-7 shadow-soft"
                >
                  <span className="font-display text-5xl font-bold text-sand">
                    {step.step}
                  </span>
                  <span className="mt-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Example questions */}
      <section id="ejemplos" className="border-t border-border bg-surface/60">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <h2 className="text-balance font-display text-3xl font-bold text-foreground md:text-4xl">
              Preguntas típicas que resuelve solo
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">
              Estas son algunas de las dudas que tus huéspedes hacen una y otra
              vez. StayGuide IA las responde al instante con la información real
              de tu alojamiento.
            </p>
            <p className="mt-4 flex items-center gap-2 rounded-lg border border-border bg-surface p-4 text-sm font-medium text-foreground">
              <TriangleAlert size={18} className="shrink-0 text-coral" aria-hidden="true" />
              Si la IA no sabe responder, te avisa.
            </p>
          </div>

          <div className="grid gap-3">
            {exampleQuestions.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.text}
                  className="flex items-center gap-4 rounded-lg border border-border bg-surface px-5 py-4 shadow-soft"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-coral/10 text-coral">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <p className="text-base font-medium text-foreground">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="overflow-hidden rounded-lg bg-primary px-8 py-12 text-center shadow-soft-lg md:px-16 md:py-16">
            <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold text-primary-foreground md:text-4xl">
              Convierte la información de tu apartamento en un asistente
              inteligente
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/80">
              Detecta incidencias importantes antes de que se conviertan en un
              problema. Empieza con tu primer alojamiento hoy.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/configuracion"
                className="inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3 text-base font-semibold text-aqua-foreground transition hover:opacity-90"
              >
                Crear mi asistente
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-6 py-3 text-base font-semibold text-primary-foreground transition hover:bg-primary-foreground/10"
              >
                Ver el panel
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 md:flex-row md:px-8">
          <p className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
            StayGuide IA
          </p>
          <p className="text-sm text-muted">
            Demo de producto · Apartamento Mar Azul, Castelldefels
          </p>
        </div>
      </footer>
    </div>
  );
}
