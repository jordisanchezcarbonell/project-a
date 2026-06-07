"use client";

import { useState } from "react";
import { BookOpen, Filter, Plus, Search, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { DemoNav } from "@/components/DemoNav";
import { Badge } from "@/components/ui/Badge";
import { Button, LinkButton } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Stat } from "@/components/ui/Stat";

type Question = {
  id: string;
  question: string;
  guest: string;
  date: string;
  property: string;
  category: string;
  draft: string;
  confidence: number;
  similar?: number;
};

const questions: Question[] = [
  {
    id: "Q-104",
    question: "¿Hay cuna para bebé en el apartamento?",
    guest: "Marta L.",
    date: "Hoy · hace 1 h",
    property: "Apartamento Mar Azul — Castelldefels",
    category: "Equipamiento",
    draft:
      "No tengo confirmada esa información. Voy a preguntar al propietario y te respondo en breve.",
    confidence: 32,
    similar: 2,
  },
  {
    id: "Q-103",
    question: "¿Se puede llegar al apartamento con bicicleta?",
    guest: "Iván R.",
    date: "Hoy · hace 3 h",
    property: "Apartamento Mar Azul — Castelldefels",
    category: "Acceso",
    draft:
      "La calle es accesible en bici. No tengo confirmado si hay zona específica para guardarla dentro del edificio.",
    confidence: 48,
  },
  {
    id: "Q-102",
    question: "¿Aceptáis perros pequeños?",
    guest: "Eva F.",
    date: "Hoy · hace 6 h",
    property: "Apartamento Mar Azul — Castelldefels",
    category: "Normas",
    draft:
      "Por defecto el alojamiento no acepta mascotas, pero conviene confirmar con el propietario.",
    confidence: 60,
    similar: 4,
  },
];

export default function QuestionsPage() {
  const [openId, setOpenId] = useState(questions[0].id);
  const selected =
    questions.find((question) => question.id === openId) ?? questions[0];

  return (
    <>
      <AppShell
        title="Preguntas no resueltas"
        subtitle="Cuando falta información, la pregunta queda aquí. Añade la respuesta una sola vez y la guía podrá usarla en futuras conversaciones."
        actions={
          <LinkButton variant="secondary" href="/configurar" leadingIcon={BookOpen}>
            Ir a ficha
          </LinkButton>
        }
      >
        <section className="mb-5 grid gap-4 sm:grid-cols-2">
          <Stat label="Pendientes" value="3" delta="3 esta semana" />
          <Stat label="Tasa de respuesta" value="86%" delta="+4 pts vs mes pasado" />
        </section>

        <div className="mb-4 flex flex-col gap-2 sm:flex-row">
          <label className="flex flex-1 items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-500 focus-within:border-accent-500 focus-within:ring-2 focus-within:ring-accent-500/20">
            <Search aria-hidden="true" size={15} />
            <input
              className="flex-1 bg-transparent outline-none placeholder:text-neutral-400"
              placeholder="Buscar pregunta o huésped"
              type="search"
              autoComplete="off"
            />
          </label>
          <Button variant="secondary" leadingIcon={Filter}>
            Categoría
          </Button>
        </div>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_420px]">
          <div className="space-y-2">
            {questions.map((item) => {
              const active = openId === item.id;
              return (
                <button
                  className={`w-full rounded-lg border bg-white p-4 text-left transition-colors ${
                    active
                      ? "border-accent-600 ring-1 ring-accent-600"
                      : "border-neutral-200 hover:border-neutral-300"
                  }`}
                  key={item.id}
                  onClick={() => setOpenId(item.id)}
                  type="button"
                  aria-pressed={active}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                    <span className="font-medium tabular-nums">{item.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                    {item.confidence < 50 ? (
                      <Badge variant="warning">
                        Cobertura {item.confidence}%
                      </Badge>
                    ) : null}
                    {item.similar ? (
                      <Badge variant="neutral">
                        {item.similar} similares
                      </Badge>
                    ) : null}
                  </div>
                  <p className="mt-2 text-[15px] font-medium text-neutral-900 text-balance">
                    {item.question}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {item.guest} · {item.date}
                  </p>
                </button>
              );
            })}
          </div>

          <Card className="lg:sticky lg:top-40 lg:h-fit">
            <Card.Header title="Respuesta provisional" />
            <Card.Body className="space-y-4">
              <p className="rounded-md border border-neutral-200 bg-neutral-50 p-3 text-sm italic leading-6 text-neutral-700">
                &ldquo;{selected.draft}&rdquo;
              </p>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-neutral-800">
                  Respuesta para la ficha
                </span>
                <textarea
                  className="min-h-32 w-full resize-none rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm leading-6 outline-none transition-colors focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20"
                  defaultValue={selected.draft}
                  key={selected.id}
                />
              </label>
            </Card.Body>
            <Card.Footer className="justify-between">
              <Button variant="ghost" size="sm" leadingIcon={Trash2}>
                Descartar
              </Button>
              <Button size="sm" leadingIcon={Plus}>
                Guardar respuesta
              </Button>
            </Card.Footer>
          </Card>
        </section>
      </AppShell>
      <DemoNav />
    </>
  );
}
