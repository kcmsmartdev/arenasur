"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PiArrowDownBold, PiArrowUpRightBold } from "react-icons/pi";

const servicios = [
  {
    id: "compra-y-venta",
    label: "COMERCIALIZACIÓN",
    title: "Compra y venta",
    description: "Alternativa para comercializar tu producto",
    href: "/servicios/compra-y-venta-de-minerales",
  },
  {
    id: "acopio",
    label: "ORGANIZACIÓN",
    title: "Acopio",
    description: "Recepción y organización de minerales",
    href: "/servicios/acopio-de-minerales",
  },
  {
    id: "procesamiento",
    label: "TRATAMIENTO",
    title: "Procesamiento",
    description: "Tratamiento y aprovechamiento de minerales",
    href: "/servicios/procesamiento-de-minerales",
  },
];

export default function ServiciosLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Servicios">
      <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-x-6 px-5 md:grid-cols-3">
        {servicios.map(({ id, label, title, description, href }) => {
          const isActive = pathname === href;

          return (
            <li key={id}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className="group relative flex flex-col gap-3 border-y border-black/10 py-6 pr-10 outline-none transition-colors duration-300 hover:border-black/30 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
              >
                <span className="text-[10px] font-bold tracking-wider text-black/70">
                  {label}
                </span>

                <span className="text-2xl font-bold tracking-tight text-black">
                  {title}
                </span>

                <span className="text-xs text-black/70">{description}</span>

                {/* Icono circular */}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 top-5 flex size-5 items-center justify-center rounded-full text-white transition-all duration-300 ${
                    isActive
                      ? "bg-primary"
                      : "bg-black group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  }`}
                >
                  {isActive ? (
                    <PiArrowDownBold className="size-3" />
                  ) : (
                    <PiArrowUpRightBold className="size-3" />
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}