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
  INCOME_KPIS,
  CASHIER_CLOSURES,
  STAFF_PERFORMANCE,
  CashierClosureItem,
} from "@/data/financesData";
import CustomModal from "@/components/ui/CustomModal";
import CustomButton from "@/components/ui/CustomButton";

export default function FinancesIncomeTab() {
  const [selectedClosure, setSelectedClosure] = useState<CashierClosureItem | null>(null);
  const [showRevenueDetailModal, setShowRevenueDetailModal] = useState(false);
  const [showAverageReceiptModal, setShowAverageReceiptModal] = useState(false);

  return (
    <View style={styles.container}>
      {/* 4 Income KPIs with interactive tap for detail modals */}
      <View style={styles.metricsGrid}>
        <TouchableOpacity
          style={[styles.metricCard, { backgroundColor: "#EEECFF" }]}
          onPress={() => setShowRevenueDetailModal(true)}
          activeOpacity={0.8}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconWrap, { backgroundColor: "#635BFF" }]}>
              <Ionicons name="wallet-outline" size={16} color="#FFFFFF" />
            </View>
            <Ionicons name="information-circle-outline" size={14} color="#635BFF" />
          </View>
          <Text style={styles.metricVal}>€{INCOME_KPIS.totalRevenue.toLocaleString()}</Text>
          <Text style={styles.metricTitle}>Total Gross Revenue</Text>
          <Text style={styles.metricSub}>Tap for fiscal & VAT audit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.metricCard, { backgroundColor: "#F0FDFA" }]}
          onPress={() => setShowAverageReceiptModal(true)}
          activeOpacity={0.8}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconWrap, { backgroundColor: "#14B8A6" }]}>
              <Ionicons name="receipt-outline" size={16} color="#FFFFFF" />
            </View>
            <Ionicons name="information-circle-outline" size={14} color="#14B8A6" />
          </View>
          <Text style={styles.metricVal}>€{INCOME_KPIS.averageReceipt.toFixed(2)}</Text>
          <Text style={styles.metricTitle}>Average Receipt</Text>
          <Text style={styles.metricSub}>Tap for ticket tiers</Text>
        </TouchableOpacity>

        <View style={[styles.metricCard, { backgroundColor: "#FFFBEB" }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconWrap, { backgroundColor: "#F59E0B" }]}>
              <Ionicons name="people-outline" size={16} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>{INCOME_KPIS.uniqueCustomers}</Text>
          </View>
          <Text style={styles.metricTitle}>Unique Clients</Text>
          <Text style={styles.metricSub}>Served this month</Text>
        </View>

        <View style={[styles.metricCard, { backgroundColor: "#FDF2F8" }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconWrap, { backgroundColor: "#EC4899" }]}>
              <Ionicons name="cut-outline" size={16} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>€{INCOME_KPIS.servicesRevenue.toLocaleString()}</Text>
          </View>
          <Text style={styles.metricTitle}>Services Revenue</Text>
          <Text style={styles.metricSub}>vs €{INCOME_KPIS.productsRevenue.toLocaleString()} retail</Text>
        </View>
      </View>

      {/* Revenue Split Visual Chart Card */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Services vs. Retail Breakdown</Text>
            <Text style={styles.cardSubtitle}>Share of operational salon turnover</Text>
          </View>
        </View>

        <View style={styles.splitBarWrap}>
          <View style={[styles.splitBarSegment, { flex: 78, backgroundColor: "#635BFF" }]} />
          <View style={[styles.splitBarSegment, { flex: 22, backgroundColor: "#EC4899" }]} />
        </View>

        <View style={styles.splitLegendRow}>
          <View style={styles.splitLegendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#635BFF" }]} />
            <Text style={styles.legendText}>Services (€34,800 • 78%)</Text>
          </View>
          <View style={styles.splitLegendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#EC4899" }]} />
            <Text style={styles.legendText}>Retail Products (€9,520 • 22%)</Text>
          </View>
        </View>
      </View>

      {/* Cashier Closures Card matching web */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={styles.cardTitle}>Daily Cashier Closures (Chiusure Fiscali)</Text>
            <Text style={styles.cardSubtitle}>Audit logs matching RT fiscal telemetry</Text>
          </View>
        </View>

        <View style={styles.closureList}>
          {CASHIER_CLOSURES.map((item) => {
            const isRegular = item.status === "Regular";

            return (
              <TouchableOpacity
                key={item.id}
                style={styles.closureItem}
                onPress={() => setSelectedClosure(item)}
                activeOpacity={0.8}
              >
                <View style={styles.closureLeft}>
                  <View
                    style={[
                      styles.statusDot,
                      { backgroundColor: isRegular ? "#10B981" : "#EF4444" },
                    ]}
                  />
                  <View>
                    <Text style={styles.closureDate}>{item.date}</Text>
                    <Text style={styles.closureDetails}>
                      RT Telematico: €{item.taxClosure.toLocaleString()} • POS: €{item.platformReceipts.toLocaleString()}
                    </Text>
                  </View>
                </View>

                <View style={styles.closureRight}>
                  <View
                    style={[
                      styles.closureBadge,
                      isRegular ? styles.badgeRegular : styles.badgeIrregular,
                    ]}
                  >
                    <Text
                      style={[
                        styles.closureBadgeText,
                        isRegular ? styles.textRegular : styles.textIrregular,
                      ]}
                    >
                      {item.status}
                    </Text>
                  </View>
                  {item.difference > 0 && (
                    <Text style={styles.diffText}>Diff: €{item.difference}</Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Staff Performance Revenue Breakdown */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={styles.cardTitle}>Staff Revenue Production</Text>
            <Text style={styles.cardSubtitle}>Gross client billing by team stylist</Text>
          </View>
        </View>

        <View style={styles.staffList}>
          {STAFF_PERFORMANCE.map((staff) => (
            <View key={staff.id} style={styles.staffItem}>
              <View style={styles.staffAvatar}>
                <Text style={{ fontSize: 18 }}>{staff.avatarEmoji}</Text>
              </View>
              <View style={{ flex: 1, marginHorizontal: 10 }}>
                <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                  <Text style={styles.staffName}>{staff.name}</Text>
                  <Text style={styles.staffRevenue}>€{staff.revenue.toLocaleString()}</Text>
                </View>
                <Text style={styles.staffServices}>{staff.servicesCount} services performed</Text>
                <View style={styles.progressBarWrap}>
                  <View
                    style={[
                      styles.progressBarFill,
                      { width: `${Math.min(100, (staff.revenue / 12000) * 100)}%` },
                    ]}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Revenue Detail Modal matching web RevenueDetailModal.tsx */}
      <CustomModal
        visible={showRevenueDetailModal}
        onClose={() => setShowRevenueDetailModal(false)}
        title="Fiscal Revenue Breakdown"
      >
        <View style={{ gap: 12 }}>
          <View style={styles.modalBannerPurple}>
            <Ionicons name="bar-chart" size={24} color="#635BFF" style={{ marginRight: 8 }} />
            <View>
              <Text style={styles.modalBannerTitle}>€44,320.00 Total Gross</Text>
              <Text style={styles.modalBannerSub}>+12.4% vs previous month</Text>
            </View>
          </View>

          <View style={styles.detailBox}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Net Taxable Revenue (Imponibile)</Text>
              <Text style={styles.detailVal}>€36,327.87</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>VAT Collected (IVA 22%)</Text>
              <Text style={styles.detailVal}>€7,992.13</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Client Gratuity / Tips</Text>
              <Text style={styles.detailVal}>€420.00</Text>
            </View>
            <View style={[styles.detailRow, { borderTopWidth: 1, borderTopColor: "#E5E7EB", paddingTop: 6 }]}>
              <Text style={[styles.detailLabel, { fontWeight: "700", color: "#111827" }]}>Total Invoiced Receipts</Text>
              <Text style={[styles.detailVal, { fontWeight: "800", color: "#635BFF" }]}>€44,320.00</Text>
            </View>
          </View>

          <View style={styles.channelGrid}>
            <View style={styles.channelCard}>
              <Text style={styles.channelLabel}>POS Terminal</Text>
              <Text style={styles.channelVal}>€31,200</Text>
              <Text style={styles.channelPct}>70.4%</Text>
            </View>
            <View style={styles.channelCard}>
              <Text style={styles.channelLabel}>Cash (Contanti)</Text>
              <Text style={styles.channelVal}>€9,800</Text>
              <Text style={styles.channelPct}>22.1%</Text>
            </View>
            <View style={styles.channelCard}>
              <Text style={styles.channelLabel}>Online / App</Text>
              <Text style={styles.channelVal}>€3,320</Text>
              <Text style={styles.channelPct}>7.5%</Text>
            </View>
          </View>

          <CustomButton
            title="Done"
            onPress={() => setShowRevenueDetailModal(false)}
            variant="primary"
          />
        </View>
      </CustomModal>

      {/* Average Receipt Modal matching web AverageReceiptAnalysisModal.tsx */}
      <CustomModal
        visible={showAverageReceiptModal}
        onClose={() => setShowAverageReceiptModal(false)}
        title="Average Ticket Analysis"
      >
        <View style={{ gap: 12 }}>
          <Text style={{ fontSize: 12, color: "#6B7280" }}>
            Analysis of 520 client transactions recorded across all salon workstations:
          </Text>

          <View style={styles.tierBox}>
            <View style={styles.tierRow}>
              <Text style={styles.tierName}>Under €30 (Express Styling / Wash)</Text>
              <Text style={styles.tierVal}>110 clients (21%)</Text>
            </View>
            <View style={styles.tierRow}>
              <Text style={styles.tierName}>€30 – €75 (Standard Cut & Treatment)</Text>
              <Text style={styles.tierVal}>265 clients (51%)</Text>
            </View>
            <View style={styles.tierRow}>
              <Text style={styles.tierName}>€75 – €150 (Coloring & Highlights)</Text>
              <Text style={styles.tierVal}>115 clients (22%)</Text>
            </View>
            <View style={styles.tierRow}>
              <Text style={styles.tierName}>€150+ (Deluxe Hair Transformation)</Text>
              <Text style={styles.tierVal}>30 clients (6%)</Text>
            </View>
          </View>

          <View style={styles.basketInfo}>
            <Ionicons name="bulb-outline" size={18} color="#D97706" />
            <Text style={styles.basketText}>
              Baskets containing both services and retail items average <Text style={{ fontWeight: "700" }}>€112.40</Text>, lifting overall profitability.
            </Text>
          </View>

          <CustomButton
            title="Close"
            onPress={() => setShowAverageReceiptModal(false)}
            variant="outline"
          />
        </View>
      </CustomModal>

      {/* Cashier Closure Audit Modal */}
      {selectedClosure && (
        <CustomModal
          visible={!!selectedClosure}
          onClose={() => setSelectedClosure(null)}
          title="Chiusura Fiscale RT Details"
        >
          <View style={{ gap: 12 }}>
            <View style={styles.closureModalHeader}>
              <Ionicons
                name={selectedClosure.status === "Regular" ? "checkmark-circle" : "warning"}
                size={24}
                color={selectedClosure.status === "Regular" ? "#10B981" : "#EF4444"}
              />
              <View style={{ flex: 1, marginLeft: 8 }}>
                <Text style={styles.closureModalTitle}>Closure Date: {selectedClosure.date}</Text>
                <Text style={styles.closureModalStatus}>Audit Status: {selectedClosure.status}</Text>
              </View>
            </View>

            <View style={styles.detailBox}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>RT Telematico Transmission:</Text>
                <Text style={styles.detailVal}>€{selectedClosure.taxClosure.toLocaleString()}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>POS & Drawer Detected Total:</Text>
                <Text style={styles.detailVal}>€{selectedClosure.platformReceipts.toLocaleString()}</Text>
              </View>
              <View style={[styles.detailRow, { borderTopWidth: 1, borderTopColor: "#E5E7EB", paddingTop: 6 }]}>
                <Text style={[styles.detailLabel, { fontWeight: "700", color: "#111827" }]}>Difference / Discrepancy:</Text>
                <Text
                  style={[
                    styles.detailVal,
                    {
                      fontWeight: "800",
                      color: selectedClosure.difference > 0 ? "#EF4444" : "#10B981",
                    },
                  ]}
                >
                  €{selectedClosure.difference.toFixed(2)}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 4 }}>
              <CustomButton
                title="Close"
                onPress={() => setSelectedClosure(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Download Z-Rep XML"
                onPress={() => {
                  Alert.alert("Z-Report", `Exporting closure log for ${selectedClosure.date}.`);
                  setSelectedClosure(null);
                }}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </View>
        </CustomModal>
      )}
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
    gap: 8,
  },
  metricCard: {
    width: "48.5%",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.04)",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  iconWrap: {
    width: 28,
    height: 28,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  metricVal: {
    fontSize: 16,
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
  cardContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  cardHeaderRow: {
    marginBottom: 12,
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
  splitBarWrap: {
    height: 10,
    borderRadius: 5,
    flexDirection: "row",
    overflow: "hidden",
    marginBottom: 10,
  },
  splitBarSegment: {
    height: "100%",
  },
  splitLegendRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  splitLegendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 11,
    color: "#4B5563",
    fontWeight: "600",
  },
  closureList: {
    gap: 8,
  },
  closureItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  closureLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 10,
  },
  closureDate: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  closureDetails: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 2,
  },
  closureRight: {
    alignItems: "flex-end",
  },
  closureBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeRegular: {
    backgroundColor: "#DCFCE7",
  },
  badgeIrregular: {
    backgroundColor: "#FEE2E2",
  },
  closureBadgeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  textRegular: {
    color: "#16A34A",
  },
  textIrregular: {
    color: "#DC2626",
  },
  diffText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#EF4444",
    marginTop: 2,
  },
  staffList: {
    gap: 10,
  },
  staffItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 10,
  },
  staffAvatar: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  staffName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  staffRevenue: {
    fontSize: 12,
    fontWeight: "800",
    color: "#635BFF",
  },
  staffServices: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 1,
    marginBottom: 4,
  },
  progressBarWrap: {
    height: 4,
    backgroundColor: "#E5E7EB",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#635BFF",
    borderRadius: 2,
  },
  modalBannerPurple: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    padding: 12,
    borderRadius: 12,
  },
  modalBannerTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#635BFF",
  },
  modalBannerSub: {
    fontSize: 11,
    color: "#4B5563",
    marginTop: 1,
  },
  detailBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 11,
    color: "#6B7280",
  },
  detailVal: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  channelGrid: {
    flexDirection: "row",
    gap: 8,
  },
  channelCard: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 8,
    alignItems: "center",
  },
  channelLabel: {
    fontSize: 10,
    color: "#6B7280",
  },
  channelVal: {
    fontSize: 12,
    fontWeight: "800",
    color: "#111827",
    marginTop: 2,
  },
  channelPct: {
    fontSize: 9,
    fontWeight: "700",
    color: "#635BFF",
    marginTop: 1,
  },
  tierBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  tierRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tierName: {
    fontSize: 11,
    color: "#374151",
    fontWeight: "600",
  },
  tierVal: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  basketInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FEF3C7",
    padding: 10,
    borderRadius: 10,
  },
  basketText: {
    fontSize: 11,
    color: "#92400E",
    flex: 1,
    lineHeight: 16,
  },
  closureModalHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 10,
    borderRadius: 10,
  },
  closureModalTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  closureModalStatus: {
    fontSize: 11,
    color: "#6B7280",
  },
});
