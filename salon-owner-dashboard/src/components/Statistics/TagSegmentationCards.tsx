"use client";

import React from "react";
import { TagSegmentationCardsProps } from "./types";
import { tagSegmentationCardsConfig, tagSegmentationList } from "./data";

export default function TagSegmentationCards({ filteredList }: TagSegmentationCardsProps) {
  const totalCount = filteredList.length;
  const totalRevenue = filteredList.reduce((sum, c) => sum + c.totalSpent, 0);
  const avgSpent = totalCount > 0 ? totalRevenue / totalCount : 0;
  const totalBaseCount = tagSegmentationList.length;
  const sharePercentage = totalBaseCount > 0 ? (totalCount / totalBaseCount) * 100 : 0;

  const getCardValue = (id: string) => {
    switch (id) {
      case "tagged-count":
        return totalCount.toString();
      case "total-revenue":
        return `€${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      case "avg-per-client":
        return `€${avgSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      case "share-percentage":
        return `${sharePercentage.toFixed(1)}%`;
      default:
        return "";
    }
  };

  const cards = tagSegmentationCardsConfig.map((card) => ({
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
