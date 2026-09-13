import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import CustomButton from "@/components/ui/CustomButton";
import CustomModal from "@/components/ui/CustomModal";

export default function ViewSaleScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const saleId = id || "1";

  const [isReceiptPrinted, setIsReceiptPrinted] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [refundReason, setRefundReason] = useState("Accidental Charge");
  const [refundAmount, setRefundAmount] = useState("10.00");
  const [refundHistory, setRefundHistory] = useState([
    {
      id: "ref_1",
      title: "Refund #1",
      date: "Today, 14:34",
      amount: "€10.00",
      reason: "Accidental Charge",
      method: "Cash",
      by: "Maria Rodriguez",
    },
  ]);

  const handleProcessRefund = () => {
    setShowRefundModal(false);
    const newRef = {
      id: `ref_${Date.now()}`,
      title: `Refund #${refundHistory.length + 1}`,
      date: "Just now",
      amount: `€${parseFloat(refundAmount || "0").toFixed(2)}`,
      reason: refundReason,
      method: "Cash",
      by: "Current Accountant",
    };
    setRefundHistory([newRef, ...refundHistory]);
    Alert.alert("Refund Processed", `Refund of €${refundAmount} has been registered successfully.`);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* Top Header Bar matching web */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color="#111827" />
          <Text style={styles.headerTitle}>View Sale #{saleId.padStart(3, "0")}</Text>
        </TouchableOpacity>

        <View style={styles.breadcrumbBadge}>
          <Ionicons name="wallet-outline" size={13} color="#635BFF" />
          <Text style={styles.breadcrumbText}>Payments</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Basic Details Card matching SaleBasicDetails.tsx */}
        <View style={styles.card}>
          <Text style={styles.sectionHeader}>Basic Details</Text>

          <View style={styles.gridRow}>
            <View style={styles.gridColFull}>
              <Text style={styles.fieldLabel}>Salon Branch</Text>
              <View style={styles.salonBranchRow}>
                <View style={styles.branchAvatar}>
                  <Ionicons name="storefront" size={20} color="#635BFF" />
                </View>
                <Text style={styles.branchName}>Glamour Beauty Roma</Text>
              </View>
            </View>

            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>Sale ID</Text>
              <Text style={styles.fieldValue}>#{saleId.padStart(3, "0")}</Text>
            </View>

            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>Payment Date</Text>
              <Text style={styles.fieldValue}>5 Aug 2025, 12:30</Text>
            </View>

            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>Payment Method</Text>
              <View style={styles.methodTag}>
                <Text style={styles.methodTagText}>Cash</Text>
              </View>
            </View>

            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>Payment Status</Text>
              <View style={styles.statusTag}>
                <Text style={styles.statusTagText}>Fully Paid</Text>
              </View>
            </View>

            <View style={styles.gridColFull}>
              <Text style={styles.fieldLabel}>Receipt Issue Status</Text>
              <View style={styles.issueTag}>
                <Text style={styles.issueTagText}>Half Printed</Text>
              </View>
            </View>

            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>Client</Text>
              <View style={styles.personRow}>
                <View style={styles.personAvatar}>
                  <Text style={styles.personAvatarText}>MR</Text>
                </View>
                <View>
                  <Text style={styles.personName}>Maria Rodriguez</Text>
                  <Text style={styles.personEmail}>maria@salon.com</Text>
                </View>
              </View>
            </View>

            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>Receipt Issued By</Text>
              <View style={styles.personRow}>
                <View style={[styles.personAvatar, { backgroundColor: "#ECFDF5" }]}>
                  <Text style={[styles.personAvatarText, { color: "#10B981" }]}>SO</Text>
                </View>
                <View>
                  <Text style={styles.personName}>Sofia Rossi</Text>
                  <Text style={styles.personEmail}>Senior Stylist</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Activity Timeline matching SaleActivityTimeline.tsx */}
        <View style={styles.card}>
          <Text style={styles.sectionHeader}>Activity Timeline</Text>
          <View style={styles.timelineList}>
            {refundHistory.map((item, idx) => (
              <View key={item.id} style={styles.timelineItem}>
                <View style={styles.timelineDotWrap}>
                  <View style={[styles.timelineDot, { borderColor: "#EF4444" }]} />
                  <View style={styles.timelineLine} />
                </View>
                <View style={styles.timelineContent}>
                  <Text style={styles.timelineTime}>{item.date}</Text>
                  <Text style={styles.timelineTitle}>{item.amount} refunded by cash</Text>
                  <Text style={styles.timelineSub}>Completed by {item.by} • Reason: {item.reason}</Text>
                </View>
              </View>
            ))}

            <View style={styles.timelineItem}>
              <View style={styles.timelineDotWrap}>
                <View style={[styles.timelineDot, { borderColor: "#635BFF" }]} />
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTime}>Today, 12:30</Text>
                <Text style={styles.timelineTitle}>Sale #{saleId.padStart(3, "0")} Created & Authorized</Text>
                <Text style={styles.timelineSub}>Fiscal register receipt queued by Sofia Rossi</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Itemized Services & Order Summary matching SaleDetails.tsx */}
        <View style={styles.card}>
          <View style={styles.cardHeaderWithAction}>
            <View>
              <Text style={styles.sectionHeader}>Itemized Services</Text>
              <Text style={styles.sectionSub}>Taxable service line details</Text>
            </View>
            <TouchableOpacity
              style={styles.openReceiptLink}
              onPress={() => router.push("/(drawer)/(tabs)/finances/view-receipt" as any)}
              activeOpacity={0.7}
            >
              <Ionicons name="eye-outline" size={14} color="#635BFF" />
              <Text style={styles.openReceiptText}>Fiscal Receipt</Text>
            </TouchableOpacity>
          </View>

          {/* Table */}
          <View style={styles.serviceTable}>
            <View style={styles.tableHeaderRow}>
              <Text style={[styles.thCell, { flex: 2 }]}>Service</Text>
              <Text style={[styles.thCell, { flex: 1.5 }]}>Stylist</Text>
              <Text style={[styles.thCell, { flex: 1 }]}>Duration</Text>
              <Text style={[styles.thCell, { flex: 1, textAlign: "right" }]}>Price</Text>
            </View>

            <View style={styles.tableBodyRow}>
              <View style={{ flex: 2 }}>
                <Text style={styles.serviceName}>Haircut & Blowdry</Text>
                <Text style={styles.serviceVat}>IVA 22% included</Text>
              </View>
              <Text style={[styles.tdCell, { flex: 1.5 }]}>Sofia Rossi</Text>
              <Text style={[styles.tdCell, { flex: 1 }]}>45 min</Text>
              <Text style={[styles.tdCell, { flex: 1, textAlign: "right", fontWeight: "700" }]}>
                €120.00
              </Text>
            </View>

            <View style={styles.tableBodyRow}>
              <View style={{ flex: 2 }}>
                <Text style={styles.serviceName}>Balayage Deluxe</Text>
                <Text style={styles.serviceVat}>IVA 22% included</Text>
              </View>
              <Text style={[styles.tdCell, { flex: 1.5 }]}>Sofia Rossi</Text>
              <Text style={[styles.tdCell, { flex: 1 }]}>60 min</Text>
              <Text style={[styles.tdCell, { flex: 1, textAlign: "right", fontWeight: "700" }]}>
                €50.00
              </Text>
            </View>
          </View>

          {/* Order Summary Box */}
          <View style={styles.summaryBox}>
            <Text style={styles.summaryBoxTitle}>Order Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryVal}>€170.00</Text>
            </View>
            <View style={[styles.summaryRow, styles.summaryBorderTop]}>
              <Text style={[styles.summaryLabel, { fontWeight: "700", color: "#111827" }]}>Total Due</Text>
              <Text style={[styles.summaryVal, { fontWeight: "800", color: "#111827" }]}>€170.00</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Paid with Cash</Text>
              <Text style={styles.summaryVal}>€10.00</Text>
            </View>
            <View style={[styles.summaryRow, styles.summaryBorderTop]}>
              <Text style={[styles.summaryLabel, { fontWeight: "700", color: "#635BFF" }]}>Remaining Balance</Text>
              <Text style={[styles.summaryVal, { fontWeight: "800", color: "#635BFF" }]}>€160.00</Text>
            </View>
          </View>

          {/* Fiscal Slip Print Controls */}
          <View style={styles.receiptActionBox}>
            <View style={styles.receiptActionLeft}>
              <Ionicons name="receipt-outline" size={20} color="#635BFF" />
              <View>
                <Text style={styles.receiptActionTitle}>Fiscal Slip / Cashier</Text>
                <Text style={styles.receiptActionSub}>
                  {isReceiptPrinted ? "Printed to fiscal RT" : "Pending print transmission"}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.printBtn,
                isReceiptPrinted && { backgroundColor: "#DCFCE7" },
              ]}
              onPress={() => {
                setIsReceiptPrinted(true);
                Alert.alert("RT Printer", "Fiscal receipt transmitted to Telematico RT printer.");
              }}
              activeOpacity={0.7}
            >
              <Ionicons
                name={isReceiptPrinted ? "checkmark-circle" : "print-outline"}
                size={14}
                color={isReceiptPrinted ? "#16A34A" : "#635BFF"}
              />
              <Text
                style={[
                  styles.printBtnText,
                  isReceiptPrinted && { color: "#16A34A" },
                ]}
              >
                {isReceiptPrinted ? "Printed" : "Print RT"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Refund Details Section matching SaleRefundDetails.tsx */}
        <View style={styles.card}>
          <View style={styles.cardHeaderWithAction}>
            <View>
              <Text style={styles.sectionHeader}>Refund History</Text>
              <Text style={styles.sectionSub}>Credit notes and reversals</Text>
            </View>
            <TouchableOpacity
              style={styles.issueRefundBtn}
              onPress={() => setShowRefundModal(true)}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-undo" size={13} color="#FFFFFF" />
              <Text style={styles.issueRefundBtnText}>Issue Refund</Text>
            </TouchableOpacity>
          </View>

          {refundHistory.map((ref) => (
            <View key={ref.id} style={styles.refundItemBox}>
              <View style={styles.refundHeader}>
                <Text style={styles.refundTitle}>{ref.title}</Text>
                <Text style={styles.refundAmount}>- {ref.amount}</Text>
              </View>
              <Text style={styles.refundSub}>Reason: {ref.reason} • Method: {ref.method} • {ref.date}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Refund Modal */}
      <CustomModal
        visible={showRefundModal}
        onClose={() => setShowRefundModal(false)}
        title="Issue Refund / Storno"
      >
        <View style={{ gap: 14 }}>
          <Text style={{ fontSize: 13, color: "#4B5563" }}>
            Record an official refund for Sale #{saleId}. An electronic credit note (Nota di Credito) will be registered.
          </Text>

          <View style={styles.modalField}>
            <Text style={styles.modalLabel}>Refund Reason</Text>
            <TouchableOpacity
              style={styles.reasonOption}
              onPress={() => setRefundReason("Accidental Charge")}
            >
              <Ionicons
                name={refundReason === "Accidental Charge" ? "radio-button-on" : "radio-button-off"}
                size={16}
                color="#635BFF"
              />
              <Text style={styles.reasonOptionText}>Accidental Charge / Doppio Pagamento</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.reasonOption}
              onPress={() => setRefundReason("Client Dissatisfaction")}
            >
              <Ionicons
                name={refundReason === "Client Dissatisfaction" ? "radio-button-on" : "radio-button-off"}
                size={16}
                color="#635BFF"
              />
              <Text style={styles.reasonOptionText}>Client Dissatisfaction</Text>
            </TouchableOpacity>
          </View>

          <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
            <CustomButton
              title="Cancel"
              onPress={() => setShowRefundModal(false)}
              variant="outline"
              style={{ flex: 1 }}
            />
            <CustomButton
              title="Confirm Refund"
              onPress={handleProcessRefund}
              variant="primary"
              style={{ flex: 1, backgroundColor: "#EF4444" }}
            />
          </View>
        </View>
      </CustomModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
  },
  breadcrumbBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#EEECFF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  breadcrumbText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 16,
    paddingBottom: 40,
  },
  card: {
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
  cardHeaderWithAction: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionHeader: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
  },
  sectionSub: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  gridRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 12,
  },
  gridCol: {
    width: "48%",
  },
  gridColFull: {
    width: "100%",
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#9CA3AF",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  fieldValue: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  salonBranchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  branchAvatar: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
  },
  branchName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  methodTag: {
    alignSelf: "flex-start",
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  methodTagText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#10B981",
  },
  statusTag: {
    alignSelf: "flex-start",
    backgroundColor: "#10B981",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  statusTagText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  issueTag: {
    alignSelf: "flex-start",
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#FCD34D",
  },
  issueTagText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#D97706",
  },
  personRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  personAvatar: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
  },
  personAvatarText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#635BFF",
  },
  personName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  personEmail: {
    fontSize: 10,
    color: "#6B7280",
  },
  timelineList: {
    marginTop: 12,
  },
  timelineItem: {
    flexDirection: "row",
  },
  timelineDotWrap: {
    width: 24,
    alignItems: "center",
  },
  timelineDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 3,
    backgroundColor: "#FFFFFF",
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 4,
  },
  timelineContent: {
    flex: 1,
    paddingLeft: 10,
    paddingBottom: 18,
  },
  timelineTime: {
    fontSize: 10,
    fontWeight: "700",
    color: "#9CA3AF",
    textTransform: "uppercase",
  },
  timelineTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
    marginTop: 2,
  },
  timelineSub: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  openReceiptLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#EEECFF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  openReceiptText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  serviceTable: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 14,
  },
  tableHeaderRow: {
    flexDirection: "row",
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  thCell: {
    fontSize: 10,
    fontWeight: "700",
    color: "#6B7280",
    textTransform: "uppercase",
  },
  tableBodyRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  tdCell: {
    fontSize: 12,
    color: "#374151",
  },
  serviceName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  serviceVat: {
    fontSize: 10,
    color: "#9CA3AF",
  },
  summaryBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: "#F3F4F6",
    marginBottom: 14,
  },
  summaryBoxTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 2,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  summaryVal: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
  },
  summaryBorderTop: {
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingTop: 6,
  },
  receiptActionBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  receiptActionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  receiptActionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  receiptActionSub: {
    fontSize: 10,
    color: "#6B7280",
  },
  printBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#EEECFF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  printBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  issueRefundBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#EF4444",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },
  issueRefundBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  refundItemBox: {
    backgroundColor: "#FEF2F2",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#FEE2E2",
    marginTop: 8,
  },
  refundHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  refundTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#B91C1C",
  },
  refundAmount: {
    fontSize: 13,
    fontWeight: "800",
    color: "#B91C1C",
  },
  refundSub: {
    fontSize: 10,
    color: "#7F1D1D",
  },
  modalField: {
    gap: 6,
  },
  modalLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 4,
  },
  reasonOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 6,
  },
  reasonOptionText: {
    fontSize: 13,
    color: "#1F2937",
  },
});
