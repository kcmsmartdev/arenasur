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
    id: "que-son-las-cookies",
    title: "¿Qué son las cookies?",
    blocks: [
      {
        type: "p",
        text: "Las cookies son pequeños archivos de texto que un sitio web guarda en tu navegador o dispositivo cuando lo visitas. Permiten que el sitio funcione correctamente, recuerde tus preferencias y ayude a entender cómo se utiliza.",
      },
    ],
  },
  {
    id: "uso-de-cookies",
    title: "Uso de cookies en este sitio web",
    blocks: [
      {
        type: "p",
        text: "ARENASUR S.A.C. puede utilizar cookies en este sitio web con las siguientes finalidades:",
      },
      {
        type: "ul",
        items: [
          "Garantizar el funcionamiento técnico y la seguridad del sitio web.",
          "Recordar tus preferencias de navegación.",
          "Conocer de forma agregada cómo se utiliza el sitio, para mejorar su contenido.",
        ],
      },
    ],
  },
  {
    id: "tipos-de-cookies",
    title: "Tipos de cookies",
    blocks: [
      {
        type: "p",
        text: "Según su finalidad, las cookies que pueden utilizarse en este sitio son:",
      },
      {
        type: "ul",
        items: [
          "Necesarias: permiten la navegación y el funcionamiento básico del sitio.",
          "De preferencias: recuerdan opciones que has elegido.",
          "Analíticas: miden el uso del sitio de forma estadística.",
        ],
      },
    ],
  },
  {
    id: "cookies-de-terceros",
    title: "Cookies de terceros",
    blocks: [
      {
        type: "p",
        text: "Algunos servicios integrados en el sitio web pueden instalar sus propias cookies. Estas son administradas por terceros, que cuentan con sus propias políticas de cookies y privacidad.",
      },
      {
        type: "p",
        text: "ARENASUR no controla el funcionamiento de dichas cookies, por lo que se recomienda revisar las políticas de cada proveedor.",
      },
    ],
  },
  {
    id: "gestion-de-cookies",
    title: "Cómo desactivar o eliminar las cookies",
    blocks: [
      {
        type: "p",
        text: "Puedes bloquear o eliminar las cookies desde la configuración de tu navegador, normalmente en las secciones de privacidad o seguridad.",
      },
      {
        type: "p",
        text: "Si bloqueas las cookies necesarias, algunas funciones del sitio web podrían no funcionar correctamente.",
      },
    ],
  },
  {
    id: "modificaciones",
    title: "Modificaciones de esta política",
    blocks: [
      {
        type: "p",
        text: "ARENASUR podrá actualizar esta Política de Cookies cuando resulte necesario, considerando cambios en el sitio web o en las disposiciones legales aplicables.",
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
        text: "Si tienes alguna consulta relacionada con esta Política de Cookies, puedes comunicarte con nosotros a través de los siguientes medios:",
      },
      { type: "contact" },
    ],
  },
];

export default function PoliticaCookies() {
  return (
    <section className="w-full p-5 pt-24 md:pt-28">
      <div className="mx-auto max-w-7xl">
        {/* Encabezado */}
        <header className="flex flex-col gap-4 pb-12 md:pb-16">
          <span className="eyesbrowns">LEGAL</span>
          <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tighter text-black md:text-6xl">
            Política de Cookies
          </h1>
          <p className="max-w-2xl text-base font-medium text-darkGray">
            Cómo utilizamos cookies en el sitio web de ARENASUR S.A.C.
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