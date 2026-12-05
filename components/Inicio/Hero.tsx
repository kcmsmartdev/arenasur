import Image from "next/image";
import Link from "next/link";

import ImageHero from "@/public/bg-hero.webp";

import { PiArrowCircleUpRightFill } from "react-icons/pi";
import { IoLogoWhatsapp } from "react-icons/io";

const WHATSAPP_URL = "https://wa.me/51962750927";

export default function Hero() {
  return (
    <section className="w-full bg-black">
      {/* pt = alto del header; pb = respiro inferior */}
      <div className="mx-auto w-full max-w-7xl px-4 pb-6 pt-24 sm:px-5 md:pb-10 md:pt-28">
        <div className="relative flex min-h-[calc(100svh-7.5rem)] w-full items-end overflow-hidden rounded-4xl md:min-h-[calc(100svh-9.5rem)]">
          {/* Fondo */}
          <Image
            src={ImageHero}
            alt=""
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
          />

          {/* Overlay: más oscuro abajo, donde está el texto */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/85 via-black/55 to-black/20"
          />

          {/* Contenido en flujo normal: el hero crece si el texto es largo */}
          <div className="relative flex w-full flex-col gap-4 p-6 md:gap-5 md:p-12">
            <span className="text-xs font-bold tracking-wider text-white/70">
              COMERCIALIZADORA EN PERÚ
            </span>

            <h1 className="max-w-3xl text-balance text-4xl font-black leading-[1.05] text-white md:text-6xl">
              Compramos, acopiamos y procesamos mineral de oro y plata.
            </h1>

            <p className="max-w-2xl text-base leading-snug text-white/90 lg:text-lg">
              Somos una empresa peruana que compra, vende, acopia y procesa
              minerales. Trabajamos con proveedores y compradores bajo
              condiciones claras: mineral evaluado, trato directo y acuerdos por
              escrito.
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:gap-5">
              <Link
                href="#nuestros-servicios"
                className="group flex items-center justify-center gap-5 rounded-4xl bg-accent px-5 py-4 text-black outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:justify-start"
              >
                <span className="text-base font-bold">
                  Conoce nuestros servicios
                </span>
                <PiArrowCircleUpRightFill
                  aria-hidden="true"
                  className="size-7 transition-transform duration-300 ease-in-out group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-5 rounded-4xl border border-white/30 px-5 py-4 text-white outline-none transition-colors duration-300 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:justify-start"
              >
                <span className="text-base font-bold">
                  Hablemos directamente
                </span>
                <IoLogoWhatsapp
                  aria-hidden="true"
                  className="size-7 transition-transform duration-300 ease-in-out group-hover:scale-110"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}