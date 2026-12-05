"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PiArrowUpRightBold, PiCaretDownBold, PiCheckBold } from "react-icons/pi";

type Status = "idle" | "sending" | "success" | "error";

const EMPRESA = {
  razon: "ARENASUR S.A.C.",
  ruc: "20615243991",
  domicilio: "CAL.MARTIR JOSE OLAYA NRO. 169 COM. SAN MIGUEL DE MIRAFLORES (CENTRO EMPRESARIAL EDIFICIO TORRE C1) LIMA - LIMA - MIRAFLORES",
};

const documentos = ["DNI", "Carné de Extranjería", "Pasaporte", "Otro"];

const servicios = [
  "Compra y venta de minerales",
  "Acopio de minerales",
  "Procesamiento de minerales",
  "Otro",
];

const pasos = [
  { title: "Registro", text: "Recibirás una constancia con el número de registro de tu solicitud." },
  { title: "Revisión", text: "La información proporcionada será evaluada por el área responsable." },
  { title: "Atención", text: "Se realizarán las verificaciones necesarias para analizar lo sucedido." },
  { title: "Respuesta", text: "Recibirás una comunicación con la respuesta correspondiente por el correo electrónico u otro medio indicado." },
];

const input =
  "w-full rounded-full border border-black/20 bg-white px-5 py-3.5 text-sm text-black placeholder:text-black/40 outline-none transition-[box-shadow,border-color] duration-200 focus:border-black focus-visible:ring-2 focus-visible:ring-black/70";

const card = "rounded-4xl bg-secondary p-6 md:p-10";
const cardTitle = "mb-6 text-2xl font-bold tracking-tight text-primary md:text-3xl";

function Field({
  id,
  label,
  required,
  className = "",
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-semibold text-black">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      {children}
    </div>
  );
}

function Select({
  id,
  name,
  options,
  placeholder,
  required,
}: {
  id: string;
  name: string;
  options: string[];
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        required={required}
        defaultValue=""
        className={`${input} cursor-pointer appearance-none pr-12 invalid:text-black/40`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="text-black">
            {o}
          </option>
        ))}
      </select>
      <PiCaretDownBold
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2 text-black"
      />
    </div>
  );
}

