"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { PiArrowCircleUpRightFill, PiCaretDownBold } from "react-icons/pi";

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
];

const baseItem =
  "flex items-center gap-2 rounded-full px-5 py-3 text-base font-medium transition-all duration-300 ease-in-out";
const activeItem = "bg-white text-black";
const idleItem = "bg-darkGray/10 text-gray hover:bg-white hover:text-black";

export default function Navbar() {
  const pathname = usePathname();
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <header className="fixed z-50 hidden w-full bg-black lg:flex">
      <nav className="mx-auto flex w-full max-w-7xl flex-row items-center justify-between px-5 py-3">
        <Link href="/" aria-label="Inicio">
          <Image
            src="/logo.webp"
            alt="Logo"
            width={112}
            height={61}
            priority
            fetchPriority="high"
            className="h-auto w-28"
          />
        </Link>

        <ul className="flex flex-row gap-0.5">
          {navLinks.map((item) => {
            /* ---------- Item con submenú ---------- */
            if (item.children) {
              const isOpen = openId === item.id;
              const isActive = item.children.some((c) => pathname === c.href);
              const menuId = `submenu-${item.id}`;

              return (
                <li
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setOpenId(item.id)}
                  onMouseLeave={() => setOpenId(null)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setOpenId(null);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setOpenId(null);
                  }}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-controls={menuId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className={`${baseItem} ${
                      isActive || isOpen ? activeItem : idleItem
                    }`}
                  >
                    {item.title}
                    <PiCaretDownBold
                      aria-hidden="true"
                      className={`size-3.5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* pt-3 crea un "puente" para que el hover no se pierda al bajar el mouse */}
                  <div
                    id={menuId}
                    className={`absolute left-0 top-full pt-3 transition-all duration-200 ease-out ${
                      isOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <ul className="min-w-72 rounded-3xl border border-white/10 bg-black p-2 shadow-xl">
                      {item.children.map((sub) => {
                        const subActive = pathname === sub.href;

                        return (
                          <li key={sub.id}>
                            <Link
                              href={sub.href}
                              aria-current={subActive ? "page" : undefined}
                              onClick={() => setOpenId(null)}
                              className={`block rounded-2xl px-4 py-3 text-base font-medium transition-colors duration-200 ${
                                subActive
                                  ? "bg-white text-black"
                                  : "text-gray hover:bg-white/10 hover:text-white"
                              }`}
                            >
                              {sub.title}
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
                  className={`${baseItem} ${isActive ? activeItem : idleItem}`}
                >
                  {item.title}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/contacto"
          className={`group flex items-center gap-5 rounded-full px-5 py-3 text-base font-bold transition-all duration-300 ease-in-out ${
            pathname === "/contacto"
              ? "bg-white text-black"
              : "bg-darkGray text-white hover:bg-white hover:text-black"
          }`}
        >
          Contáctanos
          <PiArrowCircleUpRightFill className="size-6 transition-all duration-500 ease-in-out group-hover:-translate-y-1 group-hover:translate-x-1" />
        </Link>
      </nav>
    </header>
  );
}