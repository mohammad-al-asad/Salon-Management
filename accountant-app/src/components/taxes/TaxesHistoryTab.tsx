import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Share,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  TaxHistoryItem,
  INITIAL_TAX_HISTORY,
} from "@/data/taxesData";
import CustomModal from "@/components/ui/CustomModal";
import CustomButton from "@/components/ui/CustomButton";

export default function TaxesHistoryTab() {
  const [history, setHistory] = useState<TaxHistoryItem[]>(INITIAL_TAX_HISTORY);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedRecord, setSelectedRecord] = useState<TaxHistoryItem | null>(null);

  const statusOptions = ["All", "Approved", "Declined", "Cancelled"];

  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.salon.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.taxType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.period.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDownloadReceipt = (item: TaxHistoryItem) => {
    Alert.alert("Receipt Downloaded", `Official F24 electronic filing receipt for ${item.salon} (${item.taxType}) has been saved.`);
  };

  const handleShareRecord = async (item: TaxHistoryItem) => {
    try {
      await Share.share({
        message: `Tax Receipt (${item.taxType})\nSalon: ${item.salon}\nAmount: ${item.amount}\nPaid Date: ${item.paidDate}\nStatus: ${item.status}`,
        title: `Receipt - ${item.taxType}`,
      });
    } catch (e: any) {
      Alert.alert("Share", e.message);
    }
  };

  const getStatusBadge = (status: TaxHistoryItem["status"]) => {
    switch (status) {
      case "Approved":
        return { bg: "#DCFCE7", text: "#16A34A" };
      case "Declined":
        return { bg: "#FEE2E2", text: "#DC2626" };
      case "Cancelled":
        return { bg: "#F3F4F6", text: "#6B7280" };
    }
  };

  return (
    <View style={styles.container}>
      {/* Search Input Bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color="#9CA3AF" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search tax history, salon, or year..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery ? (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <Ionicons name="close-circle" size={16} color="#9CA3AF" />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Status Filter Chips */}
      <View style={styles.statusChipsRow}>
        {statusOptions.map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.statusChip, statusFilter === s && styles.statusChipActive]}
            onPress={() => setStatusFilter(s)}
            activeOpacity={0.8}
          >
            <Text style={[styles.statusChipText, statusFilter === s && styles.statusChipTextActive]}>
              {s}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* History List */}
      <View style={styles.historyList}>
        {filteredHistory.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="receipt-outline" size={44} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No tax history found</Text>
            <Text style={styles.emptySub}>No resolved filings match your filter criteria.</Text>
          </View>
        ) : (
          filteredHistory.map((item) => {
            const statusSty = getStatusBadge(item.status);

            return (
              <View key={item.id} style={styles.historyCard}>
                <View style={styles.cardHeader}>
                  <View style={styles.headerLeft}>
                    <View style={styles.taxIconBox}>
                      <Ionicons name="receipt" size={20} color="#635BFF" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.salonTitle} numberOfLines={1}>
                        {item.salon}
                      </Text>
                      <Text style={styles.taxTypePeriod}>
                        {item.taxType} • {item.period}
                      </Text>
                    </View>
                  </View>

                  <View style={[styles.statusBadge, { backgroundColor: statusSty.bg }]}>
                    <Text style={[styles.statusBadgeText, { color: statusSty.text }]}>
                      {item.status}
                    </Text>
                  </View>
                </View>

                {/* Amount & Date Processed Row */}
                <View style={styles.metaRow}>
                  <View>
                    <Text style={styles.metaLabel}>Paid / Processed Date</Text>
                    <Text style={styles.dateVal}>{item.paidDate}</Text>
                  </View>
                  <View style={{ alignItems: "flex-end" }}>
                    <Text style={styles.metaLabel}>Settled Amount</Text>
                    <Text style={styles.amountVal}>{item.amount}</Text>
                  </View>
                </View>

                {/* Card Actions Footer */}
                <View style={styles.cardFooter}>
                  <TouchableOpacity
                    style={styles.viewDetailsBtn}
                    onPress={() => setSelectedRecord(item)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="eye-outline" size={15} color="#635BFF" style={{ marginRight: 4 }} />
                    <Text style={styles.viewDetailsText}>View Receipt</Text>
                  </TouchableOpacity>

                  <View style={styles.footerRightBtns}>
                    <TouchableOpacity
                      style={styles.footerIconBtn}
                      onPress={() => handleShareRecord(item)}
                      activeOpacity={0.7}
                    >
                      <Ionicons name="share-social-outline" size={16} color="#6B7280" />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.footerIconBtn}
                      onPress={() => handleDownloadReceipt(item)}
                      activeOpacity={0.7}
                    >
                      <Ionicons name="download-outline" size={16} color="#10B981" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })
        )}
      </View>

      {/* Details / Receipt Modal */}
      {selectedRecord && (
        <CustomModal
          visible={!!selectedRecord}
          onClose={() => setSelectedRecord(null)}
          title="Tax Receipt & Audit Record"
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <View style={styles.modalBanner}>
              <Ionicons name="checkmark-circle" size={32} color="#10B981" style={{ marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.modalSalonName}>{selectedRecord.salon}</Text>
                <Text style={styles.modalSub}>{selectedRecord.taxType} Declaration</Text>
              </View>
            </View>

            <View style={styles.modalInfoBox}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Tax Period:</Text>
                <Text style={styles.modalInfoVal}>{selectedRecord.period}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Amount Paid:</Text>
                <Text style={[styles.modalInfoVal, { color: "#10B981", fontWeight: "800" }]}>
                  {selectedRecord.amount}
                </Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Payment Date:</Text>
                <Text style={styles.modalInfoVal}>{selectedRecord.paidDate}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Filing Status:</Text>
                <Text style={[styles.modalInfoVal, { color: "#10B981", fontWeight: "700" }]}>
                  {selectedRecord.status}
                </Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Agency Protocol:</Text>
                <Text style={styles.modalInfoVal}>
                  IT-F24-2025-{selectedRecord.id.padStart(6, "0")}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
              <CustomButton
                title="Close"
                onPress={() => setSelectedRecord(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Download Receipt"
                onPress={() => {
                  handleDownloadReceipt(selectedRecord);
                  setSelectedRecord(null);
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
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 42,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: "#111827",
  },
  statusChipsRow: {
    flexDirection: "row",
    gap: 8,
  },
  statusChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  statusChipActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  statusChipText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  statusChipTextActive: {
    color: "#FFFFFF",
  },
  historyList: {
    gap: 12,
  },
  historyCard: {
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
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  taxIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  salonTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  taxTypePeriod: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  metaLabel: {
    fontSize: 10,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  dateVal: {
    fontSize: 12,
    fontWeight: "600",
    color: "#374151",
    marginTop: 2,
  },
  amountVal: {
    fontSize: 14,
    fontWeight: "800",
    color: "#10B981",
    marginTop: 2,
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 10,
  },
  viewDetailsBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  viewDetailsText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  footerRightBtns: {
    flexDirection: "row",
    gap: 8,
  },
  footerIconBtn: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#374151",
    marginTop: 8,
  },
  emptySub: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 2,
  },
  modalBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DCFCE7",
    borderRadius: 12,
    padding: 12,
  },
  modalSalonName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  modalSub: {
    fontSize: 11,
    color: "#16A34A",
    fontWeight: "600",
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
  modalInfoLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  modalInfoVal: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
  },
});
