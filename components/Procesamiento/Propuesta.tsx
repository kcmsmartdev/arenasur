const items = [
  {
    id: "evaluacion",
    title: "Evaluación de las características del mineral",
    description:
      "Conocer las características del material es importante para determinar las consideraciones relacionadas con su procesamiento.",
  },
  {
    id: "desarrollo",
    title: "Desarrollo del procesamiento",
    description:
      "Se realizan las actividades de procesamiento correspondientes, considerando la naturaleza del mineral y las condiciones de la operación.",
  },
  {
    id: "operacion",
    title: "Atención a cada operación",
    description:
      "Cada material presenta características particulares, por lo que su procesamiento debe considerar las necesidades y condiciones específicas de cada caso.",
  },
  
];
export default function PropuestaProcesamiento(){
    return(
        <section className="contenedor flex flex-col ">
            <span className="eyesbrowns">
               NUESTRO PROCESO
            </span>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 mb-16">
                <h2 className="text-5xl font-bold tracking-tighter pt-4">
                   ¿Qué comprende esta actividad?
                </h2>

                <p className="text-black text-xl font-semibold">
                    Cada etapa requiere organización, identificación y atención a la información correspondiente.
                </p>
            </div>

             <ul className="grid grid-cols-1 border-y border-darkGray md:grid-cols-2">
                {items.map(({ id, title, description }, i) => (
                    <li
                    key={id}
                    className={`flex flex-col gap-4 border-darkGray px-6 py-10 md:px-12
                        ${i > 0 ? "border-t" : ""}
                        ${i === 1 ? "md:border-t-0 border-b" : ""}
                        ${i % 2 === 1 ? "md:border-l" : ""}`}
                    >
                    <h3 className="text-base font-bold text-black">{title}</h3>
                    <p className="max-w-[55ch] text-sm leading-relaxed text-darkGray">
                        {description}
                    </p>
                    </li>
                ))}
            </ul>
        </section>
    )
}