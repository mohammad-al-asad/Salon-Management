"use client";

import React from "react";
import { returningClientsList, returningCardsConfig } from "./data";

export default function ReturningClientsCards() {
  const totalCount = returningClientsList.length;
  const retentionRev = returningClientsList.reduce((sum, c) => sum + c.totalSpent, 0);
  const avgVisits = totalCount > 0
    ? returningClientsList.reduce((sum, c) => sum + c.visits, 0) / totalCount
    : 0;

  const getCardValue = (id: string) => {
    switch (id) {
      case "returning-count":
        return totalCount.toString();
      case "retention-revenue":
        return `€${retentionRev.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      case "visit-frequency":
        return avgVisits.toFixed(1);
      case "time-to-return":
        return "42";
      default:
        return "";
    }
  };

  const cards = returningCardsConfig.map((card) => ({
    ...card,
    value: getCardValue(card.id),
  }));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[200px]">
      {cards.map((card) => (
        <div
          key={card.id}
          className={`p-6 rounded-[16px] border border-[#E2E8F0] shadow-sm min-h-[160px] flex flex-col justify-between relative overflow-hidden ${card.cardStyle}`}
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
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
  );
}
