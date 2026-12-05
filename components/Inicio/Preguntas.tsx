"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { PiArrowUpRightBold, PiPlusBold } from "react-icons/pi";

const faqs = [
  {
    q: "¿Qué tipo de minerales comercializa ARENASUR?",
    a: "Nos especializamos en la compra y venta de minerales auríferos y metalíferos. Cada operación se evalúa de acuerdo con las características del material y las condiciones comerciales correspondientes.",
  },
  {
    q: "¿ARENASUR compra minerales directamente a los productores?",
    a: "Sí. Realizamos compras directas a productores mineros. Buscamos establecer relaciones comerciales claras, conocer las características de cada operación y coordinar las condiciones necesarias para llevarla adelante.",
  },
  {
    q: "¿Qué necesito para vender mis minerales?",
    a: "Para iniciar una evaluación comercial, es importante contar con información sobre el origen y las características de los minerales, así como con la documentación correspondiente a la actividad y a la operación. Nuestro equipo podrá orientarte sobre la información y los documentos necesarios según cada caso.",
  },
  {
    q: "¿ARENASUR ofrece servicios de acopio de minerales?",
    a: "Sí. El acopio forma parte de nuestras actividades y consiste en la recepción y concentración de minerales para facilitar su organización y las etapas posteriores de comercialización o procesamiento. Las condiciones se coordinan según las características de cada operación.",
  },
  {
    q: "¿En qué consiste el servicio de procesamiento de minerales?",
    a: "Consiste en desarrollar actividades orientadas al tratamiento de minerales auríferos y metalíferos, considerando sus características y las condiciones de cada operación. Para conocer el alcance y la viabilidad del servicio, es necesario evaluar previamente los requerimientos correspondientes.",
  },
  {
    q: "¿Cómo puedo iniciar una operación comercial con ARENASUR?",
    a: "Puedes comunicarte con nosotros a través de nuestro formulario de contacto, correo electrónico o teléfono. Cuéntanos si estás interesado en vender, comprar, acopiar o procesar minerales. Nuestro equipo podrá conocer tus necesidades y orientarte sobre los siguientes pasos.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="preguntas-frecuentes" className="contenedor mt-28 scroll-mt-24 mb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        {/* Encabezado (fijo en PC) */}
        <div className="flex h-fit flex-col gap-4 lg:sticky lg:top-28">
          <span className="eyesbrowns">PREGUNTAS FRECUENTES</span>

          <h2 className="text-balance text-4xl font-black tracking-tighter md:text-5xl">
            Resolvemos tus dudas sobre nuestros servicios.
          </h2>

          <p className="max-w-md text-base text-darkGray md:text-lg">
            Conoce más sobre nuestras actividades de compra, venta, acopio y
            procesamiento de minerales auríferos y metalíferos. Encuentra
            respuestas a las consultas más frecuentes y descubre cómo iniciar
            una operación comercial con nosotros.
          </p>

          <Link
            href="/contacto"
            className="group mt-2 flex w-fit items-center gap-4 rounded-full bg-accent px-6 py-4 text-base font-bold text-black outline-none transition-[filter] hover:brightness-95 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            Escríbenos
            <span
              aria-hidden="true"
              className="flex size-6 items-center justify-center rounded-full bg-black text-white"
            >
              <PiArrowUpRightBold className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>

        {/* Acordeón */}
        <ul className="flex flex-col gap-3">
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i;
            const buttonId = `${baseId}-btn-${i}`;
            const panelId = `${baseId}-panel-${i}`;

            return (
              <li
                key={q}
                className={`rounded-4xl transition-colors duration-300 ${
                  isOpen ? "bg-secondary" : "bg-secondary/60 hover:bg-secondary"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 rounded-4xl px-6 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-primary md:px-8 md:py-6"
                  >
                    <span className="text-lg font-bold leading-tight tracking-tight text-black md:text-xl">
                      {q}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-primary bg-primary text-white"
                          : "border-black/15 text-black"
                      }`}
                    >
                      <PiPlusBold className="size-4" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? "visible grid-rows-[1fr]"
                      : "invisible grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl px-6 pb-6 text-base leading-relaxed text-darkGray md:px-8 md:pb-8">
                      {a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}