import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  SALARIES_KPI_CONFIG,
  MONTHLY_EXPENDITURES_BY_YEAR,
  SALARY_DISTRIBUTION_BY_YEAR,
  RECENTLY_DECLINED_SALARIES,
} from "@/data/salariesData";

interface SalariesOverviewTabProps {
  onNavigateToTab: (tab: "Pending" | "History" | "Upload") => void;
}

export default function SalariesOverviewTab({ onNavigateToTab }: SalariesOverviewTabProps) {
  const [selectedYear, setSelectedYear] = useState<"2026" | "2025" | "2024">("2026");

  const expendituresData =
    MONTHLY_EXPENDITURES_BY_YEAR[selectedYear] || MONTHLY_EXPENDITURES_BY_YEAR["2026"];
  const distributionData =
    SALARY_DISTRIBUTION_BY_YEAR[selectedYear] || SALARY_DISTRIBUTION_BY_YEAR["2026"];

  const maxExpenditure = Math.max(...expendituresData.map((d) => d.amount));
  const maxDistribution = Math.max(...distributionData.map((d) => d.count));
  const totalExpenditure = expendituresData.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <View style={styles.container}>
      {/* 4 KPI Cards matching web */}
      <View style={styles.metricsGrid}>
        {SALARIES_KPI_CONFIG.map((card) => (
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
            <View style={styles.changeBadge}>
              <Text style={styles.changeText}>{card.change}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Monthly Salary Expenditures Bar Chart */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Monthly Salary Expenditures</Text>
            <Text style={styles.cardSubtitle}>Payroll volume & gross compensation</Text>
          </View>

          {/* Year Filter */}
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
          <Text style={styles.chartSumLabel}>Annual Payroll Total:</Text>
          <Text style={styles.chartSumVal}>
            €{totalExpenditure.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </Text>
        </View>

        {/* Bar Chart Bars */}
        <View style={styles.chartBarsContainer}>
          {expendituresData.map((item, index) => {
            const heightPercent = maxExpenditure > 0 ? (item.amount / maxExpenditure) * 100 : 20;
            const isHighest = item.amount === maxExpenditure;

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

      {/* Salary Distribution Brackets */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Salary Distribution</Text>
            <Text style={styles.cardSubtitle}>Staff count across salary brackets</Text>
          </View>
        </View>

        <View style={styles.distBarsList}>
          {distributionData.map((item, index) => {
            const widthPercent = maxDistribution > 0 ? (item.count / maxDistribution) * 100 : 20;

            return (
              <View key={index} style={styles.distRow}>
                <Text style={styles.distBracketLabel}>{item.bracket}</Text>
                <View style={styles.distTrack}>
                  <View
                    style={[
                      styles.distFill,
                      {
                        width: `${Math.max(8, widthPercent)}%`,
                        backgroundColor: index % 2 === 0 ? "#635BFF" : "#16CDC7",
                      },
                    ]}
                  />
                </View>
                <Text style={styles.distCountText}>{item.count} staff</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Recently Declined Salaries Widget */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Recently Declined Salaries</Text>
            <Text style={styles.cardSubtitle}>Requires review or re-extraction</Text>
          </View>
          <TouchableOpacity
            style={styles.cardActionLink}
            onPress={() => onNavigateToTab("Pending")}
            activeOpacity={0.7}
          >
            <Text style={styles.cardActionLinkText}>Review All</Text>
            <Ionicons name="chevron-forward" size={14} color="#635BFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.declinedList}>
          {RECENTLY_DECLINED_SALARIES.map((item) => (
            <View key={item.id} style={styles.declinedItem}>
              <View style={styles.declinedAvatarWrap}>
                <Text style={{ fontSize: 20 }}>{item.avatarEmoji}</Text>
              </View>
              <View style={styles.declinedContent}>
                <View style={styles.declinedTopRow}>
                  <Text style={styles.declinedName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.declinedTime}>{item.time}</Text>
                </View>
                <Text style={styles.declinedSalon} numberOfLines={1}>
                  {item.salon}
                </Text>
                <View style={styles.reasonBadge}>
                  <Ionicons name="alert-circle-outline" size={12} color="#DC2626" style={{ marginRight: 4 }} />
                  <Text style={styles.reasonText} numberOfLines={1}>
                    {item.reason}
                  </Text>
                </View>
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
    marginBottom: 6,
  },
  changeBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(0,0,0,0.04)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  changeText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#4B5563",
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
    height: 130,
    paddingTop: 10,
  },
  chartBarCol: {
    alignItems: "center",
    flex: 1,
  },
  chartBarTrack: {
    width: 14,
    height: 100,
    justifyContent: "flex-end",
    alignItems: "center",
    borderRadius: 7,
    backgroundColor: "#F3F4F6",
    overflow: "hidden",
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
  distBarsList: {
    gap: 10,
  },
  distRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  distBracketLabel: {
    width: 70,
    fontSize: 11,
    fontWeight: "600",
    color: "#4B5563",
  },
  distTrack: {
    flex: 1,
    height: 10,
    backgroundColor: "#F3F4F6",
    borderRadius: 5,
    marginHorizontal: 10,
    overflow: "hidden",
  },
  distFill: {
    height: "100%",
    borderRadius: 5,
  },
  distCountText: {
    width: 50,
    textAlign: "right",
    fontSize: 11,
    fontWeight: "700",
    color: "#111827",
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
  declinedList: {
    gap: 10,
  },
  declinedItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  declinedAvatarWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  declinedContent: {
    flex: 1,
  },
  declinedTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  declinedName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  declinedTime: {
    fontSize: 10,
    color: "#9CA3AF",
  },
  declinedSalon: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 1,
  },
  reasonBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 6,
    alignSelf: "flex-start",
  },
  reasonText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#DC2626",
  },
});
