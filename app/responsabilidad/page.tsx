import ComercioResponsabilidad from "@/components/Responsabilidad/Comercio";
import EnternoResponsabilidad from "@/components/Responsabilidad/Entorno";
import HeroResponsabilidad from "@/components/Responsabilidad/Hero";
import OrigenResponsabilidad from "@/components/Responsabilidad/Origen";
import RespetoResponsabilidad from "@/components/Responsabilidad/Respeto";
import IntroResponsabilidad from "@/components/Responsabilidad/RespponsabilidadCompartida";
import Cta from "@/components/Shared/Cta";

export default function Page(){
    return(
        <main>
            <HeroResponsabilidad />
            <IntroResponsabilidad />
            <OrigenResponsabilidad />
            <RespetoResponsabilidad/>
            <EnternoResponsabilidad/>
            <ComercioResponsabilidad/>
            <Cta />
        </main>
    )
}