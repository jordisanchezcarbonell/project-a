"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, Filter, Plus, Search, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { DemoNav } from "@/components/DemoNav";
import { Badge } from "@/components/ui/Badge";
import { Button, LinkButton } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Stat } from "@/components/ui/Stat";
import { useDemoSnapshot } from "@/hooks/useDemoSnapshot";
import { formatDateTime } from "@/lib/demoState";

export default function QuestionsPage() {
  const { snapshot, ready, answerQuestion, discardQuestion } =
    useDemoSnapshot();

  const questions = snapshot.unresolvedQuestions;
  const [openId, setOpenId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (questions.length === 0) {
      setOpenId(null);
      setDraft("");
      return;
    }
    const stillThere = openId
      ? questions.some((q) => q.id === openId)
      : false;
    if (!stillThere) {
      setOpenId(questions[0].id);
      setDraft("");
    }
  }, [questions, openId]);

  const selected = useMemo(
    () => questions.find((q) => q.id === openId) ?? null,
    [questions, openId],
  );

  function selectQuestion(id: string) {
    setOpenId(id);
    setDraft("");
  }

  function handleSave() {
    if (!selected) return;
    const text = draft.trim();
    if (!text) return;
    answerQuestion(selected.id, text);
  }

  function handleDiscard() {
    if (!selected) return;
    discardQuestion(selected.id);
  }

  return (
    <>
      <AppShell
        title="Preguntas no resueltas"
        subtitle="Cuando falta información, la pregunta queda aquí. Añade la respuesta una sola vez y la guía la usará en futuras conversaciones."
        actions={
          <LinkButton variant="secondary" href="/configurar" leadingIcon={BookOpen}>
            Ir a ficha
          </LinkButton>
        }
      >
        <section className="mb-5 grid gap-4 sm:grid-cols-2">
          <Stat
            label="Pendientes"
            value={String(questions.length)}
            delta={
              questions.length === 0
                ? "Sin pendientes"
                : `${questions.length} esta semana`
            }
          />
          <Stat
            label="Respuestas confirmadas"
            value={String(snapshot.confirmedAnswers.length)}
            delta="Disponibles para futuras preguntas"
          />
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

        {ready && questions.length === 0 ? (
          <EmptyState />
        ) : (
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
                    onClick={() => selectQuestion(item.id)}
                    type="button"
                    aria-pressed={active}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                      <span className="font-medium tabular-nums">
                        {item.id.slice(0, 12)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{formatDateTime(item.createdAt)}</span>
                      <Badge variant="warning">Pendiente</Badge>
                    </div>
                    <p className="mt-2 text-[15px] font-medium text-neutral-900 text-balance">
                      {item.question}
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">{item.note}</p>
                  </button>
                );
              })}
            </div>

            <Card className="lg:sticky lg:top-40 lg:h-fit">
              <Card.Header title="Respuesta para la ficha" />
              <Card.Body className="space-y-4">
                {selected ? (
                  <>
                    <p className="rounded-md border border-neutral-200 bg-neutral-50 p-3 text-sm leading-6 text-neutral-700">
                      {selected.question}
                    </p>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-neutral-800">
                        Respuesta confirmada
                      </span>
                      <textarea
                        className="min-h-32 w-full resize-none rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm leading-6 outline-none transition-colors focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20"
                        placeholder="Escribe la respuesta que quieres añadir a la ficha"
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                      />
                    </label>
                  </>
                ) : (
                  <p className="text-sm text-neutral-500">
                    Selecciona una pregunta para responderla.
                  </p>
                )}
              </Card.Body>
              {selected ? (
                <Card.Footer className="justify-between">
                  <Button
                    variant="ghost"
                    size="sm"
                    leadingIcon={Trash2}
                    onClick={handleDiscard}
                  >
                    Descartar
                  </Button>
                  <Button
                    size="sm"
                    leadingIcon={Plus}
                    onClick={handleSave}
                    disabled={draft.trim().length === 0}
                  >
                    Guardar respuesta
                  </Button>
                </Card.Footer>
              ) : null}
            </Card>
          </section>
        )}

        {ready && snapshot.confirmedAnswers.length > 0 ? (
          <section className="mt-8">
            <h2 className="text-sm font-semibold text-neutral-900">
              Respuestas en la ficha
            </h2>
            <p className="mt-1 text-xs text-neutral-500">
              Estas respuestas están disponibles para que la guía las use en
              futuras conversaciones.
            </p>
            <Card className="mt-3">
              <ul className="divide-y divide-neutral-200">
                {snapshot.confirmedAnswers.map((entry) => (
                  <li key={entry.id} className="px-5 py-3">
                    <p className="text-sm font-medium text-neutral-900">
                      {entry.question}
                    </p>
                    <p className="mt-1 text-sm text-neutral-600">
                      {entry.answer}
                    </p>
                  </li>
                ))}
              </ul>
            </Card>
          </section>
        ) : null}
      </AppShell>
      <DemoNav />
    </>
  );
}

function EmptyState() {
  return (
    <Card>
      <Card.Body className="flex flex-col items-center justify-center gap-2 py-12 text-center">
        <p className="text-sm font-medium text-neutral-900">
          No hay preguntas pendientes
        </p>
        <p className="max-w-sm text-sm text-neutral-500">
          Cuando la guía no encuentre información confirmada en la ficha, la
          pregunta aparecerá aquí para que la respondas.
        </p>
      </Card.Body>
    </Card>
  );
}
