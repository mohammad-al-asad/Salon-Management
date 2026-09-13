import React from "react";
import { StatCardProps } from "./types";


export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  IconComponent,
  bgClass = "bg-gradient-to-br from-[#F5F3FF] to-[#F5F3FF]/30",
  iconBgClass = "bg-[#635BFF]",
  badge,
  badgeColor = "bg-[#CCFBF1] text-[#0D9488]",
  subtitle,
  className,
  sparkline,
}) => {
  return (
    <div
      className={`p-6 rounded-[16px] border border-[#E2E8F0] shadow-sm ${bgClass} relative overflow-hidden min-h-[170px] flex flex-col justify-between ${
        className || ""
      }`}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-[10px] ${iconBgClass} flex items-center justify-center text-white shadow-sm shrink-0`}
            >
              <IconComponent className="w-5 h-5" />
            </div>
            <span className="text-[13px] font-bold text-[#1E293B]">{title}</span>
          </div>
          {badge && (
            <span
              className={`${badgeColor} px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide shrink-0`}
            >
              {badge}
            </span>
          )}
        </div>
        <div className="text-[26px] font-extrabold text-[#1E293B] tracking-tight">{value}</div>
        {sparkline && <div className="mt-2">{sparkline}</div>}
      </div>
      {subtitle && (
        <div className="text-[11px] font-medium text-[#64748B] mt-3 whitespace-pre-wrap">{subtitle}</div>
      )}
    </div>
  );
};
