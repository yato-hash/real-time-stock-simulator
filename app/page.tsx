import SmartTerm from "@/components/SmartTerm";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-6 dark:bg-slate-950">
      <div className="max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
          Institutional Trading Engine
        </h1>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          When analyzing a company's market position, looking solely at the share price is insufficient. 
          Instead, evaluate its overall <SmartTerm termKey="MARKET_CAP" /> relative to historical trends. 
          Additionally, execution metrics like the day's <SmartTerm termKey="VWAP" /> can indicate optimal entry windows 
          while preventing unwanted <SmartTerm termKey="CONCENTRATION_RISK" />.
        </p>
      </div>
    </main>
  );
}