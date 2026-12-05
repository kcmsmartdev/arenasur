type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "contact" };

type Section = {
  id: string;
  title: string;
  blocks: Block[];
};

const sections: Section[] = [
  {
    id: "responsable-del-tratamiento",
    title: "Responsable del tratamiento",
    blocks: [
      {
        type: "p",
        text: "ARENASUR S.A.C. es la responsable del tratamiento de los datos personales que los usuarios proporcionan a través de este sitio web y de sus canales de contacto.",
      },
      {
        type: "p",
        text: "Esta Política de Privacidad explica qué datos recopilamos, para qué los usamos y cómo puedes ejercer tus derechos, conforme a la Ley N.° 29733, Ley de Protección de Datos Personales, y su reglamento.",
      },
    ],
  },
  {
    id: "datos-que-recopilamos",
    title: "Datos que recopilamos",
    blocks: [
      {
        type: "p",
        text: "Al utilizar el formulario de contacto u otros canales de comunicación, podemos recopilar los siguientes datos:",
      },
      {
        type: "ul",
        items: [
          "Nombre completo.",
          "Correo electrónico y número de teléfono.",
          "Empresa u organización a la que perteneces.",
          "Servicio de tu interés y el contenido de tu mensaje.",
        ],
      },
      {
        type: "p",
        text: "También podemos obtener datos técnicos básicos de navegación mediante cookies, según lo indicado en nuestra Política de Cookies.",
      },
    ],
  },
  {
    id: "finalidad-del-tratamiento",
    title: "Finalidad del tratamiento",
    blocks: [
      {
        type: "p",
        text: "Utilizamos tus datos personales para las siguientes finalidades:",
      },
      {
        type: "ul",
        items: [
          "Responder tus consultas y solicitudes de información.",
          "Contactarte para aclarar tu solicitud o evaluar una posible relación comercial.",
          "Gestionar la comunicación derivada de dicha evaluación.",
          "Cumplir obligaciones legales aplicables.",
        ],
      },
      {
        type: "p",
        text: "No utilizaremos tus datos para finalidades distintas a las indicadas sin solicitar previamente tu consentimiento, cuando este sea exigible.",
      },
    ],
  },
  {
    id: "base-legal",
    title: "Base legal y consentimiento",
    blocks: [
      {
        type: "p",
        text: "El tratamiento de tus datos se basa en tu consentimiento, que otorgas al marcar la casilla de aceptación y enviar el formulario de contacto.",
      },
      {
        type: "p",
        text: "Puedes retirar tu consentimiento en cualquier momento, sin que ello afecte el tratamiento realizado antes del retiro.",
      },
    ],
  },
  {
    id: "conservacion-de-los-datos",
    title: "Conservación de los datos",
    blocks: [
      {
        type: "p",
        text: "Conservaremos tus datos únicamente durante el tiempo necesario para cumplir las finalidades descritas y, posteriormente, durante los plazos exigidos por la normativa aplicable.",
      },
      {
        type: "p",
        text: "Cuando dejen de ser necesarios, tus datos serán eliminados o bloqueados de forma segura.",
      },
    ],
  },
  {
    id: "transferencia-y-destinatarios",
    title: "Transferencia y destinatarios",
    blocks: [
      {
        type: "p",
        text: "ARENASUR no vende ni cede tus datos personales a terceros con fines comerciales.",
      },
      {
        type: "p",
        text: "Podremos compartirlos con proveedores que nos prestan servicios necesarios para el funcionamiento del sitio web, como hosting o envío de correos, quienes solo pueden usarlos para dicho fin, o con autoridades cuando exista una obligación legal.",
      },
    ],
  },
  {
    id: "seguridad-de-la-informacion",
    title: "Seguridad de la información",
    blocks: [
      {
        type: "p",
        text: "Adoptamos medidas técnicas, organizativas y legales razonables para proteger tus datos personales frente a accesos no autorizados, pérdida o alteración.",
      },
      {
        type: "p",
        text: "Sin embargo, ninguna transmisión por internet es completamente segura, por lo que no podemos garantizar una seguridad absoluta.",
      },
    ],
  },
  {
    id: "derechos-del-titular",
    title: "Tus derechos",
    blocks: [
      {
        type: "p",
        text: "Como titular de tus datos personales, puedes ejercer los siguientes derechos:",
      },
      {
        type: "ul",
        items: [
          "Acceso: conocer qué datos tuyos tratamos y cómo los usamos.",
          "Rectificación: solicitar la corrección de datos inexactos o incompletos.",
          "Cancelación: pedir la eliminación de tus datos cuando corresponda.",
          "Oposición: oponerte al tratamiento de tus datos por motivos legítimos.",
        ],
      },
      {
        type: "p",
        text: "Para ejercerlos, escríbenos a los medios de contacto indicados al final de esta política, identificándote y detallando tu solicitud. Si consideras que tus derechos no han sido atendidos, puedes acudir a la Autoridad Nacional de Protección de Datos Personales.",
      },
    ],
  },
  {
    id: "menores-de-edad",
    title: "Menores de edad",
    blocks: [
      {
        type: "p",
        text: "Este sitio web está dirigido a personas mayores de edad. No recopilamos de forma intencional datos de menores de 18 años.",
      },
    ],
  },
  {
    id: "modificaciones",
    title: "Modificaciones de esta política",
    blocks: [
      {
        type: "p",
        text: "ARENASUR podrá actualizar esta Política de Privacidad cuando resulte necesario, considerando cambios en sus actividades, en el sitio web o en las disposiciones legales aplicables.",
      },
      {
        type: "p",
        text: "Las modificaciones serán publicadas en esta misma sección y entrarán en vigencia desde su publicación, salvo que se indique una fecha distinta.",
      },
    ],
  },
  {
    id: "contacto",
    title: "Contacto",
    blocks: [
      {
        type: "p",
        text: "Si tienes alguna consulta sobre esta Política de Privacidad o deseas ejercer tus derechos, puedes comunicarte con nosotros a través de los siguientes medios:",
      },
      { type: "contact" },
    ],
  },
];