export default function LibroReclamaciones() {
  const [status, setStatus] = useState<Status>("idle");
  const [codigo, setCodigo] = useState("");
  const [fecha, setFecha] = useState("");
  const [menor, setMenor] = useState(false);
  const [hoy, setHoy] = useState("");

  useEffect(() => {
    const d = new Date();
    setFecha(d.toLocaleDateString("es-PE", { day: "2-digit", month: "long", year: "numeric" }));
    setHoy(d.toISOString().split("T")[0]);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    if (data.get("website")) return; // honeypot

    setStatus("sending");

    try {
      const res = await fetch("/api/reclamos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });

      if (!res.ok) throw new Error();

      const json: { codigo: string } = await res.json();
      setCodigo(json.codigo);
      setStatus("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <section className="w-full p-5 pt-24 md:pt-28">
      <div className="mx-auto max-w-7xl">
        {/* Encabezado */}
        <header className="flex flex-col gap-4 pb-12 md:pb-16">
          <span className="eyesbrowns">LIBRO DE RECLAMACIONES</span>
          <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tighter text-black md:text-6xl">
            Queremos conocer lo sucedido.
          </h1>
          <p className="max-w-2xl text-base font-medium text-darkGray">
            Completa los siguientes campos con información precisa. Esto nos
            permitirá identificar tu caso y realizar la revisión correspondiente.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_22rem] lg:gap-12">
          {/* ---------- Columna principal ---------- */}
          {status === "success" ? (
            <div
              role="status"
              className="flex h-fit flex-col gap-6 rounded-4xl bg-secondary p-8 md:p-12"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-primary text-white">
                <PiCheckBold aria-hidden="true" className="size-6" />
              </span>

              <h2 className="text-3xl font-bold tracking-tight text-black md:text-4xl">
                Hemos recibido tu solicitud.
              </h2>

              <p className="max-w-xl text-base text-darkGray">
                Tu queja o reclamo ha sido registrado correctamente. Conserva el
                código de registro y la constancia enviada a tu correo
                electrónico para futuras consultas.
              </p>

              <p className="max-w-xl text-base text-darkGray">
                Revisaremos la información proporcionada y te enviaremos una
                respuesta por el medio de contacto indicado.
              </p>

              <div className="rounded-3xl bg-white p-6">
                <p className="text-xs font-bold tracking-wider text-darkGray">
                  CÓDIGO DE REGISTRO
                </p>
                <p className="pt-1 text-3xl font-bold text-primary">{codigo}</p>
              </div>

              <Link
                href="/"
                className="group flex w-fit items-center gap-4 rounded-full bg-accent px-6 py-4 text-base font-bold text-black outline-none transition-[filter] hover:brightness-95 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                Volver al inicio
                <span
                  aria-hidden="true"
                  className="flex size-6 items-center justify-center rounded-full bg-black text-white"
                >
                  <PiArrowUpRightBold className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-6">
              {/* 1. Empresa */}
              <fieldset className={card}>
                <legend className="sr-only">Datos de la empresa</legend>
                <h2 className={cardTitle}>Datos de la empresa</h2>

                <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  {[
                    ["Razón social", EMPRESA.razon],
                    ["RUC", EMPRESA.ruc],
                    ["Domicilio", EMPRESA.domicilio],
                    ["Fecha de registro", fecha || "—"],
                    ["N.° de hoja de reclamación", "Se asigna automáticamente al enviar"],
                  ].map(([dt, dd]) => (
                    <div key={dt} className="rounded-3xl bg-white p-4">
                      <dt className="text-xs font-bold tracking-wider text-darkGray">
                        {dt.toUpperCase()}
                      </dt>
                      <dd className="pt-1 font-semibold text-black">{dd}</dd>
                    </div>
                  ))}
                </dl>
              </fieldset>

              {/* 2. Consumidor */}
              <fieldset className={card}>
                <legend className="sr-only">Datos de la persona que presenta la queja o reclamo</legend>
                <h2 className={cardTitle}>Tus datos</h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field id="tipoDoc" label="Tipo de documento" required>
                    <Select id="tipoDoc" name="tipoDocumento" options={documentos} placeholder="Selecciona" required />
                  </Field>

                  <Field id="numDoc" label="Número de documento" required>
                    <input id="numDoc" name="numeroDocumento" required minLength={6} maxLength={20} autoComplete="off" className={input} />
                  </Field>

                  <Field id="nombres" label="Nombres y apellidos" required className="sm:col-span-2">
                    <input id="nombres" name="nombres" required minLength={3} autoComplete="name" className={input} />
                  </Field>

                  <Field id="domicilio" label="Domicilio" required className="sm:col-span-2">
                    <input id="domicilio" name="domicilio" required autoComplete="street-address" className={input} />
                  </Field>

                  <Field id="telefono" label="Teléfono" required>
                    <input id="telefono" name="telefono" type="tel" inputMode="tel" required autoComplete="tel" className={input} />
                  </Field>

                  <Field id="email" label="Correo electrónico" required>
                    <input id="email" name="email" type="email" required autoComplete="email" className={input} />
                  </Field>

                  <Field id="medioRespuesta" label="¿Cómo prefieres recibir la respuesta?" required className="sm:col-span-2">
                    <Select
                      id="medioRespuesta"
                      name="medioRespuesta"
                      options={["Correo electrónico", "Teléfono"]}
                      placeholder="Selecciona"
                      required
                    />
                  </Field>
                </div>

                {/* Menor de edad */}
                <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-black">
                  <input
                    type="checkbox"
                    name="menorEdad"
                    checked={menor}
                    onChange={(e) => setMenor(e.target.checked)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border border-black bg-white text-transparent transition-colors peer-checked:bg-black peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-black peer-focus-visible:ring-offset-2"
                  >
                    <PiCheckBold className="size-3.5" />
                  </span>
                  Soy menor de edad y presento este reclamo con mi padre, madre o apoderado.
                </label>

                {menor && (
                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field id="apNombre" label="Nombres y apellidos del padre, madre o apoderado" required className="sm:col-span-2">
                      <input id="apNombre" name="apoderadoNombre" required className={input} />
                    </Field>
                    <Field id="apTipoDoc" label="Tipo de documento" required>
                      <Select id="apTipoDoc" name="apoderadoTipoDocumento" options={documentos} placeholder="Selecciona" required />
                    </Field>
                    <Field id="apNumDoc" label="Número de documento" required>
                      <input id="apNumDoc" name="apoderadoNumeroDocumento" required className={input} />
                    </Field>
                  </div>
                )}
              </fieldset>

              {/* 3. Producto o servicio */}
              <fieldset className={card}>
                <legend className="sr-only">Identificación del producto o servicio</legend>
                <h2 className={cardTitle}>Producto o servicio</h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2 sm:col-span-2">
                    <span className="text-sm font-semibold text-black">
                      Tipo de registro <span className="text-primary">*</span>
                    </span>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[
                        { value: "Reclamo", hint: "Disconformidad con el producto o servicio." },
                        { value: "Queja", hint: "Malestar sobre la atención recibida." },
                      ].map(({ value, hint }) => (
                        <label key={value} className="cursor-pointer">
                          <input type="radio" name="tipoRegistro" value={value} required className="peer sr-only" />
                          <span className="flex h-full flex-col gap-1 rounded-3xl border border-black/20 bg-white p-4 transition-colors peer-checked:border-primary peer-checked:ring-2 peer-checked:ring-primary peer-focus-visible:ring-2 peer-focus-visible:ring-black">
                            <strong className="text-black">{value}</strong>
                            <span className="text-xs text-darkGray">{hint}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <Field id="servicio" label="Producto o servicio relacionado" required>
                    <Select id="servicio" name="servicio" options={servicios} placeholder="Selecciona" required />
                  </Field>

                  <Field id="monto" label="Monto reclamado (S/)">
                    <input
                      id="monto"
                      name="monto"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step="0.01"
                      placeholder="Solo si corresponde"
                      className={input}
                    />
                  </Field>

                  <Field id="descServicio" label="Descripción del producto o servicio" className="sm:col-span-2">
                    <input id="descServicio" name="descripcionServicio" className={input} />
                  </Field>
                </div>
              </fieldset>

              {/* 4. Detalle */}
              <fieldset className={card}>
                <legend className="sr-only">Detalle de la queja o reclamo</legend>
                <h2 className={cardTitle}>Detalle de la queja o reclamo</h2>

                <div className="grid grid-cols-1 gap-5">
                  <Field id="fechaIncidente" label="Fecha del incidente" required className="sm:max-w-xs">
                    <input id="fechaIncidente" name="fechaIncidente" type="date" max={hoy} required className={input} />
                  </Field>

                  <Field id="hechos" label="Descripción de los hechos" required>
                    <textarea
                      id="hechos"
                      name="hechos"
                      required
                      minLength={20}
                      rows={5}
                      placeholder="Cuéntanos qué ocurrió y proporciona los detalles necesarios para comprender la situación."
                      className={`w-full border border-black/40 bg-white px-5 py-3.5 text-sm text-black placeholder:text-black/50 outline-none transition-[box-shadow,border-color] duration-200 focus:border-black focus-visible:ring-2 focus-visible:ring-black/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white aria-invalid:border-red-600 resize-none rounded-3xl`}
                    />
                  </Field>

                  <Field id="pedido" label="Pedido del consumidor" required>
                    <textarea
                      id="pedido"
                      name="pedido"
                      required
                      minLength={10}
                      rows={4}
                      placeholder="Indica qué solución esperas recibir respecto a lo sucedido."
                      className={`w-full border border-black/40 bg-white px-5 py-3.5 text-sm text-black placeholder:text-black/50 outline-none transition-[box-shadow,border-color] duration-200 focus:border-black focus-visible:ring-2 focus-visible:ring-black/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white aria-invalid:border-red-600 resize-none rounded-3xl`}
                    />
                  </Field>
                </div>
              </fieldset>

              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label>
                  No rellenar
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              {/* 5. Declaración y envío */}
              <div className={card}>
                <label className="flex cursor-pointer items-start gap-3 text-sm text-black">
                  <input type="checkbox" name="declaracion" required className="peer sr-only" />
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border border-black bg-white text-transparent transition-colors peer-checked:bg-black peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-black peer-focus-visible:ring-offset-2"
                  >
                    <PiCheckBold className="size-3.5" />
                  </span>
                  <span>
                    Declaro que la información proporcionada es verdadera y
                    autorizo el tratamiento de mis datos personales para la
                    atención y seguimiento de esta solicitud, conforme a la{" "}
                    <Link
                      href="/politica-de-privacidad"
                      className="font-semibold text-primary underline underline-offset-2"
                    >
                      Política de Privacidad
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={sending}
                  className="group mt-6 flex w-full items-center justify-center gap-4 rounded-full bg-accent px-6 py-4 text-base font-bold text-black outline-none transition-[filter,opacity] duration-200 hover:brightness-95 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? "Enviando..." : "Enviar queja o reclamo"}
                  <span
                    aria-hidden="true"
                    className="flex size-6 items-center justify-center rounded-full bg-black text-white"
                  >
                    <PiArrowUpRightBold className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </button>

                <p role="status" aria-live="polite" className="mt-3 min-h-5 text-center text-sm">
                  {status === "error" && (
                    <span className="text-red-600">
                      No pudimos registrar tu solicitud. Inténtalo de nuevo.
                    </span>
                  )}
                </p>

                <p className="mt-2 text-xs leading-relaxed text-darkGray">
                  Al enviar el formulario, recibirás una constancia de registro
                  con el número correspondiente para que puedas conservarla y
                  realizar el seguimiento de tu solicitud.
                </p>

                <p className="mt-3 text-xs leading-relaxed text-darkGray">
                  La formulación de la queja o reclamo no impide acudir a otras
                  vías de solución de controversias ni es requisito previo para
                  interponer una denuncia ante el INDECOPI.
                </p>
              </div>
            </form>
          )}

          {/* ---------- Información sobre la atención ---------- */}
          <aside className="h-fit rounded-4xl bg-secondary p-6 md:p-8 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold tracking-tight text-primary">
              ¿Qué sucede después de presentar una queja o reclamo?
            </h2>

            <ol className="mt-6 flex flex-col gap-5">
              {pasos.map(({ title, text }, i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-snug text-darkGray">
                    <strong className="text-black">{title}:</strong> {text}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-3xl bg-white p-5">
              <p className="text-xs font-bold tracking-wider text-darkGray">
                PLAZO DE RESPUESTA
              </p>
              <p className="pt-2 text-sm leading-snug text-black">
                De acuerdo con la normativa peruana aplicable al Libro de
                Reclamaciones, las quejas y reclamos deben ser atendidos en un
                plazo máximo de quince (15) días hábiles improrrogables.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}