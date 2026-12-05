import DatosContacto from "@/components/Contacto/Datos";
import HeroContacto from "@/components/Contacto/Hero";
import Cta from "@/components/Shared/Cta";

export default function Page(){
    return(
        <main>
            <HeroContacto />
            <DatosContacto/>
            <Cta />
        </main>
    )
}