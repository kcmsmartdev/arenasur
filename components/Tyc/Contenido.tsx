import Link from "next/link";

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
    id: "objeto-del-sitio-web",
    title: "Objeto del sitio web",
    blocks: [
      {
        type: "p",
        text: "Este sitio web tiene como finalidad proporcionar información institucional y comercial sobre ARENASUR S.A.C., sus actividades, servicios, enfoque de trabajo y medios de contacto.",
      },
      { type: "p", text: "A través de este espacio, los usuarios pueden:" },
      {
        type: "ul",
        items: [
          "Conocer las actividades de compra y venta de minerales.",
          "Obtener información sobre las actividades de acopio y procesamiento.",
          "Conocer el enfoque de la empresa respecto a la responsabilidad y la comercialización minera.",
          "Enviar consultas y solicitudes de información mediante los canales de contacto disponibles.",
          "Establecer comunicación para evaluar posibles oportunidades comerciales.",
        ],
      },
      {
        type: "p",
        text: "La información publicada tiene carácter informativo y no constituye, por sí misma, una oferta comercial vinculante ni una garantía de contratación.",
      },
    ],
  },
  {
    id: "condiciones-de-acceso-y-uso",
    title: "Condiciones de acceso y uso",
    blocks: [
      {
        type: "p",
        text: "El acceso al sitio web es libre, sin perjuicio de las funcionalidades que puedan requerir el envío de información o el cumplimiento de condiciones específicas.",
      },
      {
        type: "p",
        text: "El usuario se compromete a utilizar el sitio web de manera lícita, responsable y conforme a la legislación peruana vigente.",
      },
      { type: "p", text: "En particular, se compromete a:" },
      {
        type: "ul",
        items: [
          "Proporcionar información veraz, completa y actualizada al utilizar los formularios de contacto.",
          "No utilizar el sitio web para realizar actividades ilícitas, fraudulentas o que puedan perjudicar a ARENASUR o a terceros.",
          "No introducir virus, programas maliciosos ni otros elementos que puedan afectar el funcionamiento del sitio web.",
          "No intentar acceder sin autorización a sistemas, servidores, bases de datos o áreas restringidas.",
          "No utilizar los contenidos del sitio web con fines contrarios a la ley o que vulneren derechos de terceros.",
        ],
      },
      {
        type: "p",
        text: "ARENASUR podrá adoptar las medidas correspondientes frente a usos indebidos del sitio web.",
      },
    ],
  },
  {
    id: "informacion-sobre-las-actividades-comerciales",
    title: "Información sobre las actividades comerciales",
    blocks: [
      {
        type: "p",
        text: "La información publicada sobre las actividades de compra y venta, acopio y procesamiento de minerales auríferos y metalíferos tiene carácter general.",
      },
      {
        type: "p",
        text: "Las condiciones de cada operación comercial dependerán de su evaluación particular y de los acuerdos que se establezcan entre las partes.",
      },
      {
        type: "p",
        text: "Por tanto, la información del sitio web no constituye una cotización, propuesta económica, compromiso de compra, compromiso de venta ni aceptación automática de una operación.",
      },
      {
        type: "p",
        text: "Cualquier operación comercial estará sujeta, según corresponda, a:",
      },
      {
        type: "ul",
        items: [
          "La identificación y evaluación del proveedor o contraparte comercial.",
          "La revisión de la documentación relacionada con la procedencia y comercialización de los minerales.",
          "La evaluación de las características y condiciones del mineral.",
          "Los resultados de los análisis y ensayos que correspondan.",
          "La negociación de precios, costos, deducciones y demás condiciones comerciales.",
          "La formalización de los acuerdos y documentos aplicables.",
        ],
      },
      {
        type: "p",
        text: "La aceptación de una operación deberá constar en los documentos o acuerdos correspondientes.",
      },
    ],
  },
  {
    id: "comunicaciones-y-formularios-de-contacto",
    title: "Comunicaciones y formularios de contacto",
    blocks: [
      {
        type: "p",
        text: "El sitio web puede disponer de formularios y canales de comunicación para que los usuarios realicen consultas o soliciten información.",
      },
      {
        type: "p",
        text: "El envío de un mensaje no implica que ARENASUR haya aceptado una propuesta comercial, establecido una relación contractual o asumido una obligación de compra, venta o prestación de servicios.",
      },
      {
        type: "p",
        text: "ARENASUR podrá ponerse en contacto con el usuario para solicitar información adicional, aclarar su consulta o evaluar una posible relación comercial.",
      },
      {
        type: "p",
        text: "El usuario es responsable de la exactitud y legitimidad de la información que proporciona a través de estos medios.",
      },
    ],
  },
  {
    id: "propiedad-intelectual",
    title: "Propiedad intelectual",
    blocks: [
      {
        type: "p",
        text: "Los contenidos disponibles en este sitio web, incluyendo textos, fotografías, imágenes, diseños, elementos gráficos, logotipos, signos distintivos y demás materiales, se encuentran protegidos por las disposiciones aplicables sobre propiedad intelectual y derechos de autor.",
      },
      {
        type: "p",
        text: "Salvo autorización expresa o disposición legal en contrario, queda prohibida su reproducción, distribución, modificación, publicación o utilización con fines comerciales sin el consentimiento previo de sus respectivos titulares.",
      },
      {
        type: "p",
        text: "El acceso al sitio web no concede al usuario ningún derecho de propiedad sobre sus contenidos.",
      },
    ],
  },
  {
    id: "enlaces-a-sitios-web-de-terceros",
    title: "Enlaces a sitios web de terceros",
    blocks: [
      {
        type: "p",
        text: "Este sitio web puede incluir enlaces a páginas o plataformas externas con la finalidad de facilitar el acceso a información o recursos complementarios.",
      },
      {
        type: "p",
        text: "Dichos sitios son administrados por terceros y cuentan con sus propias condiciones de uso y políticas de privacidad.",
      },
      {
        type: "p",
        text: "ARENASUR no controla ni garantiza la disponibilidad, seguridad, contenido o funcionamiento de las páginas externas, por lo que el acceso a ellas es responsabilidad del usuario.",
      },
    ],
  },
  {
    id: "disponibilidad-y-funcionamiento",
    title: "Disponibilidad y funcionamiento del sitio web",
    blocks: [
      {
        type: "p",
        text: "ARENASUR procura mantener el sitio web disponible y operativo. Sin embargo, no garantiza que el acceso sea permanente, ininterrumpido o libre de errores.",
      },
      {
        type: "p",
        text: "El funcionamiento del sitio puede verse afectado por labores de mantenimiento, actualizaciones, fallas técnicas, problemas de conectividad u otras circunstancias ajenas al control de la empresa.",
      },
      {
        type: "p",
        text: "ARENASUR podrá realizar modificaciones, suspender temporalmente o actualizar el contenido y las funcionalidades del sitio web cuando lo considere necesario.",
      },
    ],
  },
  {
    id: "exactitud-y-actualizacion",
    title: "Exactitud y actualización de la información",
    blocks: [
      {
        type: "p",
        text: "ARENASUR procura que la información publicada en el sitio web sea clara y se encuentre actualizada.",
      },
      {
        type: "p",
        text: "No obstante, debido a la naturaleza de las actividades comerciales y a los cambios que pueden producirse en el sector, determinados contenidos pueden quedar desactualizados o requerir modificaciones.",
      },
      {
        type: "p",
        text: "La información publicada no debe interpretarse como asesoramiento técnico, legal, tributario, financiero o comercial para una operación específica.",
      },
      {
        type: "p",
        text: "Para conocer las condiciones aplicables a una operación, el interesado deberá comunicarse directamente con ARENASUR y solicitar la información correspondiente.",
      },
    ],
  },
  {
    id: "proteccion-de-datos-personales",
    title: "Protección de datos personales",
    blocks: [
      {
        type: "p",
        text: "Los datos personales que los usuarios proporcionen mediante los formularios y canales de contacto serán tratados conforme a la legislación peruana de protección de datos personales y a lo establecido en la Política de Privacidad de ARENASUR.",
      },
      {
        type: "p",
        text: "El usuario podrá consultar dicha política para conocer las finalidades del tratamiento, las condiciones de conservación de la información y los mecanismos disponibles para ejercer sus derechos.",
      },
    ],
  },
  {
    id: "modificaciones",
    title: "Modificaciones de los términos y condiciones",
    blocks: [
      {
        type: "p",
        text: "ARENASUR podrá modificar, actualizar o complementar estos Términos y Condiciones cuando resulte necesario, considerando cambios en el funcionamiento del sitio web, sus actividades o las disposiciones legales aplicables.",
      },
      {
        type: "p",
        text: "Las modificaciones serán publicadas en esta misma sección y entrarán en vigencia desde su publicación, salvo que se indique una fecha distinta.",
      },
      {
        type: "p",
        text: "Se recomienda al usuario revisar periódicamente este documento.",
      },
    ],
  },
  {
    id: "legislacion-aplicable",
    title: "Legislación aplicable y jurisdicción",
    blocks: [
      {
        type: "p",
        text: "Estos Términos y Condiciones se rigen por las leyes de la República del Perú.",
      },
      {
        type: "p",
        text: "Cualquier controversia relacionada con el acceso o utilización del sitio web será tratada conforme a la legislación peruana y ante las autoridades competentes, respetando las normas imperativas que resulten aplicables.",
      },
    ],
  },
  {
    id: "contacto",
    title: "Contacto",
    blocks: [
      {
        type: "p",
        text: "Si tienes alguna consulta relacionada con estos Términos y Condiciones, puedes comunicarte con nosotros a través de los siguientes medios:",
      },
      { type: "contact" },
    ],
  },
];

export default function TerminosCondiciones() {
  return (
    <section className="w-full p-5 pt-24 md:pt-28">
      <div className="mx-auto max-w-7xl">
        {/* Encabezado */}
        <header className="flex flex-col gap-4 pb-12 md:pb-16">
          <span className="eyesbrowns">LEGAL</span>
          <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tighter text-black md:text-6xl">
            Términos y Condiciones
          </h1>
          <p className="max-w-2xl text-base font-medium text-darkGray">
            Condiciones de acceso y uso del sitio web de ARENASUR S.A.C.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
          {/* Índice (solo PC, se queda fijo al hacer scroll) */}
          <nav
            aria-label="Índice de secciones"
            className="hidden lg:block"
          >
            <ol className="sticky top-28 flex flex-col gap-1 border-l border-black/10">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-darkGray transition-colors duration-200 hover:border-primary hover:text-primary"
                  >
                    {i + 2}. {s.title}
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
                    {String(i + 2).padStart(2, "0")}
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

            <p className="px-2 text-sm text-darkGray">
              Consulta también nuestra{" "}
              <Link
                href="/politica-de-privacidad"
                className="font-semibold text-primary underline underline-offset-2"
              >
                Política de Privacidad
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}