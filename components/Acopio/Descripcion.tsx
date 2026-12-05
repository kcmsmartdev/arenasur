import { PiArrowCircleUpRightFill } from "react-icons/pi";
import Link from "next/link";
import Image from "next/image";

export default function ServicioDetalleAcopio(){
    return(
        <section className="w-full py-28">
            <div className="contenedor h-full flex flex-col lg:flex-row gap-16">
                
                <div className="flex flex-col h-full w-full max-w-2xl ">
                    <span className="eyesbrowns">ACOPIO DE MINERALES</span>

                    <h2 className="text-5xl font-bold tracking-tighter pt-4">
                        Una etapa importante para organizar y gestionar la comercialización de minerales.
                    </h2>
                    <p className="text-lg  leading-tight pt-5 mb-4">
                        El acopio comprende la recepción y reunión de minerales auríferos y metalíferos como parte de su manejo comercial. Esta actividad permite organizar los minerales antes de continuar con las etapas correspondientes de su comercialización o procesamiento.
                    </p>
                    <p className="text-lg  leading-tight mb-20">
                        Su adecuada gestión requiere prestar atención a la información de procedencia, la identificación de los materiales y las condiciones de cada operación.
                    </p>

                     <Link
                        href={"/terminos-y-condiciones"}
                        className="w-fit mt-auto bg-primary px-5 py-4 rounded-4xl flex items-center gap-5 group">
                            <span className="font-bold text-base text-white">
                                Consulta términos y condiciones
                            </span>

                            <PiArrowCircleUpRightFill className="size-7 group-hover:translate-x-1 text-white  group-hover:-translate-y-1 transition-transform duration-300 ease-in-out" />
                    </Link>
                </div>



                <div className="w-full mt-20 lg:mt-0">
                    <Image 
                    src={"/servicio-2.svg"}
                    height={650}
                    width={512}
                    className="w-full h-120 bg-center bg-cover bg-no-repeat rounded-4xl"
                    alt="Imagen de nosotros"/>
                </div>
            </div>

        </section>
    )
}