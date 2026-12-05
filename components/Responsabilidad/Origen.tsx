import { BiSolidBadgeCheck } from "react-icons/bi";
import { CgShapeHexagon } from "react-icons/cg";
import { IoSearch } from "react-icons/io5";
const card=[
    {id:1, icon:BiSolidBadgeCheck , title:"Conocimiento de productores y proveedores", description:"Es importante conocer a las personas y empresas que participan en las operaciones, identificar sus actividades y revisar la información correspondiente."},
    
    {id:2, icon:IoSearch , title:"Verificación documental", description:"La documentación relacionada con el origen, la procedencia y la comercialización de los minerales constituye un elemento fundamental para evaluar cada operación."},

    {id:3, icon:CgShapeHexagon , title:"Atención a la formalización minera", description:"Se reconoce la importancia de la formalización de la pequeña minería y minería artesanal como parte del desarrollo de una actividad minera responsable."},
]
export default function OrigenResponsabilidad(){
    return(
        <section className="max-w-7xl w-full mx-auto px-5 py-28 flex flex-col">
            <span className="eyesbrowns">
                ORIGEN RESPONSABLE
            </span>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
                <div>
                    <h2 className="text-5xl font-bold tracking-tighter pt-4">
                        Conocer la procedencia es el primer paso hacia una comercialización responsable.
                    </h2>
                    
            
                </div>

                <div className="flex flex-col gap-4">
                    <p className="text-lg font-medium leading-tight text-darkGray">
                        La procedencia de los minerales es un aspecto esencial para desarrollar relaciones comerciales responsables. Por ello, la identificación de los productores, el conocimiento de sus actividades y la revisión de la documentación correspondiente son elementos importantes en los procesos de comercialización.
                    </p>
                    <p className="text-lg font-medium  leading-tight text-darkGray">
                        Se promueve el trabajo con productores vinculados a actividades mineras formales, así como la verificación de la información que permita sustentar el origen de los minerales.
                    </p>

                   
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-20">
                {card.map((e)=>{
                    const Icon = e.icon;
                    return(
                        <article
                        key={e.id}
                        className={`rounded-4xl px-8 py-10 shadow-gray shadow-2xl transition-transform duration-300 ease-in-out hover:-translate-y-1 ${e.id ===2 ? "bg-primary text-white" :"bg-white"}`}>
                            <Icon className={`size-6 ${e.id ===2 ? "text-accent" : "text-primary"}`} />

                            <h3 className="font-bold text-2xl py-4">
                                {e.title}
                            </h3>

                            <p className="text-base ">
                                {e.description}
                            </p>
                        </article>
                    )
                })}
            </div>
        </section>
    )
}