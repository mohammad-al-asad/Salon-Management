import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import {
  SALARIES_DATA,
  EmployeeSalary,
  SALONS_DATA,
} from "@/data/mockAccountantData";
import CustomButton from "@/components/ui/CustomButton";
import CustomInput from "@/components/ui/CustomInput";
import CustomBottomSheet from "@/components/ui/CustomBottomSheet";

const { width } = Dimensions.get("window");

export default function SalariesScreen() {

  const [activeTab, setActiveTab] = useState<"Overview" | "Pending" | "History" | "Upload">("Overview");
  const [salariesList, setSalariesList] = useState<EmployeeSalary[]>(SALARIES_DATA);
  const [selectedSalary, setSelectedSalary] = useState<EmployeeSalary | null>(null);
  const [selectedSalonFilter, setSelectedSalonFilter] = useState<string>("All");

  // Upload Form State
  const [uploadStaffName, setUploadStaffName] = useState("");
  const [uploadRole, setUploadRole] = useState("Hair Stylist");
  const [uploadBase, setUploadBase] = useState("");
  const [uploadBonus, setUploadBonus] = useState("");
  const [uploadSalon, setUploadSalon] = useState(SALONS_DATA[0].name);
  const [uploadFileSelected, setUploadFileSelected] = useState(false);
  const [showUploadSuccess, setShowUploadSuccess] = useState(false);

  // Filter list
  const filteredSalaries = salariesList.filter((item) => {
    const matchesSalon = selectedSalonFilter === "All" || item.salon === selectedSalonFilter;
    if (activeTab === "Pending") {
      return matchesSalon && item.status === "Pending";
    }
    if (activeTab === "History") {
      return matchesSalon && (item.status === "Paid" || item.status === "Approved");
    }
    return matchesSalon;
  });

  const totalPayroll = salariesList.reduce((acc, curr) => acc + curr.netPay, 0);
  const pendingCount = salariesList.filter((s) => s.status === "Pending").length;
  const pendingAmount = salariesList
    .filter((s) => s.status === "Pending")
    .reduce((acc, curr) => acc + curr.netPay, 0);
  const paidCount = salariesList.filter((s) => s.status === "Paid").length;

  const handleUpdateStatus = (id: string, newStatus: "Approved" | "Paid" | "Rejected") => {
    setSalariesList((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
    );
    setSelectedSalary(null);
    Alert.alert("Status Updated", `Salary status changed to ${newStatus}.`);
  };

  const handleApproveAllPending = () => {
    setSalariesList((prev) =>
      prev.map((s) => (s.status === "Pending" ? { ...s, status: "Approved" } : s))
    );
    Alert.alert("Success", "All pending salaries have been approved!");
  };

  const handleUploadSubmit = () => {
    if (!uploadStaffName || !uploadBase) {
      Alert.alert("Missing Fields", "Please enter staff name and base salary amount.");
      return;
    }
    const base = parseFloat(uploadBase) || 0;
    const bonus = parseFloat(uploadBonus) || 0;
    const deductions = Math.round(base * 0.18);
    const net = base + bonus - deductions;

    const newSalary: EmployeeSalary = {
      id: `sal_${Date.now()}`,
      name: uploadStaffName,
      role: uploadRole,
      salon: uploadSalon,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&auto=format&fit=crop",
      month: "August 2026",
      baseSalary: base,
      commission: 0,
      bonus: bonus,
      deductions: deductions,
      netPay: net,
      status: "Pending",
      iban: "IT60 X054 2811 1010 0000 9999 888",
    };

    setSalariesList([newSalary, ...salariesList]);
    setUploadStaffName("");
    setUploadBase("");
    setUploadBonus("");
    setUploadFileSelected(false);
    setShowUploadSuccess(true);
    setActiveTab("Overview");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Screen Top Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>Payroll Management</Text>
          <Text style={styles.headerTitle}>Staff Salaries</Text>
        </View>

        {pendingCount > 0 && (
          <TouchableOpacity
            style={styles.bulkApproveBtn}
            onPress={handleApproveAllPending}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark-done" size={16} color="#FFFFFF" style={{ marginRight: 4 }} />
            <Text style={styles.bulkApproveText}>Approve ({pendingCount})</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Sub Tabs Bar */}
      <View style={styles.subTabsContainer}>
        {(["Overview", "Pending", "History", "Upload"] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.subTabButton, activeTab === tab && styles.subTabButtonActive]}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.8}
          >
            <Text style={[styles.subTabText, activeTab === tab && styles.subTabTextActive]}>
              {tab === "Pending" ? `Pending (${pendingCount})` : tab}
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
            {/* Payroll Metric Overview Summary */}
            <View style={styles.metricsRow}>
              <View style={styles.metricBox}>
                <Text style={styles.metricBoxLabel}>Total Payroll</Text>
                <Text style={styles.metricBoxVal}>€{totalPayroll.toLocaleString()}</Text>
                <Text style={styles.metricBoxSub}>6 Employees</Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricBoxLabel}>Pending Review</Text>
                <Text style={[styles.metricBoxVal, { color: "#F59E0B" }]}>
                  €{pendingAmount.toLocaleString()}
                </Text>
                <Text style={styles.metricBoxSub}>{pendingCount} Staff</Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricBoxLabel}>Paid This Month</Text>
                <Text style={[styles.metricBoxVal, { color: "#10B981" }]}>
                  {paidCount} Paid
                </Text>
                <Text style={styles.metricBoxSub}>August 2026</Text>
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

            {/* Salary Cards List */}
            <View style={styles.salaryList}>
              {filteredSalaries.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Ionicons name="cash-outline" size={44} color="#9CA3AF" />
                  <Text style={styles.emptyCardText}>No salaries match your filter.</Text>
                </View>
              ) : (
                filteredSalaries.map((salary) => (
                  <TouchableOpacity
                    key={salary.id}
                    style={styles.salaryCard}
                    onPress={() => setSelectedSalary(salary)}
                    activeOpacity={0.85}
                  >
                    <View style={styles.cardHeaderRow}>
                      <Image source={{ uri: salary.avatar }} style={styles.staffAvatar} />
                      <View style={styles.staffInfo}>
                        <Text style={styles.staffName}>{salary.name}</Text>
                        <Text style={styles.staffRole}>{salary.role}</Text>
                        <View style={styles.staffSalonRow}>
                          <Ionicons name="business-outline" size={12} color="#6B7280" />
                          <Text style={styles.staffSalonText}>{salary.salon}</Text>
                        </View>
                      </View>

                      <View
                        style={[
                          styles.salaryStatusBadge,
                          salary.status === "Paid"
                            ? styles.statusPaid
                            : salary.status === "Approved"
                            ? styles.statusApproved
                            : salary.status === "Rejected"
                            ? styles.statusRejected
                            : styles.statusPending,
                        ]}
                      >
                        <Text
                          style={[
                            styles.salaryStatusText,
                            salary.status === "Paid"
                              ? styles.statusTextPaid
                              : salary.status === "Approved"
                              ? styles.statusTextApproved
                              : salary.status === "Rejected"
                              ? styles.statusTextRejected
                              : styles.statusTextPending,
                          ]}
                        >
                          {salary.status}
                        </Text>
                      </View>
                    </View>

                    {/* Breakdown items */}
                    <View style={styles.salaryBreakdownRow}>
                      <View style={styles.breakdownItem}>
                        <Text style={styles.breakdownLabel}>Base</Text>
                        <Text style={styles.breakdownVal}>€{salary.baseSalary}</Text>
                      </View>
                      <View style={styles.breakdownDivider} />
                      <View style={styles.breakdownItem}>
                        <Text style={styles.breakdownLabel}>Comm.</Text>
                        <Text style={styles.breakdownVal}>+€{salary.commission}</Text>
                      </View>
                      <View style={styles.breakdownDivider} />
                      <View style={styles.breakdownItem}>
                        <Text style={styles.breakdownLabel}>Deductions</Text>
                        <Text style={[styles.breakdownVal, { color: "#EF4444" }]}>
                          -€{salary.deductions}
                        </Text>
                      </View>
                      <View style={styles.breakdownDivider} />
                      <View style={styles.breakdownItem}>
                        <Text style={styles.breakdownLabel}>Net Pay</Text>
                        <Text style={styles.netPayVal}>€{salary.netPay}</Text>
                      </View>
                    </View>

                    {/* Footer Actions */}
                    <View style={styles.cardFooter}>
                      <Text style={styles.monthTag}>{salary.month}</Text>
                      <View style={styles.cardFooterActions}>
                        {salary.status === "Pending" && (
                          <TouchableOpacity
                            style={styles.quickApproveBtn}
                            onPress={() => handleUpdateStatus(salary.id, "Approved")}
                            activeOpacity={0.7}
                          >
                            <Ionicons name="checkmark" size={14} color="#10B981" />
                            <Text style={styles.quickApproveText}>Approve</Text>
                          </TouchableOpacity>
                        )}
                        <TouchableOpacity
                          style={styles.viewSlipBtn}
                          onPress={() => setSelectedSalary(salary)}
                          activeOpacity={0.7}
                        >
                          <Text style={styles.viewSlipText}>Details</Text>
                          <Ionicons name="chevron-forward" size={14} color="#635BFF" />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </View>
          </>
        ) : (
          /* ================= UPLOAD PAYSLIP FORM ================= */
          <View style={styles.uploadFormCard}>
            <Text style={styles.uploadFormTitle}>Upload Staff Payslip</Text>
            <Text style={styles.uploadFormSub}>
              Submit monthly compensation details for accounting processing.
            </Text>

            <CustomInput
              label="Staff Member Full Name *"
              placeholder="e.g. Matteo Bianchi"
              iconName="person-outline"
              value={uploadStaffName}
              onChangeText={setUploadStaffName}
            />

            <CustomInput
              label="Job Role / Position *"
              placeholder="e.g. Hair Stylist, Colorist"
              iconName="briefcase-outline"
              value={uploadRole}
              onChangeText={setUploadRole}
            />

            {/* Salon Selection */}
            <Text style={styles.inputFieldLabel}>Assigned Salon *</Text>
            <View style={styles.salonRadioGroup}>
              {SALONS_DATA.map((salon) => (
                <TouchableOpacity
                  key={salon.id}
                  style={[
                    styles.salonRadioItem,
                    uploadSalon === salon.name && styles.salonRadioItemSelected,
                  ]}
                  onPress={() => setUploadSalon(salon.name)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={uploadSalon === salon.name ? "radio-button-on" : "radio-button-off"}
                    size={18}
                    color={uploadSalon === salon.name ? "#635BFF" : "#9CA3AF"}
                  />
                  <Text
                    style={[
                      styles.salonRadioText,
                      uploadSalon === salon.name && styles.salonRadioTextSelected,
                    ]}
                  >
                    {salon.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <CustomInput
              label="Gross Base Salary (€) *"
              placeholder="2200"
              iconName="cash-outline"
              keyboardType="numeric"
              value={uploadBase}
              onChangeText={setUploadBase}
            />

            <CustomInput
              label="Bonuses / Commission (€)"
              placeholder="350"
              iconName="gift-outline"
              keyboardType="numeric"
              value={uploadBonus}
              onChangeText={setUploadBonus}
            />

            {/* Document / PDF Picker Box */}
            <Text style={styles.inputFieldLabel}>Attach Signed Payslip Document</Text>
            <TouchableOpacity
              style={[
                styles.filePickerBox,
                uploadFileSelected && styles.filePickerBoxSelected,
              ]}
              onPress={() => setUploadFileSelected(!uploadFileSelected)}
              activeOpacity={0.8}
            >
              <Ionicons
                name={uploadFileSelected ? "document-attach" : "cloud-upload-outline"}
                size={32}
                color={uploadFileSelected ? "#10B981" : "#635BFF"}
              />
              <Text style={styles.filePickerTitle}>
                {uploadFileSelected ? "Payslip_August_2026.pdf (1.2 MB)" : "Tap to browse PDF or image"}
              </Text>
              <Text style={styles.filePickerSub}>
                {uploadFileSelected ? "File ready for upload" : "Supports PDF, PNG, JPEG up to 10MB"}
              </Text>
            </TouchableOpacity>

            <CustomButton
              title="Submit Payslip for Approval"
              onPress={handleUploadSubmit}
              style={{ marginTop: 24 }}
            />
          </View>
        )}
      </ScrollView>

      {/* Detailed Salary Slip Breakdown Bottom Sheet */}
      <CustomBottomSheet
        visible={!!selectedSalary}
        onClose={() => setSelectedSalary(null)}
        title="Payslip Breakdown"
      >
        {selectedSalary && (
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Staff Header */}
            <View style={styles.modalStaffHeader}>
              <Image source={{ uri: selectedSalary.avatar }} style={styles.modalAvatar} />
              <View style={{ flex: 1 }}>
                <Text style={styles.modalStaffName}>{selectedSalary.name}</Text>
                <Text style={styles.modalStaffRole}>{selectedSalary.role}</Text>
                <Text style={styles.modalStaffSalon}>{selectedSalary.salon}</Text>
              </View>
              <View
                style={[
                  styles.salaryStatusBadge,
                  selectedSalary.status === "Paid"
                    ? styles.statusPaid
                    : selectedSalary.status === "Approved"
                    ? styles.statusApproved
                    : selectedSalary.status === "Rejected"
                    ? styles.statusRejected
                    : styles.statusPending,
                ]}
              >
                <Text
                  style={[
                    styles.salaryStatusText,
                    selectedSalary.status === "Paid"
                      ? styles.statusTextPaid
                      : selectedSalary.status === "Approved"
                      ? styles.statusTextApproved
                      : selectedSalary.status === "Rejected"
                      ? styles.statusTextRejected
                      : styles.statusTextPending,
                  ]}
                >
                  {selectedSalary.status}
                </Text>
              </View>
            </View>

            {/* Calculation Rows */}
            <View style={styles.calcBox}>
              <View style={styles.calcRow}>
                <Text style={styles.calcLabel}>Gross Base Salary</Text>
                <Text style={styles.calcVal}>€{selectedSalary.baseSalary.toFixed(2)}</Text>
              </View>
              <View style={styles.calcRow}>
                <Text style={styles.calcLabel}>Commission Payout</Text>
                <Text style={[styles.calcVal, { color: "#10B981" }]}>
                  +€{selectedSalary.commission.toFixed(2)}
                </Text>
              </View>
              <View style={styles.calcRow}>
                <Text style={styles.calcLabel}>Overtime & Bonus</Text>
                <Text style={[styles.calcVal, { color: "#10B981" }]}>
                  +€{selectedSalary.bonus.toFixed(2)}
                </Text>
              </View>
              <View style={styles.calcRow}>
                <Text style={styles.calcLabel}>Tax & Social Deductions (INPS/IRPEF)</Text>
                <Text style={[styles.calcVal, { color: "#EF4444" }]}>
                  -€{selectedSalary.deductions.toFixed(2)}
                </Text>
              </View>

              <View style={styles.calcDivider} />

              <View style={styles.calcRow}>
                <Text style={styles.calcTotalLabel}>Total Net Payout</Text>
                <Text style={styles.calcTotalVal}>€{selectedSalary.netPay.toFixed(2)}</Text>
              </View>
            </View>

            {/* IBAN Info */}
            <View style={styles.ibanBox}>
              <Ionicons name="card-outline" size={18} color="#635BFF" style={{ marginRight: 8 }} />
              <View>
                <Text style={styles.ibanLabel}>Direct Bank Transfer IBAN</Text>
                <Text style={styles.ibanVal}>{selectedSalary.iban}</Text>
              </View>
            </View>

            {/* Modal Buttons */}
            <View style={styles.modalBtnRow}>
              {selectedSalary.status === "Pending" && (
                <>
                  <TouchableOpacity
                    style={styles.modalRejectBtn}
                    onPress={() => handleUpdateStatus(selectedSalary.id, "Rejected")}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.modalRejectText}>Reject</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.modalApproveBtn}
                    onPress={() => handleUpdateStatus(selectedSalary.id, "Approved")}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.modalApproveText}>Approve</Text>
                  </TouchableOpacity>
                </>
              )}

              {selectedSalary.status === "Approved" && (
                <TouchableOpacity
                  style={styles.modalPayBtn}
                  onPress={() => handleUpdateStatus(selectedSalary.id, "Paid")}
                  activeOpacity={0.8}
                >
                  <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                  <Text style={styles.modalPayText}>Mark as Paid & Disburse</Text>
                </TouchableOpacity>
              )}

              {selectedSalary.status === "Paid" && (
                <TouchableOpacity
                  style={styles.modalDownloadBtn}
                  onPress={() => {
                    Alert.alert("Download Payslip", "Official PDF Payslip downloaded to device.");
                  }}
                  activeOpacity={0.8}
                >
                  <Ionicons name="download-outline" size={18} color="#635BFF" style={{ marginRight: 6 }} />
                  <Text style={styles.modalDownloadText}>Download Official PDF Slip</Text>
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
    paddingTop:10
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
  bulkApproveBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#10B981",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  bulkApproveText: {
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
  metricBoxLabel: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "500",
    marginBottom: 4,
  },
  metricBoxVal: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 2,
  },
  metricBoxSub: {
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
  salaryList: {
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
  salaryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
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
    alignItems: "center",
    marginBottom: 12,
  },
  staffAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 10,
    backgroundColor: "#E5E7EB",
  },
  staffInfo: {
    flex: 1,
  },
  staffName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  staffRole: {
    fontSize: 12,
    color: "#6B7280",
  },
  staffSalonRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  staffSalonText: {
    fontSize: 10,
    color: "#9CA3AF",
    marginLeft: 3,
  },
  salaryStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusPaid: {
    backgroundColor: "#EFF6FF",
  },
  statusApproved: {
    backgroundColor: "#ECFDF5",
  },
  statusPending: {
    backgroundColor: "#FFFBEB",
  },
  statusRejected: {
    backgroundColor: "#FEF2F2",
  },
  salaryStatusText: {
    fontSize: 10,
    fontWeight: "700",
  },
  statusTextPaid: {
    color: "#3B82F6",
  },
  statusTextApproved: {
    color: "#10B981",
  },
  statusTextPending: {
    color: "#F59E0B",
  },
  statusTextRejected: {
    color: "#EF4444",
  },
  salaryBreakdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  breakdownItem: {
    alignItems: "center",
    flex: 1,
  },
  breakdownLabel: {
    fontSize: 10,
    color: "#6B7280",
    marginBottom: 2,
  },
  breakdownVal: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1F2937",
  },
  netPayVal: {
    fontSize: 13,
    fontWeight: "800",
    color: "#635BFF",
  },
  breakdownDivider: {
    width: 1,
    height: 20,
    backgroundColor: "#E5E7EB",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  monthTag: {
    fontSize: 11,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  cardFooterActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  quickApproveBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  quickApproveText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#10B981",
    marginLeft: 2,
  },
  viewSlipBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  viewSlipText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
    marginRight: 2,
  },

  // Upload Form Styles
  uploadFormCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  uploadFormTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 4,
  },
  uploadFormSub: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 18,
  },
  inputFieldLabel: {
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

  // Modal Styles
  modalStaffHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  modalAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  modalStaffName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },
  modalStaffRole: {
    fontSize: 12,
    color: "#6B7280",
  },
  modalStaffSalon: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 1,
  },
  calcBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 14,
    marginBottom: 16,
  },
  calcRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
  },
  calcLabel: {
    fontSize: 13,
    color: "#6B7280",
  },
  calcVal: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1F2937",
  },
  calcDivider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 8,
  },
  calcTotalLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  calcTotalVal: {
    fontSize: 18,
    fontWeight: "800",
    color: "#635BFF",
  },
  ibanBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  ibanLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "#635BFF",
    textTransform: "uppercase",
  },
  ibanVal: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1F2937",
    marginTop: 2,
  },
  modalBtnRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  modalRejectBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#EF4444",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  modalRejectText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#EF4444",
  },
  modalApproveBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#10B981",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  modalApproveText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  modalPayBtn: {
    flex: 1,
    flexDirection: "row",
    height: 48,
    borderRadius: 12,
    backgroundColor: "#3B82F6",
    alignItems: "center",
    justifyContent: "center",
  },
  modalPayText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  modalDownloadBtn: {
    flex: 1,
    flexDirection: "row",
    height: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#635BFF",
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
  },
  modalDownloadText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#635BFF",
  },
});