export default function PoliticaPrivacidad() {
  return (
    <section className="w-full p-5 pt-24 md:pt-28">
      <div className="mx-auto max-w-7xl">
        {/* Encabezado */}
        <header className="flex flex-col gap-4 pb-12 md:pb-16">
          <span className="eyesbrowns">LEGAL</span>
          <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tighter text-black md:text-6xl">
            Política de Privacidad
          </h1>
          <p className="max-w-2xl text-base font-medium text-darkGray">
            Cómo tratamos los datos personales en el sitio web de ARENASUR
            S.A.C.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
          {/* Índice (solo PC) */}
          <nav aria-label="Índice de secciones" className="hidden lg:block">
            <ol className="sticky top-28 flex flex-col gap-1 border-l border-black/10">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-darkGray transition-colors duration-200 hover:border-primary hover:text-primary"
                  >
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Contenido */}
          <div className="flex flex-col gap-6">
            {sections.map((s, i) => (
              <article
                key={s.id}
                id={s.id}
                className="scroll-mt-28 rounded-4xl bg-secondary p-6 md:p-10"
              >
                <h2 className="mb-5 flex items-baseline gap-3 text-2xl font-bold tracking-tight text-primary md:text-3xl">
                  <span className="text-base text-black/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.title}
                </h2>

                <div className="flex max-w-3xl flex-col gap-4 text-base leading-relaxed text-darkGray">
                  {s.blocks.map((b, j) => {
                    if (b.type === "p") {
                      return <p key={j}>{b.text}</p>;
                    }

                    if (b.type === "ul") {
                      return (
                        <ul key={j} className="flex flex-col gap-2.5">
                          {b.items.map((item) => (
                            <li key={item} className="flex gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      );
                    }

                    return (
                      <address
                        key={j}
                        className="flex flex-col gap-1 rounded-3xl bg-white p-6 not-italic"
                      >
                        <strong className="text-black">ARENASUR S.A.C.</strong>
                        <span>
                          Correo electrónico:{" "}
                          <a
                            href="mailto:contacto@arenasur.com.pe"
                            className="font-semibold text-primary underline underline-offset-2"
                          >
                            contacto@arenasur.com.pe
                          </a>
                        </span>
                        <span>
                          Teléfono:{" "}
                          <a
                            href="tel:+51962750927"
                            className="font-semibold text-primary underline underline-offset-2"
                          >
                            +51 962 750 927
                          </a>
                        </span>
                      </address>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}