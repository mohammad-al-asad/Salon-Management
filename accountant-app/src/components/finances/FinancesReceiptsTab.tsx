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
import { useRouter } from "expo-router";
import {
  ElectronicReceiptItem,
  INITIAL_RECEIPTS_DATA,
  RECEIPTS_SUMMARY_KPIS,
} from "@/data/financesData";

const DATA_RANGES = ["All Time", "Today", "This Week", "This Month", "This Year"];
const EMPLOYEES = ["All Employees", "Maria Rodriguez", "Marco Rossi", "Sofia Bianchi", "Luca Conti"];
const SERVICES = ["All Services", "Haircut", "Balayage", "Keratin", "Manicure", "Pedicure"];
const METHODS = ["All Methods", "Cash", "Card Terminal", "Gif Card", "Online Payment"];

export default function FinancesReceiptsTab() {
  const router = useRouter();
  const [receipts, setReceipts] = useState<ElectronicReceiptItem[]>(INITIAL_RECEIPTS_DATA);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDataRange, setSelectedDataRange] = useState("All Time");
  const [selectedEmployee, setSelectedEmployee] = useState("All Employees");
  const [selectedService, setSelectedService] = useState("All Services");
  const [selectedMethod, setSelectedMethod] = useState("All Methods");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredReceipts = receipts.filter((r) => {
    const matchesSearch =
      r.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.clientEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.salon.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMethod = selectedMethod === "All Methods" || r.method === selectedMethod;
    return matchesSearch && matchesMethod;
  });

  const handleExportReceipts = () => {
    Alert.alert("Export Receipts", "Exporting receipts register in CSV/PDF format...");
  };

  const handleViewReceipt = (receipt: ElectronicReceiptItem) => {
    router.push({
      pathname: "/(drawer)/(tabs)/finances/view-receipt" as any,
      params: {
        receiptId: receipt.id,
        code: receipt.code,
        client: receipt.clientName,
        salon: receipt.salon,
        amount: receipt.amount.toString(),
        date: receipt.date,
        method: receipt.method,
      },
    });
  };

  const handleDownload = (receipt: ElectronicReceiptItem) => {
    Alert.alert("Download Receipt", `Downloading fiscal receipt ${receipt.code} (PDF)...`);
  };

  const handlePrint = (receipt: ElectronicReceiptItem) => {
    Alert.alert("Print Receipt", `Sending receipt ${receipt.code} to thermal / cloud printer...`);
  };

  const getMethodBadgeStyle = (method: ElectronicReceiptItem["method"]) => {
    switch (method) {
      case "Cash":
        return { bg: "#ECFDF5", text: "#10B981" };
      case "Card Terminal":
        return { bg: "#E0F2FE", text: "#0284C7" };
      case "Gif Card":
        return { bg: "#F3E8FF", text: "#9333EA" };
      case "Online Payment":
        return { bg: "#FEF3C7", text: "#D97706" };
      default:
        return { bg: "#F3F4F6", text: "#4B5563" };
    }
  };

  const getStatusBadgeStyle = (status: ElectronicReceiptItem["status"]) => {
    switch (status) {
      case "Issued":
        return { bg: "#4F46E5", text: "#FFFFFF" };
      case "Draft":
        return { bg: "#F59E0B", text: "#FFFFFF" };
      case "Canceled":
        return { bg: "#E11D48", text: "#FFFFFF" };
      default:
        return { bg: "#6B7280", text: "#FFFFFF" };
    }
  };

  return (
    <View style={styles.container}>
      {/* 1. Receipts Header Card */}
      <View style={styles.headerCard}>
        <View style={styles.headerTopRow}>
          <Text style={styles.headerTitle}>Receipts</Text>

          <TouchableOpacity
            style={styles.exportReceiptsBtn}
            onPress={handleExportReceipts}
            activeOpacity={0.8}
          >
            <Ionicons name="download-outline" size={14} color="#635BFF" style={{ marginRight: 6 }} />
            <Text style={styles.exportReceiptsBtnText}>Export Receipts</Text>
          </TouchableOpacity>
        </View>

        {/* Mobile-friendly Filter Grid (2-column wrap) */}
        <View style={styles.filtersGrid}>
          {/* Data Range */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Data Range</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Data Range", "Select Range")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedDataRange}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Employees */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Employees</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Employees", "Select Employee")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedEmployee}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Services */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Services</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Services", "Select Service")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedService}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Method */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Method</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Method", "Select Payment Method")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedMethod}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Input Box */}
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={16} color="#9CA3AF" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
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
      </View>

      {/* 2. 4 Top KPI Summary Cards */}
      <View style={styles.kpiGrid}>
        {/* Total */}
        <View style={[styles.kpiCard, { backgroundColor: "#F0FDF4", borderColor: "#DCFCE7" }]}>
          <View style={styles.kpiTopRow}>
            <View style={[styles.kpiIconWrap, { backgroundColor: "#22C55E" }]}>
              <Ionicons name="wallet-outline" size={15} color="#FFFFFF" />
            </View>
            <Text style={styles.kpiTitle}>Total</Text>
          </View>
          <Text style={styles.kpiValue}>{RECEIPTS_SUMMARY_KPIS.total}</Text>
        </View>

        {/* Media (Average) */}
        <View style={[styles.kpiCard, { backgroundColor: "#EFF6FF", borderColor: "#DBEAFE" }]}>
          <View style={styles.kpiTopRow}>
            <View style={[styles.kpiIconWrap, { backgroundColor: "#3B82F6" }]}>
              <Ionicons name="bar-chart-outline" size={15} color="#FFFFFF" />
            </View>
            <Text style={styles.kpiTitle}>Media</Text>
          </View>
          <Text style={styles.kpiValue}>{RECEIPTS_SUMMARY_KPIS.media}</Text>
        </View>

        {/* Receipts */}
        <View style={[styles.kpiCard, { backgroundColor: "#FAF5FF", borderColor: "#F3E8FF" }]}>
          <View style={styles.kpiTopRow}>
            <View style={[styles.kpiIconWrap, { backgroundColor: "#8B5CF6" }]}>
              <Ionicons name="receipt-outline" size={15} color="#FFFFFF" />
            </View>
            <Text style={styles.kpiTitle}>Receipts</Text>
          </View>
          <Text style={styles.kpiValue}>{RECEIPTS_SUMMARY_KPIS.receiptsCount}</Text>
        </View>

        {/* Unique Customers */}
        <View style={[styles.kpiCard, { backgroundColor: "#FEFCE8", borderColor: "#FEF08A" }]}>
          <View style={styles.kpiTopRow}>
            <View style={[styles.kpiIconWrap, { backgroundColor: "#F59E0B" }]}>
              <Ionicons name="people-outline" size={15} color="#FFFFFF" />
            </View>
            <Text style={styles.kpiTitle}>Unique Customers</Text>
          </View>
          <Text style={styles.kpiValue}>{RECEIPTS_SUMMARY_KPIS.uniqueCustomers}</Text>
        </View>
      </View>

      {/* 3. Receipts Card List */}
      <View style={styles.receiptsList}>
        {filteredReceipts.map((item) => {
          const methodSty = getMethodBadgeStyle(item.method);
          const statusSty = getStatusBadgeStyle(item.status);

          return (
            <View key={item.id} style={styles.receiptCard}>
              {/* Header: ID, Date, Amount */}
              <View style={styles.cardHeaderRow}>
                <View>
                  <TouchableOpacity
                    onPress={() => handleViewReceipt(item)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.receiptCodeLink}>{item.code}</Text>
                  </TouchableOpacity>
                  <Text style={styles.receiptDateText}>{item.date}</Text>
                </View>

                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.receiptAmountText}>€ {item.amount.toLocaleString()}</Text>
                </View>
              </View>

              {/* Client & Salon */}
              <View style={styles.clientSalonRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.clientNameText}>{item.clientName}</Text>
                  <Text style={styles.clientEmailText}>{item.clientEmail}</Text>
                </View>
                <View style={styles.salonBadge}>
                  <Text style={styles.salonBadgeText}>{item.salon}</Text>
                </View>
              </View>

              {/* Bottom Row: Method & Status Badges */}
              <View style={styles.cardFooterRow}>
                <View style={[styles.methodBadge, { backgroundColor: methodSty.bg }]}>
                  <Text style={[styles.methodBadgeText, { color: methodSty.text }]}>
                    {item.method}
                  </Text>
                </View>

                <View style={[styles.statusBadge, { backgroundColor: statusSty.bg }]}>
                  <Text style={[styles.statusBadgeText, { color: statusSty.text }]}>
                    {item.status}
                  </Text>
                </View>
              </View>

              {/* 3 Action Buttons at Bottom of Card */}
              <View style={styles.cardActionsRow}>
                <TouchableOpacity
                  style={[styles.cardActionBtn, styles.cardActionBtnPrimary]}
                  onPress={() => handleViewReceipt(item)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="eye-outline" size={13} color="#635BFF" style={{ marginRight: 4 }} />
                  <Text style={[styles.cardActionBtnText, { color: "#635BFF" }]}>View Receipt</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cardActionBtn}
                  onPress={() => handleDownload(item)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="download-outline" size={13} color="#4B5563" style={{ marginRight: 4 }} />
                  <Text style={styles.cardActionBtnText}>Download</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cardActionBtn}
                  onPress={() => handlePrint(item)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="print-outline" size={13} color="#4B5563" style={{ marginRight: 4 }} />
                  <Text style={styles.cardActionBtnText}>Print Receipt</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </View>

      {/* 4. Pagination */}
      <View style={styles.paginationCard}>
        <Text style={styles.paginationCountText}>
          Showing 1 to {filteredReceipts.length} of {receipts.length} receipts
        </Text>

        <View style={styles.paginationControls}>
          <TouchableOpacity
            style={styles.pageArrowBtn}
            onPress={() => setCurrentPage(1)}
            disabled={currentPage === 1}
          >
            <Ionicons name="chevron-back" size={14} color="#6B7280" style={{ marginRight: 2 }} />
            <Text style={styles.pageArrowText}>Previous</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.pageNumberBtn, currentPage === 1 && styles.pageNumberBtnActive]}
            onPress={() => setCurrentPage(1)}
          >
            <Text style={[styles.pageNumberText, currentPage === 1 && styles.pageNumberTextActive]}>
              1
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.pageNumberBtn, currentPage === 2 && styles.pageNumberBtnActive]}
            onPress={() => setCurrentPage(2)}
          >
            <Text style={[styles.pageNumberText, currentPage === 2 && styles.pageNumberTextActive]}>
              2
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.pageArrowBtn}
            onPress={() => setCurrentPage(2)}
            disabled={currentPage === 2}
          >
            <Text style={styles.pageArrowText}>Next</Text>
            <Ionicons name="chevron-forward" size={14} color="#6B7280" style={{ marginLeft: 2 }} />
          </TouchableOpacity>
        </View>
      </View>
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
  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
  },
  exportReceiptsBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  exportReceiptsBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#374151",
  },
  filtersGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 8,
    marginBottom: 10,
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
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 38,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    color: "#111827",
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
  },
  kpiTopRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 6,
  },
  kpiIconWrap: {
    width: 26,
    height: 26,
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
    fontWeight: "800",
    color: "#111827",
  },
  receiptsList: {
    gap: 10,
  },
  receiptCard: {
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
    alignItems: "flex-start",
    marginBottom: 10,
  },
  receiptCodeLink: {
    fontSize: 13,
    fontWeight: "800",
    color: "#635BFF",
  },
  receiptDateText: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 2,
  },
  receiptAmountText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
  },
  moreActionBtn: {
    padding: 4,
    marginTop: 2,
  },
  clientSalonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  clientNameText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  clientEmailText: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 1,
  },
  salonBadge: {
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  salonBadgeText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#4B5563",
  },
  cardFooterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 10,
  },
  methodBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  methodBadgeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  paginationCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  paginationCountText: {
    fontSize: 11,
    color: "#6B7280",
    fontWeight: "500",
  },
  paginationControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  pageArrowBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  pageArrowText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7280",
  },
  pageNumberBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  pageNumberBtnActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  pageNumberText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#374151",
  },
  pageNumberTextActive: {
    color: "#FFFFFF",
  },
  cardActionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 10,
    marginTop: 4,
  },
  cardActionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 7,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  cardActionBtnPrimary: {
    backgroundColor: "#F5F3FF",
    borderColor: "#DDD6FE",
  },
  cardActionBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#374151",
  },
});
