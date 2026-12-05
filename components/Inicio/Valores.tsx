import type { IconType } from "react-icons";
import { FaBalanceScale } from "react-icons/fa";
import { LuOrbit } from "react-icons/lu";
import { BsXDiamond } from "react-icons/bs";

interface Valor {
  icon: IconType;
  title: string;
  description: string;
}

const valores: Valor[] = [
  {
    icon: FaBalanceScale,
    title: "Integridad",
    description:
      "Actuamos con honestidad y transparencia en nuestras relaciones comerciales.",
  },
  {
    icon: LuOrbit,
    title: "Responsabilidad",
    description:
      "Asumimos con compromiso cada operación, procurando actuar de manera responsable en nuestras actividades.",
  },
  {
    icon: BsXDiamond,
    title: "Confianza",
    description:
      "Valoramos las relaciones construidas sobre el respeto y el cumplimiento de los acuerdos.", // ← ejemplo, reemplaza por el real
  },
];

export default function Valores() {
  return (
    <section
      aria-labelledby="valores-titulo"
      className="w-full bg-linear-to-b from-body to-secondary"
    >
      <div className="contenedor pb-16 pt-4 md:pb-20">
        <h2 id="valores-titulo" className="sr-only">
          Nuestros valores
        </h2>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-primary/15">
          {valores.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="flex flex-col gap-4 border-t border-primary/15 pt-6 first:border-t-0 first:pt-0 md:border-t-0 md:px-8 md:pt-0 md:first:pl-0 md:last:pr-0"
            >
              <span
                aria-hidden="true"
                className="flex size-11 items-center justify-center rounded-full bg-white text-primary"
              >
                <Icon className="size-5" />
              </span>

              <h3 className="text-xl font-bold tracking-tight text-primary">
                {title}
              </h3>

              <p className="max-w-xs text-base leading-relaxed text-darkGray">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}