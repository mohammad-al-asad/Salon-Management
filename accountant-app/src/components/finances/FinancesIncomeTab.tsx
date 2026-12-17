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
  INCOME_KPIS,
  CASHIER_CLOSURES,
  STAFF_PERFORMANCE,
  CashierClosureItem,
} from "@/data/financesData";
import CustomModal from "@/components/ui/CustomModal";
import CustomButton from "@/components/ui/CustomButton";

export default function FinancesIncomeTab() {
  const [selectedClosure, setSelectedClosure] = useState<CashierClosureItem | null>(null);

  return (
    <View style={styles.container}>
      {/* 4 Income KPIs */}
      <View style={styles.metricsGrid}>
        <View style={[styles.metricCard, { backgroundColor: "#EEECFF" }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconWrap, { backgroundColor: "#635BFF" }]}>
              <Ionicons name="wallet-outline" size={16} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>€{INCOME_KPIS.totalRevenue.toLocaleString()}</Text>
          </View>
          <Text style={styles.metricTitle}>Total Gross Revenue</Text>
          <Text style={styles.metricSub}>All salons aggregate</Text>
        </View>

        <View style={[styles.metricCard, { backgroundColor: "#F0FDFA" }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconWrap, { backgroundColor: "#14B8A6" }]}>
              <Ionicons name="receipt-outline" size={16} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>€{INCOME_KPIS.averageReceipt.toFixed(2)}</Text>
          </View>
          <Text style={styles.metricTitle}>Average Receipt</Text>
          <Text style={styles.metricSub}>Ticket value per client</Text>
        </View>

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
          <Text style={styles.metricSub}>vs €{INCOME_KPIS.productsRevenue.toLocaleString()} products</Text>
        </View>
      </View>

      {/* Cashier Closures Card */}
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
                      Tax: €{item.taxClosure.toLocaleString()} • POS: €{item.platformReceipts.toLocaleString()}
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
          {STAFF_PERFORMANCE.map((staff, index) => {
            const maxRev = STAFF_PERFORMANCE[0].revenue;
            const percent = (staff.revenue / maxRev) * 100;

            return (
              <View key={index} style={styles.staffRow}>
                <View style={styles.staffAvatar}>
                  <Text style={{ fontSize: 18 }}>{staff.avatarEmoji}</Text>
                </View>

                <View style={styles.staffMiddle}>
                  <View style={styles.staffHeaderRow}>
                    <Text style={styles.staffName}>{staff.name}</Text>
                    <Text style={styles.staffRevenue}>€{staff.revenue.toLocaleString()}</Text>
                  </View>
                  <View style={styles.staffTrack}>
                    <View
                      style={[
                        styles.staffFill,
                        { width: `${percent}%`, backgroundColor: index === 0 ? "#635BFF" : "#14B8A6" },
                      ]}
                    />
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      {/* Cashier Closure Modal */}
      {selectedClosure && (
        <CustomModal
          visible={!!selectedClosure}
          onClose={() => setSelectedClosure(null)}
          title="Daily Cashier Audit Closure"
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <View style={styles.modalBanner}>
              <Ionicons
                name={selectedClosure.status === "Regular" ? "checkmark-circle" : "alert-circle"}
                size={30}
                color={selectedClosure.status === "Regular" ? "#10B981" : "#EF4444"}
                style={{ marginRight: 10 }}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.modalDateTitle}>{selectedClosure.date}</Text>
                <Text style={styles.modalSub}>Registratore Telematico XML Transmission</Text>
              </View>
            </View>

            <View style={styles.modalInfoBox}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>RT Fiscal Total:</Text>
                <Text style={styles.modalVal}>€{selectedClosure.taxClosure.toFixed(2)}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Platform POS Total:</Text>
                <Text style={styles.modalVal}>€{selectedClosure.platformReceipts.toFixed(2)}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Cash/POS Discrepancy:</Text>
                <Text
                  style={[
                    styles.modalVal,
                    {
                      color: selectedClosure.difference === 0 ? "#10B981" : "#EF4444",
                      fontWeight: "700",
                    },
                  ]}
                >
                  €{selectedClosure.difference.toFixed(2)}
                </Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Audit Verification:</Text>
                <Text style={[styles.modalVal, { fontWeight: "700" }]}>{selectedClosure.status}</Text>
              </View>
            </View>

            <CustomButton
              title="Close Audit Record"
              onPress={() => setSelectedClosure(null)}
              variant="primary"
              style={{ marginTop: 8 }}
            />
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
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  iconWrap: {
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
  closureList: {
    gap: 10,
  },
  closureItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  closureLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 10,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  closureDate: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  closureDetails: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  closureRight: {
    alignItems: "flex-end",
  },
  closureBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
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
    textTransform: "uppercase",
  },
  textRegular: {
    color: "#16A34A",
  },
  textIrregular: {
    color: "#DC2626",
  },
  diffText: {
    fontSize: 10,
    color: "#DC2626",
    fontWeight: "600",
    marginTop: 2,
  },
  staffList: {
    gap: 12,
  },
  staffRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  staffAvatar: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  staffMiddle: {
    flex: 1,
  },
  staffHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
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
  staffTrack: {
    height: 6,
    backgroundColor: "#F3F4F6",
    borderRadius: 3,
    overflow: "hidden",
  },
  staffFill: {
    height: "100%",
    borderRadius: 3,
  },
  modalBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  modalDateTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  modalSub: {
    fontSize: 11,
    color: "#6B7280",
  },
  modalInfoBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  modalInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  modalVal: {
    fontSize: 12,
    color: "#111827",
  },
});
