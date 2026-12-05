const items = [
  {
    id: "compra-directa",
    title: "Compra directa a productores",
    description:
      "Adquirimos minerales directamente de sus productores, estableciendo una relación comercial sin intermediarios en la operación de compra.",
  },
  {
    id: "claridad",
    title: "Claridad en las condiciones comerciales",
    description:
      "Buscamos que las condiciones de cada negociación sean comunicadas de manera clara, para que el productor conozca los aspectos de la operación antes de concretar la venta.",
  },
  {
    id: "orientacion",
    title: "Orientación durante el proceso",
    description:
      "Brindamos información y coordinación sobre los aspectos relacionados con la operación comercial, especialmente cuando el productor necesita conocer los procedimientos correspondientes.",
  },
  {
    id: "gestion",
    title: "Gestión responsable de la operación",
    description:
      "Prestamos atención a la información y documentación necesaria para evaluar la procedencia de los minerales y desarrollar una operación comercial responsable.",
  },
];
export default function Propuesta(){
    return(
        <section className="contenedor flex flex-col ">
            <span className="eyesbrowns">
                NUESTRA PROPUESTA
            </span>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 mb-16">
                <h2 className="text-5xl font-bold tracking-tighter pt-4">
                    ¿Qué ofrecemos?
                </h2>

                <p className="text-black text-xl font-semibold">
                    Una gestión comercial orientada a facilitar la relación entre productores y compradores.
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