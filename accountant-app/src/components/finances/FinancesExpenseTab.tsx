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

  const [selectedExpense, setSelectedExpense] = useState<ExpenseItem | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // New Expense Form State
  const [newSupplier, setNewSupplier] = useState("");
  const [newCost, setNewCost] = useState("");
  const [newCategory, setNewCategory] = useState("Products");
  const [newMethod, setNewMethod] = useState<ExpenseItem["paymentMethod"]>("Credit Card");
  const [newNote, setNewNote] = useState("");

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

    const created: ExpenseItem = {
      id: `exp-${Date.now()}`,
      date: "Today, Just now",
      salon: "Glamour Beauty Roma",
      macroCategory: (newCategory as any) || "Products",
      category: "Operational Supply",
      cost: parseFloat(newCost) || 0,
      supplier: newSupplier,
      paymentMethod: newMethod,
      note: newNote || "Standard branch expenditure",
      hasAttachment: false,
      avatarEmoji: "🧾",
    };

    setExpenses([created, ...expenses]);
    setNewSupplier("");
    setNewCost("");
    setNewNote("");
    setIsAddOpen(false);
    Alert.alert("Expense Added", "New operational expense has been logged successfully.");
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
      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color="#9CA3AF" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search expenses, supplier, category..."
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

      {/* Action Row with + Add Expense Button */}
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
          style={styles.addExpenseBtn}
          onPress={() => setIsAddOpen(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={16} color="#FFFFFF" />
          <Text style={styles.addExpenseBtnText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* Expenses Cards List */}
      <View style={styles.expensesList}>
        {filteredExpenses.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="receipt-outline" size={44} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No expenses found</Text>
            <Text style={styles.emptySub}>Try adjusting your search query or category filter.</Text>
          </View>
        ) : (
          filteredExpenses.map((item) => {
            const badgeSty = getMacroBadgeStyle(item.macroCategory);

            return (
              <TouchableOpacity
                key={item.id}
                style={styles.expenseCard}
                onPress={() => setSelectedExpense(item)}
                activeOpacity={0.8}
              >
                {/* Top Row */}
                <View style={styles.cardTopRow}>
                  <View style={styles.supplierWrap}>
                    <View style={[styles.macroBadge, { backgroundColor: badgeSty.bg }]}>
                      <Text style={[styles.macroBadgeText, { color: badgeSty.text }]}>
                        {item.macroCategory}
                      </Text>
                    </View>
                    <View style={{ flex: 1, marginHorizontal: 8 }}>
                      <Text style={styles.supplierName} numberOfLines={1}>
                        {item.supplier}
                      </Text>
                      <Text style={styles.salonText} numberOfLines={1}>
                        {item.salon} • {item.date}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.costVal}>€{item.cost.toFixed(2)}</Text>
                </View>

                {/* Note / Details */}
                {item.note && (
                  <Text style={styles.noteText} numberOfLines={2}>
                    {item.note}
                  </Text>
                )}

                {/* Footer Info */}
                <View style={styles.cardFooter}>
                  <View style={styles.paymentMethodTag}>
                    <Ionicons name="card-outline" size={12} color="#6B7280" style={{ marginRight: 4 }} />
                    <Text style={styles.paymentMethodText}>{item.paymentMethod}</Text>
                  </View>

                  {item.hasAttachment && (
                    <View style={styles.attachmentTag}>
                      <Ionicons name="document-attach" size={12} color="#635BFF" style={{ marginRight: 3 }} />
                      <Text style={styles.attachmentText}>Invoice Attached</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </View>

      {/* ================= MODALS ================= */}

      {/* 1. View Expense Modal */}
      {selectedExpense && (
        <CustomModal
          visible={!!selectedExpense}
          onClose={() => setSelectedExpense(null)}
          title="Expense Transaction"
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <View style={styles.modalBanner}>
              <Text style={{ fontSize: 26, marginRight: 10 }}>{selectedExpense.avatarEmoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.modalSupplier}>{selectedExpense.supplier}</Text>
                <Text style={styles.modalCategory}>{selectedExpense.macroCategory} • {selectedExpense.category}</Text>
              </View>
            </View>

            <View style={styles.modalInfoBox}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Disbursed Amount:</Text>
                <Text style={[styles.modalVal, { color: "#EF4444", fontWeight: "800" }]}>
                  €{selectedExpense.cost.toFixed(2)}
                </Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Branch Salon:</Text>
                <Text style={styles.modalVal}>{selectedExpense.salon}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Payment Method:</Text>
                <Text style={styles.modalVal}>{selectedExpense.paymentMethod}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Date Processed:</Text>
                <Text style={styles.modalVal}>{selectedExpense.date}</Text>
              </View>
            </View>

            {selectedExpense.note && (
              <View>
                <Text style={styles.inputHeading}>Accountant Notes</Text>
                <View style={styles.noteBox}>
                  <Text style={styles.noteBoxText}>{selectedExpense.note}</Text>
                </View>
              </View>
            )}

            <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
              <CustomButton
                title="Close"
                onPress={() => setSelectedExpense(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              {selectedExpense.hasAttachment && (
                <CustomButton
                  title="View PDF"
                  onPress={() => {
                    Alert.alert("Invoice Document", `Opening ${selectedExpense.attachmentName}...`);
                    setSelectedExpense(null);
                  }}
                  variant="primary"
                  style={{ flex: 1 }}
                />
              )}
            </View>
          </View>
        </CustomModal>
      )}

      {/* 2. Add Expense Modal */}
      {isAddOpen && (
        <CustomModal
          visible={isAddOpen}
          onClose={() => setIsAddOpen(false)}
          title="Record Operational Expense"
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 16 }}
          >
            <CustomInput
              label="Supplier / Vendor Name *"
              value={newSupplier}
              onChangeText={setNewSupplier}
              placeholder="e.g. L'Oréal, Enel, TIM Business"
            />
            <CustomInput
              label="Cost Amount (€) *"
              value={newCost}
              onChangeText={setNewCost}
              placeholder="e.g. 450.00"
              keyboardType="numeric"
            />

            <Text style={styles.inputHeading}>Macro Category *</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8, marginBottom: 14 }}
            >
              {MACRO_CATEGORIES.filter((c) => c !== "All").map((c) => (
                <TouchableOpacity
                  key={c}
                  style={[
                    styles.formCatPill,
                    newCategory === c && styles.formCatPillActive,
                  ]}
                  onPress={() => setNewCategory(c)}
                >
                  <Text
                    style={[
                      styles.formCatPillText,
                      newCategory === c && styles.formCatPillTextActive,
                    ]}
                  >
                    {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <CustomInput
              label="Description / Purpose"
              value={newNote}
              onChangeText={setNewNote}
              placeholder="Add memo or itemized notes..."
            />

            <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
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
          </ScrollView>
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
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  macroPillsContent: {
    gap: 8,
  },
  macroPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  macroPillActive: {
    backgroundColor: "#EEECFF",
    borderColor: "#635BFF",
  },
  macroPillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  macroPillTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  addExpenseBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#635BFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    flexShrink: 0,
  },
  addExpenseBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
    marginLeft: 2,
  },
  expensesList: {
    gap: 12,
  },
  expenseCard: {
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
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  supplierWrap: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  macroBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  macroBadgeText: {
    fontSize: 10,
    fontWeight: "800",
  },
  supplierName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  salonText: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 1,
  },
  costVal: {
    fontSize: 14,
    fontWeight: "800",
    color: "#EF4444",
  },
  noteText: {
    fontSize: 11,
    color: "#4B5563",
    lineHeight: 16,
    marginBottom: 10,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 8,
  },
  paymentMethodTag: {
    flexDirection: "row",
    alignItems: "center",
  },
  paymentMethodText: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "600",
  },
  attachmentTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  attachmentText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#635BFF",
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
  modalSupplier: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  modalCategory: {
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
  inputHeading: {
    fontSize: 12,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 6,
    marginTop: 2,
  },
  noteBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  noteBoxText: {
    fontSize: 12,
    color: "#4B5563",
    lineHeight: 18,
  },
  formCatPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  formCatPillActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  formCatPillText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#4B5563",
  },
  formCatPillTextActive: {
    color: "#FFFFFF",
  },
});
