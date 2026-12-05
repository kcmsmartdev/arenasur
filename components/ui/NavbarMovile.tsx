"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoEllipsisHorizontalCircle } from "react-icons/io5";
import { IoIosCloseCircle } from "react-icons/io";
import { PiCaretDownBold } from "react-icons/pi";

interface SubLink {
  id: number;
  title: string;
  href: string;
}

interface NavItem {
  id: number;
  title: string;
  href?: string;
  children?: SubLink[];
}

const navLinks: NavItem[] = [
  { id: 1, title: "Inicio", href: "/" },
  {
    id: 2,
    title: "Servicios",
    children: [
      {
        id: 21,
        title: "Compra y Venta de Minerales",
        href: "/servicios/compra-y-venta-de-minerales",
      },
      {
        id: 22,
        title: "Acopio de Minerales",
        href: "/servicios/acopio-de-minerales",
      },
      {
        id: 23,
        title: "Procesamiento de Minerales",
        href: "/servicios/procesamiento-de-minerales",
      },
    ],
  },
  { id: 3, title: "Responsabilidad", href: "/responsabilidad" },
  { id: 4, title: "Nosotros", href: "/sobre-nosotros" },
  { id: 5, title: "Contacto", href: "/contacto" },
];

const buttonStyle = "size-10 text-gray";

export default function NavbarMovile() {
  const [isOpen, setOpen] = useState(false);
  const [openSubId, setOpenSubId] = useState<number | null>(null);
  const pathname = usePathname();

  const closeAll = () => {
    setOpen(false);
    setOpenSubId(null);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="fixed z-50 w-full bg-black lg:hidden">
      <nav className="flex flex-row items-center justify-between bg-black px-5 py-3">
        <Link href="/" onClick={closeAll} aria-label="Inicio">
          <Image
            src="/logo.webp"
            alt="Logo"
            width={112}
            height={112}
            className="h-auto w-24"
          />
        </Link>

        <button
          type="button"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => (isOpen ? closeAll() : setOpen(true))}
        >
          {isOpen ? (
            <IoIosCloseCircle className={buttonStyle} />
          ) : (
            <IoEllipsisHorizontalCircle className={buttonStyle} />
          )}
        </button>
      </nav>

      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute left-0 top-full h-[calc(100dvh-100%)] w-full overflow-y-auto bg-black p-5"
        >
          <ul className="flex flex-col gap-5 py-3">
            {navLinks.map((item) => {
              /* ---------- Item con submenú (acordeón) ---------- */
              if (item.children) {
                const isExpanded = openSubId === item.id;
                const isActive = item.children.some(
                  (c) => pathname === c.href
                );
                const panelId = `mobile-sub-${item.id}`;

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      onClick={() => setOpenSubId(isExpanded ? null : item.id)}
                      className="flex w-full items-center gap-2 text-left"
                    >
                      <span
                        aria-hidden="true"
                        className={`size-2 rounded-full ${
                          isActive ? "bg-accent" : "bg-transparent"
                        }`}
                      />
                      <span className="text-2xl font-bold text-white">
                        {item.title}
                      </span>
                      <PiCaretDownBold
                        aria-hidden="true"
                        className={`ml-1 size-5 text-white transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Altura animada con grid rows */}
                    <div
                      id={panelId}
                      className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none ${
                        isExpanded
                          ? "visible grid-rows-[1fr]"
                          : "invisible grid-rows-[0fr]"
                      }`}
                    >
                      <ul className="flex flex-col gap-4 overflow-hidden pl-4">
                        {/* wrapper para que el padding no rompa el 0fr */}
                        <li className="pt-4" aria-hidden="true" />
                        {item.children.map((sub) => {
                          const subActive = pathname === sub.href;

                          return (
                            <li key={sub.id}>
                              <Link
                                href={sub.href}
                                aria-current={subActive ? "page" : undefined}
                                onClick={closeAll}
                                className="flex items-center gap-2"
                              >
                                <span
                                  aria-hidden="true"
                                  className={`size-2 rounded-full ${
                                    subActive ? "bg-accent" : "bg-transparent"
                                  }`}
                                />
                                <span
                                  className={`text-lg font-medium ${
                                    subActive ? "text-white" : "text-gray"
                                  }`}
                                >
                                  {sub.title}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </li>
                );
              }

              /* ---------- Item normal ---------- */
              const isActive = pathname === item.href;

              return (
                <li key={item.id}>
                  <Link
                    href={item.href!}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeAll}
                    className="flex flex-row items-center gap-2"
                  >
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full ${
                        isActive ? "bg-accent" : "bg-transparent"
                      }`}
                    />
                    <span className="text-2xl font-bold text-white">
                      {item.title}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}