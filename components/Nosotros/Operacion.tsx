import { PiArrowCircleUpRightFill } from "react-icons/pi";
import Link from "next/link";
import Image from "next/image";

export default function OperacionNosotros(){
    return(
        <section className="w-full mt-20">
            <div className="contenedor h-full flex flex-col lg:flex-row gap-16">
                
                <div className="flex flex-col h-full w-full max-w-2xl ">

                    <h2 className="text-5xl font-bold tracking-tighter pt-4">
                        Conocemos el valor de cada operación y la importancia de hacer las cosas bien.
                    </h2>
                    <p className="text-lg  leading-tight pt-5 mb-4">
                        Entendemos que detrás de cada operación existen personas, esfuerzo y oportunidades de crecimiento. Por eso, buscamos desarrollar relaciones comerciales transparentes, ofreciendo un trato responsable y una comunicación clara con quienes trabajan con nosotros.
                    </p>
                  

                     <Link
                        href={"/terminos-y-condiciones"}
                        className="w-fit mt-20 bg-primary px-5 py-4 rounded-4xl flex items-center gap-5 group">
                            <span className="font-bold text-base text-white">
                                Conoce nuestros servicios
                            </span>

                            <PiArrowCircleUpRightFill className="size-7 group-hover:translate-x-1 text-white  group-hover:-translate-y-1 transition-transform duration-300 ease-in-out" />
                    </Link>
                </div>



                <div className="w-full mt-20 lg:mt-0">
                    <Image 
                    src={"/img-nosotros.webp"}
                    height={650}
                    width={512}
                    className="w-xl h-auto rounded-4xl"
                    alt="Imagen de nosotros"/>
                </div>
            </div>

        </section>
    )
}