import BeneficiosAcopio from "@/components/Acopio/BeneficiosProductor";
import ServicioDetalleAcopio from "@/components/Acopio/Descripcion";
import HeroAcopio from "@/components/Acopio/HeroAcopio";
import PropuestaAcopio from "@/components/Acopio/Propuesta";
import Cta from "@/components/Shared/Cta";
import IntroduccionCyV from "@/components/Shared/Introduccion";
import ServiciosLinks from "@/components/Shared/LinksServicios";

export default function Page(){
    return(
        <main>
            <HeroAcopio />
            <IntroduccionCyV />
            <ServiciosLinks />
            <ServicioDetalleAcopio />
            <PropuestaAcopio />
            <BeneficiosAcopio />
            <Cta />
        </main>
    )
}