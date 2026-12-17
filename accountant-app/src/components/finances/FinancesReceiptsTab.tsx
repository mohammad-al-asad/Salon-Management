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
  ElectronicReceiptItem,
  INITIAL_RECEIPTS_DATA,
} from "@/data/financesData";
import CustomModal from "@/components/ui/CustomModal";
import CustomButton from "@/components/ui/CustomButton";

export default function FinancesReceiptsTab() {
  const [statusFilter, setStatusFilter] = useState<"All" | "Issued" | "Draft" | "Canceled">("All");
  const [receipts, setReceipts] = useState<ElectronicReceiptItem[]>(INITIAL_RECEIPTS_DATA);
  const [selectedReceipt, setSelectedReceipt] = useState<ElectronicReceiptItem | null>(null);

  const filteredReceipts = receipts.filter((r) => {
    if (statusFilter === "All") return true;
    return r.status === statusFilter;
  });

  const getStatusStyle = (status: ElectronicReceiptItem["status"]) => {
    switch (status) {
      case "Issued":
        return { bg: "#DCFCE7", text: "#16A34A" };
      case "Draft":
        return { bg: "#FEF3C7", text: "#D97706" };
      case "Canceled":
        return { bg: "#FEE2E2", text: "#DC2626" };
    }
  };

  return (
    <View style={styles.container}>
      {/* 3 Metric Cards matching web */}
      <View style={styles.metricsRow}>
        <View style={[styles.metricCard, { backgroundColor: "#EEECFF" }]}>
          <View style={styles.metricHeader}>
            <View style={[styles.iconWrap, { backgroundColor: "#635BFF" }]}>
              <Ionicons name="document-text" size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>€947</Text>
          </View>
          <Text style={styles.metricTitle}>Total Issued</Text>
          <Text style={styles.metricSub}>Gross fiscal value</Text>
        </View>

        <View style={[styles.metricCard, { backgroundColor: "#F0FDFA" }]}>
          <View style={styles.metricHeader}>
            <View style={[styles.iconWrap, { backgroundColor: "#14B8A6" }]}>
              <Ionicons name="calculator" size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>€118.38</Text>
          </View>
          <Text style={styles.metricTitle}>Media Receipt</Text>
          <Text style={styles.metricSub}>Average ticket</Text>
        </View>

        <View style={[styles.metricCard, { backgroundColor: "#FFFBEB" }]}>
          <View style={styles.metricHeader}>
            <View style={[styles.iconWrap, { backgroundColor: "#F59E0B" }]}>
              <Ionicons name="documents-outline" size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>9</Text>
          </View>
          <Text style={styles.metricTitle}>Issued Count</Text>
          <Text style={styles.metricSub}>Transmitted to SDI</Text>
        </View>
      </View>

      {/* Filter Chips */}
      <View style={styles.filterRow}>
        {(["All", "Issued", "Draft", "Canceled"] as const).map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterChip,
              statusFilter === filter && styles.filterChipActive,
            ]}
            onPress={() => setStatusFilter(filter)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.filterChipText,
                statusFilter === filter && styles.filterChipTextActive,
              ]}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Receipts List */}
      <View style={styles.receiptsList}>
        {filteredReceipts.map((item) => {
          const sSty = getStatusStyle(item.status);

          return (
            <TouchableOpacity
              key={item.id}
              style={styles.receiptCard}
              onPress={() => setSelectedReceipt(item)}
              activeOpacity={0.8}
            >
              <View style={styles.cardTopRow}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={styles.receiptNum}>{item.receiptNumber}</Text>
                  <Text style={styles.clientName}>{item.clientName}</Text>
                  <Text style={styles.salonText}>{item.salon} • {item.date}</Text>
                </View>

                <View style={styles.amountCol}>
                  <Text style={styles.amountVal}>€{item.amount.toFixed(2)}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: sSty.bg }]}>
                    <Text style={[styles.statusText, { color: sSty.text }]}>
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

                <View style={styles.sdiTag}>
                  <Ionicons name="checkmark-done" size={12} color="#10B981" style={{ marginRight: 3 }} />
                  <Text style={styles.sdiText}>SDI Verified</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Electronic Invoice Breakdown Modal */}
      {selectedReceipt && (
        <CustomModal
          visible={!!selectedReceipt}
          onClose={() => setSelectedReceipt(null)}
          title="Fattura Elettronica / Receipt"
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <View style={styles.modalBanner}>
              <Ionicons name="document-text" size={26} color="#635BFF" style={{ marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.modalReceiptNum}>{selectedReceipt.receiptNumber}</Text>
                <Text style={styles.modalDate}>{selectedReceipt.date}</Text>
              </View>
            </View>

            <View style={styles.modalInfoBox}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Client Recipient:</Text>
                <Text style={styles.modalVal}>{selectedReceipt.clientName}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Branch Location:</Text>
                <Text style={styles.modalVal}>{selectedReceipt.salon}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Payment Method:</Text>
                <Text style={styles.modalVal}>{selectedReceipt.method}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Net Taxable (Imponibile):</Text>
                <Text style={styles.modalVal}>€{selectedReceipt.netAmount.toFixed(2)}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>VAT / IVA (22%):</Text>
                <Text style={styles.modalVal}>€{selectedReceipt.vatAmount.toFixed(2)}</Text>
              </View>
              <View style={[styles.modalInfoRow, { borderTopWidth: 1, borderTopColor: "#E5E7EB", paddingTop: 6 }]}>
                <Text style={[styles.modalLabel, { fontWeight: "700", color: "#111827" }]}>Document Total:</Text>
                <Text style={[styles.modalVal, { fontWeight: "800", color: "#635BFF", fontSize: 14 }]}>
                  €{selectedReceipt.amount.toFixed(2)}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 6 }}>
              <CustomButton
                title="Close"
                onPress={() => setSelectedReceipt(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Download PDF"
                onPress={() => {
                  Alert.alert("Invoice Download", `Downloading ${selectedReceipt.receiptNumber}.pdf...`);
                  setSelectedReceipt(null);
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
    width: 24,
    height: 24,
    borderRadius: 6,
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
  filterRow: {
    flexDirection: "row",
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  filterChipActive: {
    backgroundColor: "#EEECFF",
    borderColor: "#635BFF",
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  filterChipTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  receiptsList: {
    gap: 10,
  },
  receiptCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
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
  receiptNum: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
    marginBottom: 2,
  },
  clientName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  salonText: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 2,
  },
  amountCol: {
    alignItems: "flex-end",
  },
  amountVal: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 9,
    fontWeight: "700",
    textTransform: "uppercase",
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
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "600",
  },
  sdiTag: {
    flexDirection: "row",
    alignItems: "center",
  },
  sdiText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#10B981",
  },
  modalBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    borderRadius: 12,
    padding: 12,
  },
  modalReceiptNum: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  modalDate: {
    fontSize: 11,
    color: "#635BFF",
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
    fontWeight: "600",
    color: "#111827",
  },
});
