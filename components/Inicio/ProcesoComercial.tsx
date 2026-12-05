type Bloque = {
  label: string;
  text?: string;
  list?: string[];
};

type Paso = {
  id: string;
  title: string;
  blocks: Bloque[];
  /** Clases de posición en la cuadrícula de escritorio */
  area: string;
  featured?: boolean;
};

const pasos: Paso[] = [
  {
    id: "01",
    title: "Recepción y Evaluación de Documentos del Proveedor Minero",
    area: "lg:col-start-1 lg:row-start-1",
    blocks: [
      {
        label: "Verificación de Cumplimiento Normativo (Compliance):",
        text: "Validación de Compliance de los documentos según los requisitos para el inicio de relación comercial que establece ARENASUR S.A.C.",
      },
    ],
  },
  {
    id: "02",
    title: "Recepción y Muestreo de Carga de Mineral",
    area: "lg:col-start-2 lg:row-start-1 lg:row-span-2",
    featured: true,
    blocks: [
      {
        label: "Verificación de la Guía de Remisión Remitente y Transportista (SUNAT):",
        text: "Con código de autorización y trazabilidad de origen del mineral.",
      },
      {
        label: "Pesaje en Balanza y Control de Humedad:",
        text: "Con código de autorización y trazabilidad de origen del mineral.", // ← este texto está repetido, revísalo
      },
      {
        label: "Protocolo de Muestreo Blindado y Transparente:",
        list: [
          "Homogeneización y chancado secundario del lote.",
          "Extracción de muestra por cuarteo en presencia del proveedor o su representante.",
          "División en tres sobres de ensayo sellados y codificados con precintos de seguridad: Muestra Planta, Muestra Proveedor y Muestra Dirimente.",
        ],
      },
    ],
  },
  {
    id: "03",
    title: "Procesamiento de la Carga de Mineral y Ensayos",
    area: "lg:col-start-3 lg:row-start-1",
    blocks: [
      {
        label: "Análisis Laboratorio Químico:",
        text: "Determinación de la ley de oro (Au) y plata (Ag).",
      },
      {
        label: "Análisis Metalúrgico:",
        text: "Evaluación metalúrgica y detección de impurezas.",
      },
    ],
  },
  {
    id: "04",
    title: "Valorización de la Carga de Mineral",
    area: "lg:col-start-1 lg:row-start-2",
    blocks: [
      {
        label: "Cálculo del Valor Bruto Recuperable:",
        text: "Determinación del contenido metálico pagable (onzas o gramos de Au/Ag).",
      },
      {
        label: "Estructura Dinámica de Maquila:",
        list: [
          "Tarifa Base de Procesamiento",
          "Aplicación de Penalidades Automáticas",
          "Descuento Inter", // ← completa con tu texto real
        ],
      },
    ],
  },
  {
    id: "05",
    title: "Cierre y Acuerdo Comercial",
    area: "lg:col-start-3 lg:row-start-2",
    blocks: [
      {
        label: "Emisión de Hoja de Liquidación Provisional/Definitiva:",
        text: "Envío del reporte técnico-comercial detallado al proveedor (leyes, recuperación, deducciones y penalidades). En caso de discrepancia, se recurre a la apertura del sobre dirimente.",
      },
      {
        label: "Bancarización y Facturación:",
        text: "Emisión de la Factura Electrónica de compra de mineral o servicio de maquila bajo las normas de detracciones de SUNAT, con transferencia bancaria directa a la cuenta del titular minero, no se permite cuentas de terceros.",
      },
    ],
  },
];

export default function ProcesoComercial() {
  return (
    <section className="contenedor flex flex-col items-center text-center mt-28">
      <span className="eyesbrowns">PROCESO COMERCIAL</span>

      <h2 className="mb-4 mt-3 text-4xl font-bold tracking-tighter md:text-5xl">
        Operación con <strong>ARENASUR SAC</strong>
      </h2>

      <p className="mb-10 max-w-3xl text-lg text-darkGray md:text-xl">
        Cinco pasos con las condiciones acordadas antes de mover una tonelada:
        así sabes qué se te va a pedir y en qué momento se define el valor.
      </p>

      <ol className="grid w-full grid-cols-1 gap-4 text-left md:grid-cols-2 lg:grid-cols-3">
        {pasos.map(({ id, title, blocks, area, featured }) => (
          <li
            key={id}
            className={`${area} ${
              featured ? "md:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <article
              className={`flex h-full flex-col rounded-4xl p-6 md:p-8 ${
                featured ? "bg-primary text-white" : "bg-white text-black"
              }`}
            >
              <span
                aria-hidden="true"
                className={`text-5xl font-bold tracking-tighter ${
                  featured ? "text-accent" : "text-primary/30"
                }`}
              >
                {id}
              </span>

              <h3 className="pt-4 text-xl font-bold leading-tight tracking-tight">
                <span className="sr-only">Paso {id}: </span>
                {title}
              </h3>

              <div
                className={`flex flex-col gap-4 pt-5 text-sm leading-relaxed ${
                  featured ? "text-white/85" : "text-darkGray"
                }`}
              >
                {blocks.map(({ label, text, list }) => (
                  <div key={label}>
                    <p>
                      <strong
                        className={featured ? "text-white" : "text-black"}
                      >
                        <em>{label}</em>
                      </strong>{" "}
                      {text}
                    </p>

                    {list && (
                      <ul className="flex flex-col gap-2 pt-2">
                        {list.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className={`mt-2 size-1.5 shrink-0 rounded-full ${
                                featured ? "bg-accent" : "bg-primary"
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}