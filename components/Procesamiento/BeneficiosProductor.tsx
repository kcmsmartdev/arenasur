import { PiCheckBold } from "react-icons/pi";

const beneficios = [
  "Participación en una etapa importante de la cadena comercial",
  "Atención a las características de los minerales",
  "Consideración de las condiciones de cada operación",
  "Continuidad de las actividades de aprovechamiento",
];

export default function BeneficiosProcesamientos() {
  return (
    <section className="max-w-7xl mx-auto rounded-4xl bg-secondary px-6 py-10 md:px-16 md:py-20 mb-28 mt-28">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">

        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-bold tracking-wider text-black">
            VALOR DEL PROCESAMIENTO
          </span>

          <h2 className="max-w-md text-balance text-3xl font-bold leading-tight tracking-tight text-black md:text-4xl">
            ¿Qué aporta esta actividad?
          </h2>
        </div>


        <ul className="flex flex-col">
          {beneficios.map((texto) => (
            <li
              key={texto}
              className="flex items-center gap-4 border-b border-black/40 py-5 first:pt-0"
            >
              <PiCheckBold
                aria-hidden="true"
                className="size-4 shrink-0 text-black"
              />
              <span className="text-sm text-black md:text-base">{texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}