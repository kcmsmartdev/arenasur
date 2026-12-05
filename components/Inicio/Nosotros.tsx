import Link from "next/link";
import Image from "next/image";
import { PiArrowCircleUpRightFill } from "react-icons/pi";

const actividades = ["Compra y venta", "Acopio", "Procesamiento"];

export default function Nosotros() {
  return (
    <section id="nosotros" className="w-full py-20 md:py-28">
      <div className="contenedor grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Texto */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <span className="eyesbrowns">SOBRE NOSOTROS</span>

            <h2 className="text-balance text-4xl font-bold tracking-tighter md:text-5xl">
              Comprometidos con la comercialización de minerales.
            </h2>
          </div>

          <p className="max-w-xl text-lg font-medium leading-snug text-darkGray md:text-2xl">
            En ARENASUR S.A.C. somos una empresa peruana dedicada a la compra,
            venta, acopio y procesamiento de minerales auríferos y metalíferos.
          </p>

          {/* Actividades */}
          <ul className="flex flex-wrap gap-2" aria-label="Actividades">
            {actividades.map((a) => (
              <li
                key={a}
                className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-black"
              >
                {a}
              </li>
            ))}
          </ul>

          <Link
            href="#nuestros-servicios"
            className="group mt-4 flex w-fit items-center gap-5 rounded-4xl bg-primary px-5 py-4 outline-none transition-[filter] duration-300 hover:brightness-110 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 lg:mt-auto"
          >
            <span className="text-base font-bold text-white">
              Conoce nuestros servicios
            </span>

            <PiArrowCircleUpRightFill
              aria-hidden="true"
              className="size-7 text-white transition-transform duration-300 ease-in-out group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Imagen: en PC iguala la altura de la columna de texto */}
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-4xl bg-secondary lg:aspect-auto lg:min-h-120">
          <Image
            src="/img-nosotros.webp"
            alt="Equipo y operaciones de ARENASUR S.A.C."
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}