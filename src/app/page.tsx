import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  Clock,
  HelpCircle,
  MessageSquareText,
  ParkingCircle,
  Play,
  Settings2,
  Share2,
  ShieldCheck,
  Smartphone,
  ThermometerSun,
  Wifi,
} from "lucide-react";
import { ChatMockup } from "@/components/ChatMockup";
import { DemoNav } from "@/components/DemoNav";
import { Logo } from "@/components/Logo";
import { fullPropertyName } from "@/lib/screens";

const benefits = [
  {
    icon: Clock,
    title: "Respuestas 24/7",
    text: "WiFi, check-in, check-out, parking y normas disponibles cuando el huésped lo necesita.",
  },
  {
    icon: MessageSquareText,
    title: "Menos mensajes repetitivos",
    text: "El propietario deja de responder las mismas dudas antes y durante cada estancia.",
  },
  {
    icon: BookOpen,
    title: "Información personalizada",
    text: "Cada alojamiento tiene su propia ficha: llaves, termo, basura, guía local y tono.",
  },
  {
    icon: AlertTriangle,
    title: "Incidencias registradas",
    text: "Agua caliente, acceso o emergencias pasan al panel con prioridad y acción recomendada.",
  },
  {
    icon: HelpCircle,
    title: "Preguntas no resueltas",
    text: "Si falta una respuesta confirmada, queda pendiente para completar la ficha del alojamiento.",
  },
  {
    icon: Smartphone,
    title: "WhatsApp o enlace privado",
    text: "El huésped accede desde un canal familiar, sin instalar una app ni crear cuenta.",
  },
];

const steps = [
  {
    icon: Settings2,
    title: "Configura tu alojamiento",
    text: "Añade datos básicos, llegada, WiFi, normas, incidencias y guía local.",
  },
  {
    icon: Share2,
    title: "Comparte WhatsApp o enlace",
    text: "Inclúyelo en el welcome pack, QR, email de bienvenida o mensaje previo al check-in.",
  },
  {
    icon: ShieldCheck,
    title: "Responde y avisa",
    text: "Resuelve dudas frecuentes y te avisa si hay algo importante.",
  },
];

