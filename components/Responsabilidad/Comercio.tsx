
const cardComercio=[
    {id:1, title:"Sistema de Agenciamiento", description:"Este mecanismo permite estructurar operaciones comerciales de exportación mediante la participación de los actores correspondientes, considerando sus responsabilidades y el cumplimiento de los procedimientos establecidos."},

    {id:2, title:"Gestión tributaria y aduanera", description:"En determinadas operaciones de exportación pueden existir mecanismos tributarios y aduaneros aplicables, como la devolución del IGV y la admisión temporal de insumos, siempre que se cumplan los requisitos legales y las condiciones previstas para cada régimen."},

    {id:3, title:"Cumplimiento y transparencia", description:"La adecuada documentación de las operaciones, el respeto de las disposiciones aplicables y la claridad en las responsabilidades de cada participante son fundamentales para desarrollar relaciones comerciales responsables."},

]


export default function ComercioResponsabilidad(){
    return(
        <section className="max-w-7xl mx-auto px-5 py-28">
            <span className="eyesbrowns">
                COMERCIO RESPONSABLE
            </span>
            <h2 className="text-4xl lg:text-6xl font-black mt-4">
                La transparencia también es fundamental en los mercados internacionales.
            </h2>
            <p className="font-medium text-2xl max-w-5xl text-darkGray mt-5">
                La comercialización internacional de minerales requiere una adecuada gestión documental, coordinación de las operaciones y cumplimiento de los procedimientos comerciales, tributarios y aduaneros aplicables.
            </p>
            <p className="font-medium text-2xl max-w-5xl text-darkGray mt-3">
                Dentro de este ámbito, el Sistema de Agenciamiento constituye una modalidad que puede permitir la participación de distintos actores en operaciones de comercialización y exportación, de acuerdo con las condiciones y requisitos correspondientes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 mt-16">
                {cardComercio.map((e)=>(
                    <article key={e.id}
                    className="bg-white border border-gray p-8">
                        <h3 className="font-semibold text-xl text-black">
                            {e.title}
                        </h3>

                        <p className="text-darkGray text-base font-light mt-3">
                            {e.description}
                        </p>

                    </article>
                ))}
            </div>
        </section>
    )

}