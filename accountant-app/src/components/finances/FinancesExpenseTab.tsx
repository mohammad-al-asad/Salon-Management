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

const MACRO_CATEGORIES = [
  "All",
  "Products",
  "HR",
  "Taxes",
  "Services",
  "Consumables",
  "Utilities",
  "Internet",
];

export default function FinancesExpenseTab() {
  const [expenses, setExpenses] = useState<ExpenseItem[]>(INITIAL_EXPENSES);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMacro, setSelectedMacro] = useState("All");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  const [selectedExpense, setSelectedExpense] = useState<ExpenseItem | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [showAttachmentModal, setShowAttachmentModal] = useState<ExpenseItem | null>(null);
  const [budgetExceededPending, setBudgetExceededPending] = useState<ExpenseItem | null>(null);

  // New Expense Form State
  const [newSupplier, setNewSupplier] = useState("");
  const [newCost, setNewCost] = useState("");
  const [newCategory, setNewCategory] = useState("Products");
  const [newMethod, setNewMethod] = useState<ExpenseItem["paymentMethod"]>("Credit Card");
  const [newNote, setNewNote] = useState("");
  const [isTaxDeductible, setIsTaxDeductible] = useState(true);
  const [hasSimulatedAttachment, setHasSimulatedAttachment] = useState(false);

  const filteredExpenses = expenses.filter((item) => {
    const matchesSearch =
      item.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.salon.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMacro = selectedMacro === "All" || item.macroCategory === selectedMacro;
    return matchesSearch && matchesMacro;
  });

  const handleAddExpenseSubmit = () => {
    if (!newSupplier.trim() || !newCost.trim()) {
      Alert.alert("Missing Fields", "Please enter a supplier name and expense amount.");
      return;
    }

    const costNum = parseFloat(newCost) || 0;

    const created: ExpenseItem = {
      id: `exp-${Date.now()}`,
      date: "Today, Just now",
      salon: "Glamour Beauty Roma",
      macroCategory: (newCategory as any) || "Products",
      category: isTaxDeductible ? "Tax Deductible Supply" : "Standard Operational",
      cost: costNum,
      supplier: newSupplier,
      paymentMethod: newMethod,
      note: newNote || "Standard branch expenditure",
      hasAttachment: hasSimulatedAttachment,
      avatarEmoji: "🧾",
    };

    // Trigger Budget Warning if cost is significant (> €400)
    if (costNum > 400) {
      setBudgetExceededPending(created);
      setIsAddOpen(false);
      return;
    }

    setExpenses([created, ...expenses]);
    resetForm();
    setIsAddOpen(false);
    Alert.alert("Expense Added", "New operational expense has been logged successfully.");
  };

  const confirmBudgetExceededExpense = () => {
    if (budgetExceededPending) {
      setExpenses([budgetExceededPending, ...expenses]);
      setBudgetExceededPending(null);
      resetForm();
      Alert.alert("Expense Authorized", "Expense logged with budget override notation.");
    }
  };

  const resetForm = () => {
    setNewSupplier("");
    setNewCost("");
    setNewNote("");
    setIsTaxDeductible(true);
    setHasSimulatedAttachment(false);
  };

  const getMacroBadgeStyle = (macro: ExpenseItem["macroCategory"]) => {
    switch (macro) {
      case "Products":
        return { bg: "#EEECFF", text: "#635BFF" };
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
        return { bg: "#F1F5F9", text: "#475569" };
      default:
        return { bg: "#F3F4F6", text: "#4B5563" };
    }
  };

  return (
    <View style={styles.container}>
      {/* Search & View Mode Switcher */}
      <View style={styles.topControlsRow}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={16} color="#9CA3AF" style={{ marginRight: 6 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search expenses, supplier..."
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

        {/* List / Grid Toggle */}
        <View style={styles.viewModeToggle}>
          <TouchableOpacity
            style={[styles.viewModeBtn, viewMode === "list" && styles.viewModeBtnActive]}
            onPress={() => setViewMode("list")}
            activeOpacity={0.7}
          >
            <Ionicons name="list" size={16} color={viewMode === "list" ? "#635BFF" : "#9CA3AF"} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.viewModeBtn, viewMode === "grid" && styles.viewModeBtnActive]}
            onPress={() => setViewMode("grid")}
            activeOpacity={0.7}
          >
            <Ionicons name="grid" size={15} color={viewMode === "grid" ? "#635BFF" : "#9CA3AF"} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Action Row with + Add Expense Button & Filters */}
      <View style={styles.actionRow}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.macroPillsContent}
        >
          {MACRO_CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.macroPill,
                selectedMacro === cat && styles.macroPillActive,
              ]}
              onPress={() => setSelectedMacro(cat)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.macroPillText,
                  selectedMacro === cat && styles.macroPillTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => setIsAddOpen(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={18} color="#FFFFFF" />
          <Text style={styles.addBtnText}>Log Expense</Text>
        </TouchableOpacity>
      </View>

      {/* Expenses Container (List or Grid) */}
      {viewMode === "list" ? (
        <View style={styles.expensesList}>
          {filteredExpenses.map((item) => {
            const badge = getMacroBadgeStyle(item.macroCategory);

            return (
              <TouchableOpacity
                key={item.id}
                style={styles.expenseCard}
                onPress={() => setSelectedExpense(item)}
                activeOpacity={0.8}
              >
                <View style={styles.cardTop}>
                  <View style={styles.supplierAvatar}>
                    <Text style={{ fontSize: 18 }}>{item.avatarEmoji}</Text>
                  </View>

                  <View style={{ flex: 1, marginHorizontal: 8 }}>
                    <Text style={styles.supplierName} numberOfLines={1}>
                      {item.supplier}
                    </Text>
                    <Text style={styles.categorySub} numberOfLines={1}>
                      {item.category} • {item.salon}
                    </Text>
                    <Text style={styles.dateText}>{item.date}</Text>
                  </View>

                  <View style={styles.costCol}>
                    <Text style={styles.costVal}>-€{item.cost.toFixed(2)}</Text>
                    <View style={[styles.badgePill, { backgroundColor: badge.bg }]}>
                      <Text style={[styles.badgeText, { color: badge.text }]}>
                        {item.macroCategory}
                      </Text>
                    </View>
                  </View>
                </View>

                {item.hasAttachment && (
                  <TouchableOpacity
                    style={styles.attachmentLink}
                    onPress={() => setShowAttachmentModal(item)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="attach" size={12} color="#635BFF" />
                    <Text style={styles.attachmentLinkText}>View Invoiced Receipt</Text>
                  </TouchableOpacity>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      ) : (
        <View style={styles.expensesGrid}>
          {filteredExpenses.map((item) => {
            const badge = getMacroBadgeStyle(item.macroCategory);

            return (
              <TouchableOpacity
                key={item.id}
                style={styles.gridCard}
                onPress={() => setSelectedExpense(item)}
                activeOpacity={0.8}
              >
                <View style={styles.gridTop}>
                  <View style={styles.supplierAvatar}>
                    <Text style={{ fontSize: 16 }}>{item.avatarEmoji}</Text>
                  </View>
                  <View style={[styles.badgePill, { backgroundColor: badge.bg }]}>
                    <Text style={[styles.badgeText, { color: badge.text }]}>
                      {item.macroCategory}
                    </Text>
                  </View>
                </View>

                <Text style={styles.supplierName} numberOfLines={1}>
                  {item.supplier}
                </Text>
                <Text style={styles.dateText}>{item.date}</Text>
                <Text style={styles.gridCost}>-€{item.cost.toFixed(2)}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* Add Expense Modal with Tax Deductible & Attachment */}
      <CustomModal
        visible={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Log Operational Expense"
      >
        <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 480 }}>
          <View style={{ gap: 10, paddingTop: 4 }}>
            <CustomInput
              label="Supplier / Vendor Name *"
              value={newSupplier}
              onChangeText={setNewSupplier}
              placeholder="e.g. L'Oréal Paris, Enel Energia"
              iconName="business-outline"
            />

            <CustomInput
              label="Cost Amount (€) *"
              value={newCost}
              onChangeText={setNewCost}
              placeholder="e.g. 150.00"
              keyboardType="decimal-pad"
              iconName="cash-outline"
            />

            <Text style={styles.fieldLabel}>Macro Category</Text>
            <View style={styles.categoryPicker}>
              {MACRO_CATEGORIES.filter((c) => c !== "All").map((c) => (
                <TouchableOpacity
                  key={c}
                  style={[
                    styles.catOption,
                    newCategory === c && styles.catOptionActive,
                  ]}
                  onPress={() => setNewCategory(c)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.catOptionText,
                      newCategory === c && styles.catOptionTextActive,
                    ]}
                  >
                    {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Tax Deductible Checkbox matching web */}
            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setIsTaxDeductible(!isTaxDeductible)}
              activeOpacity={0.8}
            >
              <View style={[styles.checkbox, isTaxDeductible && styles.checkboxActive]}>
                {isTaxDeductible && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.checkboxTitle}>100% Tax Deductible (Deducibile / Detraibile)</Text>
                <Text style={styles.checkboxSub}>Qualifies for Italian company income tax write-off</Text>
              </View>
            </TouchableOpacity>

            {/* File Attachment simulation */}
            <TouchableOpacity
              style={[
                styles.attachFileBtn,
                hasSimulatedAttachment && styles.attachFileBtnActive,
              ]}
              onPress={() => setHasSimulatedAttachment(!hasSimulatedAttachment)}
              activeOpacity={0.8}
            >
              <Ionicons
                name={hasSimulatedAttachment ? "checkmark-circle" : "document-attach-outline"}
                size={18}
                color={hasSimulatedAttachment ? "#10B981" : "#635BFF"}
              />
              <Text
                style={[
                  styles.attachFileBtnText,
                  hasSimulatedAttachment && { color: "#10B981" },
                ]}
              >
                {hasSimulatedAttachment ? "Invoice File Attached (PDF)" : "+ Attach Supplier Receipt / Invoice"}
              </Text>
            </TouchableOpacity>

            <CustomInput
              label="Internal Accountant Note"
              value={newNote}
              onChangeText={setNewNote}
              placeholder="e.g. Batch salon shampoo restock"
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

      {/* Budget Exceeded Warning Modal matching web BudgetExceededModal.tsx */}
      {budgetExceededPending && (
        <CustomModal
          visible={!!budgetExceededPending}
          onClose={() => setBudgetExceededPending(null)}
          title="⚠️ Budget Limit Exceeded"
        >
          <View style={{ gap: 12 }}>
            <View style={styles.warningBox}>
              <Ionicons name="alert-circle" size={24} color="#DC2626" />
              <View style={{ flex: 1, marginLeft: 8 }}>
                <Text style={styles.warningTitle}>Category Threshold Reached</Text>
                <Text style={styles.warningDesc}>
                  Adding €{budgetExceededPending.cost.toFixed(2)} to {budgetExceededPending.macroCategory} will cause this branch&apos;s monthly allocation to exceed 100%.
                </Text>
              </View>
            </View>

            <View style={styles.auditRow}>
              <Text style={styles.auditLabel}>Supplier:</Text>
              <Text style={styles.auditVal}>{budgetExceededPending.supplier}</Text>
            </View>
            <View style={styles.auditRow}>
              <Text style={styles.auditLabel}>Over-budget Amount:</Text>
              <Text style={[styles.auditVal, { color: "#DC2626", fontWeight: "800" }]}>
                €{budgetExceededPending.cost.toFixed(2)}
              </Text>
            </View>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 6 }}>
              <CustomButton
                title="Reject / Cancel"
                onPress={() => setBudgetExceededPending(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Authorize Override"
                onPress={confirmBudgetExceededExpense}
                variant="primary"
                style={{ flex: 1, backgroundColor: "#DC2626" }}
              />
            </View>
          </View>
        </CustomModal>
      )}

      {/* Attachment Preview Modal */}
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
                {showAttachmentModal.supplier.toLowerCase().replace(/[^a-z]/g, "")}_invoice_2025.pdf
              </Text>
              <Text style={styles.attachmentSub}>
                Document Total: €{showAttachmentModal.cost.toFixed(2)} • Verified SDI Fattura
              </Text>
            </View>

            <CustomButton
              title="Download Receipt Copy"
              onPress={() => {
                Alert.alert("Downloaded", "File saved to device.");
                setShowAttachmentModal(null);
              }}
              variant="primary"
            />
          </View>
        </CustomModal>
      )}

      {/* Expense Detail Modal */}
      {selectedExpense && (
        <CustomModal
          visible={!!selectedExpense}
          onClose={() => setSelectedExpense(null)}
          title="Expense Audit Record"
        >
          <View style={{ gap: 10 }}>
            <View style={styles.expenseDetailHeader}>
              <Text style={{ fontSize: 24 }}>{selectedExpense.avatarEmoji}</Text>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.expenseDetailSupplier}>{selectedExpense.supplier}</Text>
                <Text style={styles.expenseDetailDate}>{selectedExpense.date}</Text>
              </View>
              <Text style={styles.expenseDetailCost}>-€{selectedExpense.cost.toFixed(2)}</Text>
            </View>

            <View style={styles.detailBox}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Macro Category:</Text>
                <Text style={styles.detailVal}>{selectedExpense.macroCategory}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Payment Method:</Text>
                <Text style={styles.detailVal}>{selectedExpense.paymentMethod}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Salon Branch:</Text>
                <Text style={styles.detailVal}>{selectedExpense.salon}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Internal Note:</Text>
                <Text style={styles.detailVal}>{selectedExpense.note}</Text>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
    paddingBottom: 28,
  },
  topControlsRow: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  searchBar: {
    flex: 1,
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
  viewModeToggle: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 3,
  },
  viewModeBtn: {
    padding: 6,
    borderRadius: 7,
  },
  viewModeBtnActive: {
    backgroundColor: "#EEECFF",
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  macroPillsContent: {
    gap: 6,
  },
  macroPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  macroPillActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  macroPillText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#4B5563",
  },
  macroPillTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#635BFF",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
  },
  addBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  expensesList: {
    gap: 8,
  },
  expenseCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
  },
  supplierAvatar: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  supplierName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  categorySub: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 1,
  },
  dateText: {
    fontSize: 9,
    color: "#9CA3AF",
    marginTop: 2,
  },
  costCol: {
    alignItems: "flex-end",
  },
  costVal: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
  },
  badgePill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 3,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: "700",
  },
  attachmentLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 8,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  attachmentLinkText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#635BFF",
  },
  expensesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  gridCard: {
    width: "48.5%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  gridTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  gridCost: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
    marginTop: 4,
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
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: "#F3F4F6",
  },
  catOptionActive: {
    backgroundColor: "#EEECFF",
  },
  catOptionText: {
    fontSize: 11,
    color: "#4B5563",
  },
  catOptionTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginVertical: 4,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: "#D1D5DB",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  checkboxActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  checkboxTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  checkboxSub: {
    fontSize: 10,
    color: "#6B7280",
  },
  attachFileBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#F9FAFB",
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderStyle: "dashed",
    marginVertical: 4,
  },
  attachFileBtnActive: {
    backgroundColor: "#ECFDF5",
    borderColor: "#10B981",
  },
  attachFileBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  warningBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF2F2",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#FEE2E2",
  },
  warningTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#B91C1C",
  },
  warningDesc: {
    fontSize: 11,
    color: "#7F1D1D",
    marginTop: 1,
  },
  auditRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  auditLabel: {
    fontSize: 11,
    color: "#6B7280",
  },
  auditVal: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
  },
  attachmentCard: {
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    gap: 6,
  },
  attachmentName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  attachmentSub: {
    fontSize: 10,
    color: "#6B7280",
  },
  expenseDetailHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 12,
    borderRadius: 12,
  },
  expenseDetailSupplier: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  expenseDetailDate: {
    fontSize: 10,
    color: "#6B7280",
  },
  expenseDetailCost: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
  },
  detailBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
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
});
