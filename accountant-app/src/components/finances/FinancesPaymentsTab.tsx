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
import { useRouter } from "expo-router";
import {
  PaymentSaleItem,
  INITIAL_PAYMENTS_DATA,
} from "@/data/financesData";
import CustomModal from "@/components/ui/CustomModal";
import CustomButton from "@/components/ui/CustomButton";

const PAYMENT_METHODS = ["All", "Cash", "Card Terminal", "Gift Card", "Online Payment"];

export default function FinancesPaymentsTab() {
  const router = useRouter();
  const [selectedMethod, setSelectedMethod] = useState("All");
  const [payments, setPayments] = useState<PaymentSaleItem[]>(INITIAL_PAYMENTS_DATA);
  const [selectedPayment, setSelectedPayment] = useState<PaymentSaleItem | null>(null);

  const filteredPayments = payments.filter((item) => {
    return selectedMethod === "All" || item.method === selectedMethod;
  });

  const getStatusStyle = (status: PaymentSaleItem["status"]) => {
    switch (status) {
      case "Fully Paid":
        return { bg: "#DCFCE7", text: "#16A34A" };
      case "Half Paid":
        return { bg: "#FEF3C7", text: "#D97706" };
      case "Not Paid":
        return { bg: "#FEE2E2", text: "#DC2626" };
    }
  };

  const getReceiptIssueStyle = (issue: PaymentSaleItem["receiptIssue"]) => {
    switch (issue) {
      case "Completed":
        return { bg: "#EEECFF", text: "#635BFF" };
      case "Half Printed":
        return { bg: "#FEF3C7", text: "#D97706" };
      case "Not Issued":
        return { bg: "#F3F4F6", text: "#6B7280" };
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Action Buttons matching web payments sub-navigation */}
      <View style={styles.topActionsRow}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => router.push("/(drawer)/(tabs)/finances/import-payments" as any)}
          activeOpacity={0.7}
        >
          <Ionicons name="cloud-upload-outline" size={16} color="#635BFF" />
          <Text style={styles.actionBtnText}>Import Payments</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => router.push("/(drawer)/(tabs)/finances/automations" as any)}
          activeOpacity={0.7}
        >
          <Ionicons name="flash-outline" size={16} color="#635BFF" />
          <Text style={styles.actionBtnText}>Automations</Text>
        </TouchableOpacity>
      </View>

      {/* 3 Metric Cards matching web */}
      <View style={styles.metricsRow}>
        <View style={[styles.metricCard, { backgroundColor: "#EEECFF" }]}>
          <View style={styles.metricHeader}>
            <View style={[styles.iconWrap, { backgroundColor: "#635BFF" }]}>
              <Ionicons name="pulse" size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>€643</Text>
          </View>
          <Text style={styles.metricTitle}>Total Sales</Text>
          <Text style={styles.metricSub}>5 payments</Text>
        </View>

        <View style={[styles.metricCard, { backgroundColor: "#DCFCE7" }]}>
          <View style={styles.metricHeader}>
            <View style={[styles.iconWrap, { backgroundColor: "#10B981" }]}>
              <Ionicons name="document-text" size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>€428</Text>
          </View>
          <Text style={styles.metricTitle}>Paid w/ Receipt</Text>
          <Text style={styles.metricSub}>Compliant</Text>
        </View>

        <View style={[styles.metricCard, { backgroundColor: "#FEF3C7" }]}>
          <View style={styles.metricHeader}>
            <View style={[styles.iconWrap, { backgroundColor: "#F59E0B" }]}>
              <Ionicons name="alert-circle" size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>€565</Text>
          </View>
          <Text style={styles.metricTitle}>Unpaid / Credit</Text>
          <Text style={styles.metricSub}>Action needed</Text>
        </View>
      </View>

      {/* Filter Bar */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterBarContent}
      >
        {PAYMENT_METHODS.map((m) => (
          <TouchableOpacity
            key={m}
            style={[
              styles.filterPill,
              selectedMethod === m && styles.filterPillActive,
            ]}
            onPress={() => setSelectedMethod(m)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.filterPillText,
                selectedMethod === m && styles.filterPillTextActive,
              ]}
            >
              {m}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Payments List */}
      <View style={styles.paymentsList}>
        {filteredPayments.map((item) => {
          const statusSty = getStatusStyle(item.status);
          const issueSty = getReceiptIssueStyle(item.receiptIssue);

          return (
            <TouchableOpacity
              key={item.id}
              style={styles.paymentCard}
              onPress={() => setSelectedPayment(item)}
              activeOpacity={0.8}
            >
              <View style={styles.cardTopRow}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={styles.clientName}>{item.clientName}</Text>
                  <Text style={styles.serviceText}>{item.service}</Text>
                  <Text style={styles.metaSub}>
                    Stylist: {item.teamMember} • {item.paymentDate}
                  </Text>
                </View>

                <View style={styles.amountCol}>
                  <Text style={styles.amountVal}>€{item.amount.toFixed(2)}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: statusSty.bg }]}>
                    <Text style={[styles.statusText, { color: statusSty.text }]}>
                      {item.status}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.cardBottomRow}>
                <View style={styles.methodTag}>
                  <Ionicons name="card-outline" size={11} color="#6B7280" style={{ marginRight: 4 }} />
                  <Text style={styles.methodText}>{item.method}</Text>
                </View>

                <View style={[styles.issueBadge, { backgroundColor: issueSty.bg }]}>
                  <Ionicons name="receipt-outline" size={10} color={issueSty.text} style={{ marginRight: 3 }} />
                  <Text style={[styles.issueText, { color: issueSty.text }]}>
                    Receipt: {item.receiptIssue}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Payment Details Modal */}
      {selectedPayment && (
        <CustomModal
          visible={!!selectedPayment}
          onClose={() => setSelectedPayment(null)}
          title="Sale & Payment Record"
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <View style={styles.modalBanner}>
              <Ionicons name="receipt" size={28} color="#635BFF" style={{ marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.modalClient}>{selectedPayment.clientName}</Text>
                <Text style={styles.modalEmail}>{selectedPayment.clientEmail}</Text>
              </View>
            </View>

            <View style={styles.modalInfoBox}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Service Rendered:</Text>
                <Text style={styles.modalVal}>{selectedPayment.service}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Stylist / Specialist:</Text>
                <Text style={styles.modalVal}>{selectedPayment.teamMember}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Payment Method:</Text>
                <Text style={styles.modalVal}>{selectedPayment.method}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Total Billed:</Text>
                <Text style={[styles.modalVal, { fontWeight: "800", color: "#635BFF" }]}>
                  €{selectedPayment.amount.toFixed(2)}
                </Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Receipt Transmission:</Text>
                <Text style={[styles.modalVal, { fontWeight: "700" }]}>{selectedPayment.receiptIssue}</Text>
              </View>
            </View>

            <View style={{ gap: 8, marginTop: 6 }}>
              <CustomButton
                title="View Full Sale Details & Timeline"
                onPress={() => {
                  const idToPass = selectedPayment.id.replace("#", "");
                  setSelectedPayment(null);
                  router.push(`/(drawer)/(tabs)/finances/sale/${idToPass}` as any);
                }}
                variant="primary"
                icon={<Ionicons name="arrow-forward" size={16} color="#FFFFFF" />}
              />
              <CustomButton
                title="Close"
                onPress={() => setSelectedPayment(null)}
                variant="outline"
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
  topActionsRow: {
    flexDirection: "row",
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#EEECFF",
    paddingVertical: 10,
    borderRadius: 12,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#635BFF",
  },
  metricsRow: {
    flexDirection: "row",
    gap: 8,
  },
  metricCard: {
    flex: 1,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.04)",
  },
  metricHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  iconWrap: {
    width: 26,
    height: 26,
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
  },
  metricSub: {
    fontSize: 9,
    color: "#6B7280",
    marginTop: 1,
  },
  filterBarContent: {
    gap: 6,
  },
  filterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  filterPillActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  filterPillText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#4B5563",
  },
  filterPillTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  paymentsList: {
    gap: 10,
  },
  paymentCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  clientName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  serviceText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#635BFF",
    marginTop: 2,
  },
  metaSub: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  amountCol: {
    alignItems: "flex-end",
  },
  amountVal: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
  },
  statusBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    marginTop: 4,
  },
  statusText: {
    fontSize: 9,
    fontWeight: "700",
  },
  cardBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 8,
  },
  methodTag: {
    flexDirection: "row",
    alignItems: "center",
  },
  methodText: {
    fontSize: 11,
    color: "#6B7280",
    fontWeight: "500",
  },
  issueBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  issueText: {
    fontSize: 10,
    fontWeight: "700",
  },
  modalBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    padding: 12,
    borderRadius: 12,
  },
  modalClient: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  modalEmail: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 1,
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
    alignItems: "center",
  },
  modalLabel: {
    fontSize: 11,
    color: "#6B7280",
  },
  modalVal: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
  },
});
