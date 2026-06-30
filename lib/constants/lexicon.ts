export interface TermDefinition {
  term: string;
  definition: string;
  formula?: string;
  category: "Trading" | "Valuation" | "Risk";
}

export const LEXICON: Record<string, TermDefinition> = {
  VWAP: {
    term: "Volume Weighted Average Price",
    definition: "The average price a stock has traded at throughout the day, based on both volume and price. Institutional traders use this to determine efficient entry points.",
    formula: "VWAP = ∑(Price * Volume) / Total Volume",
    category: "Trading"
  },
  MARKET_CAP: {
    term: "Market Capitalization",
    definition: "The total market value of a company's outstanding shares of stock. It shows the net size of the public company.",
    formula: "Market Cap = Share Price * Total Outstanding Shares",
    category: "Valuation"
  },
  PE_RATIO: {
    term: "Price-to-Earnings Ratio",
    definition: "A valuation metric indicating how much investors are willing to pay per dollar of a company's earnings.",
    formula: "P/E Ratio = Stock Price / Earnings Per Share (EPS)",
    category: "Valuation"
  },
  CONCENTRATION_RISK: {
    term: "Concentration Risk",
    definition: "The risk of amplified capital loss resulting from having too much money invested in a single asset, stock, or sector.",
    category: "Risk"
  }
};