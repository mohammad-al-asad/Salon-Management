import React from "react";
import { Wallet, Calendar, Tag } from "lucide-react";
import { performanceStatCards } from "./data";

const iconMap: Record<string, React.ElementType> = {
  Wallet,
  Calendar,
  Tag,
};

export function PerformanceStatCards() {
  return (
    <div className="mb-8 mt-2">
      <h2 className="text-[16px] font-bold text-[#1E293B] mb-4">Analytics Overview</h2>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5  min-h-[200px]">
        {performanceStatCards.map((card) => {
          const IconComponent = iconMap[card.icon];
          return (
            <div key={card.id} className={`p-6 rounded-lg border border-[#E2E8F0] shadow-sm relative overflow-hidden ${card.cardStyle}`}>
              <div className="flex gap-5 items-center mb-4 relative z-10">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.iconBgColor} ${card.iconShadowColor}`}>
                  {IconComponent && <IconComponent className={`w-5 h-5 ${card.iconColor}`} />}
                </div>
                <h3 className="text-[#64748B] text-[13px] font-semibold mb-1">{card.title}</h3>
              </div>
              <div className="relative z-10">

                <div className="flex items-end gap-3">
                  <span className="text-[#1E293B] text-[24px] font-bold">{card.value}</span>
                </div>
                {card.change && (
                  <div className="text-[11px] font-bold text-[#10B981] mt-2">
                    {card.change}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
