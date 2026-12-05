import FeatureAccordion from "./FectureAcordeon";

export default function Responsabilidad(){
    return(
        <section className="w-full max-w-7xl mx-auto px-3 py-28">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
                <div>
                    <span className="eyesbrowns">
                            COMPROMISO
                        </span>
                    <h2 className="text-5xl font-black tracking-tighter pt-4">
                        La confianza es el valor que acompaña cada operación.
                    </h2>
                </div>

               <FeatureAccordion />
            </div>
        </section>
    )
}