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
  PendingTaxItem,
  INITIAL_PENDING_TAXES,
} from "@/data/taxesData";
import CustomModal from "@/components/ui/CustomModal";
import CustomButton from "@/components/ui/CustomButton";

export default function TaxesPendingTab() {
  const [taxes, setTaxes] = useState<PendingTaxItem[]>(INITIAL_PENDING_TAXES);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Pending" | "Declined">("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");

  const [selectedTax, setSelectedTax] = useState<PendingTaxItem | null>(null);
  const [approvingTax, setApprovingTax] = useState<PendingTaxItem | null>(null);
  const [decliningTax, setDecliningTax] = useState<PendingTaxItem | null>(null);
  const [declineReason, setDeclineReason] = useState("");

  const taxTypes = ["All", "VAT", "Income Tax", "Corporate Tax", "Sales Tax"];

  const filteredTaxes = taxes.filter((t) => {
    const matchesSearch =
      t.salon.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.taxType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.period.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || t.status === statusFilter;
    const matchesType = typeFilter === "All" || t.taxType === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleApproveConfirm = () => {
    if (!approvingTax) return;

    setTaxes((prev) => prev.filter((t) => t.id !== approvingTax.id));
    setApprovingTax(null);
    Alert.alert("Approved & Filed", `Tax declaration for ${approvingTax.salon} marked as Approved.`);
  };

  const handleDeclineConfirm = () => {
    if (!decliningTax) return;

    setTaxes((prev) =>
      prev.map((t) =>
        t.id === decliningTax.id ? { ...t, status: "Declined" as const } : t
      )
    );
    setDecliningTax(null);
    setDeclineReason("");
    Alert.alert("Declined", `Tax declaration for ${decliningTax.salon} flagged as Declined.`);
  };

  const handleShareTax = async (tax: PendingTaxItem) => {
    try {
      await Share.share({
        message: `Tax Declaration (${tax.taxType})\nSalon: ${tax.salon}\nAmount: ${tax.amount}\nDue Date: ${tax.dueDate}\nStatus: ${tax.status}`,
        title: `${tax.taxType} - ${tax.salon}`,
      });
    } catch (e: any) {
      Alert.alert("Share", e.message);
    }
  };

  const getTaxTypeStyle = (type: string) => {
    switch (type) {
      case "VAT":
        return { bg: "#EEECFF", text: "#635BFF" };
      case "Income Tax":
        return { bg: "#ECFEFF", text: "#0891B2" };
      case "Corporate Tax":
        return { bg: "#FFFBEB", text: "#D97706" };
      case "Sales Tax":
        return { bg: "#F0FDF4", text: "#16A34A" };
      default:
        return { bg: "#F3F4F6", text: "#4B5563" };
    }
  };

  return (
    <View style={styles.container}>
      {/* Search Input Bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color="#9CA3AF" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search salon, tax type, or period..."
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

      {/* Status Filter Chips: All, Pending, Declined */}
      <View style={styles.statusChipsRow}>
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

      {/* Tax Type Filter Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.typePillsContent}
      >
        {taxTypes.map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.typePill, typeFilter === t && styles.typePillActive]}
            onPress={() => setTypeFilter(t)}
            activeOpacity={0.8}
          >
            <Text style={[styles.typePillText, typeFilter === t && styles.typePillTextActive]}>
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Pending / Declined Taxes List */}
      <View style={styles.taxesList}>
        {filteredTaxes.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="checkmark-done-circle-outline" size={44} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No pending taxes found</Text>
            <Text style={styles.emptySub}>All declarations are reviewed and up to date.</Text>
          </View>
        ) : (
          filteredTaxes.map((tax) => {
            const typeSty = getTaxTypeStyle(tax.taxType);

            return (
              <View key={tax.id} style={styles.taxCard}>
                {/* Card Top Row */}
                <View style={styles.taxCardTop}>
                  <View style={styles.taxTitleWrap}>
                    <View style={[styles.taxTypeBadge, { backgroundColor: typeSty.bg }]}>
                      <Text style={[styles.taxTypeText, { color: typeSty.text }]}>
                        {tax.taxType}
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.salonName} numberOfLines={1}>
                        {tax.salon}
                      </Text>
                      <Text style={styles.taxPeriod}>{tax.period}</Text>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.statusBadge,
                      tax.status === "Pending"
                        ? styles.statusBadgePending
                        : styles.statusBadgeDeclined,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusBadgeText,
                        tax.status === "Pending"
                          ? styles.statusTextPending
                          : styles.statusTextDeclined,
                      ]}
                    >
                      {tax.status}
                    </Text>
                  </View>
                </View>

                {/* Amount & Due Date Row */}
                <View style={styles.amountDueDateRow}>
                  <View>
                    <Text style={styles.metaLabel}>Tax Obligation</Text>
                    <Text style={styles.amountText}>{tax.amount}</Text>
                  </View>
                  <View style={{ alignItems: "flex-end" }}>
                    <Text style={styles.metaLabel}>Filing Due Date</Text>
                    <Text style={styles.dueDateText}>{tax.dueDate}</Text>
                  </View>
                </View>

                {/* Actions Footer */}
                <View style={styles.cardFooter}>
                  <TouchableOpacity
                    style={styles.detailsBtn}
                    onPress={() => setSelectedTax(tax)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="document-text-outline" size={15} color="#635BFF" style={{ marginRight: 4 }} />
                    <Text style={styles.detailsBtnText}>Details</Text>
                  </TouchableOpacity>

                  <View style={styles.actionBtnsGroup}>
                    <TouchableOpacity
                      style={styles.declineBtn}
                      onPress={() => setDecliningTax(tax)}
                      activeOpacity={0.7}
                    >
                      <Ionicons name="close" size={14} color="#EF4444" style={{ marginRight: 2 }} />
                      <Text style={styles.declineBtnText}>Decline</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.approveBtn}
                      onPress={() => setApprovingTax(tax)}
                      activeOpacity={0.7}
                    >
                      <Ionicons name="checkmark" size={14} color="#FFFFFF" style={{ marginRight: 2 }} />
                      <Text style={styles.approveBtnText}>Approve</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })
        )}
      </View>

      {/* ================= MODALS ================= */}

      {/* 1. Tax Details Modal */}
      {selectedTax && (
        <CustomModal
          visible={!!selectedTax}
          onClose={() => setSelectedTax(null)}
          title={`Tax Declaration - ${selectedTax.taxType}`}
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <View style={styles.modalBanner}>
              <Ionicons name="calculator-outline" size={28} color="#635BFF" style={{ marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.modalSalonName}>{selectedTax.salon}</Text>
                <Text style={styles.modalPeriodText}>{selectedTax.period} Declaration</Text>
              </View>
            </View>

            <View style={styles.modalInfoBox}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Tax Type:</Text>
                <Text style={styles.modalInfoVal}>{selectedTax.taxType}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Declared Amount:</Text>
                <Text style={[styles.modalInfoVal, { color: "#635BFF", fontWeight: "800" }]}>
                  {selectedTax.amount}
                </Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Due Date:</Text>
                <Text style={styles.modalInfoVal}>{selectedTax.dueDate}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Review Status:</Text>
                <Text
                  style={[
                    styles.modalInfoVal,
                    {
                      color: selectedTax.status === "Pending" ? "#F59E0B" : "#EF4444",
                      fontWeight: "700",
                    },
                  ]}
                >
                  {selectedTax.status}
                </Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Filing Protocol:</Text>
                <Text style={styles.modalInfoVal}>Modello F24 Telematico</Text>
              </View>
            </View>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
              <CustomButton
                title="Share"
                onPress={() => handleShareTax(selectedTax)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Download F24"
                onPress={() => {
                  Alert.alert("Download", `Downloading F24 for ${selectedTax.salon}...`);
                  setSelectedTax(null);
                }}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </View>
        </CustomModal>
      )}

      {/* 2. Approve Modal */}
      {approvingTax && (
        <CustomModal
          visible={!!approvingTax}
          onClose={() => setApprovingTax(null)}
          title="Approve & File Tax"
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <Text style={{ fontSize: 13, color: "#374151", lineHeight: 20 }}>
              Confirm approval of <Text style={{ fontWeight: "700" }}>{approvingTax.taxType}</Text> for{" "}
              <Text style={{ fontWeight: "700" }}>{approvingTax.salon}</Text> in the amount of{" "}
              <Text style={{ fontWeight: "700", color: "#635BFF" }}>{approvingTax.amount}</Text>?
            </Text>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
              <CustomButton
                title="Cancel"
                onPress={() => setApprovingTax(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Confirm & Pay"
                onPress={handleApproveConfirm}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </View>
        </CustomModal>
      )}

      {/* 3. Decline Modal */}
      {decliningTax && (
        <CustomModal
          visible={!!decliningTax}
          onClose={() => setDecliningTax(null)}
          title="Decline Tax Filing"
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <Text style={{ fontSize: 13, color: "#374151" }}>
              Specify the reason for declining {decliningTax.salon}&apos;s {decliningTax.taxType} declaration:
            </Text>

            <TextInput
              style={styles.declineInput}
              placeholder="e.g. Discrepancy in receipts or VAT recalculation needed..."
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
                onPress={() => setDecliningTax(null)}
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
  typePillsContent: {
    gap: 8,
  },
  typePill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  typePillActive: {
    backgroundColor: "#EEECFF",
    borderColor: "#635BFF",
  },
  typePillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  typePillTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  taxesList: {
    gap: 12,
  },
  taxCard: {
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
  taxCardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  taxTitleWrap: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  taxTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 10,
  },
  taxTypeText: {
    fontSize: 11,
    fontWeight: "800",
  },
  salonName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  taxPeriod: {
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
  amountDueDateRow: {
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
  amountText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
    marginTop: 2,
  },
  dueDateText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#DC2626",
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
  modalSalonName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  modalPeriodText: {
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
