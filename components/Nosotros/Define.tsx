
const cardDefine=[
    {id:1, title:"Relaciones comerciales transparentes", description:"Promovemos acuerdos claros, comunicación directa y condiciones comerciales conocidas por las partes."},

    {id:2, title:"Responsabilidad en cada operación", description:"Asumimos nuestras actividades con seriedad y compromiso, procurando actuar de manera responsable en cada etapa."},

    {id:3, title:"Atención al origen de los minerales", description:"Consideramos importante conocer a nuestros clientes y proveedores, así como revisar la información y documentación relacionada con la procedencia de los minerales."},

    {id:4, title:"Confianza y respeto mutuo", description:"Valoramos las relaciones comerciales construidas sobre el respeto, la honestidad y el cumplimiento de los acuerdos."},

]


export default function DefineNosotros(){
    return(
        <section className="w-full p-5">
            <div className="max-w-7xl mx-auto p-16 bg-secondary rounded-4xl">
                <span className="eyesbrowns">
                    LO QUE NOS DEFINE
                </span>

                <div className="grid grid-cols-1 lg:grid-cols-2  gap-6 lg:gap-10">
                    <h2 className="text-5xl font-bold tracking-tighter pt-4 text-black">
                        La confianza es el valor que acompaña cada operación.
                    </h2>
                    <p className="font-medium text-base text-darkGray">
                        Creemos que una relación comercial sólida comienza con la transparencia y se fortalece mediante el respeto y la responsabilidad. Por eso, procuramos que cada interacción con nuestros clientes y proveedores esté guiada por principios claros.
                    </p>
                </div>

                <div className="mt-10 flex flex-col gap-5 pb-4 md:mt-16 md:grid md:grid-cols-2 md:pb-0">
                {cardDefine.map((e, i) => (
                    <article
                    key={e.id}
                    style={{ "--i": i } as React.CSSProperties}
                    className="define-card rounded-4xl bg-white p-6 md:p-8"
                    >
                    <h3 className="mb-4 text-xl font-bold text-primary">{e.title}</h3>
                    <p className="text-base text-darkGray">{e.description}</p>
                    </article>
                ))}
                </div>
            </div>
        </section>
    )
}