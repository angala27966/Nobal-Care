import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQItem } from "../types";

interface FAQProps {
  faqItems: FAQItem[];
}

export default function FAQ({ faqItems }: FAQProps) {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleItem = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqItems.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`border border-slate-200 rounded-2xl bg-white overflow-hidden transition-all duration-300 ${
              isOpen ? "shadow-md ring-1 ring-brand-teal/20" : "hover:border-slate-300"
            }`}
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full flex items-center justify-between text-left p-5 md:p-6 font-semibold text-gray-900 group cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="pr-4 leading-normal group-hover:text-brand-teal transition-colors">
                {item.question}
              </span>
              <div
                className={`p-1.5 rounded-full bg-slate-50 text-gray-500 group-hover:text-brand-teal group-hover:bg-brand-teal/5 transition-all duration-300 shrink-0 ${
                  isOpen ? "rotate-180 text-brand-teal bg-brand-teal/5" : ""
                }`}
              >
                <ChevronDown className="w-5 h-5 transition-transform" />
              </div>
            </button>

            {/* Accordion smooth expansion */}
            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                isOpen ? "max-h-[300px] border-t border-slate-100" : "max-h-0"
              }`}
            >
              <div className="p-5 md:p-6 bg-slate-50/50 text-gray-600 font-normal leading-relaxed text-sm md:text-base">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
