import Image from "next/image"

const cardEntorno=[
    {id:1, title:"Uso responsable de los recursos", description:"Promover una gestión consciente del agua, el suelo y los demás recursos naturales involucrados en la actividad minera."},

    {id:2, title:"Prevención de impactos ambientales", description:"Reconocer la importancia de prevenir y reducir los efectos negativos que puedan generarse durante las actividades mineras."},

    {id:3, title:"Buenas prácticas ambientales", description:"Valorar las iniciativas y prácticas orientadas a una producción minera más responsable y respetuosa con el entorno."},

]
export default function EntornoResponsabilidad(){
    return(
        <section className="max-w-7xl w-full mx-auto p-12 flex flex-col bg-secondary rounded-4xl">
            <div>
                <span className="eyesbrowns">
                    COMPROMISO CON EL ENTORNO
                </span>
                <h2 className="text-4xl lg:text-6xl font-bold mt-4">
                    El desarrollo de la actividad minera debe considerar el cuidado del medio ambiente.
                </h2>
                <p className="font-medium text-xl max-w-2xl text-darkGray mt-5">
                    La actividad minera tiene una relación directa con los recursos naturales. Por ello, es importante promover prácticas que contribuyan a prevenir, reducir y controlar los impactos ambientales asociados a sus distintas etapas.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">

                <Image
                src={"/img-entorno.webp"}
                alt="imagen"
                width={630}
                height={470}
                loading="eager"
                className="w-md h-auto py-16"/> 

                <div className="py-20 flex flex-col gap-5">
                    {cardEntorno.map((e)=>(
                        <article key={e.id}
                        className="border-t border-gray-400 py-5 px-5">
                            <h3 className="font-semibold text-xl">
                                {e.title}
                            </h3>
                            <p className="text-black mt-3">
                                {e.description}
                            </p>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    )
}