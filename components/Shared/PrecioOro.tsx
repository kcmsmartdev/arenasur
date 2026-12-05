import FondoImg from "@/public/grafico-oro-fondo.svg"
import Image from "next/image"

import { getGoldPrice } from "@/api/GoldPrice";

export default async function PrecioGold() {
  try {
    const data = await getGoldPrice();

    return (
      <div className="w-full h-full bg-black">
        <div className="relative z-10 h-32 flex flex-col gap-4 items-center">
                <Image
                src={"/grafico-oro-fondo.svg"}
                fill
                alt="imagen rate"
                className="w-full bg-center bg-cover opacity-55" />

                <p className="text-2xl text-gray ">
                    Precio Actual por Onza
                </p>

                <div className="relative flex flex-row items-center gap-2">
                    <span className="size-5 bg-green-400 animate-pulse rounded-4xl"></span>
                    <p className="text-4xl font-bold text-accent">
                        {new Intl.NumberFormat("en-US", {
                            style: "currency",
                            currency: "USD",
                        }).format(data.price_usd)}
                    </p>
                </div>
        </div>
      </div>
    );
  } catch {
    return (
      <div className="rounded-2xl bg-neutral-900 p-6 text-white/60">
        No se pudo cargar el precio del oro.
      </div>
    );
  }
}

