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

const DATE_OPTIONS = ["All", "Today", "This Week", "This Month", "This Year"];
const EMPLOYEE_OPTIONS = ["All", "Maria Rodriguez", "Marco Rossi", "Sofia Bianchi", "Luca Conti"];
const SERVICE_OPTIONS = ["All", "Haircut", "Balayage", "Keratin", "Manicure", "Pedicure"];
const METHOD_OPTIONS = ["All", "Cash", "Card Terminal", "Gift Card", "Online Payment"];

export default function FinancesIncomeTab() {
  const [selectedDate, setSelectedDate] = useState("All");
  const [selectedEmployee, setSelectedEmployee] = useState("All");
  const [selectedService, setSelectedService] = useState("All");
  const [selectedMethod, setSelectedMethod] = useState("All");

  const [selectedClosure, setSelectedClosure] = useState<CashierClosureItem | null>(null);
  const [showRevenueDetailModal, setShowRevenueDetailModal] = useState(false);
  const [showAverageReceiptModal, setShowAverageReceiptModal] = useState(false);

  return (
    <View style={styles.container}>
      {/* 1. Header Card with Title & 4 Mobile-Friendly Filters in 2x2 Grid */}
      <View style={styles.headerCard}>
        <Text style={styles.headerTitle}>Income & Revenue</Text>

        <View style={styles.filtersGrid}>
          {/* Date Filter */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Date</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Date Filter", "Select Date Period")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedDate}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Employee Filter */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Employee</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Employee Filter", "Select Employee")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedEmployee}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Services Filter */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Services</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Services Filter", "Select Service")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedService}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Payment Method Filter */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Payment Method</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Payment Method Filter", "Select Payment Method")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedMethod}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* 2. 4 Top KPI Cards Matching Web Image */}
      <View style={styles.kpiGrid}>
        {/* Card 1: Total Accounted Revenue */}
        <TouchableOpacity
          style={[styles.kpiCard, { backgroundColor: "#F0FDF4", borderColor: "#DCFCE7" }]}
          onPress={() => setShowRevenueDetailModal(true)}
          activeOpacity={0.85}
        >
          <View style={styles.kpiTopRow}>
            <View style={[styles.kpiIconWrap, { backgroundColor: "#DCFCE7" }]}>
              <Text style={{ fontSize: 13, fontWeight: "800", color: "#16A34A" }}>€</Text>
            </View>
            <Text style={styles.kpiTitle}>Total Accounted Revenue</Text>
          </View>
          <Text style={styles.kpiValue}>€ 2,502.00</Text>
          <Text style={styles.kpiSub}>Entries recorded with printed receipt</Text>
        </TouchableOpacity>

        {/* Card 2: Average Receipt */}
        <TouchableOpacity
          style={[styles.kpiCard, { backgroundColor: "#FAF5FF", borderColor: "#F3E8FF" }]}
          onPress={() => setShowAverageReceiptModal(true)}
          activeOpacity={0.85}
        >
          <View style={styles.kpiTopRow}>
            <View style={[styles.kpiIconWrap, { backgroundColor: "#EDE9FE" }]}>
              <Ionicons name="trending-up" size={14} color="#7C3AED" />
            </View>
            <Text style={styles.kpiTitle}>Average Receipt</Text>
          </View>
          <Text style={styles.kpiValue}>€ 278.00</Text>
          <Text style={styles.kpiSub}>Click for detailed analysis</Text>
        </TouchableOpacity>

        {/* Card 3: Unique Customers */}
        <View style={[styles.kpiCard, { backgroundColor: "#FEFCE8", borderColor: "#FEF08A" }]}>
          <View style={styles.kpiTopRow}>
            <View style={[styles.kpiIconWrap, { backgroundColor: "#FEF08A" }]}>
              <Ionicons name="people" size={14} color="#D97706" />
            </View>
            <Text style={styles.kpiTitle}>Unique Customers</Text>
          </View>
          <Text style={styles.kpiValue}>3</Text>
          <Text style={styles.kpiSub}>In the selected period</Text>
        </View>

        {/* Card 4: Services & Products */}
        <View style={[styles.kpiCard, { backgroundColor: "#FFF1F2", borderColor: "#FFE4E6" }]}>
          <View style={styles.kpiTopRow}>
            <View style={[styles.kpiIconWrap, { backgroundColor: "#FFE4E6" }]}>
              <Ionicons name="receipt-outline" size={14} color="#E11D48" />
            </View>
            <Text style={styles.kpiTitle}>Services & Products</Text>
          </View>

          <View style={styles.servicesProductsWrap}>
            <View style={styles.spRow}>
              <Text style={styles.spLabel}>Services</Text>
              <Text style={styles.spValue}>9 - € 2502.00</Text>
            </View>
            <View style={styles.spProgressBarWrap}>
              <View style={[styles.spProgressBarFill, { width: "95%", backgroundColor: "#10B981" }]} />
            </View>

            <View style={[styles.spRow, { marginTop: 6 }]}>
              <Text style={styles.spLabel}>Products</Text>
              <Text style={styles.spValue}>3 - € 37.50</Text>
            </View>
            <View style={styles.spProgressBarWrap}>
              <View style={[styles.spProgressBarFill, { width: "30%", backgroundColor: "#94A3B8" }]} />
            </View>
          </View>
        </View>
      </View>

      {/* 3. Last 7 Days Trends Chart Card */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Last 7 Days Trends</Text>
            <Text style={styles.cardSubtitle}>Last 12 Months</Text>
          </View>
        </View>

        {/* Visual Trend Chart */}
        <View style={styles.chartBox}>
          <View style={styles.chartAxisY}>
            <Text style={styles.axisLabel}>€ 3.5k</Text>
            <Text style={styles.axisLabel}>€ 3k</Text>
            <Text style={styles.axisLabel}>€ 2.5k</Text>
            <Text style={styles.axisLabel}>€ 0</Text>
          </View>

          <View style={styles.chartGraphArea}>
            <View style={[styles.gridLine, { top: "15%" }]} />
            <View style={[styles.gridLine, { top: "45%" }]} />
            <View style={[styles.gridLine, { top: "75%" }]} />

            {/* Stylized Trend Curve */}
            <View style={styles.trendCurveMock}>
              <View style={styles.trendPeakDot} />
              <View style={styles.trendFillArea} />
            </View>

            <View style={styles.chartAxisX}>
              <Text style={styles.axisLabel}>Mon</Text>
              <Text style={styles.axisLabel}>Tue</Text>
              <Text style={styles.axisLabel}>Wed</Text>
              <Text style={styles.axisLabel}>Thu</Text>
              <Text style={styles.axisLabel}>Fri</Text>
              <Text style={styles.axisLabel}>Sat</Text>
              <Text style={styles.axisLabel}>Sun</Text>
            </View>
          </View>
        </View>
      </View>

      {/* 4. Employee Performance Breakdown Card */}
      <View style={styles.cardContainer}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.cardTitle}>Employee Performance</Text>
            <Text style={styles.cardSubtitle}>Total accounted orders</Text>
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

      {/* 5. Daily Cashier Closures (Chiusure Fiscali) Audit Table */}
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

      {/* Revenue Detail Modal */}
      <CustomModal
        visible={showRevenueDetailModal}
        onClose={() => setShowRevenueDetailModal(false)}
        title="Fiscal Revenue Breakdown"
      >
        <View style={{ gap: 12 }}>
          <View style={styles.modalBannerPurple}>
            <Ionicons name="bar-chart" size={24} color="#635BFF" style={{ marginRight: 8 }} />
            <View>
              <Text style={styles.modalBannerTitle}>€ 2,502.00 Total Gross</Text>
              <Text style={styles.modalBannerSub}>+12.4% vs previous month</Text>
            </View>
          </View>

          <View style={styles.detailBox}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Net Taxable Revenue (Imponibile)</Text>
              <Text style={styles.detailVal}>€ 2,050.82</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>VAT Collected (IVA 22%)</Text>
              <Text style={styles.detailVal}>€ 451.18</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Client Gratuity / Tips</Text>
              <Text style={styles.detailVal}>€ 45.00</Text>
            </View>
            <View style={[styles.detailRow, { borderTopWidth: 1, borderTopColor: "#E5E7EB", paddingTop: 6 }]}>
              <Text style={[styles.detailLabel, { fontWeight: "700", color: "#111827" }]}>Total Invoiced Receipts</Text>
              <Text style={[styles.detailVal, { fontWeight: "800", color: "#635BFF" }]}>€ 2,502.00</Text>
            </View>
          </View>

          <CustomButton
            title="Done"
            onPress={() => setShowRevenueDetailModal(false)}
            variant="primary"
          />
        </View>
      </CustomModal>

      {/* Average Receipt Modal */}
      <CustomModal
        visible={showAverageReceiptModal}
        onClose={() => setShowAverageReceiptModal(false)}
        title="Average Ticket Analysis"
      >
        <View style={{ gap: 12 }}>
          <Text style={{ fontSize: 12, color: "#6B7280" }}>
            Analysis of 9 client transactions recorded across all salon workstations:
          </Text>

          <View style={styles.tierBox}>
            <View style={styles.tierRow}>
              <Text style={styles.tierName}>Standard Styling & Wash</Text>
              <Text style={styles.tierVal}>€ 45.00</Text>
            </View>
            <View style={styles.tierRow}>
              <Text style={styles.tierName}>Coloring & Highlights</Text>
              <Text style={styles.tierVal}>€ 180.00</Text>
            </View>
            <View style={styles.tierRow}>
              <Text style={styles.tierName}>Deluxe Balayage & Treatment</Text>
              <Text style={styles.tierVal}>€ 450.00</Text>
            </View>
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

            <CustomButton
              title="Acknowledge Audit Log"
              onPress={() => setSelectedClosure(null)}
              variant="primary"
            />
          </View>
        </CustomModal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
    paddingBottom: 28,
  },
  headerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 10,
  },
  filtersGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 8,
  },
  filterGroup: {
    width: "48%",
    gap: 3,
  },
  filterLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "#374151",
  },
  filterPill: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },
  filterPillText: {
    fontSize: 11,
    color: "#374151",
    fontWeight: "500",
    flex: 1,
    marginRight: 4,
  },
  kpiGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 10,
  },
  kpiCard: {
    width: "48.5%",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    justifyContent: "space-between",
  },
  kpiTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  kpiIconWrap: {
    width: 24,
    height: 24,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  kpiTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#374151",
    flex: 1,
  },
  kpiValue: {
    fontSize: 18,
    fontWeight: "900",
    color: "#111827",
    marginBottom: 2,
  },
  kpiSub: {
    fontSize: 9,
    color: "#6B7280",
    lineHeight: 12,
  },
  servicesProductsWrap: {
    marginTop: 2,
  },
  spRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 3,
  },
  spLabel: {
    fontSize: 10,
    color: "#4B5563",
    fontWeight: "500",
  },
  spValue: {
    fontSize: 10,
    fontWeight: "700",
    color: "#111827",
  },
  spProgressBarWrap: {
    height: 4,
    backgroundColor: "#E2E8F0",
    borderRadius: 2,
    overflow: "hidden",
  },
  spProgressBarFill: {
    height: "100%",
    borderRadius: 2,
  },
  cardContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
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
  chartBox: {
    flexDirection: "row",
    height: 140,
    paddingTop: 8,
  },
  chartAxisY: {
    justifyContent: "space-between",
    paddingRight: 8,
    paddingBottom: 20,
    alignItems: "flex-end",
  },
  axisLabel: {
    fontSize: 9,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  chartGraphArea: {
    flex: 1,
    position: "relative",
    justifyContent: "space-between",
  },
  gridLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "#F3F4F6",
  },
  trendCurveMock: {
    flex: 1,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  trendPeakDot: {
    position: "absolute",
    top: 20,
    left: "48%",
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 3,
  },
  trendFillArea: {
    position: "absolute",
    left: 10,
    right: 10,
    top: 25,
    bottom: 0,
    borderTopWidth: 2,
    borderColor: "#10B981",
    backgroundColor: "rgba(16, 185, 129, 0.08)",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  chartAxisX: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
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
  closureList: {
    gap: 8,
  },
  closureItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  closureLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  closureDate: {
    fontSize: 12,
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
