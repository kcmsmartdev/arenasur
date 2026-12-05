import Image from "next/image"

const misionNosotros=[
    {id:2, title:"Nuestra Misión", desciption:"Desarrollar una comercialización responsable que genere valor. Buscando generar oportunidades comerciales y construir relaciones de confianza con productores, clientes y proveedores.", img:"/img-mision.svg"},

    {id:1, title:"Nuestra Visión", desciption:"Consolidarnos como una empresa referente en la comercialización de minerales auríferos y metalíferos en el Perú, reconocida por su responsabilidad, transparencia y compromiso con el desarrollo de relaciones comerciales sostenibles.", img:"/img-vision.svg"},

    
]
export default function MisonNosotros(){

    return(
        <section className="contenedor grid grid-cols-1 md:grid-cols-2 gap-7 mb-16">
            {
                misionNosotros.map((e)=>(
                    <article key={e.id}
                    className="p-12 bg-white rounded-4xl flex flex-col items-center">
                        
                        <h3 className="font-bold text-2xl mb-3">
                            {e.title}
                        </h3>
                        <p className="text-xl text-darkGray text-center">
                            {e.desciption}
                        </p>

                       <Image
                       src={e.img}
                       width={280}
                       height={240}
                       alt="imagen"
                       className="w-72 h-auto mt-5" /> 
                    </article>
                ))
            }
        </section>
    )
}