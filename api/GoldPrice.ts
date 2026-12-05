
export type GoldPriceResponse = {
  price_usd: number;
 
};

export async function getGoldPrice(): Promise<GoldPriceResponse>{
    const apiKey= process.env.GOLD_API_KEY;

    if(!apiKey){
        throw new Error("Falta GOLD_API_KEY en las variables de entorno")
    }

    const response = await fetch("https://gold-price-api.omkar.cloud/price",
        {
            headers:{"API-KEY":apiKey},
            next:{revalidate:3600}
        });

    if(!response.ok){
        throw new Error(`Error al obtener el precio del oro: ${response.status}`)
    }
    
    return response.json();
}