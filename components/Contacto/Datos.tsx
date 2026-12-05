import Link from "next/link"
import { CgArrowTopRight } from "react-icons/cg";
import FormularioContacto from "./FormularioContacto";

const buttonClass = "border border-primary px-5 py-3 font-satoshi font-semibold text-xs md:text-base text-primary rounded-full flex items-center gap-5 w-fit hover:bg-primary hover:text-white group"

const iconClass = "size-fit bg-black/10 rounded-4xl p-1.5 flex items-center justify-center group-hover:bg-white/20 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300 ease-in-out"


export default function DatosContacto(){
    return(
        <section className="contenedor grid grid-cols-1 lg:grid-cols-2 gap-7 mt-16 mb-16">
            <div className="flex flex-col gap-4">
                <h2 className="font-bold text-4xl text-black">
                    Información de Contacto
                </h2>
                <p>
                    Ponte en contacto con nuestro equipo. Será un gusto conocer tus necesidades y conversar sobre posibles oportunidades comerciales.
                </p>

                <div className="flex flex-col gap-3 mt-5">
                    <p className="font-bold text-sm text-black">
                        Correo electrónico
                    </p>

                    <Link
                    href={"#"}
                    aria-label="Llámanos"
                    className="bg-primary px-5 py-3 font-satoshi font-semibold text-xs md:text-base text-white rounded-full flex items-center gap-5 w-fit group">
                       contacto@arenasur.com.pe
                        <span className="size-fit bg-gray/20 rounded-4xl p-1.5 flex items-center justify-center group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300 ease-in-out">
                            <CgArrowTopRight className="size-5" />
                        </span>
                    </Link>
                </div>

                <div className="flex flex-col gap-3 mt-3">
                    <p className="font-bold text-sm text-black">
                        Teléfono
                    </p>

                    <Link
                    href={"#"}
                    aria-label="Llámanos"
                    className="bg-primary px-5 py-3 font-satoshi font-semibold text-xs md:text-base text-white rounded-full flex items-center gap-5 w-fit group">
                       +51 962 750 927
                        <span className="size-fit bg-gray/20 rounded-4xl p-1.5 flex items-center justify-center group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300 ease-in-out">
                            <CgArrowTopRight className="size-5" />
                        </span>
                    </Link>
                </div>

                <div className="flex flex-col gap-3 mt-3">
                    <p className="font-bold text-sm text-black">
                        Ubicación
                    </p>

                    <p className="px-5 py-3 font-semibold text-primary border-2 border-darkGray w-fit rounded-4xl">
                        Lima, Perú
                    </p>
                </div>
            </div>

            <div className="flex flex-col">
                <h2 className="font-bold text-4xl text-black">
                    Información de Contacto
                </h2>
                <p>
                    Ponte en contacto con nuestro equipo. Será un gusto conocer tus necesidades y conversar sobre posibles oportunidades comerciales.
                </p>

               <FormularioContacto/>
            </div>
        </section>
    )
}