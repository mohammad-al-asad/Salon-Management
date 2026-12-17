import React from "react";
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
  FINANCES_OVERVIEW_KPIS,
  MONTHLY_CATEGORY_EXPENSES,
  UPCOMING_PAYABLES,
  UpcomingPayableItem,
} from "@/data/financesData";

interface FinancesOverviewTabProps {
  onNavigateToTab: (tab: "Income" | "Expenses" | "Payments" | "Receipts") => void;
}

export default function FinancesOverviewTab({ onNavigateToTab }: FinancesOverviewTabProps) {
  const handlePayableAction = (item: UpcomingPayableItem) => {
    Alert.alert(
      "Payable Action",
      `Schedule or authorize payment of ${item.amount} to ${item.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Authorize Transfer",
          onPress: () => Alert.alert("Scheduled", `Payment for ${item.name} queued for processing.`),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* 4 KPI Cards matching web */}
      <View style={styles.metricsGrid}>
        {FINANCES_OVERVIEW_KPIS.map((card) => (
          <View
            key={card.id}
            style={[styles.metricCard, { backgroundColor: card.bgColor }]}
          >
            <View style={styles.metricHeaderRow}>
              <View style={[styles.metricIconWrap, { backgroundColor: card.iconBg }]}>
                <Ionicons name={card.icon as any} size={16} color={card.iconColor} />
              </View>
              <Text style={styles.metricVal}>{card.value}</Text>
            </View>
            <Text style={styles.metricTitle}>{card.title}</Text>
            <Text style={styles.metricSub}>{card.subtitle}</Text>
            <View style={styles.trendBadge}>
              <Text style={styles.trendText}>{card.trend}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Monthly Expense Breakdown Card */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={styles.cardTitle}>Monthly Category Breakdown</Text>
            <Text style={styles.cardSubtitle}>Distribution of active operational budget</Text>
          </View>
          <TouchableOpacity
            style={styles.cardActionLink}
            onPress={() => onNavigateToTab("Expenses")}
            activeOpacity={0.7}
          >
            <Text style={styles.cardActionLinkText}>View Expenses</Text>
            <Ionicons name="chevron-forward" size={13} color="#635BFF" />
          </TouchableOpacity>
        </View>

        {/* Segmented Color Bar */}
        <View style={styles.distributionBar}>
          {MONTHLY_CATEGORY_EXPENSES.map((cat, index) => (
            <View
              key={index}
              style={[
                styles.barSegment,
                { flex: cat.percentage, backgroundColor: cat.color },
              ]}
            />
          ))}
        </View>

        {/* Legend Grid */}
        <View style={styles.legendGrid}>
          {MONTHLY_CATEGORY_EXPENSES.map((cat, index) => (
            <View key={index} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: cat.color }]} />
              <Text style={styles.legendLabel} numberOfLines={1}>
                {cat.category} ({cat.percentage}%)
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Upcoming Payables & Supplier Invoices */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={styles.cardTitle}>Upcoming Payables & Invoices</Text>
            <Text style={styles.cardSubtitle}>Pending disbursements to suppliers & tax agencies</Text>
          </View>
        </View>

        <View style={styles.payablesList}>
          {UPCOMING_PAYABLES.map((item) => (
            <View key={item.id} style={styles.payableItem}>
              <View style={styles.payableAvatar}>
                <Text style={{ fontSize: 20 }}>{item.avatarEmoji}</Text>
              </View>

              <View style={styles.payableMiddle}>
                <Text style={styles.payableName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.payableDesc} numberOfLines={1}>
                  {item.description}
                </Text>
                <View style={styles.dueBadge}>
                  <Ionicons name="time-outline" size={11} color="#D97706" style={{ marginRight: 3 }} />
                  <Text style={styles.dueText}>{item.dueDate}</Text>
                </View>
              </View>

              <View style={styles.payableRight}>
                <Text style={styles.payableAmount}>{item.amount}</Text>
                <TouchableOpacity
                  style={styles.payNowBtn}
                  onPress={() => handlePayableAction(item)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.payNowText}>Pay</Text>
                </TouchableOpacity>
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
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
    fontSize: 18,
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
  trendBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(0,0,0,0.04)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  trendText: {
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
    alignItems: "flex-start",
    marginBottom: 14,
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
  cardActionLink: {
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 0,
  },
  cardActionLinkText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#635BFF",
    marginRight: 2,
  },
  distributionBar: {
    height: 10,
    borderRadius: 5,
    flexDirection: "row",
    overflow: "hidden",
    marginBottom: 14,
  },
  barSegment: {
    height: "100%",
  },
  legendGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: 8,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    width: "50%",
    paddingRight: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendLabel: {
    fontSize: 11,
    color: "#4B5563",
    fontWeight: "600",
  },
  payablesList: {
    gap: 10,
  },
  payableItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  payableAvatar: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  payableMiddle: {
    flex: 1,
    marginRight: 8,
  },
  payableName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  payableDesc: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 1,
  },
  dueBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: "flex-start",
    marginTop: 4,
  },
  dueText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#D97706",
  },
  payableRight: {
    alignItems: "flex-end",
  },
  payableAmount: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 6,
  },
  payNowBtn: {
    backgroundColor: "#635BFF",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
  },
  payNowText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
