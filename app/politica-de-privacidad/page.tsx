import HeroPrivacidad from "@/components/Privacidad/hero";
import PoliticaPrivacidad from "@/components/Privacidad/Legal";
import Cta from "@/components/Shared/Cta";

export default function Page(){
    return(
        <main>
            <HeroPrivacidad />
            <PoliticaPrivacidad />
             <Cta />
        </main>
    )
}