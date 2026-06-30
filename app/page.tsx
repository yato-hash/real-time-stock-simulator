import { getStockPrice } from "@/lib/finnhub";
import SmartTerm from "@/components/SmartTerm";

export default async function Home() {
  const aaplPrice = await getStockPrice("AAPL");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-6 dark:bg-slate-950">
      {/* The Education Layer (Your existing code) */}
      <div className="max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 mb-6">
        <h1 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
          Institutional Trading Engine
        </h1>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          When analyzing a company's market position, evaluate its <SmartTerm termKey="MARKET_CAP">Market Capitalization</SmartTerm>. 
          Use the day's <SmartTerm termKey="VWAP">VWAP</SmartTerm> to determine entry points while 
          monitoring for <SmartTerm termKey="CONCENTRATION_RISK">Concentration Risk</SmartTerm>.
        </p>
      </div>

      {/* The New Market Data Layer */}
      <div className="max-w-xl w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 text-center">
        <h2 className="text-sm font-medium text-slate-500 uppercase tracking-widest">Apple Inc. (AAPL)</h2>
        <p className="text-5xl font-bold mt-3 text-blue-600 dark:text-blue-400">${aaplPrice}</p>
        <p className="mt-2 text-xs text-slate-400">Live market feed connected</p>
      </div>
    </main>
  );
}