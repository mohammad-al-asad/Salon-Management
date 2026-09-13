"use client";

import React from "react";
import { row1CardsData, row2CardsData } from "./data";

export default function OverviewStatCards() {
  return (
    <div className="space-y-6">
      {/* Row 1: Sparkline Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {row1CardsData.map((card) => (
          <div
            key={card.id}
            className={`p-6 rounded-[16px] border border-[#E2E8F0] shadow-sm min-h-[200px] flex flex-col justify-between relative overflow-hidden ${card.cardStyle}`}
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center ${card.iconBg} ${card.iconColor}`}>
                  <card.icon className="w-5 h-5" />
                </div>
                <span className="text-[13px] font-bold text-[#1E293B]">{card.title}</span>
              </div>
              <h3 className="text-3xl font-extrabold text-[#1E293B] tracking-tight">{card.value}</h3>
            </div>
            {card.change && (
              <div className="text-[11px] font-bold text-[#94A3B8] mt-2">
                {card.change}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Row 2: Sparkline Stat Cards + Complex Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {row2CardsData.map((card) => {
          if (card.type === "sparkline") {
            return (
              <div
                key={card.id}
                className={`p-6 rounded-[16px] border border-[#E2E8F0] shadow-sm min-h-[200px] flex flex-col justify-between relative overflow-hidden ${card.cardStyle}`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center ${card.iconBg} ${card.iconColor}`}>
                      <card.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[13px] font-bold text-[#1E293B]">{card.title}</span>
                  </div>
                  <h3 className="text-3xl font-extrabold text-[#1E293B] tracking-tight">{card.value}</h3>
                </div>
                {card.change && (
                  <div className="text-[11px] font-bold text-[#94A3B8] mt-2">
                    {card.change}
                  </div>
                )}
              </div>
            );
          } else if (card.type === "inactive") {
            return (
              <div
                key={card.id}
                className={`p-6 rounded-[16px] border border-[#E2E8F0] shadow-sm min-h-[200px] flex flex-col justify-between ${card.cardStyle}`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center ${card.iconBg} ${card.iconColor}`}>
                      <card.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[13px] font-bold text-[#1E293B]">{card.title}</span>
                  </div>
                  <div className="flex justify-between items-start mt-2">
                    <div>
                      <h3 className="text-3xl font-extrabold text-[#1E293B]">{card.valueLeft}</h3>
                      <p className="text-[9px] font-bold text-[#94A3B8] tracking-wider uppercase mt-1">
                        {card.labelLeft}
                      </p>
                    </div>
                    <div className="text-right">
                      <h3 className="text-2xl font-extrabold text-[#FF5656]">{card.valueRight}</h3>
                      <p className="text-[9px] font-bold text-[#94A3B8] tracking-wider uppercase mt-1">
                        {card.labelRight}
                      </p>
                    </div>
                  </div>
                </div>
                {card.change && (
                  <div className="text-[11px] font-bold text-[#94A3B8] mt-2">
                    {card.change}
                  </div>
                )}
              </div>
            );
          } else {
            return (
              <div
                key={card.id}
                className={`p-6 rounded-[16px] border border-[#E2E8F0] shadow-sm min-h-[200px] flex flex-col justify-between ${card.cardStyle}`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center ${card.iconBg} ${card.iconColor}`}>
                      <card.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[13px] font-bold text-[#1E293B]">{card.title}</span>
                  </div>
                  <div className="flex justify-between items-start mt-2">
                    <div>
                      <h3 className="text-lg font-extrabold text-[#14B8A6]">{card.valueLeft}</h3>
                      <p className="text-[9px] font-bold text-[#94A3B8] tracking-wider uppercase mt-0.5">
                        {card.labelLeft}
                      </p>
                      <p className="text-[11px] text-[#64748B] font-semibold mt-0.5">{card.nameLeft}</p>
                    </div>
                    <div className="text-right">
                      <h3 className="text-lg font-extrabold text-[#FF5656]">{card.valueRight}</h3>
                      <p className="text-[9px] font-bold text-[#94A3B8] tracking-wider uppercase mt-0.5">
                        {card.labelRight}
                      </p>
                      <p className="text-[11px] text-[#64748B] font-semibold mt-0.5">{card.nameRight}</p>
                    </div>
                  </div>
                </div>
                {card.change && (
                  <div className="text-[11px] font-bold text-[#94A3B8] mt-2">
                    {card.change}
                  </div>
                )}
              </div>
            );
          }
        })}
      </div>
    </div>
  );
}
