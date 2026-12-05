import BeneficiosProcesamientos from "@/components/Procesamiento/BeneficiosProductor";
import DescripcionProcesamiento from "@/components/Procesamiento/Descripcion";
import HeroProcesamiento from "@/components/Procesamiento/Hero";
import PropuestaProcesamiento from "@/components/Procesamiento/Propuesta";
import Cta from "@/components/Shared/Cta";
import Introduccion from "@/components/Shared/Introduccion";

export default function Page(){
    return(
        <main>
            <HeroProcesamiento />
            <Introduccion />
            <DescripcionProcesamiento />
            <PropuestaProcesamiento />
            <BeneficiosProcesamientos/>
            <Cta />
        </main>
    )
}