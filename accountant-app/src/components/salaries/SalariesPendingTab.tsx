import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  PendingSalaryItem,
  INITIAL_PENDING_SALARIES,
} from "@/data/salariesData";
import CustomModal from "@/components/ui/CustomModal";
import CustomButton from "@/components/ui/CustomButton";

export default function SalariesPendingTab() {
  const [salaries, setSalaries] = useState<PendingSalaryItem[]>(INITIAL_PENDING_SALARIES);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Pending" | "Declined">("All");
  const [salonFilter, setSalonFilter] = useState("All");

  const [selectedItem, setSelectedItem] = useState<PendingSalaryItem | null>(null);
  const [approvingItem, setApprovingItem] = useState<PendingSalaryItem | null>(null);
  const [decliningItem, setDecliningItem] = useState<PendingSalaryItem | null>(null);
  const [declineReason, setDeclineReason] = useState("");

  const salonOptions = [
    "All",
    "Glamour Beauty Roma",
    "Style Studio Milano",
    "Chic Hair & Beauty",
  ];

  const filteredSalaries = salaries.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.salon.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.period.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || s.status === statusFilter;
    const matchesSalon = salonFilter === "All" || s.salon === salonFilter;
    return matchesSearch && matchesStatus && matchesSalon;
  });

  const pendingCount = salaries.filter((s) => s.status === "Pending").length;

  const handleApproveAll = () => {
    setSalaries((prev) =>
      prev.map((s) => (s.status === "Pending" ? { ...s, status: "Pending" } : s)).filter((s) => s.status !== "Pending")
    );
    Alert.alert("Bulk Approved", `All ${pendingCount} pending salary packets have been dispatched.`);
  };

  const handleApproveConfirm = () => {
    if (!approvingItem) return;
    setSalaries((prev) => prev.filter((s) => s.id !== approvingItem.id));
    setApprovingItem(null);
    Alert.alert("Approved", `Salary for ${approvingItem.name} (${approvingItem.salon}) approved.`);
  };

  const handleDeclineConfirm = () => {
    if (!decliningItem) return;
    setSalaries((prev) =>
      prev.map((s) =>
        s.id === decliningItem.id ? { ...s, status: "Declined" as const } : s
      )
    );
    setDecliningItem(null);
    setDeclineReason("");
    Alert.alert("Declined", `Salary for ${decliningItem.name} flagged as Declined.`);
  };

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color="#9CA3AF" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search employee, salon, or period..."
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

      {/* Top Action Bar & Status Filter */}
      <View style={styles.statusChipsRow}>
        <View style={{ flexDirection: "row", gap: 8, flex: 1 }}>
          {(["All", "Pending", "Declined"] as const).map((s) => (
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

        {pendingCount > 0 && (
          <TouchableOpacity
            style={styles.bulkApproveBtn}
            onPress={handleApproveAll}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark-done" size={14} color="#FFFFFF" style={{ marginRight: 4 }} />
            <Text style={styles.bulkApproveText}>Approve All ({pendingCount})</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Salon Filter Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.salonPillsContent}
      >
        {salonOptions.map((salon) => (
          <TouchableOpacity
            key={salon}
            style={[styles.salonPill, salonFilter === salon && styles.salonPillActive]}
            onPress={() => setSalonFilter(salon)}
            activeOpacity={0.8}
          >
            <Text style={[styles.salonPillText, salonFilter === salon && styles.salonPillTextActive]}>
              {salon}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Pending / Declined Salary Cards */}
      <View style={styles.salariesList}>
        {filteredSalaries.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="checkmark-done-circle-outline" size={44} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No pending salaries found</Text>
            <Text style={styles.emptySub}>All payroll records are approved and settled.</Text>
          </View>
        ) : (
          filteredSalaries.map((item) => (
            <View key={item.id} style={styles.salaryCard}>
              {/* Card Top */}
              <View style={styles.salaryCardTop}>
                <View style={styles.avatarBox}>
                  <Text style={{ fontSize: 20 }}>{item.avatarEmoji}</Text>
                </View>
                <View style={{ flex: 1, marginHorizontal: 10 }}>
                  <Text style={styles.staffName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.staffMeta} numberOfLines={1}>
                    {item.salon} • {item.period}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    item.status === "Pending"
                      ? styles.statusBadgePending
                      : styles.statusBadgeDeclined,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusBadgeText,
                      item.status === "Pending"
                        ? styles.statusTextPending
                        : styles.statusTextDeclined,
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>

              {/* Financial Figures Row */}
              <View style={styles.figuresRow}>
                <View>
                  <Text style={styles.figLabel}>Gross Salary</Text>
                  <Text style={styles.grossVal}>€{item.gross.toLocaleString()}</Text>
                </View>
                <View style={{ alignItems: "center" }}>
                  <Text style={styles.figLabel}>Est. Deductions & TFR</Text>
                  <Text style={styles.deductVal}>€{(item.gross - item.net).toLocaleString()}</Text>
                </View>
                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.figLabel}>Net Pay (Bonifico)</Text>
                  <Text style={styles.netVal}>€{item.net.toLocaleString()}</Text>
                </View>
              </View>

              {/* Actions Footer */}
              <View style={styles.cardFooter}>
                <TouchableOpacity
                  style={styles.detailsBtn}
                  onPress={() => setSelectedItem(item)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="document-text-outline" size={15} color="#635BFF" style={{ marginRight: 4 }} />
                  <Text style={styles.detailsBtnText}>Breakdown</Text>
                </TouchableOpacity>

                <View style={styles.actionBtnsGroup}>
                  <TouchableOpacity
                    style={styles.declineBtn}
                    onPress={() => setDecliningItem(item)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="close" size={14} color="#EF4444" style={{ marginRight: 2 }} />
                    <Text style={styles.declineBtnText}>Decline</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.approveBtn}
                    onPress={() => setApprovingItem(item)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" style={{ marginRight: 2 }} />
                    <Text style={styles.approveBtnText}>Approve</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </View>

      {/* ================= MODALS ================= */}

      {/* 1. Breakdown Modal */}
      {selectedItem && (
        <CustomModal
          visible={!!selectedItem}
          onClose={() => setSelectedItem(null)}
          title={`Cedolino - ${selectedItem.name}`}
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <View style={styles.modalBanner}>
              <Text style={{ fontSize: 26, marginRight: 10 }}>{selectedItem.avatarEmoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.modalStaffName}>{selectedItem.name}</Text>
                <Text style={styles.modalSub}>{selectedItem.salon} • {selectedItem.period}</Text>
              </View>
            </View>

            <View style={styles.modalInfoBox}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Gross Salary:</Text>
                <Text style={styles.modalInfoVal}>€{selectedItem.gross.toLocaleString()}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>INPS & Tax Deductions:</Text>
                <Text style={[styles.modalInfoVal, { color: "#EF4444" }]}>
                  -€{(selectedItem.gross - selectedItem.net).toLocaleString()}
                </Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Net Pay To Employee:</Text>
                <Text style={[styles.modalInfoVal, { color: "#10B981", fontWeight: "800" }]}>
                  €{selectedItem.net.toLocaleString()}
                </Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Uploaded By:</Text>
                <Text style={styles.modalInfoVal}>{selectedItem.uploadedBy}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Filing Date:</Text>
                <Text style={styles.modalInfoVal}>{selectedItem.uploadedDate}</Text>
              </View>
            </View>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
              <CustomButton
                title="Close"
                onPress={() => setSelectedItem(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Approve Salary"
                onPress={() => {
                  const target = selectedItem;
                  setSelectedItem(null);
                  setApprovingItem(target);
                }}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </View>
        </CustomModal>
      )}

      {/* 2. Approve Modal */}
      {approvingItem && (
        <CustomModal
          visible={!!approvingItem}
          onClose={() => setApprovingItem(null)}
          title="Approve Salary Packet"
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <Text style={{ fontSize: 13, color: "#374151", lineHeight: 20 }}>
              Confirm approval for <Text style={{ fontWeight: "700" }}>{approvingItem.name}</Text> ({approvingItem.salon}) for the net amount of{" "}
              <Text style={{ fontWeight: "700", color: "#10B981" }}>€{approvingItem.net.toLocaleString()}</Text>?
            </Text>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
              <CustomButton
                title="Cancel"
                onPress={() => setApprovingItem(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Confirm & Dispatch"
                onPress={handleApproveConfirm}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </View>
        </CustomModal>
      )}

      {/* 3. Decline Modal */}
      {decliningItem && (
        <CustomModal
          visible={!!decliningItem}
          onClose={() => setDecliningItem(null)}
          title="Decline Salary Filing"
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <Text style={{ fontSize: 13, color: "#374151" }}>
              Specify the correction required for {decliningItem.name}&apos;s cedolino:
            </Text>

            <TextInput
              style={styles.declineInput}
              placeholder="e.g. Discrepancy in gross salary or missing TFR calculation..."
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={3}
              value={declineReason}
              onChangeText={setDeclineReason}
              textAlignVertical="top"
            />

            <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
              <CustomButton
                title="Cancel"
                onPress={() => setDecliningItem(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Decline"
                onPress={handleDeclineConfirm}
                variant="danger"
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
    alignItems: "center",
    justifyContent: "space-between",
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
  bulkApproveBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#10B981",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
  },
  bulkApproveText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  salonPillsContent: {
    gap: 8,
  },
  salonPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  salonPillActive: {
    backgroundColor: "#EEECFF",
    borderColor: "#635BFF",
  },
  salonPillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  salonPillTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  salariesList: {
    gap: 12,
  },
  salaryCard: {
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
  salaryCardTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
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
  statusBadgePending: {
    backgroundColor: "#FEF3C7",
  },
  statusBadgeDeclined: {
    backgroundColor: "#FEE2E2",
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  statusTextPending: {
    color: "#D97706",
  },
  statusTextDeclined: {
    color: "#DC2626",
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
  grossVal: {
    fontSize: 13,
    fontWeight: "700",
    color: "#4B5563",
    marginTop: 2,
  },
  deductVal: {
    fontSize: 13,
    fontWeight: "700",
    color: "#EF4444",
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
  detailsBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  detailsBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  actionBtnsGroup: {
    flexDirection: "row",
    gap: 8,
  },
  declineBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF2F2",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  declineBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#EF4444",
  },
  approveBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#10B981",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  approveBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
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
    backgroundColor: "#EEECFF",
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
  modalInfoLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  modalInfoVal: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
  },
  declineInput: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    fontSize: 13,
    color: "#111827",
    minHeight: 80,
  },
});
