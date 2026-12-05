import LibroReclamaciones from "@/components/Reclamo/FormularioReclamo";
import HeroReclamo from "@/components/Reclamo/Hero";
import Cta from "@/components/Shared/Cta";

export default function Page(){
    return(
        <main>
            <HeroReclamo />
            <LibroReclamaciones/>
            <Cta />
        </main>
    )
}