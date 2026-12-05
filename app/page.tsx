import Hero from "@/components/Inicio/Hero";
import Nosotros from "@/components/Inicio/Nosotros";
import Faq from "@/components/Inicio/Preguntas";
import Proceso from "@/components/Inicio/ProcesoComercial";
import Responsabilidad from "@/components/Inicio/Responsabilidad";
import Soluciones from "@/components/Inicio/Soluciones";
import Valores from "@/components/Inicio/Valores";
import Cta from "@/components/Shared/Cta";
import PreciOro from "@/components/Shared/PrecioOro";


export default function Home() {
  return (
    <main className="flex flex-col">
        <Hero />
        <PreciOro />
        <Nosotros />
        <Valores />
        <Soluciones />
        <Proceso />
        <Responsabilidad />
        <Faq/>
        <Cta />
    </main>
  );
}
