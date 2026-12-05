
const cardRespeto=[
    {id:1, title:"Rechazo al trabajo infantil", description:"El trabajo infantil es incompatible con una actividad minera responsable. Se considera fundamental respetar los derechos de los niños y adolescentes y proteger su desarrollo, educación y bienestar."},

    {id:2, title:"Respeto e igualdad de oportunidades", description:"Se promueve un trato digno y sin discriminación, prestando especial atención a la protección de las mujeres y de las poblaciones en situación de vulnerabilidad."},

    {id:3, title:"Trabajo digno y seguro", description:"La seguridad, la salud y el respeto por las condiciones laborales son aspectos esenciales para el desarrollo de actividades responsables."},

]
export default function RespetoResponsabilidad(){
    return(
        <section className="max-w-7xl w-full mx-auto px-5 py-28 flex flex-col">
            <span className="eyesbrowns">
                RESPETO POR LAS PERSONAS
            </span>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                    <h2 className="text-5xl font-bold tracking-tighter pt-4">
                        Una actividad responsable comienza con el respeto a la dignidad humana.
                    </h2>
                    
                    <p className="text-lg font-medium leading-tight text-darkGray mt-8">
                        El desarrollo de una actividad minera responsable debe considerar las condiciones en las que trabajan las personas y el respeto de sus derechos fundamentales.
                    </p>

                    <p className="text-lg font-medium leading-tight text-darkGray mt-4">
                       Se promueve una cultura de respeto hacia los trabajadores, productores, comunidades y demás participantes de la cadena comercial, rechazando cualquier forma de explotación o vulneración de derechos.
                    </p>

                    <p className="font-semibold text-pretty text-xl text-center mt-5">
                        "El respeto por las personas debe estar presente en cada etapa de la actividad."
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    {
                        cardRespeto.map((v)=>(
                            <article key={v.id}
                            className="p-8 bg-secondary rounded-4xl">
                                <h3 className="font-bold text-black text-2xl">
                                    {v.title}
                                </h3>
                                <p className="text-black text-base mt-3 font-medium">
                                    {v.description}
                                </p>
                            </article>
                        ))
                    }
                </div>
            </div>

           
        </section>
    )
}