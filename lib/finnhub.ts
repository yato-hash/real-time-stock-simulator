"use server";

export async function getStockPrice(symbol: string) {
  const apiKey = process.env.FINNHUB_API_KEY;
  const res = await fetch(
    `https://finnhub.io/api/v1/quote?symbol=${symbol.toUpperCase()}&token=${apiKey}`
  );
  
  if (!res.ok) throw new Error("Failed to fetch market data");
  
  const data = await res.json();
  // c = current price
  return data.c; 
}