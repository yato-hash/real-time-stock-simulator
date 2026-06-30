"use client";

import React, { useState } from "react";
import { LEXICON, LEXICON } from "@/lib/constants/lexicon";
import { BookOpen } from "lucide-react";

interface SmartTermProps {
  termKey: keyof typeof LEXICON;
  children?: React.ReactNode;
}

export default function SmartTerm({ termKey, children }: SmartTermProps) {
  const [isOpen, setIsOpen] = useState(false);
  const data = LEXICON[termKey];

  if (!data) return <>{children}</>;

  return (
    <span 
      className="relative inline-block cursor-help border-b border-dotted border-blue-500 font-medium text-blue-600 dark:text-blue-400"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {children || data.term}

      {isOpen && (
        <span className="absolute bottom-full left-1/2 z-50 mb-2 w-72 -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-4 shadow-xl animate-in fade-in zoom-in-95 dark:border-slate-800 dark:bg-slate-900 text-left">
          <span className="flex items-center gap-2 border-b border-slate-100 pb-2 text-sm font-semibold text-slate-900 dark:border-slate-800 dark:text-white">
            <BookOpen className="h-4 w-4 text-blue-500" />
            {data.term}
            <span className="ml-auto text-[10px] uppercase tracking-wider text-slate-400 font-normal">
              {data.category}
            </span>
          </span>
          
          <span className="mt-2 block text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-normal">
            {data.definition}
          </span>

          {data.formula && (
            <span className="mt-3 block rounded-lg bg-slate-50 p-2 font-mono text-[10px] text-slate-700 dark:bg-slate-950 dark:text-slate-300">
              {data.formula}
            </span>
          )}
        </span>
      )}
    </span>
  );
}