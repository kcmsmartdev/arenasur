import HeroCookies from "@/components/Cookies/Hero";
import PoliticaCookies from "@/components/Cookies/LegalPage";
import Cta from "@/components/Shared/Cta";


export const metadata = {
  title: "Política de Cookies | ARENASUR S.A.C.",
};

export default function Page(){
    return(
        <main>
            <HeroCookies />
            <PoliticaCookies />
             <Cta />
        </main>
    )
}