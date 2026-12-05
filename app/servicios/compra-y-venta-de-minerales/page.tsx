import BeneficiosProductor from "@/components/CompraVentaMinerales/BeneficiosProductor";
import ServicioDetalle from "@/components/CompraVentaMinerales/Descripcion";
import HeroServicio from "@/components/CompraVentaMinerales/Hero";
import IntroduccionCyV from "@/components/Shared/Introduccion";
import ServiciosLinks from "@/components/Shared/LinksServicios";
import Propuesta from "@/components/CompraVentaMinerales/Propuesta";
import Cta from "@/components/Shared/Cta";

export default function CompreaVentaMinerales(){
    return(
        <main>
            <HeroServicio />
            <IntroduccionCyV />
            <ServiciosLinks />
            <ServicioDetalle/>
            <Propuesta />
            <BeneficiosProductor />
            <Cta />
        </main>
    )
}
