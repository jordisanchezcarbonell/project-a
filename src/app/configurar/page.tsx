"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bell,
  Check,
  ChevronLeft,
  ChevronRight,
  Home,
  KeyRound,
  MapPinned,
  Wifi,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { DemoNav } from "@/components/DemoNav";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useDemoSnapshot } from "@/hooks/useDemoSnapshot";
import { getMergedProperty } from "@/lib/demoState";
import type { PropertyOverrides } from "@/lib/types";

const steps = [
  { label: "Datos básicos", icon: Home, hint: "Nombre, dirección, idiomas y tono" },
  { label: "Llegada", icon: KeyRound, hint: "Check-in, llaves y emergencia" },
  { label: "Apartamento", icon: Wifi, hint: "WiFi, normas, termo y parking" },
  { label: "Guía local", icon: MapPinned, hint: "Restaurantes, farmacia y playas" },
  { label: "Incidencias", icon: AlertTriangle, hint: "Avisos y prioridad" },
];

export default function ConfigPage() {
  const [step, setStep] = useState(0);
  const { snapshot, updateOverrides } = useDemoSnapshot();
  const merged = getMergedProperty(snapshot.propertyOverrides);

  return (
    <>
      <AppShell
        title="Configura tu alojamiento"
        subtitle="Rellena la ficha una vez y tus huéspedes tendrán la información clara durante toda la estancia."
      >
        <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <Card className="h-fit lg:sticky lg:top-40">
            <Card.Body className="py-3">
              <ol className="space-y-0.5">
                {steps.map((item, index) => {
                  const active = step === index;
                  const done = step > index;
                  return (
                    <li key={item.label}>
                      <button
                        className={`flex w-full items-start gap-3 rounded-md px-3 py-2 text-left transition-colors ${
                          active
                            ? "bg-accent-50"
                            : "hover:bg-neutral-100"
                        }`}
                        onClick={() => setStep(index)}
                        type="button"
                        aria-current={active ? "step" : undefined}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold tabular-nums ${
                            done
                              ? "border-accent-600 bg-accent-600 text-white"
                              : active
                                ? "border-accent-600 text-accent-700"
                                : "border-neutral-300 text-neutral-500"
                          }`}
                        >
                          {done ? (
                            <Check aria-hidden="true" size={12} />
                          ) : (
                            index + 1
                          )}
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`block text-sm font-medium ${
                              active ? "text-accent-700" : "text-neutral-900"
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="block text-xs leading-5 text-neutral-500">
                            {item.hint}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </Card.Body>
          </Card>

          <Card>
            <Card.Body>
              {step === 0 ? (
                <BasicStep
                  name={merged.name}
                  onChangeOverrides={updateOverrides}
                />
              ) : null}
              {step === 1 ? (
                <ArrivalStep
                  checkinTime={merged.checkin.time}
                  checkoutTime={merged.checkout.time}
                  onChangeOverrides={updateOverrides}
                />
              ) : null}
              {step === 2 ? (
                <ApartmentStep
                  wifiNetwork={merged.wifi.network}
                  wifiPassword={merged.wifi.password}
                  onChangeOverrides={updateOverrides}
                />
              ) : null}
              {step === 3 ? <LocalStep /> : null}
              {step === 4 ? <IncidentStep /> : null}
            </Card.Body>
            <Card.Footer className="justify-between">
              <Button
                variant="secondary"
                size="sm"
                leadingIcon={ChevronLeft}
                disabled={step === 0}
                onClick={() => setStep((value) => Math.max(0, value - 1))}
              >
                Anterior
              </Button>
              <p className="hidden text-xs text-neutral-500 sm:block">
                Los cambios se guardan automáticamente
              </p>
              <Button
                size="sm"
                trailingIcon={ChevronRight}
                onClick={() =>
                  setStep((value) => Math.min(steps.length - 1, value + 1))
                }
              >
                {step === steps.length - 1 ? "Finalizar" : "Siguiente"}
              </Button>
            </Card.Footer>
          </Card>
        </div>
      </AppShell>
      <DemoNav />
    </>
  );
}

type StepHandler = (patch: PropertyOverrides) => void;

function BasicStep({
  name,
  onChangeOverrides,
}: {
  name: string;
  onChangeOverrides: StepHandler;
}) {
  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nombre del alojamiento">
          <input
            className={inputClass}
            value={name}
            onChange={(event) =>
              onChangeOverrides({ name: event.target.value })
            }
            autoComplete="off"
          />
        </Field>
        <Field label="Tipo de alojamiento">
          <select className={inputClass} defaultValue="Apartamento">
            <option>Apartamento</option>
            <option>Casa</option>
            <option>Villa</option>
            <option>Estudio</option>
          </select>
        </Field>
        <Field label="Dirección" wide>
          <input
            className={inputClass}
            defaultValue="Avenida del Mar, 24 — 08860 Castelldefels"
            autoComplete="street-address"
          />
        </Field>
      </div>
      <Field label="Idiomas disponibles">
        <div className="flex flex-wrap gap-2">
          {["Español", "Inglés", "Francés", "Catalán", "Alemán"].map(
            (item, index) => (
              <Chip active={index < 4} key={item}>
                {item}
              </Chip>
            ),
          )}
        </div>
      </Field>
      <Field label="Tono de la guía">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {["Profesional", "Cercano", "Familiar", "Premium", "Veraniego"].map(
            (tone, index) => (
              <button
                className={`rounded-md border p-2.5 text-left text-sm font-medium transition-colors ${
                  index === 1
                    ? "border-accent-600 bg-accent-50 text-accent-700"
                    : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                }`}
                key={tone}
                type="button"
              >
                {tone}
              </button>
            ),
          )}
        </div>
      </Field>
    </div>
  );
}

function ArrivalStep({
  checkinTime,
  checkoutTime,
  onChangeOverrides,
}: {
  checkinTime: string;
  checkoutTime: string;
  onChangeOverrides: StepHandler;
}) {
  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Check-in">
          <input
            className={inputClass}
            value={checkinTime}
            onChange={(event) =>
              onChangeOverrides({ checkin: { time: event.target.value } })
            }
            type="time"
          />
        </Field>
        <Field label="Check-out">
          <input
            className={inputClass}
            value={checkoutTime}
            onChange={(event) =>
              onChangeOverrides({ checkout: { time: event.target.value } })
            }
            type="time"
          />
        </Field>
      </div>
      <Field label="Cómo recoger las llaves">
        <textarea
          className={textareaClass}
          defaultValue="Caja de llaves junto al portal principal, código 4421. Si hay cualquier problema, llamar al 600 12 34 56."
          rows={3}
        />
      </Field>
      <Field label="Normas de llegada">
        <textarea
          className={textareaClass}
          defaultValue="No hacer ruido al subir después de las 22h. Usar el ascensor con cuidado y cerrar bien el portal."
          rows={3}
        />
      </Field>
      <Field label="Contacto de emergencia">
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            className={inputClass}
            defaultValue="Marta, propietaria"
            autoComplete="name"
          />
          <input
            className={inputClass}
            defaultValue="+34 600 12 34 56"
            type="tel"
            autoComplete="tel"
          />
        </div>
      </Field>
    </div>
  );
}

function ApartmentStep({
  wifiNetwork,
  wifiPassword,
  onChangeOverrides,
}: {
  wifiNetwork: string;
  wifiPassword: string;
  onChangeOverrides: StepHandler;
}) {
  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Red WiFi">
          <input
            className={inputClass}
            value={wifiNetwork}
            onChange={(event) =>
              onChangeOverrides({ wifi: { network: event.target.value } })
            }
            spellCheck={false}
          />
        </Field>
        <Field label="Contraseña WiFi">
          <input
            className={inputClass}
            value={wifiPassword}
            onChange={(event) =>
              onChangeOverrides({ wifi: { password: event.target.value } })
            }
            spellCheck={false}
          />
        </Field>
      </div>
      <Field label="Agua caliente">
        <textarea
          className={textareaClass}
          defaultValue="Termo eléctrico en el armario del lavadero. Interruptor arriba a la derecha. Puede tardar 20 minutos en recuperar temperatura."
          rows={3}
        />
      </Field>
      <Field label="Electrodomésticos">
        <textarea
          className={textareaClass}
          defaultValue="Lavadora en lavadero, lavavajillas bajo encimera y cafetera de cápsulas en cocina. Pastillas en cajón superior."
          rows={3}
        />
      </Field>
      <Field label="Normas, mascotas, ruido y parking">
        <div className="grid gap-3 sm:grid-cols-2">
          <Toggle label="No se permiten fiestas" on />
          <Toggle label="Silencio de 22h a 8h" on />
          <Toggle label="Mascotas bajo consulta" />
          <Toggle label="Parking gratuito en calle" on />
        </div>
      </Field>
      <Field label="Basura">
        <input
          className={inputClass}
          defaultValue="Contenedores en Avenida del Mar con Calle 12"
        />
      </Field>
    </div>
  );
}

function LocalStep() {
  const items: Array<[string, string]> = [
    ["Restaurantes recomendados", "La Brisa (mediterráneo, 5 min), Can Pep (arroces, 8 min)"],
    ["Farmacias", "Farmacia Mar, abierta hasta 22h, a 3 min andando"],
    ["Supermercados", "Carrefour Express a 2 min, Mercadona a 6 min"],
    ["Transporte público", "Cercanías R2 a 10 min. Autobús L97 cerca del apartamento"],
    ["Playas", "Playa de Castelldefels a 3 min andando"],
    ["Recomendación personal", "Café del Mar al atardecer y paseo por la playa temprano"],
  ];

  return (
    <div className="grid gap-4">
      {items.map(([label, value]) => (
        <Field label={label} key={label}>
          <textarea className={textareaClass} defaultValue={value} rows={2} />
        </Field>
      ))}
    </div>
  );
}

function IncidentStep() {
  return (
    <div className="grid gap-5">
      <Field label="Tipos de incidencia">
        <div className="grid gap-3 sm:grid-cols-2">
          <Toggle label="Agua caliente" on />
          <Toggle label="Problema con check-in" on />
          <Toggle label="WiFi caído" on />
          <Toggle label="Aire acondicionado" on />
          <Toggle label="Emergencia médica o seguridad" on />
          <Toggle label="Ruido externo" />
        </div>
      </Field>
      <Field label="Cuándo avisar al propietario">
        <select className={inputClass}>
          <option>Al instante si la prioridad es alta</option>
          <option>Con confirmación del huésped</option>
          <option>Resumen diario</option>
        </select>
      </Field>
      <Field label="Mensaje de emergencia">
        <textarea
          className={textareaClass}
          defaultValue="Hemos registrado la incidencia y el propietario será avisado. Si hay peligro personal, llama primero al 112."
          rows={3}
        />
      </Field>
      <Field label="Teléfono o email de aviso">
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            className={inputClass}
            defaultValue="+34 600 12 34 56"
            type="tel"
            autoComplete="tel"
          />
          <input
            className={inputClass}
            defaultValue="marta@marazul.com"
            type="email"
            autoComplete="email"
            spellCheck={false}
          />
        </div>
      </Field>
      <div className="flex items-start gap-3 rounded-md border border-neutral-200 bg-neutral-50 p-3 text-sm leading-6 text-neutral-700">
        <Bell aria-hidden="true" className="mt-0.5 text-neutral-500" size={16} />
        <p>
          Las incidencias importantes aparecerán en el panel y podrán avisar al
          propietario por el canal configurado.
        </p>
      </div>
    </div>
  );
}

const inputClass =
  "w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900 outline-none transition-colors focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20";
const textareaClass = `${inputClass} min-h-24 resize-none leading-6`;

function Field({
  children,
  label,
  wide,
}: {
  children: React.ReactNode;
  label: string;
  wide?: boolean;
}) {
  return (
    <label className={wide ? "sm:col-span-2" : undefined}>
      <span className="mb-1.5 block text-sm font-medium text-neutral-800">
        {label}
      </span>
      {children}
    </label>
  );
}

function Chip({
  active,
  children,
}: {
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
        active
          ? "border-accent-600 bg-accent-600 text-white"
          : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
      }`}
      type="button"
      aria-pressed={active}
    >
      {active ? <Check aria-hidden="true" size={12} /> : null}
      {children}
    </button>
  );
}

function Toggle({ label, on }: { label: string; on?: boolean }) {
  return (
    <button
      className="flex items-center justify-between gap-3 rounded-md border border-neutral-200 bg-white px-3 py-2.5 text-left transition-colors hover:bg-neutral-50"
      type="button"
      aria-pressed={on}
    >
      <span className="text-sm font-medium text-neutral-800">{label}</span>
      <span
        className={`relative h-5 w-9 rounded-full transition-colors ${
          on ? "bg-accent-600" : "bg-neutral-300"
        }`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
            on ? "left-[18px]" : "left-0.5"
          }`}
        />
      </span>
    </button>
  );
}
