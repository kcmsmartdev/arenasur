import Image from "next/image";
import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";

const servicios = [
  {
    id: "compra-y-venta",
    title: "Compra y Venta de Minerales",
    description:
      "Una alternativa directa para comercializar tu producción bajo condiciones claras.",
    href: "/servicios/compra-y-venta-de-minerales",
    image: "/img-servicio1.webp",
    alt: "Balanza con minerales y dinero",
  },
  {
    id: "acopio",
    title: "Acopio de Minerales",
    description: "Recepción y organización de minerales.",
    href: "/servicios/acopio-de-minerales",
    image: "/img-servicio2.webp",
    alt: "Almacén de acopio con maquinaria",
  },
  {
    id: "procesamiento",
    title: "Procesamiento de Minerales",
    description: "Tratamiento y aprovechamiento de minerales.",
    href: "/servicios/procesamiento-de-minerales",
    image: "/img-servicio3.webp",
    alt: "Molino de procesamiento de minerales",
  },
];

export default function Soluciones() {
  return (
    <section id="nuestros-servicios" className="contenedor mt-28 scroll-mt-24">
      {/* Encabezado */}
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
        <div className="flex max-w-2xl flex-col gap-4">
          <span className="eyesbrowns">¿A QUÉ NOS DEDICAMOS?</span>
          <h2 className="text-balance text-4xl font-black tracking-tighter md:text-5xl">
            Soluciones para la comercialización de minerales
          </h2>
        </div>

        <p className="max-w-md text-lg text-darkGray md:text-xl">
          Trabajamos con compromiso y transparencia en cada etapa de nuestras
          operaciones.
        </p>
      </div>

      {/* Tarjetas */}
      <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {servicios.map(({ id, title, description, href, image, alt }) => (
          <li key={id}>
            <Link
              href={href}
              className="group flex h-full flex-col gap-6 rounded-4xl bg-secondary p-3 outline-none transition-colors duration-300 hover:bg-secondary/70 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
            >
              {/* Recuadro de la ilustración */}
              <div className="flex aspect-4/3 items-center justify-center overflow-hidden rounded-3xl bg-white p-6">
                <Image
                  src={image}
                  alt={alt}
                  width={400}
                  height={400}
                  sizes="(max-width: 768px) 80vw, 33vw"
                  className="h-full w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Texto */}
              <div className="flex flex-1 items-end justify-between gap-4 px-3 pb-3">
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold leading-tight tracking-tight text-black">
                    {title}
                  </h3>
                  <p className="max-w-[30ch] text-sm leading-snug text-darkGray">
                    {description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border border-black/15 text-black transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                >
                  <PiArrowUpRightBold className="size-4" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}