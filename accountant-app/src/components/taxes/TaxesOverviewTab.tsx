import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  TAXES_KPI_CONFIG,
  TAX_CHART_DATA_BY_YEAR,
  INITIAL_PENDING_TAXES,
} from "@/data/taxesData";

interface TaxesOverviewTabProps {
  onNavigateToTab: (tab: "Pending" | "History" | "Upload") => void;
}

export default function TaxesOverviewTab({ onNavigateToTab }: TaxesOverviewTabProps) {
  const [selectedYear, setSelectedYear] = useState<"2026" | "2025" | "2024">("2026");
  const chartData = TAX_CHART_DATA_BY_YEAR[selectedYear] || TAX_CHART_DATA_BY_YEAR["2026"];

  const maxObligation = Math.max(...chartData.map((d) => d.total));
  const maxRevenue = Math.max(...chartData.map((d) => d.revenue));

  const totalObligationsSum = chartData.reduce((acc, curr) => acc + curr.total, 0);

  return (
    <View style={styles.container}>
      {/* 4 KPI Cards matching web */}
      <View style={styles.metricsGrid}>
        {TAXES_KPI_CONFIG.map((card) => (
          <View
            key={card.id}
            style={[styles.metricCard, { backgroundColor: card.bgColor }]}
          >
            <View style={styles.metricHeaderRow}>
              <View style={[styles.metricIconWrap, { backgroundColor: card.iconBg }]}>
                <Ionicons name={card.icon as any} size={16} color="#FFFFFF" />
              </View>
              <Text style={styles.metricVal}>{card.value}</Text>
            </View>
            <Text style={styles.metricTitle}>{card.title}</Text>
            <Text style={styles.metricSub}>{card.subtext}</Text>
          </View>
        ))}
      </View>

      {/* Tax Obligations Bar Chart Card */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Tax Obligations</Text>
            <Text style={styles.cardSubtitle}>Monthly F24 & VAT liability</Text>
          </View>

          {/* Year Filter Pills */}
          <View style={styles.yearFilterGroup}>
            {(["2026", "2025", "2024"] as const).map((year) => (
              <TouchableOpacity
                key={year}
                style={[
                  styles.yearPill,
                  selectedYear === year && styles.yearPillActive,
                ]}
                onPress={() => setSelectedYear(year)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.yearPillText,
                    selectedYear === year && styles.yearPillTextActive,
                  ]}
                >
                  {year}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Year Total Summary */}
        <View style={styles.chartSumRow}>
          <Text style={styles.chartSumLabel}>Annual Obligations:</Text>
          <Text style={styles.chartSumVal}>
            €{totalObligationsSum.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </Text>
        </View>

        {/* Bar Chart Visualizer */}
        <View style={styles.chartBarsContainer}>
          {chartData.map((item, index) => {
            const heightPercent = maxObligation > 0 ? (item.total / maxObligation) * 100 : 20;
            const isHighest = item.total === maxObligation;

            return (
              <View key={index} style={styles.chartBarCol}>
                <View style={styles.chartBarTrack}>
                  <View
                    style={[
                      styles.chartBarFill,
                      {
                        height: `${Math.max(15, heightPercent)}%`,
                        backgroundColor: isHighest ? "#635BFF" : "#CBD5E1",
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.chartMonthText, isHighest && styles.chartMonthTextActive]}>
                  {item.month}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Average Receipt Trend (Revenue vs Taxes) */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Average Receipt & Tax Trend</Text>
            <Text style={styles.cardSubtitle}>Monthly Tax proportion vs Revenue</Text>
          </View>
        </View>

        {/* Legend Row */}
        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#635BFF" }]} />
            <Text style={styles.legendText}>Gross Revenue</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#14B8A6" }]} />
            <Text style={styles.legendText}>Tax Collected</Text>
          </View>
        </View>

        {/* Dual Bar Trend Chart */}
        <View style={styles.chartBarsContainer}>
          {chartData.map((item, index) => {
            const revPercent = maxRevenue > 0 ? (item.revenue / maxRevenue) * 100 : 20;
            const taxPercent = maxRevenue > 0 ? (item.taxes / maxRevenue) * 100 : 10;

            return (
              <View key={index} style={styles.chartBarCol}>
                <View style={styles.dualBarTrack}>
                  <View
                    style={[
                      styles.chartBarFill,
                      {
                        height: `${Math.max(15, revPercent)}%`,
                        backgroundColor: "#635BFF",
                        width: 5,
                        marginRight: 2,
                      },
                    ]}
                  />
                  <View
                    style={[
                      styles.chartBarFill,
                      {
                        height: `${Math.max(10, taxPercent * 2.5)}%`,
                        backgroundColor: "#14B8A6",
                        width: 5,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.chartMonthText}>{item.month}</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Pending Declarations Quick Action */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Urgent Tax Declarations</Text>
            <Text style={styles.cardSubtitle}>Pending Accountant review & submission</Text>
          </View>
          <TouchableOpacity
            style={styles.cardActionLink}
            onPress={() => onNavigateToTab("Pending")}
            activeOpacity={0.7}
          >
            <Text style={styles.cardActionLinkText}>View All ({INITIAL_PENDING_TAXES.length})</Text>
            <Ionicons name="chevron-forward" size={14} color="#635BFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.quickPendingList}>
          {INITIAL_PENDING_TAXES.slice(0, 3).map((item) => (
            <View key={item.id} style={styles.quickPendingItem}>
              <View
                style={[
                  styles.quickTaxTypeBadge,
                  {
                    backgroundColor:
                      item.taxType === "VAT"
                        ? "#EEECFF"
                        : item.taxType === "Corporate Tax"
                        ? "#FFFBEB"
                        : "#ECFEFF",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.quickTaxTypeText,
                    {
                      color:
                        item.taxType === "VAT"
                          ? "#635BFF"
                          : item.taxType === "Corporate Tax"
                          ? "#D97706"
                          : "#0891B2",
                    },
                  ]}
                >
                  {item.taxType}
                </Text>
              </View>

              <View style={styles.quickMiddleInfo}>
                <Text style={styles.quickSalonName} numberOfLines={1}>
                  {item.salon}
                </Text>
                <Text style={styles.quickPeriod} numberOfLines={1}>
                  Due: {item.dueDate}
                </Text>
              </View>

              <View style={styles.quickRightInfo}>
                <Text style={styles.quickAmount}>{item.amount}</Text>
                <Text style={styles.quickPeriodSub}>{item.period}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    paddingBottom: 28,
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  metricCard: {
    width: "48%",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.04)",
  },
  metricHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  metricIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  metricVal: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
  },
  metricTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 2,
  },
  metricSub: {
    fontSize: 10,
    color: "#6B7280",
  },
  cardContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  cardSubtitle: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 1,
  },
  yearFilterGroup: {
    flexDirection: "row",
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    padding: 2,
  },
  yearPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  yearPillActive: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  yearPillText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7280",
  },
  yearPillTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  chartSumRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 14,
  },
  chartSumLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7280",
  },
  chartSumVal: {
    fontSize: 14,
    fontWeight: "800",
    color: "#635BFF",
  },
  chartBarsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 140,
    paddingTop: 10,
  },
  chartBarCol: {
    alignItems: "center",
    flex: 1,
  },
  chartBarTrack: {
    width: 14,
    height: 110,
    justifyContent: "flex-end",
    alignItems: "center",
    borderRadius: 7,
    backgroundColor: "#F3F4F6",
    overflow: "hidden",
  },
  dualBarTrack: {
    height: 110,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
  },
  chartBarFill: {
    width: "100%",
    borderRadius: 4,
  },
  chartMonthText: {
    fontSize: 9,
    fontWeight: "600",
    color: "#9CA3AF",
    marginTop: 6,
  },
  chartMonthTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  legendRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 10,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#4B5563",
  },
  cardActionLink: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardActionLinkText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#635BFF",
    marginRight: 2,
  },
  quickPendingList: {
    gap: 8,
  },
  quickPendingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  quickPendingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  quickTaxTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  quickTaxTypeText: {
    fontSize: 10,
    fontWeight: "800",
  },
  quickMiddleInfo: {
    flex: 1,
    marginHorizontal: 10,
  },
  quickSalonName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  quickPeriod: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 2,
  },
  quickRightInfo: {
    alignItems: "flex-end",
  },
  quickAmount: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111827",
  },
  quickPeriodSub: {
    fontSize: 9,
    fontWeight: "600",
    color: "#9CA3AF",
    marginTop: 1,
  },
});
