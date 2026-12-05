import type { Metadata } from "next";
import localFont from "next/font/local"
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import NavbarMovile from "@/components/ui/NavbarMovile";

const satoshi = localFont({
  src:"../fonts/Satoshi-Variable.woff2",
  variable:"--font-satoshi",
  display:"swap",
  weight:"300 900",
  
});


export const metadata: Metadata = {
  title: "Comercializadora de Minerales en Perú | ARENASUR",
  description: "Conoce nuestras actividades de compra, venta, acopio y procesamiento de minerales auríferos y metalíferos en Perú",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${satoshi.variable}  h-full antialiased`}>
      <body className="min-h-full flex flex-col font-satoshi bg-body">
        <Navbar />
        <NavbarMovile />
          {children}
          <Footer />
      </body>
    </html>
  );
}
