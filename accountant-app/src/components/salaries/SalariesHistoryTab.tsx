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
  SalaryHistoryItem,
  INITIAL_SALARY_HISTORY,
} from "@/data/salariesData";
import CustomModal from "@/components/ui/CustomModal";
import CustomButton from "@/components/ui/CustomButton";

export default function SalariesHistoryTab() {
  const [history, setHistory] = useState<SalaryHistoryItem[]>(INITIAL_SALARY_HISTORY);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedRecord, setSelectedRecord] = useState<SalaryHistoryItem | null>(null);

  const statusOptions = ["All", "Approved", "Declined", "Cancelled"];

  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.salon.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.period.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.empId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDownloadCedolino = (item: SalaryHistoryItem) => {
    Alert.alert("Cedolino Downloaded", `Official Payslip (Cedolino) for ${item.name} (${item.period}) has been downloaded.`);
  };

  const handleShareRecord = async (item: SalaryHistoryItem) => {
    try {
      await Share.share({
        message: `Salary Slip - ${item.name} (${item.empId})\nSalon: ${item.salon}\nPeriod: ${item.period}\nNet Pay: €${item.net.toLocaleString()}\nStatus: ${item.status}`,
        title: `Payslip - ${item.name}`,
      });
    } catch (e: any) {
      Alert.alert("Share", e.message);
    }
  };

  const getStatusBadge = (status: SalaryHistoryItem["status"]) => {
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
      {/* Search Input */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color="#9CA3AF" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search employee, ID, salon, or month..."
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

      {/* History Cards List */}
      <View style={styles.historyList}>
        {filteredHistory.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="documents-outline" size={44} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No payroll history found</Text>
            <Text style={styles.emptySub}>No resolved salary packets match your filter criteria.</Text>
          </View>
        ) : (
          filteredHistory.map((item) => {
            const statusSty = getStatusBadge(item.status);

            return (
              <View key={item.id} style={styles.historyCard}>
                {/* Header */}
                <View style={styles.cardHeader}>
                  <View style={styles.headerLeft}>
                    <View style={styles.avatarBox}>
                      <Text style={{ fontSize: 20 }}>{item.avatarEmoji}</Text>
                    </View>
                    <View style={{ flex: 1, marginHorizontal: 8 }}>
                      <Text style={styles.staffName} numberOfLines={1}>
                        {item.name}
                      </Text>
                      <Text style={styles.staffMeta} numberOfLines={1}>
                        {item.empId} • {item.salon}
                      </Text>
                    </View>
                  </View>

                  <View style={[styles.statusBadge, { backgroundColor: statusSty.bg }]}>
                    <Text style={[styles.statusBadgeText, { color: statusSty.text }]}>
                      {item.status}
                    </Text>
                  </View>
                </View>

                {/* Financial Figures Row */}
                <View style={styles.figuresRow}>
                  <View>
                    <Text style={styles.figLabel}>Filing Period</Text>
                    <Text style={styles.periodVal}>{item.period}</Text>
                  </View>
                  <View style={{ alignItems: "center" }}>
                    <Text style={styles.figLabel}>Gross Amount</Text>
                    <Text style={styles.grossVal}>€{item.gross.toLocaleString()}</Text>
                  </View>
                  <View style={{ alignItems: "flex-end" }}>
                    <Text style={styles.figLabel}>Net Disbursed</Text>
                    <Text style={styles.netVal}>€{item.net.toLocaleString()}</Text>
                  </View>
                </View>

                {/* Footer with Payment Status */}
                <View style={styles.cardFooter}>
                  {item.paymentStatus ? (
                    <View style={styles.payStatusWrap}>
                      <Ionicons
                        name={
                          item.paymentStatus === "completed"
                            ? "checkmark-circle"
                            : "time-outline"
                        }
                        size={14}
                        color={item.paymentStatus === "completed" ? "#10B981" : "#F59E0B"}
                        style={{ marginRight: 4 }}
                      />
                      <Text
                        style={[
                          styles.payStatusText,
                          {
                            color:
                              item.paymentStatus === "completed"
                                ? "#10B981"
                                : "#D97706",
                          },
                        ]}
                      >
                        {item.paymentStatus === "completed"
                          ? "Bonifico Completed"
                          : "Bank Transfer Pending"}
                      </Text>
                    </View>
                  ) : (
                    <Text style={styles.archivedText}>Archived Record</Text>
                  )}

                  <View style={styles.footerActionBtns}>
                    <TouchableOpacity
                      style={styles.actionIconBtn}
                      onPress={() => setSelectedRecord(item)}
                      activeOpacity={0.7}
                    >
                      <Ionicons name="eye-outline" size={16} color="#635BFF" />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.actionIconBtn}
                      onPress={() => handleShareRecord(item)}
                      activeOpacity={0.7}
                    >
                      <Ionicons name="share-social-outline" size={16} color="#6B7280" />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.actionIconBtn}
                      onPress={() => handleDownloadCedolino(item)}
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

      {/* Details & Cedolino Modal */}
      {selectedRecord && (
        <CustomModal
          visible={!!selectedRecord}
          onClose={() => setSelectedRecord(null)}
          title="Cedolino & Payroll Details"
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <View style={styles.modalBanner}>
              <Text style={{ fontSize: 26, marginRight: 10 }}>{selectedRecord.avatarEmoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.modalStaffName}>{selectedRecord.name}</Text>
                <Text style={styles.modalSub}>{selectedRecord.salon} • {selectedRecord.empId}</Text>
              </View>
            </View>

            <View style={styles.modalInfoBox}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Filing Period:</Text>
                <Text style={styles.modalInfoVal}>{selectedRecord.period}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Gross Remuneration:</Text>
                <Text style={styles.modalInfoVal}>€{selectedRecord.gross.toLocaleString()}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Tax & Social Withholding:</Text>
                <Text style={[styles.modalInfoVal, { color: "#EF4444" }]}>
                  -€{(selectedRecord.gross - selectedRecord.net).toLocaleString()}
                </Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Net Paid Amount:</Text>
                <Text style={[styles.modalInfoVal, { color: "#10B981", fontWeight: "800" }]}>
                  €{selectedRecord.net.toLocaleString()}
                </Text>
              </View>
              {selectedRecord.approvedBy && (
                <View style={styles.modalInfoRow}>
                  <Text style={styles.modalInfoLabel}>Authorized By:</Text>
                  <Text style={styles.modalInfoVal}>{selectedRecord.approvedBy}</Text>
                </View>
              )}
              {selectedRecord.paymentDate && (
                <View style={styles.modalInfoRow}>
                  <Text style={styles.modalInfoLabel}>Disbursement Date:</Text>
                  <Text style={styles.modalInfoVal}>{selectedRecord.paymentDate}</Text>
                </View>
              )}
            </View>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
              <CustomButton
                title="Close"
                onPress={() => setSelectedRecord(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Download Cedolino"
                onPress={() => {
                  handleDownloadCedolino(selectedRecord);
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
    alignItems: "center",
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  avatarBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  staffName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  staffMeta: {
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
  figuresRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  figLabel: {
    fontSize: 10,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  periodVal: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
    marginTop: 2,
  },
  grossVal: {
    fontSize: 13,
    fontWeight: "700",
    color: "#4B5563",
    marginTop: 2,
  },
  netVal: {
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
  payStatusWrap: {
    flexDirection: "row",
    alignItems: "center",
  },
  payStatusText: {
    fontSize: 11,
    fontWeight: "700",
  },
  archivedText: {
    fontSize: 11,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  footerActionBtns: {
    flexDirection: "row",
    gap: 8,
  },
  actionIconBtn: {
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
  modalStaffName: {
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
