import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as DocumentPicker from "expo-document-picker";
import { Ionicons } from "@expo/vector-icons";
import { TAXES_DATA, TaxItem, SALONS_DATA } from "@/data/mockAccountantData";
import CustomButton from "@/components/ui/CustomButton";
import CustomInput from "@/components/ui/CustomInput";
import CustomBottomSheet from "@/components/ui/CustomBottomSheet";

const { width } = Dimensions.get("window");

export default function TaxesScreen() {

  const [activeTab, setActiveTab] = useState<"Overview" | "Pending" | "History" | "Upload">("Overview");
  const [taxesList, setTaxesList] = useState<TaxItem[]>(TAXES_DATA);
  const [selectedTax, setSelectedTax] = useState<TaxItem | null>(null);
  const [selectedSalonFilter, setSelectedSalonFilter] = useState<string>("All");

  // New Tax Upload State
  const [newTaxName, setNewTaxName] = useState("");
  const [newTaxType, setNewTaxType] = useState<TaxItem["type"]>("VAT");
  const [newTaxPeriod, setNewTaxPeriod] = useState("Q3 2026");
  const [newTaxAmount, setNewTaxAmount] = useState("");
  const [newTaxDueDate, setNewTaxDueDate] = useState("30 Sep 2026");
  const [newTaxSalon, setNewTaxSalon] = useState(SALONS_DATA[0].name);
  const [attachedFile, setAttachedFile] = useState<{ name: string; uri: string; size: string } | null>(null);

  const pickDocument = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: ["application/pdf", "image/*"],
        copyToCacheDirectory: true,
      });

      if (!res.canceled) {
        const asset = res.assets[0];
        const sizeInMb = asset.size ? asset.size / (1024 * 1024) : 0;
        const sizeStr = asset.size
          ? sizeInMb >= 1
            ? `${sizeInMb.toFixed(2)} MB`
            : `${(asset.size / 1024).toFixed(0)} KB`
          : "Unknown size";

        setAttachedFile({
          name: asset.name,
          uri: asset.uri,
          size: sizeStr,
        });

        if (!newTaxName) {
          const nameWithoutExtension = asset.name.replace(/\.[^/.]+$/, "");
          setNewTaxName(nameWithoutExtension);
        }
      }
    } catch (err) {
      Alert.alert("Error", "Failed to select document.");
    }
  };

  const filteredTaxes = taxesList.filter((item) => {
    const matchesSalon = selectedSalonFilter === "All" || item.salon === selectedSalonFilter;
    if (activeTab === "Pending") {
      return matchesSalon && item.status === "Pending";
    }
    if (activeTab === "History") {
      return matchesSalon && item.status === "Paid";
    }
    return matchesSalon;
  });

  const pendingTaxes = taxesList.filter((t) => t.status === "Pending");
  const totalPendingAmount = pendingTaxes.reduce(
    (acc, curr) => acc + parseFloat(curr.amount.replace("€", "").replace(",", "")),
    0
  );

  const handleMarkAsPaid = (id: string) => {
    setTaxesList((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              status: "Paid" as const,
              receiptNumber: `F24-REC-${Date.now().toString().slice(-6)}`,
            }
          : t
      )
    );
    setSelectedTax(null);
    Alert.alert("Payment Recorded", "Tax payment recorded and marked as Paid.");
  };

  const handleUploadTaxSubmit = () => {
    if (!newTaxName || !newTaxAmount) {
      Alert.alert("Missing Information", "Please enter tax name and amount.");
      return;
    }

    const createdTax: TaxItem = {
      id: `tax_${Date.now()}`,
      name: newTaxName,
      type: newTaxType,
      period: newTaxPeriod,
      salon: newTaxSalon,
      amount: `€${parseFloat(newTaxAmount).toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      dueDate: newTaxDueDate,
      daysRemaining: 45,
      status: "Pending",
      formName: `Modello F24 - ${newTaxType}`,
    };

    setTaxesList([createdTax, ...taxesList]);
    setNewTaxName("");
    setNewTaxAmount("");
    setAttachedFile(null);
    Alert.alert("Tax Added", "New tax declaration has been recorded successfully.");
    setActiveTab("Overview");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>Tax & Compliance</Text>
          <Text style={styles.headerTitle}>Tax Declarations & F24</Text>
        </View>

        <View style={styles.complianceBadge}>
          <Ionicons name="shield-checkmark" size={16} color="#10B981" style={{ marginRight: 4 }} />
          <Text style={styles.complianceText}>100% Compliant</Text>
        </View>
      </View>

      {/* Sub Tabs */}
      <View style={styles.subTabsContainer}>
        {(["Overview", "Pending", "History", "Upload"] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.subTabButton, activeTab === tab && styles.subTabButtonActive]}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.8}
          >
            <Text style={[styles.subTabText, activeTab === tab && styles.subTabTextActive]}>
              {tab === "Pending" ? `Pending (${pendingTaxes.length})` : tab === "Upload" ? "New Tax" : tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={{ backgroundColor: "#F9FAFB" }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab !== "Upload" ? (
          <>
            {/* Urgent Deadline Countdown Card */}
            <View style={styles.urgentCard}>
              <View style={styles.urgentLeft}>
                <View style={styles.urgentTag}>
                  <Ionicons name="alarm-outline" size={14} color="#EF4444" style={{ marginRight: 4 }} />
                  <Text style={styles.urgentTagText}>Next Filing Deadline</Text>
                </View>
                <Text style={styles.urgentTitle}>Quarterly VAT Return (F24)</Text>
                <Text style={styles.urgentDate}>Due: 25 August 2026 • 11 Days Left</Text>
              </View>

              <View style={styles.urgentRight}>
                <Text style={styles.urgentAmount}>€8,450.00</Text>
                <TouchableOpacity
                  style={styles.payF24Btn}
                  onPress={() => {
                    const vatTax = taxesList.find((t) => t.id === "tax_1");
                    if (vatTax) setSelectedTax(vatTax);
                  }}
                  activeOpacity={0.8}
                >
                  <Text style={styles.payF24BtnText}>File & Pay</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Metrics Overview Summary */}
            <View style={styles.metricsRow}>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Total Due</Text>
                <Text style={[styles.metricVal, { color: "#EF4444" }]}>
                  €{totalPendingAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </Text>
                <Text style={styles.metricSub}>{pendingTaxes.length} Filings</Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Paid (YTD)</Text>
                <Text style={[styles.metricVal, { color: "#10B981" }]}>€17,480.00</Text>
                <Text style={styles.metricSub}>FY 2026</Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Next Filing</Text>
                <Text style={[styles.metricVal, { color: "#635BFF" }]}>25 Aug</Text>
                <Text style={styles.metricSub}>VAT Q2</Text>
              </View>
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

            {/* Tax Declarations List */}
            <View style={styles.taxList}>
              {filteredTaxes.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Ionicons name="calculator-outline" size={44} color="#9CA3AF" />
                  <Text style={styles.emptyCardText}>No tax declarations found.</Text>
                </View>
              ) : (
                filteredTaxes.map((tax) => (
                  <TouchableOpacity
                    key={tax.id}
                    style={styles.taxCard}
                    onPress={() => setSelectedTax(tax)}
                    activeOpacity={0.85}
                  >
                    <View style={styles.taxCardTop}>
                      <View style={styles.taxTypeBadge}>
                        <Text style={styles.taxTypeBadgeText}>{tax.type}</Text>
                      </View>
                      <View
                        style={[
                          styles.taxStatusBadge,
                          tax.status === "Paid"
                            ? styles.statusPaid
                            : tax.status === "Overdue"
                            ? styles.statusRejected
                            : styles.statusPending,
                        ]}
                      >
                        <Text
                          style={[
                            styles.taxStatusText,
                            tax.status === "Paid"
                              ? styles.statusTextPaid
                              : tax.status === "Overdue"
                              ? styles.statusTextRejected
                              : styles.statusTextPending,
                          ]}
                        >
                          {tax.status}
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.taxName}>{tax.name}</Text>
                    <Text style={styles.taxPeriod}>{tax.period} • {tax.formName}</Text>

                    <View style={styles.taxCardBottom}>
                      <View>
                        <Text style={styles.dueDateLabel}>Due Date</Text>
                        <Text style={styles.dueDateVal}>{tax.dueDate}</Text>
                      </View>

                      <View style={{ alignItems: "flex-end" }}>
                        <Text style={styles.taxAmountLabel}>Tax Payable</Text>
                        <Text style={styles.taxAmountVal}>{tax.amount}</Text>
                      </View>
                    </View>

                    <View style={styles.taxCardFooter}>
                      <View style={styles.salonTag}>
                        <Ionicons name="business-outline" size={12} color="#6B7280" />
                        <Text style={styles.salonTagText}>{tax.salon}</Text>
                      </View>

                      <TouchableOpacity
                        style={styles.detailsBtn}
                        onPress={() => setSelectedTax(tax)}
                        activeOpacity={0.7}
                      >
                        <Text style={styles.detailsBtnText}>View Details</Text>
                        <Ionicons name="chevron-forward" size={14} color="#635BFF" />
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </View>
          </>
        ) : (
          /* ================= NEW TAX UPLOAD FORM ================= */
          <View style={styles.uploadCard}>
            <Text style={styles.uploadTitle}>Record Tax Filing / F24</Text>
            <Text style={styles.uploadSub}>
              Register an upcoming tax obligation or upload a paid F24 receipt.
            </Text>

            <CustomInput
              label="Tax Description / Title *"
              placeholder="e.g. Q3 2026 VAT Advance"
              iconName="document-text-outline"
              value={newTaxName}
              onChangeText={setNewTaxName}
            />

            {/* Tax Category Picker */}
            <Text style={styles.fieldLabel}>Tax Category *</Text>
            <View style={styles.categoryPillsRow}>
              {(["VAT", "INPS Pension", "Regional Tax (IRAP)", "Corporate Tax (IRES)", "Withholding Tax"] as const).map(
                (cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.categoryPill,
                      newTaxType === cat && styles.categoryPillSelected,
                    ]}
                    onPress={() => setNewTaxType(cat)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.categoryPillText,
                        newTaxType === cat && styles.categoryPillTextSelected,
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                )
              )}
            </View>

            {/* Salon Picker */}
            <Text style={styles.fieldLabel}>Target Salon *</Text>
            <View style={styles.salonRadioGroup}>
              {SALONS_DATA.map((salon) => (
                <TouchableOpacity
                  key={salon.id}
                  style={[
                    styles.salonRadioItem,
                    newTaxSalon === salon.name && styles.salonRadioItemSelected,
                  ]}
                  onPress={() => setNewTaxSalon(salon.name)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={newTaxSalon === salon.name ? "radio-button-on" : "radio-button-off"}
                    size={18}
                    color={newTaxSalon === salon.name ? "#635BFF" : "#9CA3AF"}
                  />
                  <Text
                    style={[
                      styles.salonRadioText,
                      newTaxSalon === salon.name && styles.salonRadioTextSelected,
                    ]}
                  >
                    {salon.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <CustomInput
              label="Tax Amount (€) *"
              placeholder="4500.00"
              iconName="cash-outline"
              keyboardType="numeric"
              value={newTaxAmount}
              onChangeText={setNewTaxAmount}
            />

            <CustomInput
              label="Filing Due Date *"
              placeholder="30 Sep 2026"
              iconName="calendar-outline"
              value={newTaxDueDate}
              onChangeText={setNewTaxDueDate}
            />

            {/* File Attachment Box */}
            <Text style={styles.fieldLabel}>Attach F24 PDF / Electronic Receipt</Text>
            <TouchableOpacity
              style={[
                styles.filePickerBox,
                !!attachedFile && styles.filePickerBoxSelected,
              ]}
              onPress={pickDocument}
              activeOpacity={0.8}
            >
              <Ionicons
                name={attachedFile ? "document-attach" : "cloud-upload-outline"}
                size={32}
                color={attachedFile ? "#10B981" : "#635BFF"}
              />
              <Text style={styles.filePickerTitle}>
                {attachedFile ? attachedFile.name : "Tap to select F24 document"}
              </Text>
              <Text style={styles.filePickerSub}>
                {attachedFile ? `${attachedFile.size} • Tap to change` : "PDF or high-res image (max 10MB)"}
              </Text>
            </TouchableOpacity>

            <CustomButton
              title="Save & Schedule Tax Filing"
              onPress={handleUploadTaxSubmit}
              style={{ marginTop: 24 }}
            />
          </View>
        )}
      </ScrollView>

      {/* Tax Details & Payment Action Bottom Sheet */}
      <CustomBottomSheet
        visible={!!selectedTax}
        onClose={() => setSelectedTax(null)}
        title="Tax Declaration Details"
      >
        {selectedTax && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.modalTaxBanner}>
              <View style={styles.modalTaxBannerLeft}>
                <Text style={styles.modalTaxName}>{selectedTax.name}</Text>
                <Text style={styles.modalTaxPeriod}>{selectedTax.period} • {selectedTax.salon}</Text>
              </View>
              <Text style={styles.modalTaxAmount}>{selectedTax.amount}</Text>
            </View>

            <View style={styles.modalDetailsBox}>
              <View style={styles.modalDetailRow}>
                <Text style={styles.modalDetailLabel}>Form Type:</Text>
                <Text style={styles.modalDetailVal}>{selectedTax.formName}</Text>
              </View>
              <View style={styles.modalDetailRow}>
                <Text style={styles.modalDetailLabel}>Due Date:</Text>
                <Text style={styles.modalDetailVal}>{selectedTax.dueDate}</Text>
              </View>
              <View style={styles.modalDetailRow}>
                <Text style={styles.modalDetailLabel}>Status:</Text>
                <Text
                  style={[
                    styles.modalDetailVal,
                    { color: selectedTax.status === "Paid" ? "#10B981" : "#EF4444" },
                  ]}
                >
                  {selectedTax.status}
                </Text>
              </View>
              {selectedTax.receiptNumber && (
                <View style={styles.modalDetailRow}>
                  <Text style={styles.modalDetailLabel}>Receipt Ref:</Text>
                  <Text style={styles.modalDetailVal}>{selectedTax.receiptNumber}</Text>
                </View>
              )}
            </View>

            {/* Actions */}
            <View style={styles.modalBtnContainer}>
              {selectedTax.status === "Pending" ? (
                <TouchableOpacity
                  style={styles.payTaxBtn}
                  onPress={() => handleMarkAsPaid(selectedTax.id)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                  <Text style={styles.payTaxBtnText}>Mark F24 as Paid & Reconciled</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.downloadReceiptBtn}
                  onPress={() => {
                    Alert.alert("Download Receipt", "F24 Tax Payment Receipt downloaded successfully.");
                  }}
                  activeOpacity={0.8}
                >
                  <Ionicons name="download-outline" size={18} color="#635BFF" style={{ marginRight: 6 }} />
                  <Text style={styles.downloadReceiptBtnText}>Download Quietanza F24</Text>
                </TouchableOpacity>
              )}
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
  complianceBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#A7F3D0",
  },
  complianceText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#10B981",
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
    fontSize: 12,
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
  urgentCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FEF2F2",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  urgentLeft: {
    flex: 1,
    marginRight: 10,
  },
  urgentTag: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  urgentTagText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#EF4444",
    textTransform: "uppercase",
  },
  urgentTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 2,
  },
  urgentDate: {
    fontSize: 11,
    color: "#7F1D1D",
  },
  urgentRight: {
    alignItems: "flex-end",
  },
  urgentAmount: {
    fontSize: 16,
    fontWeight: "800",
    color: "#EF4444",
    marginBottom: 8,
  },
  payF24Btn: {
    backgroundColor: "#EF4444",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  payF24BtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  metricsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  metricBox: {
    width: (width - 48) / 3,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
  },
  metricLabel: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "500",
    marginBottom: 4,
  },
  metricVal: {
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 2,
  },
  metricSub: {
    fontSize: 9,
    color: "#9CA3AF",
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
  taxList: {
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
  taxCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  taxCardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  taxTypeBadge: {
    backgroundColor: "#EEECFF",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  taxTypeBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#635BFF",
  },
  taxStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusPaid: {
    backgroundColor: "#ECFDF5",
  },
  statusPending: {
    backgroundColor: "#FFFBEB",
  },
  statusRejected: {
    backgroundColor: "#FEF2F2",
  },
  taxStatusText: {
    fontSize: 10,
    fontWeight: "700",
  },
  statusTextPaid: {
    color: "#10B981",
  },
  statusTextPending: {
    color: "#F59E0B",
  },
  statusTextRejected: {
    color: "#EF4444",
  },
  taxName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 2,
  },
  taxPeriod: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 12,
  },
  taxCardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  dueDateLabel: {
    fontSize: 10,
    color: "#6B7280",
    marginBottom: 2,
  },
  dueDateVal: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1F2937",
  },
  taxAmountLabel: {
    fontSize: 10,
    color: "#6B7280",
    marginBottom: 2,
  },
  taxAmountVal: {
    fontSize: 15,
    fontWeight: "800",
    color: "#635BFF",
  },
  taxCardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  salonTag: {
    flexDirection: "row",
    alignItems: "center",
  },
  salonTagText: {
    fontSize: 11,
    color: "#6B7280",
    marginLeft: 4,
  },
  detailsBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  detailsBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
    marginRight: 2,
  },

  // Upload Form
  uploadCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  uploadTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 4,
  },
  uploadSub: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 18,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
  },
  categoryPillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  categoryPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  categoryPillSelected: {
    backgroundColor: "#EEECFF",
    borderColor: "#635BFF",
  },
  categoryPillText: {
    fontSize: 12,
    color: "#4B5563",
    fontWeight: "500",
  },
  categoryPillTextSelected: {
    color: "#635BFF",
    fontWeight: "700",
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
  filePickerBox: {
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#635BFF",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EEECFF15",
  },
  filePickerBoxSelected: {
    borderColor: "#10B981",
    backgroundColor: "#ECFDF5",
  },
  filePickerTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1F2937",
    marginTop: 8,
    textAlign: "center",
  },
  filePickerSub: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 2,
  },

  // Modal
  modalTaxBanner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  modalTaxBannerLeft: {
    flex: 1,
    marginRight: 10,
  },
  modalTaxName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },
  modalTaxPeriod: {
    fontSize: 12,
    color: "#635BFF",
    marginTop: 2,
  },
  modalTaxAmount: {
    fontSize: 18,
    fontWeight: "800",
    color: "#635BFF",
  },
  modalDetailsBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  modalDetailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  modalDetailLabel: {
    fontSize: 13,
    color: "#6B7280",
  },
  modalDetailVal: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1F2937",
  },
  modalBtnContainer: {
    marginBottom: 20,
  },
  payTaxBtn: {
    flexDirection: "row",
    backgroundColor: "#10B981",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  payTaxBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  downloadReceiptBtn: {
    flexDirection: "row",
    backgroundColor: "#EEECFF",
    borderWidth: 1.5,
    borderColor: "#635BFF",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  downloadReceiptBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#635BFF",
  },
});
