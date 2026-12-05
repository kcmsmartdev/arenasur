"use client";

import { useState } from "react";
import Link from "next/link";
import { PiArrowUpRightBold, PiCaretDownBold, PiCheckBold } from "react-icons/pi";

type Status = "idle" | "sending" | "success" | "error";

const servicios = [
  "Compra y venta de minerales",
  "Acopio de minerales",
  "Procesamiento de minerales",
  "Otro",
];

const field =
  "w-full rounded-full border border-darkGray bg-body px-5 py-3.5 text-sm text-black placeholder:text-black/50 outline-none transition-[box-shadow,border-color] duration-200 focus:border-black focus-visible:ring-2 focus-visible:ring-black/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white aria-[invalid=true]:border-red-600";

export default function FormularioContacto() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: los bots suelen rellenarlo
    if (data.get("website")) return;

    setStatus("sending");

    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });

      if (!res.ok) throw new Error();

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-xl rounded-4xl bg-white p-5 shadow-xl sm:p-6 mt-10"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className="sr-only">Nombre completo</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            minLength={3}
            autoComplete="name"
            placeholder="Nombre completo"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="email" className="sr-only">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Email"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="empresa" className="sr-only">Empresa</label>
          <input
            id="empresa"
            name="empresa"
            type="text"
            required
            autoComplete="organization"
            placeholder="Empresa"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="telefono" className="sr-only">Teléfono</label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="Teléfono"
            className={field}
          />
        </div>
      </div>


      <div className="relative mt-3">
        <label htmlFor="servicio" className="sr-only">Servicio</label>
        <select
          id="servicio"
          name="servicio"
          required
          defaultValue=""
          className={`${field} cursor-pointer appearance-none pr-12 invalid:text-black/50`}
        >
          <option value="" disabled>
            Selecciona un servicio
          </option>
          {servicios.map((s) => (
            <option key={s} value={s} className="text-black">
              {s}
            </option>
          ))}
        </select>
        <PiCaretDownBold
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2 text-black"
        />
      </div>

      <div className="mt-3">
        <label htmlFor="mensaje" className="sr-only">Mensaje</label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          minLength={10}
          rows={6}
          placeholder="Cuéntanos con más detalle qué necesitas..."
          className={`w-full border border-black/40 bg-body px-5 py-3.5 text-sm text-black placeholder:text-black/50 outline-none transition-[box-shadow,border-color] duration-200 focus:border-black focus-visible:ring-2 focus-visible:ring-black/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white aria-invalid:border-red-600 resize-none rounded-3xl`}
        />
      </div>


      <div className="hidden" aria-hidden="true">
        <label>
          No rellenar
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>


      <label className="mt-4 flex cursor-pointer items-start gap-3 text-xs text-black/70">
        <input type="checkbox" name="privacidad" required className="peer sr-only" />
        <span
          aria-hidden="true"
          className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border border-black text-transparent transition-colors peer-checked:bg-black peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-black peer-focus-visible:ring-offset-2"
        >
          <PiCheckBold className="size-3.5" />
        </span>
        <span>
          He leído y acepto la{" "}
          <Link href="/politica-de-privacidad" className="font-semibold underline underline-offset-2">
            Política de Privacidad
          </Link>
          .
        </span>
      </label>

      <button
        type="submit"
        disabled={sending}
        className="group mt-4 flex w-full items-center justify-center gap-4 rounded-full bg-accent px-6 py-4 text-base font-bold text-black outline-none transition-[filter,opacity] duration-200 hover:brightness-95 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? "Enviando..." : "Enviar mensaje"}
        <span
          aria-hidden="true"
          className="flex size-6 items-center justify-center rounded-full bg-black text-white"
        >
          <PiArrowUpRightBold className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </button>

   
      <p role="status" aria-live="polite" className="mt-3 min-h-5 text-center text-sm">
        {status === "success" && (
          <span className="text-primary">¡Mensaje enviado! Te responderemos pronto.</span>
        )}
        {status === "error" && (
          <span className="text-red-600">
            No pudimos enviar tu mensaje. Inténtalo de nuevo.
          </span>
        )}
      </p>
    </form>
  );
}