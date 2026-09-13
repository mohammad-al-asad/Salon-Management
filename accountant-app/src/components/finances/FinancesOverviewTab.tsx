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
  FINANCES_OVERVIEW_KPIS,
  MONTHLY_CATEGORY_EXPENSES,
  UPCOMING_PAYABLES,
  UpcomingPayableItem,
} from "@/data/financesData";

interface FinancesOverviewTabProps {
  onNavigateToTab: (tab: "Income" | "Expenses" | "Payments" | "Receipts") => void;
}

export default function FinancesOverviewTab({ onNavigateToTab }: FinancesOverviewTabProps) {
  const [showWarningBanner, setShowWarningBanner] = useState(true);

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
      {/* Budget Warning Banner matching web */}
      {showWarningBanner && (
        <View style={styles.warningBanner}>
          <View style={styles.warningLeft}>
            <Ionicons name="warning" size={20} color="#DC2626" />
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.warningBannerTitle}>Budget Overrun Alert</Text>
              <Text style={styles.warningBannerDesc}>
                Marketing & Supply expenses have reached 114% of monthly cap for Glamour Beauty Roma. Review recent invoices.
              </Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={() => setShowWarningBanner(false)}
            style={styles.closeWarningBtn}
          >
            <Ionicons name="close" size={16} color="#DC2626" />
          </TouchableOpacity>
        </View>
      )}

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

      {/* Monthly Expense Breakdown Card matching ExpensesCategoriesChart */}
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

      {/* Daily Spending & Supplier Mini Highlights matching web */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Top Vendors & Cash Velocity</Text>
            <Text style={styles.cardSubtitle}>Highest expenditure volume this cycle</Text>
          </View>
        </View>

        <View style={styles.supplierList}>
          <View style={styles.supplierRow}>
            <View style={styles.vendorIcon}>
              <Ionicons name="cube-outline" size={16} color="#635BFF" />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.vendorName}>L&apos;Oréal Professional Italia</Text>
              <Text style={styles.vendorSub}>Hair dyes & technical products</Text>
            </View>
            <Text style={styles.vendorAmount}>€4,250.00</Text>
          </View>

          <View style={styles.supplierRow}>
            <View style={[styles.vendorIcon, { backgroundColor: "#FEF3C7" }]}>
              <Ionicons name="flash-outline" size={16} color="#D97706" />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.vendorName}>Enel Energia S.p.A.</Text>
              <Text style={styles.vendorSub}>Branch electricity & power</Text>
            </View>
            <Text style={styles.vendorAmount}>€1,820.40</Text>
          </View>

          <View style={styles.supplierRow}>
            <View style={[styles.vendorIcon, { backgroundColor: "#DCFCE7" }]}>
              <Ionicons name="people-outline" size={16} color="#16A34A" />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.vendorName}>INPS Contributi Dipendenti</Text>
              <Text style={styles.vendorSub}>F24 Employer Social Security</Text>
            </View>
            <Text style={styles.vendorAmount}>€5,640.00</Text>
          </View>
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
  warningBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FEF2F2",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#FEE2E2",
  },
  warningLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  warningBannerTitle: {
    fontSize: 12,
    fontWeight: "800",
    color: "#B91C1C",
  },
  warningBannerDesc: {
    fontSize: 10,
    color: "#7F1D1D",
    lineHeight: 14,
    marginTop: 1,
  },
  closeWarningBtn: {
    padding: 4,
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  metricCard: {
    width: "48.5%",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.04)",
  },
  metricHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  metricIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  metricVal: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
  },
  metricTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#374151",
    marginTop: 2,
  },
  metricSub: {
    fontSize: 9,
    color: "#6B7280",
    marginTop: 1,
  },
  trendBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.7)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 6,
  },
  trendText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#10B981",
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
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
  },
  cardSubtitle: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  cardActionLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  cardActionLinkText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#635BFF",
  },
  distributionBar: {
    height: 10,
    borderRadius: 5,
    flexDirection: "row",
    overflow: "hidden",
    marginBottom: 12,
  },
  barSegment: {
    height: "100%",
  },
  legendGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    width: "46%",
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
    fontWeight: "500",
  },
  supplierList: {
    gap: 10,
  },
  supplierRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  vendorIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
  },
  vendorName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  vendorSub: {
    fontSize: 10,
    color: "#6B7280",
  },
  vendorAmount: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111827",
  },
  payablesList: {
    gap: 10,
  },
  payableItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  payableAvatar: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  payableMiddle: {
    flex: 1,
    marginHorizontal: 10,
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
    marginTop: 4,
  },
  dueText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#D97706",
  },
  payableRight: {
    alignItems: "flex-end",
    gap: 6,
  },
  payableAmount: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111827",
  },
  payNowBtn: {
    backgroundColor: "#635BFF",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  payNowText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
