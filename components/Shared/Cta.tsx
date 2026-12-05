import { CgArrowTopRight } from "react-icons/cg";
import Link from "next/link";
const buttonClass = "border border-primary px-5 py-3 font-satoshi font-semibold text-xs md:text-base text-primary rounded-full flex items-center gap-5 w-fit hover:bg-primary hover:text-white group"
const WHATSAPP_URL = "https://wa.me/51962750927";
const iconClass = "size-fit bg-black/10 rounded-4xl p-1.5 flex items-center justify-center group-hover:bg-white/20 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300 ease-in-out"
export default function Cta(){
    return(
        <section className="contenedor">
            <div className="w-full bg-primary-light p-9 lg:p-16 rounded-4xl flex flex-col md:flex-row gap-11">
                <div className="flex flex-col gap-4">
                    <h2 className="font-satoshi text-primary font-black text-3xl lg:text-4xl leading-none w-full max-w-2xl">
                        ¿Listo para encontrar nuevas oportunidades comerciales?
                    </h2>
                    <p className="font-satoshi tracking text-lg text-primary w-full max-w-xl">
                        Si buscas un comprador para tu producción o deseas conocer más sobre nuestras actividades, conversemos.
                    </p>
                </div>

                <div className="flex flex-col gap-4 lg:items-end">
                    <Link
                    href={"callto:51962750927"}
                    aria-label="Llámanos"
                    className="bg-primary px-5 py-3 font-satoshi font-semibold text-xs md:text-base text-white rounded-full flex items-center gap-5 w-fit group">
                        Llámanos +51 962 750 927
                        <span className="size-fit bg-gray/20 rounded-4xl p-1.5 flex items-center justify-center group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300 ease-in-out">
                            <CgArrowTopRight className="size-5" />
                        </span>
                    </Link>

                    <Link
                    href={WHATSAPP_URL}
                    aria-label="whatsapp"
                    target="_blank"
                    className={buttonClass}>
                        Whatsapp
                        <span className={iconClass}>
                            <CgArrowTopRight className="size-5" />
                        </span>
                    </Link>

                    <Link
                    href={"/contacto"}
                    aria-label="Llámanos"
                    className={buttonClass}>
                        Contacto
                        <span className={iconClass}>
                            <CgArrowTopRight className="size-5" />
                        </span>
                    </Link>

                   
                </div>
            </div>
        </section>
    )
}