const commonQuestions = [
  { icon: Wifi, text: "¿Cuál es la contraseña del WiFi?", tag: "WiFi" },
  { icon: ParkingCircle, text: "¿Dónde puedo aparcar?", tag: "Parking" },
  {
    icon: ThermometerSun,
    text: "No sale agua caliente, ¿qué hago?",
    tag: "Incidencia",
  },
  { icon: HelpCircle, text: "¿Hay una farmacia cerca?", tag: "Zona" },
  { icon: Clock, text: "¿A qué hora es el check-out?", tag: "Salida" },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-neutral-50 pb-28 text-neutral-900">
      <header className="sticky top-0 z-40 border-b border-neutral-100 bg-neutral-50/88 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm font-semibold text-neutral-600 md:flex">
            <a className="hover:text-accent-700" href="#beneficios">
              Beneficios
            </a>
            <a className="hover:text-accent-700" href="#como-funciona">
              Cómo funciona
            </a>
            <a className="hover:text-accent-700" href="#preguntas">
              Ejemplos
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link
              className="hidden rounded-lg px-3 py-2 text-sm font-bold text-neutral-700 hover:bg-white sm:inline-flex"
              href="/dashboard"
            >
              Entrar
            </Link>
            <Link
              className="inline-flex items-center gap-2 rounded-lg bg-accent-600 px-4 py-2 text-sm font-bold text-white shadow-xs hover:bg-accent-700"
              href="/configurar"
            >
              Crear mi guía
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </header>

      <section className="border-b border-neutral-100">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_460px] lg:px-8 lg:py-12">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-accent-100 bg-white px-3 py-1 text-xs font-bold text-accent-700 shadow-xs">
              <Building2 aria-hidden="true" size={14} />
              Hecho para apartamentos turísticos
            </span>
            <h1 className="mt-5 max-w-4xl font-semibold text-4xl font-semibold leading-[1.05] text-neutral-900 sm:text-6xl">
              La guía privada para tu apartamento turístico
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              Resuelve las dudas habituales de tus huéspedes por WhatsApp o
              enlace privado con la información real del alojamiento y de la zona.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                className="inline-flex items-center gap-2 rounded-lg bg-accent-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-accent-700"
                href="/configurar"
              >
                Crear mi guía
                <ArrowRight aria-hidden="true" size={17} />
              </Link>
              <Link
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-5 py-3 text-sm font-bold text-neutral-800 hover:border-accent-300 hover:text-accent-700"
                href="/chat"
              >
                <Play aria-hidden="true" size={17} />
                Ver demo
              </Link>
            </div>
            <div className="mt-7 hidden flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-neutral-600 sm:flex">
              {["WhatsApp + enlace privado", "Ficha por alojamiento", "Avisos de incidencia"].map(
                (item) => (
                  <span className="inline-flex items-center gap-1.5" key={item}>
                    <Check aria-hidden="true" className="text-emerald-500" size={16} />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="grid gap-4">
            <ChatMockup compact />
            <div className="overflow-hidden rounded-lg border border-neutral-100 bg-white shadow-xs">
              <div className="relative aspect-[16/7]">
                <Image
                  alt="Fotos de ejemplo del parking, caja de llaves y termo del apartamento"
                  className="object-cover"
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 100vw"
                  src="/assets/marina-demo-photos.png"
                />
              </div>
              <div className="grid gap-2 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase text-accent-600">
                    Alojamiento demo
                  </p>
                  <p className="mt-1 font-bold text-neutral-900">{fullPropertyName}</p>
                </div>
                <div className="flex flex-wrap gap-2 sm:justify-end">
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-700">
                    Activo
                  </span>
                  <span className="rounded-lg bg-accent-50 px-2.5 py-1.5 text-xs font-bold text-accent-700">
                    78% completo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20" id="beneficios">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase text-accent-600">
              Beneficios principales
            </p>
            <h2 className="mt-3 font-semibold text-3xl font-semibold text-neutral-900 sm:text-4xl">
              Tu alojamiento, siempre disponible para tus huéspedes.
            </h2>
            <p className="mt-3 text-neutral-600">
              Menos mensajes repetitivos. Más tiempo para gestionar mejor.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article
                  className="rounded-lg border border-neutral-100 bg-white p-5 shadow-xs"
                  key={benefit.title}
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-600">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <h3 className="mt-4 font-bold text-neutral-900">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    {benefit.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-neutral-100 py-16 sm:py-20" id="como-funciona">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase text-accent-600">
            Cómo funciona
          </p>
          <div className="mt-3 grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
            <div>
              <h2 className="font-semibold text-3xl font-semibold text-neutral-900 sm:text-4xl">
                Activa la guía en 3 pasos.
              </h2>
              <p className="mt-3 leading-7 text-neutral-600">
                Sin código y sin paneles complicados. Ordena lo que ya sabes
                del apartamento para que el huésped lo tenga siempre a mano.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <article
                    className="rounded-lg border border-neutral-100 bg-white p-5 shadow-xs"
                    key={step.title}
                  >
                    <div className="flex items-center justify-between">
                      <Icon aria-hidden="true" className="text-accent-600" size={22} />
                      <span className="font-semibold text-3xl font-semibold text-neutral-200">
                        {index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-bold text-neutral-900">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-neutral-600">
                      {step.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20" id="preguntas">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[380px_minmax(0,1fr)] lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase text-accent-600">
              Preguntas habituales
            </p>
            <h2 className="mt-3 font-semibold text-3xl font-semibold text-neutral-900 sm:text-4xl">
              Dudas que ya no tendrás que responder una a una.
            </h2>
            <p className="mt-4 leading-7 text-neutral-600">
              Si falta información confirmada, queda pendiente en el panel para
              completar la ficha del alojamiento.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {commonQuestions.map((question) => {
              const Icon = question.icon;
              return (
                <Link
                  className="flex items-start gap-3 rounded-lg border border-neutral-100 bg-neutral-50 p-4 transition hover:border-accent-200 hover:bg-accent-50"
                  href="/chat"
                  key={question.text}
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-accent-600">
                    <Icon aria-hidden="true" size={19} />
                  </span>
                  <span>
                    <span className="block font-bold text-neutral-900">
                      {question.text}
                    </span>
                    <span className="mt-1 inline-flex rounded-full bg-white px-2 py-1 text-xs font-bold text-neutral-500">
                      {question.tag}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-100 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <Logo />
          <p className="text-sm text-neutral-500">
            Demo para propietarios y gestores de apartamentos turísticos.
          </p>
        </div>
      </footer>

      <DemoNav />
    </main>
  );
}
