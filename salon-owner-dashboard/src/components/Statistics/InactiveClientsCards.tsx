"use client";

import React from "react";
import { InactiveClientsCardsProps } from "./types";
import {
  inactiveClientsList,
  filterInactiveClients,
  getDaysAgo,
  inactiveCardsConfig,
} from "./data";

export default function InactiveClientsCards({
  filterMode,
  days,
  periodStart,
  periodEnd,
}: InactiveClientsCardsProps) {
  const filteredClients = filterInactiveClients(
    inactiveClientsList,
    filterMode,
    days,
    periodStart,
    periodEnd
  );

  const totalCount = filteredClients.length;
  const avgDays = totalCount > 0
    ? Math.round(filteredClients.reduce((sum, c) => sum + getDaysAgo(c.lastVisit), 0) / totalCount)
    : 0;
  const lostRev = totalCount * 575;
  const avgTicket = totalCount > 0
    ? filteredClients.reduce((sum, c) => sum + c.avgTicket, 0) / totalCount
    : 0;

  const getCardValue = (id: string) => {
    switch (id) {
      case "inactive-count":
        return totalCount.toString();
      case "lost-revenue":
        return `€${lostRev.toLocaleString()}`;
      case "avg-ticket":
        return `€${avgTicket.toFixed(2)}`;
      case "days-since-visit":
        return avgDays.toString();
      default:
        return "";
    }
  };

  const dynamicCards = inactiveCardsConfig.map((card) => ({
    ...card,
    value: getCardValue(card.id),
  }));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[200px]">
      {dynamicCards.map((card) => (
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
