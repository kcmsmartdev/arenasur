const items = [
  {
    id: "recepcion-minerales",
    title: "Recepción de minerales",
    description:
      "Atención de los minerales que forman parte de una operación de acopio, considerando la información y las condiciones correspondientes.",
  },
  {
    id: "indentificacion",
    title: "Identificación y registro",
    description:
      "La identificación de los minerales y el registro de la información relacionada con su procedencia son aspectos importantes para mantener el orden documental de las operaciones.",
  },
  {
    id: "organizacion",
    title: "Organización del acopio",
    description:
      "La reunión y organización de los minerales permite facilitar su manejo y considerar las siguientes etapas de la operación.",
  },
  {
    id: "coordinacion",
    title: "Coordinación de las etapas siguientes",
    description:
      "El acopio forma parte de una cadena de actividades que puede continuar con el procesamiento o la comercialización, según las características y necesidades de cada operación.",
  },
];
export default function PropuestaAcopio(){
    return(
        <section className="contenedor flex flex-col ">
            <span className="eyesbrowns">
               GESTIÓN DEL ACOPIO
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
                        ${i === 1 ? "md:border-t-0" : ""}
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