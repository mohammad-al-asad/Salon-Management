import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  PendingTaxItem,
  INITIAL_PENDING_TAXES,
} from "@/data/taxesData";

export default function TaxesPendingTab() {
  const [taxes] = useState<PendingTaxItem[]>(INITIAL_PENDING_TAXES);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Pending" | "Declined">("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");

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

      {/* Status Chips */}
      <View style={styles.statusChipsRow}>
        {(["All", "Pending", "Declined"] as const).map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.statusChip, statusFilter === s && styles.statusChipActive]}
            onPress={() => setStatusFilter(s)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.statusChipText,
                statusFilter === s && styles.statusChipTextActive,
              ]}
            >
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

                {/* Italian F24 Tributo Code Badge */}
                {tax.tributoCode && (
                  <View style={styles.tributoBadge}>
                    <Ionicons name="document-text-outline" size={11} color="#635BFF" style={{ marginRight: 4 }} />
                    <Text style={styles.tributoText}>{tax.tributoCode}</Text>
                  </View>
                )}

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
              </View>
            );
          })
        )}
      </View>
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
    marginBottom: 8,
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
  },
  statusTextPending: {
    color: "#D97706",
  },
  statusTextDeclined: {
    color: "#EF4444",
  },
  tributoBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
    marginBottom: 10,
  },
  tributoText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#635BFF",
  },
  amountDueDateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  metaLabel: {
    fontSize: 10,
    color: "#6B7280",
    textTransform: "uppercase",
    fontWeight: "600",
  },
  amountText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
    marginTop: 2,
  },
  dueDateText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
    marginTop: 4,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 32,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginTop: 8,
  },
  emptySub: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
});

