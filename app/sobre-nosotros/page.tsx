import DefineNosotros from "@/components/Nosotros/Define";
import HeroNosotros from "@/components/Nosotros/Hero";
import MisonNosotros from "@/components/Nosotros/Mision";
import OperacionNosotros from "@/components/Nosotros/Operacion";
import TrayectoriaNosotros from "@/components/Nosotros/Trayectoria";
import Cta from "@/components/Shared/Cta";

export default function Page(){
    return(
        <main>
            <HeroNosotros/>
            <TrayectoriaNosotros/>
            <OperacionNosotros />
            <DefineNosotros />
            <MisonNosotros />
            <Cta />
        </main>
    )
}