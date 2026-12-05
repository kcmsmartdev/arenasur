import Image from "next/image"
export default function IntroResponsabilidad(){
    return(
        <section className="max-w-7xl w-full mx-auto px-5 pt-20 flex flex-col">
            <span className="eyesbrowns">
                UNA RESPONSABILIDAD COMPARTIDA
            </span>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                    <h2 className="text-5xl font-bold tracking-tighter pt-4">
                        Una empresa que busca generar oportunidades en el sector de los minerales.
                    </h2>
                    
                    <Image 
                    src={"/img-responsabilidad.svg"}
                    alt="imagen"
                    width={200}
                    height={210}
                    className="w-52 h-auto py-16"
                    loading="eager"/>

                    
                </div>

                <div className="flex flex-col gap-4">
                    <p className="text-lg font-medium leading-tight text-darkGray">
                        La comercialización de minerales auríferos y metalíferos implica una responsabilidad que va más allá de las relaciones comerciales. Detrás de cada operación existen personas, comunidades, actividades productivas y recursos naturales que merecen respeto y consideración.
                    </p>
                    <p className="text-lg font-medium  leading-tight text-darkGray">
                        Por ello, se considera fundamental promover relaciones comerciales responsables, prestar atención al origen de los minerales y fomentar prácticas que contribuyan a una actividad minera formal y sostenible.
                    </p>

                    <p className="text-lg font-medium leading-tight text-darkGray">
                        Este compromiso comprende tres aspectos fundamentales: las personas, el medio ambiente y la integridad de las operaciones comerciales.
                    </p>
                </div>
            </div>
        </section>
    )
}