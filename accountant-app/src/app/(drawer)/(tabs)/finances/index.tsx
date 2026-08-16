import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import {
  FINANCES_TRANSACTIONS,
  TransactionItem,
  SALONS_DATA,
} from "@/data/mockAccountantData";
import CustomButton from "@/components/ui/CustomButton";
import CustomInput from "@/components/ui/CustomInput";
import CustomBottomSheet from "@/components/ui/CustomBottomSheet";

const { width } = Dimensions.get("window");

export default function FinancesScreen() {

  const [activeTab, setActiveTab] = useState<"Overview" | "Income" | "Expenses" | "Payments" | "Receipts">("Overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [transactionsList, setTransactionsList] = useState<TransactionItem[]>(FINANCES_TRANSACTIONS);
  const [selectedTx, setSelectedTx] = useState<TransactionItem | null>(null);
  const [selectedSalonFilter, setSelectedSalonFilter] = useState<string>("All");
  const [showAddModal, setShowAddModal] = useState(false);

  // New Transaction Form State
  const [newTxTitle, setNewTxTitle] = useState("");
  const [newTxType, setNewTxType] = useState<"income" | "expense">("expense");
  const [newTxCategory, setNewTxCategory] = useState("Supplies");
  const [newTxAmount, setNewTxAmount] = useState("");
  const [newTxSalon, setNewTxSalon] = useState(SALONS_DATA[0].name);
  const [newTxMethod, setNewTxMethod] = useState<TransactionItem["paymentMethod"]>("Credit Card");

  const filteredTransactions = transactionsList.filter((tx) => {
    const matchesSearch =
      tx.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSalon = selectedSalonFilter === "All" || tx.salon === selectedSalonFilter;

    if (activeTab === "Income") {
      return matchesSearch && matchesSalon && tx.type === "income";
    }
    if (activeTab === "Expenses") {
      return matchesSearch && matchesSalon && tx.type === "expense";
    }
    if (activeTab === "Payments") {
      return matchesSearch && matchesSalon && (tx.paymentMethod === "Bank Transfer" || tx.paymentMethod === "Direct Debit");
    }
    if (activeTab === "Receipts") {
      return matchesSearch && matchesSalon && tx.receiptAvailable;
    }
    return matchesSearch && matchesSalon;
  });

  const totalIncome = transactionsList
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpenses = transactionsList
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const netProfit = totalIncome - totalExpenses;
  const netMargin = totalIncome > 0 ? Math.round((netProfit / totalIncome) * 100) : 0;

  const handleAddTransactionSubmit = () => {
    if (!newTxTitle || !newTxAmount) {
      Alert.alert("Missing Fields", "Please enter description and amount.");
      return;
    }

    const createdTx: TransactionItem = {
      id: `tx_${Date.now()}`,
      title: newTxTitle,
      category: newTxCategory,
      salon: newTxSalon,
      type: newTxType,
      amount: parseFloat(newTxAmount) || 0,
      date: "Today, Just now",
      paymentMethod: newTxMethod,
      status: "Completed",
      receiptAvailable: true,
    };

    setTransactionsList([createdTx, ...transactionsList]);
    setNewTxTitle("");
    setNewTxAmount("");
    setShowAddModal(false);
    Alert.alert("Success", "Transaction recorded successfully.");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Screen Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>Budgeting & Cashflow</Text>
          <Text style={styles.headerTitle}>Salon Finances</Text>
        </View>

        <TouchableOpacity
          style={styles.addTxBtn}
          onPress={() => setShowAddModal(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={18} color="#FFFFFF" style={{ marginRight: 2 }} />
          <Text style={styles.addTxBtnText}>Record</Text>
        </TouchableOpacity>
      </View>

      {/* Sub Tabs */}
      <View style={styles.subTabsContainer}>
        {(["Overview", "Income", "Expenses", "Payments", "Receipts"] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.subTabButton, activeTab === tab && styles.subTabButtonActive]}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.8}
          >
            <Text style={[styles.subTabText, activeTab === tab && styles.subTabTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={{ backgroundColor: "#F9FAFB" }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Financial KPI Summary Cards */}
        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <View style={styles.metricIconRow}>
              <View style={[styles.metricIconBox, { backgroundColor: "#ECFDF5" }]}>
                <Ionicons name="arrow-down-circle" size={20} color="#10B981" />
              </View>
              <Text style={styles.metricBadgePositive}>+12.4%</Text>
            </View>
            <Text style={[styles.metricAmount, { color: "#10B981" }]}>
              €{totalIncome.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </Text>
            <Text style={styles.metricLabel}>Total Income</Text>
          </View>

          <View style={styles.metricCard}>
            <View style={styles.metricIconRow}>
              <View style={[styles.metricIconBox, { backgroundColor: "#FEF2F2" }]}>
                <Ionicons name="arrow-up-circle" size={20} color="#EF4444" />
              </View>
              <Text style={styles.metricBadgeNegative}>-3.8%</Text>
            </View>
            <Text style={[styles.metricAmount, { color: "#EF4444" }]}>
              €{totalExpenses.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </Text>
            <Text style={styles.metricLabel}>Total Expenses</Text>
          </View>

          <View style={styles.metricCardWide}>
            <View style={styles.wideCardLeft}>
              <Text style={styles.wideCardSub}>Net Operational Margin</Text>
              <Text style={styles.wideCardVal}>
                €{netProfit.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </Text>
            </View>
            <View style={styles.wideCardRight}>
              <View style={styles.marginPill}>
                <Text style={styles.marginPillText}>{netMargin}% Net Margin</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Search Input Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search transactions, vendors, categories..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={18} color="#9CA3AF" />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Salon Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.salonFilterScroll}
          contentContainerStyle={styles.salonFilterContent}
        >
          {["All", ...SALONS_DATA.map((s) => s.name)].map((salonName) => (
            <TouchableOpacity
              key={salonName}
              style={[
                styles.salonFilterPill,
                selectedSalonFilter === salonName && styles.salonFilterPillActive,
              ]}
              onPress={() => setSelectedSalonFilter(salonName)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.salonFilterPillText,
                  selectedSalonFilter === salonName && styles.salonFilterPillTextActive,
                ]}
              >
                {salonName}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Transactions List */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Transactions ({filteredTransactions.length})</Text>
        </View>

        <View style={styles.txList}>
          {filteredTransactions.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons name="receipt-outline" size={44} color="#9CA3AF" />
              <Text style={styles.emptyCardText}>No transactions found.</Text>
            </View>
          ) : (
            filteredTransactions.map((tx) => (
              <TouchableOpacity
                key={tx.id}
                style={styles.txCard}
                onPress={() => setSelectedTx(tx)}
                activeOpacity={0.85}
              >
                <View style={styles.txLeft}>
                  <View
                    style={[
                      styles.txIconBox,
                      tx.type === "income" ? styles.txIconIncome : styles.txIconExpense,
                    ]}
                  >
                    <Ionicons
                      name={tx.type === "income" ? "arrow-down" : "arrow-up"}
                      size={18}
                      color={tx.type === "income" ? "#10B981" : "#EF4444"}
                    />
                  </View>

                  <View style={styles.txDetails}>
                    <Text style={styles.txTitle}>{tx.title}</Text>
                    <Text style={styles.txMeta}>
                      {tx.category} • {tx.paymentMethod}
                    </Text>
                    <View style={styles.txSalonTag}>
                      <Ionicons name="business-outline" size={11} color="#9CA3AF" />
                      <Text style={styles.txSalonText}>{tx.salon}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.txRight}>
                  <Text
                    style={[
                      styles.txAmount,
                      tx.type === "income" ? styles.amountIncome : styles.amountExpense,
                    ]}
                  >
                    {tx.type === "income" ? "+" : "-"}€{tx.amount.toFixed(2)}
                  </Text>
                  <Text style={styles.txDate}>{tx.date}</Text>

                  {tx.receiptAvailable && (
                    <View style={styles.receiptBadge}>
                      <Ionicons name="receipt-outline" size={11} color="#635BFF" style={{ marginRight: 2 }} />
                      <Text style={styles.receiptBadgeText}>Receipt</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>

      {/* Record Transaction Bottom Sheet */}
      <CustomBottomSheet
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Record Financial Entry"
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Type Switcher */}
          <View style={styles.typeSwitcher}>
            <TouchableOpacity
              style={[
                styles.typeSwitchBtn,
                newTxType === "expense" && styles.typeSwitchExpenseActive,
              ]}
              onPress={() => setNewTxType("expense")}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.typeSwitchText,
                  newTxType === "expense" && styles.typeSwitchTextActive,
                ]}
              >
                Expense
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.typeSwitchBtn,
                newTxType === "income" && styles.typeSwitchIncomeActive,
              ]}
              onPress={() => setNewTxType("income")}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.typeSwitchText,
                  newTxType === "income" && styles.typeSwitchTextActive,
                ]}
              >
                Income
              </Text>
            </TouchableOpacity>
          </View>

          <CustomInput
            label="Description / Vendor *"
            placeholder="e.g. Dyson Pro Equipment or Client Package"
            iconName="create-outline"
            value={newTxTitle}
            onChangeText={setNewTxTitle}
          />

          <CustomInput
            label="Amount (€) *"
            placeholder="0.00"
            iconName="cash-outline"
            keyboardType="numeric"
            value={newTxAmount}
            onChangeText={setNewTxAmount}
          />

          {/* Target Salon */}
          <Text style={styles.fieldLabel}>Salon *</Text>
          <View style={styles.salonRadioGroup}>
            {SALONS_DATA.map((salon) => (
              <TouchableOpacity
                key={salon.id}
                style={[
                  styles.salonRadioItem,
                  newTxSalon === salon.name && styles.salonRadioItemSelected,
                ]}
                onPress={() => setNewTxSalon(salon.name)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={newTxSalon === salon.name ? "radio-button-on" : "radio-button-off"}
                  size={18}
                  color={newTxSalon === salon.name ? "#635BFF" : "#9CA3AF"}
                />
                <Text
                  style={[
                    styles.salonRadioText,
                    newTxSalon === salon.name && styles.salonRadioTextSelected,
                  ]}
                >
                  {salon.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Payment Method */}
          <Text style={styles.fieldLabel}>Payment Method *</Text>
          <View style={styles.pillsWrap}>
            {(["Credit Card", "Bank Transfer", "Cash / POS", "Direct Debit"] as const).map(
              (method) => (
                <TouchableOpacity
                  key={method}
                  style={[
                    styles.pillOption,
                    newTxMethod === method && styles.pillOptionSelected,
                  ]}
                  onPress={() => setNewTxMethod(method)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.pillOptionText,
                      newTxMethod === method && styles.pillOptionTextSelected,
                    ]}
                  >
                    {method}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </View>

          <CustomButton
            title="Save Transaction Entry"
            onPress={handleAddTransactionSubmit}
            style={{ marginTop: 24, marginBottom: 20 }}
          />
        </ScrollView>
      </CustomBottomSheet>

      {/* Transaction Details Bottom Sheet */}
      <CustomBottomSheet
        visible={!!selectedTx}
        onClose={() => setSelectedTx(null)}
        title="Transaction Details"
      >
        {selectedTx && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.txDetailBanner}>
              <Text style={styles.txDetailTitle}>{selectedTx.title}</Text>
              <Text
                style={[
                  styles.txDetailAmount,
                  selectedTx.type === "income" ? styles.amountIncome : styles.amountExpense,
                ]}
              >
                {selectedTx.type === "income" ? "+" : "-"}€{selectedTx.amount.toFixed(2)}
              </Text>
            </View>

            <View style={styles.infoBox}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Category:</Text>
                <Text style={styles.infoVal}>{selectedTx.category}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Salon:</Text>
                <Text style={styles.infoVal}>{selectedTx.salon}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Payment Method:</Text>
                <Text style={styles.infoVal}>{selectedTx.paymentMethod}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Date & Time:</Text>
                <Text style={styles.infoVal}>{selectedTx.date}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Reconciliation Status:</Text>
                <Text style={[styles.infoVal, { color: "#10B981" }]}>{selectedTx.status}</Text>
              </View>
            </View>

            <View style={styles.modalBtnContainer}>
              <TouchableOpacity
                style={styles.viewReceiptBtn}
                onPress={() => {
                  Alert.alert("Receipt Attachment", `Viewing official invoice / receipt for ${selectedTx.title}`);
                  setSelectedTx(null);
                }}
                activeOpacity={0.8}
              >
                <Ionicons name="document-text-outline" size={18} color="#635BFF" style={{ marginRight: 6 }} />
                <Text style={styles.viewReceiptBtnText}>View Attached Receipt / Invoice</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </CustomBottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  headerSubtitle: {
    fontSize: 11,
    color: "#635BFF",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
  },
  addTxBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#635BFF",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  addTxBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  subTabsContainer: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  subTabButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 8,
  },
  subTabButtonActive: {
    backgroundColor: "#EEECFF",
  },
  subTabText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7280",
  },
  subTabTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  metricCard: {
    width: (width - 44) / 2,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  metricIconRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  metricIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  metricBadgePositive: {
    fontSize: 10,
    fontWeight: "700",
    color: "#10B981",
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  metricBadgeNegative: {
    fontSize: 10,
    fontWeight: "700",
    color: "#EF4444",
    backgroundColor: "#FEF2F2",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  metricAmount: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 2,
  },
  metricLabel: {
    fontSize: 11,
    color: "#6B7280",
    fontWeight: "500",
  },
  metricCardWide: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  wideCardLeft: {
    flex: 1,
  },
  wideCardSub: {
    fontSize: 11,
    color: "#6B7280",
    marginBottom: 2,
  },
  wideCardVal: {
    fontSize: 20,
    fontWeight: "800",
    color: "#635BFF",
  },
  wideCardRight: {},
  marginPill: {
    backgroundColor: "#EEECFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#635BFF",
  },
  marginPillText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 46,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: "#1F2937",
  },
  salonFilterScroll: {
    marginBottom: 14,
  },
  salonFilterContent: {
    paddingRight: 8,
  },
  salonFilterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginRight: 8,
  },
  salonFilterPillActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  salonFilterPillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  salonFilterPillTextActive: {
    color: "#FFFFFF",
  },
  sectionHeaderRow: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },
  txList: {
    width: "100%",
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  emptyCardText: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 8,
  },
  txCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  txLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  txIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  txIconIncome: {
    backgroundColor: "#ECFDF5",
  },
  txIconExpense: {
    backgroundColor: "#FEF2F2",
  },
  txDetails: {
    flex: 1,
  },
  txTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 2,
  },
  txMeta: {
    fontSize: 11,
    color: "#6B7280",
    marginBottom: 2,
  },
  txSalonTag: {
    flexDirection: "row",
    alignItems: "center",
  },
  txSalonText: {
    fontSize: 10,
    color: "#9CA3AF",
    marginLeft: 3,
  },
  txRight: {
    alignItems: "flex-end",
  },
  txAmount: {
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 2,
  },
  amountIncome: {
    color: "#10B981",
  },
  amountExpense: {
    color: "#EF4444",
  },
  txDate: {
    fontSize: 10,
    color: "#9CA3AF",
    marginBottom: 4,
  },
  receiptBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  receiptBadgeText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#635BFF",
  },

  // Modal Styles
  typeSwitcher: {
    flexDirection: "row",
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  typeSwitchBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 8,
  },
  typeSwitchExpenseActive: {
    backgroundColor: "#EF4444",
  },
  typeSwitchIncomeActive: {
    backgroundColor: "#10B981",
  },
  typeSwitchText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6B7280",
  },
  typeSwitchTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
  },
  salonRadioGroup: {
    marginBottom: 16,
  },
  salonRadioItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 6,
  },
  salonRadioItemSelected: {
    borderColor: "#635BFF",
    backgroundColor: "#EEECFF",
  },
  salonRadioText: {
    fontSize: 13,
    color: "#4B5563",
    marginLeft: 8,
  },
  salonRadioTextSelected: {
    color: "#635BFF",
    fontWeight: "600",
  },
  pillsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  pillOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  pillOptionSelected: {
    backgroundColor: "#EEECFF",
    borderColor: "#635BFF",
  },
  pillOptionText: {
    fontSize: 12,
    color: "#4B5563",
    fontWeight: "500",
  },
  pillOptionTextSelected: {
    color: "#635BFF",
    fontWeight: "700",
  },
  txDetailBanner: {
    backgroundColor: "#F9FAFB",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: "center",
  },
  txDetailTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
    marginBottom: 6,
  },
  txDetailAmount: {
    fontSize: 24,
    fontWeight: "800",
  },
  infoBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 14,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  infoLabel: {
    fontSize: 13,
    color: "#6B7280",
  },
  infoVal: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1F2937",
  },
  modalBtnContainer: {
    marginBottom: 20,
  },
  viewReceiptBtn: {
    flexDirection: "row",
    backgroundColor: "#EEECFF",
    borderWidth: 1.5,
    borderColor: "#635BFF",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  viewReceiptBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#635BFF",
  },
});
