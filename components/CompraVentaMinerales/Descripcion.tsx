import { PiArrowCircleUpRightFill } from "react-icons/pi";
import Link from "next/link";
import Image from "next/image";

export default function ServicioDetalle(){
    return(
        <section className="w-full py-28">
            <div className="contenedor h-full flex flex-col lg:flex-row gap-16">
                
                <div className="flex flex-col h-full w-full max-w-2xl ">
                    <span className="eyesbrowns">COMPRA Y VENTA DE MINERALES</span>

                    <h2 className="text-5xl font-bold tracking-tighter pt-4">
                        Compramos tu producción y te ofrecemos una alternativa para comercializar tus minerales.
                    </h2>
                    <p className="text-lg  leading-tight pt-5 mb-4">
                        Adquirimos directamente minerales auríferos y metalíferos de productores que buscan comercializar su producción. Entendemos que realizar una venta puede implicar conocer procedimientos, reunir documentación y coordinar diferentes aspectos de la operación.
                    </p>
                    <p className="text-lg  leading-tight mb-20">
                        Por eso, brindamos una alternativa de compra directa, con comunicación clara sobre las condiciones comerciales y acompañamiento durante las etapas que correspondan. Nuestro propósito es facilitar el proceso de comercialización para que el productor pueda concentrarse en su actividad, con mayor claridad sobre cómo se desarrolla la operación.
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
                    src={"/servicio-1.svg"}
                    height={650}
                    width={512}
                    className="w-full h-120 bg-center bg-cover bg-no-repeat rounded-4xl"
                    alt="Imagen de nosotros"/>
                </div>
            </div>

        </section>
    )
}