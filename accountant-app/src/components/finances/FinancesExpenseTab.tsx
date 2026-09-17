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
  ExpenseItem,
  INITIAL_EXPENSES,
} from "@/data/financesData";
import CustomModal from "@/components/ui/CustomModal";
import CustomButton from "@/components/ui/CustomButton";
import CustomInput from "@/components/ui/CustomInput";

const SALONS = ["All Salons", "Glamour Beauty", "Style Studio", "Chic Hair & Beauty"];
const MACRO_CATEGORIES = ["All Categories", "Products", "HR", "Taxes", "Services", "Consumables", "Utilities", "Internet"];
const SUBCATEGORIES = ["All Subcategories", "Category 1", "Category 2", "Category 3"];
const SUPPLIERS = ["All Suppliers", "Supplier Name", "L'Oréal Professionnel", "Enel Energia", "Studio Commercialista"];
const PAYMENT_METHODS = ["All Methods", "Cash", "Credit Card", "Online Payment", "Card Terminal"];

export default function FinancesExpenseTab() {
  const [expenses, setExpenses] = useState<ExpenseItem[]>(INITIAL_EXPENSES);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Filters state
  const [selectedDate, setSelectedDate] = useState("Select Date");
  const [selectedSalon, setSelectedSalon] = useState("All Salons");
  const [selectedMacro, setSelectedMacro] = useState("All Categories");
  const [selectedCategory, setSelectedCategory] = useState("All Subcategories");
  const [selectedSupplier, setSelectedSupplier] = useState("All Suppliers");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("All Methods");

  // Export dropdown
  const [isExportOpen, setIsExportOpen] = useState(false);

  // Actions Popover / Modals
  const [selectedExpense, setSelectedExpense] = useState<ExpenseItem | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [showAttachmentModal, setShowAttachmentModal] = useState<ExpenseItem | null>(null);

  // New Expense Form State
  const [newSupplier, setNewSupplier] = useState("");
  const [newCost, setNewCost] = useState("");
  const [newSalon, setNewSalon] = useState("Glamour Beauty");
  const [newMacroCategory, setNewMacroCategory] = useState<ExpenseItem["macroCategory"]>("Products");
  const [newCategory, setNewCategory] = useState("Category 1");
  const [newMethod, setNewMethod] = useState<ExpenseItem["paymentMethod"]>("Credit Card");
  const [newNote, setNewNote] = useState("");
  const [hasSimulatedAttachment, setHasSimulatedAttachment] = useState(false);

  const filteredExpenses = expenses.filter((item) => {
    const matchesSearch =
      item.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.salon.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMacro = selectedMacro === "All Categories" || item.macroCategory === selectedMacro;
    const matchesSalon = selectedSalon === "All Salons" || item.salon === selectedSalon;
    const matchesSupplier = selectedSupplier === "All Suppliers" || item.supplier === selectedSupplier;
    const matchesMethod = selectedPaymentMethod === "All Methods" || item.paymentMethod === selectedPaymentMethod;
    return matchesSearch && matchesMacro && matchesSalon && matchesSupplier && matchesMethod;
  });

  const handleExport = (type: "PDF" | "CSV") => {
    setIsExportOpen(false);
    Alert.alert("Exporting Report", `Generating ${type} expense report...`);
  };

  const handleDeleteExpense = (id: string) => {
    Alert.alert(
      "Delete Expense",
      "Are you sure you want to delete this expense record?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setExpenses((prev) => prev.filter((e) => e.id !== id));
            Alert.alert("Deleted", "Expense record was removed.");
          },
        },
      ]
    );
  };

  const handleAddExpenseSubmit = () => {
    if (!newSupplier.trim() || !newCost.trim()) {
      Alert.alert("Missing Fields", "Please enter a supplier name and expense amount.");
      return;
    }

    const costNum = parseFloat(newCost) || 0;

    const created: ExpenseItem = {
      id: `exp-${Date.now()}`,
      date: "02/01/2025 17:00",
      salon: newSalon,
      macroCategory: newMacroCategory,
      category: newCategory,
      cost: costNum,
      supplier: newSupplier,
      paymentMethod: newMethod,
      note: newNote || "Standard branch expenditure",
      hasAttachment: hasSimulatedAttachment,
      avatarEmoji: "🧾",
    };

    setExpenses([created, ...expenses]);
    resetForm();
    setIsAddOpen(false);
    Alert.alert("Expense Added", "New operational expense has been logged successfully.");
  };

  const resetForm = () => {
    setNewSupplier("");
    setNewCost("");
    setNewNote("");
    setHasSimulatedAttachment(false);
  };

  const getMacroBadgeStyle = (macro: ExpenseItem["macroCategory"]) => {
    switch (macro) {
      case "Products":
        return { bg: "#F3E8FF", text: "#9333EA" };
      case "HR":
        return { bg: "#EDE9FE", text: "#8B5CF6" };
      case "Taxes":
        return { bg: "#FCE7F3", text: "#EC4899" };
      case "Services":
        return { bg: "#FEF3C7", text: "#D97706" };
      case "Consumables":
        return { bg: "#DCFCE7", text: "#16A34A" };
      case "Utilities":
        return { bg: "#CFFAFE", text: "#0891B2" };
      case "Internet":
        return { bg: "#ECFDF5", text: "#059669" };
      default:
        return { bg: "#F3F4F6", text: "#4B5563" };
    }
  };

  const getPaymentMethodBadgeStyle = (method: ExpenseItem["paymentMethod"]) => {
    switch (method) {
      case "Cash":
        return { bg: "#DCFCE7", text: "#16A34A" };
      case "Credit Card":
        return { bg: "#E0F2FE", text: "#0284C7" };
      case "Online Payment":
        return { bg: "#FEF3C7", text: "#D97706" };
      case "Card Terminal":
        return { bg: "#E0F2FE", text: "#0284C7" };
      default:
        return { bg: "#F3F4F6", text: "#4B5563" };
    }
  };

  return (
    <View style={styles.container}>
      {/* 1. Header Section */}
      <View style={styles.headerCard}>
        {/* Title & Subtitle */}
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Expense Management</Text>
          <Text style={styles.headerSubtitle}>Manage and track salon expense registers</Text>
        </View>

        {/* Action Buttons Row */}
        <View style={styles.headerButtonsRow}>
          {/* Export Dropdown */}
          <View style={{ flex: 1, position: "relative" }}>
            <TouchableOpacity
              style={styles.exportReportBtn}
              onPress={() => setIsExportOpen(!isExportOpen)}
              activeOpacity={0.8}
            >
              <Ionicons name="download-outline" size={14} color="#374151" style={{ marginRight: 4 }} />
              <Text style={styles.exportReportBtnText}>Export Report</Text>
              <Ionicons
                name={isExportOpen ? "chevron-up" : "chevron-down"}
                size={14}
                color="#374151"
                style={{ marginLeft: 4 }}
              />
            </TouchableOpacity>

            {isExportOpen && (
              <View style={styles.exportDropdownMenu}>
                <TouchableOpacity
                  style={styles.exportOptionItem}
                  onPress={() => handleExport("PDF")}
                >
                  <Ionicons name="document-text-outline" size={15} color="#635BFF" style={{ marginRight: 6 }} />
                  <Text style={styles.exportOptionText}>PDF</Text>
                </TouchableOpacity>
                <View style={styles.exportDivider} />
                <TouchableOpacity
                  style={styles.exportOptionItem}
                  onPress={() => handleExport("CSV")}
                >
                  <Ionicons name="grid-outline" size={15} color="#10B981" style={{ marginRight: 6 }} />
                  <Text style={styles.exportOptionText}>CSV</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* + Add Expense Button */}
          <TouchableOpacity
            style={styles.addExpenseBtn}
            onPress={() => setIsAddOpen(true)}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={16} color="#FFFFFF" style={{ marginRight: 4 }} />
            <Text style={styles.addExpenseBtnText}>Add Expense</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.headerDivider} />

        {/* 2. Mobile-friendly Filter Grid (2-column wrap) */}
        <View style={styles.filtersGrid}>
          {/* Date Filter */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Date</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Date Filter", "Select Date")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedDate}</Text>
              <Ionicons name="calendar-outline" size={13} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Salons Filter */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Salons</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Salons", "Select Salon")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedSalon}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Macro-categories Filter */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Macro-categories</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Macro-categories", "Select Macro-category")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedMacro}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Category Filter */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Category</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Category", "Select Category")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedCategory}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Supplier Filter */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Supplier</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Supplier", "Select Supplier")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedSupplier}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Payment Method Filter */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Payment Method</Text>
            <TouchableOpacity
              style={styles.filterPill}
              onPress={() => Alert.alert("Payment Method", "Select Payment Method")}
              activeOpacity={0.7}
            >
              <Text style={styles.filterPillText} numberOfLines={1}>{selectedPaymentMethod}</Text>
              <Ionicons name="chevron-down" size={12} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* 3. Search Bar */}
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

      {/* 4. Expenses List / Cards */}
      <View style={styles.expenseCardsList}>
        {filteredExpenses.map((item) => {
          const macroStyle = getMacroBadgeStyle(item.macroCategory);
          const methodStyle = getPaymentMethodBadgeStyle(item.paymentMethod);

          return (
            <View key={item.id} style={styles.expenseCard}>
              {/* Top Row: Date & Salon on left, Cost on right */}
              <View style={styles.cardHeaderRow}>
                <View style={styles.cardSalonInfo}>
                  <View style={styles.salonAvatarBox}>
                    <Text style={{ fontSize: 16 }}>{item.avatarEmoji}</Text>
                  </View>
                  <View>
                    <Text style={styles.cardSalonName}>{item.salon}</Text>
                    <Text style={styles.cardDateText}>{item.date}</Text>
                  </View>
                </View>

                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.cardCostText}>€ {item.cost.toFixed(2)}</Text>
                </View>
              </View>

              {/* Middle Row: Supplier */}
              <View style={styles.cardSupplierRow}>
                <Text style={styles.cardSupplierLabel}>Supplier:</Text>
                <Text style={styles.cardSupplierValue}>{item.supplier}</Text>
              </View>

              {/* Badges Row: Macro, Category, Payment Method */}
              <View style={styles.cardBadgesRow}>
                <View style={[styles.badgePill, { backgroundColor: macroStyle.bg }]}>
                  <Text style={[styles.badgePillText, { color: macroStyle.text }]}>
                    {item.macroCategory}
                  </Text>
                </View>

                <View style={[styles.badgePill, { backgroundColor: "#ECFDF5" }]}>
                  <Text style={[styles.badgePillText, { color: "#10B981" }]}>
                    {item.category}
                  </Text>
                </View>

                <View style={[styles.badgePill, { backgroundColor: methodStyle.bg }]}>
                  <Text style={[styles.badgePillText, { color: methodStyle.text }]}>
                    {item.paymentMethod}
                  </Text>
                </View>
              </View>

              {/* Bottom Row: 3 Action Buttons */}
              <View style={styles.cardActionsRow}>
                <TouchableOpacity
                  style={[styles.cardActionBtn, styles.cardActionBtnPrimary]}
                  onPress={() => setSelectedExpense(item)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="eye-outline" size={13} color="#635BFF" style={{ marginRight: 4 }} />
                  <Text style={[styles.cardActionBtnText, { color: "#635BFF" }]}>View Details</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cardActionBtn}
                  onPress={() => setShowAttachmentModal(item)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="document-attach-outline" size={13} color="#10B981" style={{ marginRight: 4 }} />
                  <Text style={styles.cardActionBtnText}>Attachment</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cardActionBtn}
                  onPress={() => handleDeleteExpense(item.id)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="trash-outline" size={13} color="#EF4444" style={{ marginRight: 4 }} />
                  <Text style={[styles.cardActionBtnText, { color: "#EF4444" }]}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </View>

      {/* 5. Pagination */}
      <View style={styles.paginationCard}>
        <Text style={styles.paginationCountText}>
          Showing 1 to {filteredExpenses.length} of {expenses.length} transactions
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

      {/* 6. Add Expense Modal */}
      <CustomModal
        visible={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Add Salon Expense"
      >
        <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 480 }}>
          <View style={{ gap: 10, paddingTop: 4 }}>
            <CustomInput
              label="Supplier / Vendor *"
              value={newSupplier}
              onChangeText={setNewSupplier}
              placeholder="e.g. Supplier Name, L'Oréal"
              iconName="business-outline"
            />

            <CustomInput
              label="Cost Amount (€) *"
              value={newCost}
              onChangeText={setNewCost}
              placeholder="e.g. 5535.52"
              keyboardType="decimal-pad"
              iconName="cash-outline"
            />

            <Text style={styles.fieldLabel}>Macro Category</Text>
            <View style={styles.categoryPicker}>
              {MACRO_CATEGORIES.filter((c) => c !== "All Categories").map((c) => (
                <TouchableOpacity
                  key={c}
                  style={[
                    styles.catOption,
                    newMacroCategory === c && styles.catOptionActive,
                  ]}
                  onPress={() => setNewMacroCategory(c as any)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.catOptionText,
                      newMacroCategory === c && styles.catOptionTextActive,
                    ]}
                  >
                    {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.fieldLabel}>Payment Method</Text>
            <View style={styles.categoryPicker}>
              {PAYMENT_METHODS.filter((m) => m !== "All Methods").map((m) => (
                <TouchableOpacity
                  key={m}
                  style={[
                    styles.catOption,
                    newMethod === m && styles.catOptionActive,
                  ]}
                  onPress={() => setNewMethod(m as any)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.catOptionText,
                      newMethod === m && styles.catOptionTextActive,
                    ]}
                  >
                    {m}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <CustomInput
              label="Internal Note"
              value={newNote}
              onChangeText={setNewNote}
              placeholder="e.g. Monthly stock replenishment"
              iconName="create-outline"
            />

            <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
              <CustomButton
                title="Cancel"
                onPress={() => setIsAddOpen(false)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Save Expense"
                onPress={handleAddExpenseSubmit}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </View>
        </ScrollView>
      </CustomModal>

      {/* 8. Expense Detail View Modal */}
      {selectedExpense && (
        <CustomModal
          visible={!!selectedExpense}
          onClose={() => setSelectedExpense(null)}
          title="Expense Details"
        >
          <View style={{ gap: 12 }}>
            <View style={styles.detailHeader}>
              <View style={styles.detailAvatarBox}>
                <Text style={{ fontSize: 22 }}>{selectedExpense.avatarEmoji}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.detailSupplierName}>{selectedExpense.supplier}</Text>
                <Text style={styles.detailDateText}>{selectedExpense.date} • {selectedExpense.salon}</Text>
              </View>
              <Text style={styles.detailCostText}>€ {selectedExpense.cost.toFixed(2)}</Text>
            </View>

            <View style={styles.detailBox}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Macro Category:</Text>
                <Text style={styles.detailVal}>{selectedExpense.macroCategory}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Subcategory:</Text>
                <Text style={styles.detailVal}>{selectedExpense.category}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Payment Method:</Text>
                <Text style={styles.detailVal}>{selectedExpense.paymentMethod}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Note:</Text>
                <Text style={styles.detailVal}>{selectedExpense.note || "None"}</Text>
              </View>
            </View>

            <CustomButton
              title="Close"
              onPress={() => setSelectedExpense(null)}
              variant="outline"
            />
          </View>
        </CustomModal>
      )}

      {/* 9. Receipt Attachment Preview Modal */}
      {showAttachmentModal && (
        <CustomModal
          visible={!!showAttachmentModal}
          onClose={() => setShowAttachmentModal(null)}
          title="Invoice Receipt Attachment"
        >
          <View style={{ gap: 12 }}>
            <View style={styles.attachmentCard}>
              <Ionicons name="document-text" size={40} color="#635BFF" />
              <Text style={styles.attachmentName}>
                {showAttachmentModal.supplier.toLowerCase().replace(/[^a-z]/g, "")}_invoice.pdf
              </Text>
              <Text style={styles.attachmentSub}>
                Document Total: € {showAttachmentModal.cost.toFixed(2)} • Verified SDI Fattura
              </Text>
            </View>

            <CustomButton
              title="Download Receipt Copy"
              onPress={() => {
                Alert.alert("Downloaded", "Receipt file saved to device storage.");
                setShowAttachmentModal(null);
              }}
              variant="primary"
              icon={<Ionicons name="download-outline" size={16} color="#FFFFFF" />}
            />
          </View>
        </CustomModal>
      )}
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
  headerTitleWrap: {
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
  },
  headerSubtitle: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  headerButtonsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  exportReportBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  exportReportBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#374151",
  },
  exportDropdownMenu: {
    position: "absolute",
    top: 38,
    left: 0,
    width: 120,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 99,
  },
  exportOptionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  exportOptionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#374151",
  },
  exportDivider: {
    height: 1,
    backgroundColor: "#F3F4F6",
  },
  addExpenseBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#635BFF",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    shadowColor: "#635BFF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  addExpenseBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  headerDivider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginBottom: 10,
  },
  filtersGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 8,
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
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 40,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    color: "#111827",
  },
  expenseCardsList: {
    gap: 10,
  },
  expenseCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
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
    marginBottom: 8,
  },
  cardSalonInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  salonAvatarBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  cardSalonName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  cardDateText: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 1,
  },
  cardCostText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
  },
  cardMoreActionBtn: {
    padding: 4,
    marginTop: 2,
  },
  cardSupplierRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  cardSupplierLabel: {
    fontSize: 11,
    color: "#6B7280",
    fontWeight: "500",
  },
  cardSupplierValue: {
    fontSize: 11,
    fontWeight: "600",
    color: "#374151",
  },
  cardBadgesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 6,
  },
  badgePill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgePillText: {
    fontSize: 10,
    fontWeight: "700",
  },
  cardActionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 10,
    marginTop: 10,
  },
  cardActionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 7,
    paddingHorizontal: 6,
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
  modalMenuContent: {
    gap: 4,
  },
  modalMenuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  modalMenuText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1F2937",
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 4,
  },
  categoryPicker: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 6,
  },
  catOption: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: "#F3F4F6",
  },
  catOptionActive: {
    backgroundColor: "#EEECFF",
  },
  catOptionText: {
    fontSize: 10,
    color: "#4B5563",
  },
  catOptionTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  detailHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#F9FAFB",
    padding: 10,
    borderRadius: 10,
  },
  detailAvatarBox: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  detailSupplierName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  detailDateText: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 1,
  },
  detailCostText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
  },
  detailBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 12,
    gap: 8,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  detailLabel: {
    fontSize: 11,
    color: "#6B7280",
  },
  detailVal: {
    fontSize: 11,
    fontWeight: "600",
    color: "#111827",
  },
  attachmentCard: {
    backgroundColor: "#FAF9FF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#EEECFF",
    alignItems: "center",
    padding: 20,
  },
  attachmentName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
    marginTop: 8,
  },
  attachmentSub: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
    textAlign: "center",
  },
});
