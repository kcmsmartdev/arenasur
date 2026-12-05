import Image from "next/image"
import Link from "next/link"

const Links = "text-gray font-satoshi text-base hover:text-white transition-colors duration-300 ease-in-out"

const LinksPoliticas ="font-satoshi text-xs text-gray"
const currenYears = new Date().getFullYear();

export default function Footer(){
    return(
        <footer className="w-full bg-primary rounded-t-4xl h-full">
            <div className="contenedor flex flex-col">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 py-16 border-b border-darkGray">
                    <div>
                        <Link
                        href={"/"}>
                            <Image
                            src={"/logo_white.webp"}
                            width={450}
                            height={450}
                            alt="logo footer"
                            className="w-32 h-auto"/>
                        </Link>

                        <p className="font-satoshi text-base text-gray mt-6">
                            Comercialización, acopio y procesamiento de minerales auríferos y metalíferos en el Perú.
                        </p>
                    </div>

                    <div>
                        <h2 className="font-satoshi text-base font-bold text-white">
                            Empresa
                        </h2>

                        <ul className="py-5 flex flex-col gap-2">
                            <Link
                            href={"/"}
                            aria-label="ir a inicio"
                            className={Links}>
                                Inicio
                            </Link>

                            <Link
                            href={"/sobre-nosotros"}
                            aria-label="ir a nosotros"
                            className={Links}>
                                Nosotros
                            </Link>

                            <Link
                            href={"/responsabilidad"}
                            aria-label="ir a responsabilidad"
                            className={Links}>
                                Responsabilidad
                            </Link>

                             <Link
                            href={"/contacto"}
                            aria-label="ir a contacto"
                            className={Links}>
                                Contacto
                            </Link>
                        </ul>
                    </div>


                    <div>
                        <h2 className="font-satoshi text-base font-bold text-white">
                            Servicios
                        </h2>

                        <ul className="py-5 flex flex-col gap-2">
                            <Link
                            href={"/servicios/compra-y-venta-de-minerales"}
                            aria-label="ir a servicio de compra y venta de minerales"
                            className={Links}>
                                Compra y venta de minerales
                            </Link>

                            <Link
                            href={"/servicios/acopio-de-minerales"}
                            aria-label="ir a acopio de minerales"
                            className={Links}>
                                Acopio de minerales
                            </Link>

                            <Link
                            href={"/servicios/procesamiento-de-minerales"}
                            aria-label="ir al servicio de procesamiento de minerales"
                            className={Links}>
                                Procesamiento de minerales
                            </Link>

                             
                        </ul>
                    </div>

                    <div>
                        <h2 className="font-satoshi text-base font-bold text-white">
                            contacto
                        </h2>

                        <ul className="py-5 flex flex-col gap-2">
                            <Link
                            href={"https://wa.me/51962750927"}
                            target="_blank"
                            aria-label="ir a servicio de compra y venta de minerales"
                            className={Links}>
                                +51 962 750 927
                            </Link>

                            <Link
                            href={"mailto:contacto@arenasur.com.pe"}
                            aria-label="ir a acopio de minerales"
                            className={Links}>
                                arenasur@arenasur.com
                            </Link>

                            <Link
                            href={"/generar-reclamo"}
                            aria-label="ir al servicio de procesamiento de minerales"
                            className={"mt-6"}>
                               <Image
                               src={"/avisovirtual.png"}
                                width={350}
                                height={350}
                                alt="libro virtual de reclamos"
                                className="w-24 h-auto"/>
                            </Link>

                             
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row-reverse items-center justify-between py-5 gap-5">
                    <ul className="flex flex-wrap gap-4">
                        <Link
                        href={"/terminos-y-condiciones"}
                        className={LinksPoliticas}>
                            T&C
                        </Link>

                        <Link
                        href={"/politica-de-privacidad"}
                        className={LinksPoliticas}>
                            Política de Privacidad
                        </Link>


                        <Link
                        href={"/politica-de-cookies"}
                        className={LinksPoliticas}>
                            Política de Cookies
                        </Link>
                    </ul>
                    <p className="font-satoshi text-gray text-xs">
                        Copyright ©{currenYears} Arenasur S.A.C.
                    </p>
                </div>
            </div>
        </footer>
    )
}