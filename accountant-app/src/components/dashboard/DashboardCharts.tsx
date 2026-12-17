import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import {
  PAYROLL_MONTHS,
  PAYROLL_BASE_BY_SALON,
  EXPENSE_BUDGET_BY_SALON,
  ExpenseBudgetItem,
} from "@/data/dashboardData";

interface DashboardChartsProps {
  selectedSalon: string;
}

export default function DashboardCharts({ selectedSalon }: DashboardChartsProps) {
  const [selectedYear, setSelectedYear] = useState<"2026" | "2025" | "2024">("2026");

  const yearFactors: Record<string, number> = {
    "2026": 1.2,
    "2025": 1.0,
    "2024": 0.8,
  };

  const factor = yearFactors[selectedYear] ?? 1.0;
  const rawPayroll =
    PAYROLL_BASE_BY_SALON[selectedSalon] || PAYROLL_BASE_BY_SALON["All Salons"];
  const scaledPayroll = rawPayroll.map((v) => Math.round(v * factor));

  const maxPayroll = Math.max(...scaledPayroll);
  const totalPayrollYear = scaledPayroll.reduce((acc, curr) => acc + curr, 0);

  const rawExpenseBudget =
    EXPENSE_BUDGET_BY_SALON[selectedSalon] || EXPENSE_BUDGET_BY_SALON["All Salons"];
  const scaledExpenseBudget: ExpenseBudgetItem[] = rawExpenseBudget.map((item) => ({
    category: item.category,
    budget: Math.round(item.budget * factor),
    expense: Math.round(item.expense * factor),
  }));

  const maxExpenseCategory = Math.max(
    ...scaledExpenseBudget.map((d) => Math.max(d.budget, d.expense))
  );

  return (
    <View style={styles.container}>
      {/* 1. Monthly Payroll Chart */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Monthly Payroll Analysis</Text>
            <Text style={styles.cardSubtitle}>Salaries & statutory costs over time</Text>
          </View>

          {/* Year Filter Group */}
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
            €{totalPayrollYear.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </Text>
        </View>

        {/* Bar Chart Visualizer */}
        <View style={styles.chartBarsContainer}>
          {scaledPayroll.map((val, index) => {
            const heightPercent = maxPayroll > 0 ? (val / maxPayroll) * 100 : 20;
            const isHighest = val === maxPayroll;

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
                  {PAYROLL_MONTHS[index]}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* 2. Expense vs Budget Breakdown */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Expense vs Budget Variance</Text>
            <Text style={styles.cardSubtitle}>Planned cap vs actual expenditures</Text>
          </View>
        </View>

        {/* Legend */}
        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#CBD5E1" }]} />
            <Text style={styles.legendText}>Planned Budget</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#635BFF" }]} />
            <Text style={styles.legendText}>Actual Expense</Text>
          </View>
        </View>

        {/* Category Dual Bars */}
        <View style={styles.expenseCategoriesList}>
          {scaledExpenseBudget.map((item, index) => {
            const isOver = item.expense > item.budget;
            const budgetPercent = (item.budget / maxExpenseCategory) * 100;
            const expensePercent = (item.expense / maxExpenseCategory) * 100;

            return (
              <View key={index} style={styles.categoryItem}>
                <View style={styles.categoryHeader}>
                  <Text style={styles.categoryName}>{item.category}</Text>
                  <View
                    style={[
                      styles.varianceBadge,
                      isOver ? styles.badgeOver : styles.badgeUnder,
                    ]}
                  >
                    <Text style={[styles.varianceText, isOver ? styles.textOver : styles.textUnder]}>
                      {isOver ? `+€${(item.expense - item.budget).toLocaleString()}` : "Within Budget"}
                    </Text>
                  </View>
                </View>

                {/* Planned Budget Bar */}
                <View style={styles.barProgressRow}>
                  <Text style={styles.barLabel}>Budget: €{item.budget.toLocaleString()}</Text>
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.barFill,
                        { width: `${budgetPercent}%`, backgroundColor: "#E2E8F0" },
                      ]}
                    />
                  </View>
                </View>

                {/* Actual Expense Bar */}
                <View style={styles.barProgressRow}>
                  <Text style={styles.barLabel}>Actual: €{item.expense.toLocaleString()}</Text>
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.barFill,
                        {
                          width: `${expensePercent}%`,
                          backgroundColor: isOver ? "#EF4444" : "#635BFF",
                        },
                      ]}
                    />
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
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
  legendRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 12,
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
  expenseCategoriesList: {
    gap: 12,
  },
  categoryItem: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  varianceBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeOver: {
    backgroundColor: "#FEE2E2",
  },
  badgeUnder: {
    backgroundColor: "#DCFCE7",
  },
  varianceText: {
    fontSize: 9,
    fontWeight: "700",
  },
  textOver: {
    color: "#DC2626",
  },
  textUnder: {
    color: "#16A34A",
  },
  barProgressRow: {
    gap: 2,
    marginBottom: 4,
  },
  barLabel: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "500",
  },
  barTrack: {
    height: 6,
    backgroundColor: "#E2E8F0",
    borderRadius: 3,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 3,
  },
});
