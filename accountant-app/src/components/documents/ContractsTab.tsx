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
  ContractItem,
  MOCK_CONTRACTS,
  CONTRACT_METRIC_CARDS,
} from "@/data/documentsData";
import CustomModal from "@/components/ui/CustomModal";
import CustomInput from "@/components/ui/CustomInput";
import CustomButton from "@/components/ui/CustomButton";

export default function ContractsTab() {
  const [contracts, setContracts] = useState<ContractItem[]>(MOCK_CONTRACTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>("All");

  // Active Context Menu
  const [activeMenuContract, setActiveMenuContract] = useState<ContractItem | null>(null);

  // New Contract Modal State
  const [isNewContractOpen, setIsNewContractOpen] = useState(false);
  const [newEmployeeName, setNewEmployeeName] = useState("");
  const [newSalonName, setNewSalonName] = useState("");
  const [newContractType, setNewContractType] = useState<ContractItem["type"]>("Full Time");
  const [newStartDate, setNewStartDate] = useState("01 Sep 2026");
  const [newEndDate, setNewEndDate] = useState("31 Aug 2027");
  const [newSalary, setNewSalary] = useState("€2,200 / month");

  // Modify Contract Modal State
  const [isModifyOpen, setIsModifyOpen] = useState(false);
  const [modifyingContract, setModifyingContract] = useState<ContractItem | null>(null);
  const [modifyType, setModifyType] = useState<ContractItem["type"]>("Full Time");
  const [modifyEndDate, setModifyEndDate] = useState("");
  const [modifySalary, setModifySalary] = useState("");

  // Terminate Contract Modal State
  const [isTerminateOpen, setIsTerminateOpen] = useState(false);
  const [terminatingContract, setTerminatingContract] = useState<ContractItem | null>(null);

  const filterOptions = ["All", "Full Time", "Part Time", "Vat collaboration", "Stage"];

  const filteredContracts = contracts.filter((c) => {
    const matchesSearch =
      c.employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.salon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.employee.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType =
      selectedTypeFilter === "All" || c.type === selectedTypeFilter;
    return matchesSearch && matchesType;
  });

  const activeCount = contracts.filter((c) => c.status === "Active").length;
  const expiringCount = contracts.filter((c) => c.status === "Pending").length;
  const expiredCount = contracts.filter((c) => c.status === "Inactive").length;

  const handleDownload = (contract: ContractItem) => {
    Alert.alert(
      "Download Contract",
      `Generating official PDF for ${contract.employee.name} (${contract.salon.name})...`
    );
  };

  const handleShare = async (contract: ContractItem) => {
    try {
      await Share.share({
        message: `Contract: ${contract.employee.name} - ${contract.type} (${contract.status})\nSalon: ${contract.salon.name}\nDates: ${contract.startDate} - ${contract.endDate}`,
        title: `Contract - ${contract.employee.name}`,
      });
    } catch (e: any) {
      Alert.alert("Share", e.message);
    }
  };

  const handleCreateContract = () => {
    if (!newEmployeeName.trim() || !newSalonName.trim()) {
      Alert.alert("Missing Fields", "Please enter Employee Name and Salon Name.");
      return;
    }

    const newC: ContractItem = {
      id: `c_${Date.now()}`,
      employee: {
        name: newEmployeeName,
        avatarEmoji: "🧑💼",
        role: "Stylist & Specialist",
      },
      salon: {
        name: newSalonName,
        city: "Roma",
      },
      type: newContractType,
      startDate: newStartDate,
      endDate: newEndDate,
      status: "Active",
      salary: newSalary,
    };

    setContracts([newC, ...contracts]);
    setIsNewContractOpen(false);
    setNewEmployeeName("");
    setNewSalonName("");
    Alert.alert("Contract Created", `Contract drafted for ${newC.employee.name}.`);
  };

  const handleModifySubmit = () => {
    if (!modifyingContract) return;

    setContracts((prev) =>
      prev.map((c) =>
        c.id === modifyingContract.id
          ? {
              ...c,
              type: modifyType,
              endDate: modifyEndDate || c.endDate,
              salary: modifySalary || c.salary,
            }
          : c
      )
    );

    setIsModifyOpen(false);
    setModifyingContract(null);
    Alert.alert("Contract Updated", "Contract details saved successfully.");
  };

  const handleTerminateConfirm = () => {
    if (!terminatingContract) return;

    setContracts((prev) =>
      prev.map((c) =>
        c.id === terminatingContract.id ? { ...c, status: "Inactive" } : c
      )
    );

    setIsTerminateOpen(false);
    setTerminatingContract(null);
    Alert.alert("Contract Terminated", "Contract status changed to Inactive.");
  };

  const getTypeStyle = (type: ContractItem["type"]) => {
    switch (type) {
      case "Full Time":
        return { border: "#22C55E", text: "#16A34A", bg: "#F0FDF4" };
      case "Part Time":
        return { border: "#8B5CF6", text: "#7C3AED", bg: "#F5F3FF" };
      case "Vat collaboration":
        return { border: "#F59E0B", text: "#D97706", bg: "#FFFBEB" };
      case "Stage":
        return { border: "#F43F5E", text: "#E11D48", bg: "#FFF1F2" };
      default:
        return { border: "#9CA3AF", text: "#4B5563", bg: "#F3F4F6" };
    }
  };

  const getStatusStyle = (status: ContractItem["status"]) => {
    switch (status) {
      case "Active":
        return { bg: "#22C55E", text: "#FFFFFF" };
      case "Inactive":
        return { bg: "#F43F5E", text: "#FFFFFF" };
      case "Pending":
        return { bg: "#F59E0B", text: "#FFFFFF" };
    }
  };

  return (
    <View style={styles.container}>
      {/* 3 Metric Cards */}
      <View style={styles.metricsRow}>
        <View style={[styles.metricCard, { backgroundColor: "#F0FDF4" }]}>
          <View style={styles.metricIconRow}>
            <View style={[styles.metricIconWrap, { backgroundColor: "#22C55E" }]}>
              <Ionicons name="document-text" size={16} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>{activeCount}</Text>
          </View>
          <Text style={styles.metricTitle}>Active Contracts</Text>
        </View>

        <View style={[styles.metricCard, { backgroundColor: "#FFFBEB" }]}>
          <View style={styles.metricIconRow}>
            <View style={[styles.metricIconWrap, { backgroundColor: "#F59E0B" }]}>
              <Ionicons name="calendar" size={16} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>{expiringCount}</Text>
          </View>
          <Text style={styles.metricTitle}>Expiring Soon</Text>
        </View>

        <View style={[styles.metricCard, { backgroundColor: "#FEF2F2" }]}>
          <View style={styles.metricIconRow}>
            <View style={[styles.metricIconWrap, { backgroundColor: "#EF4444" }]}>
              <Ionicons name="alert-circle" size={16} color="#FFFFFF" />
            </View>
            <Text style={styles.metricVal}>{expiredCount}</Text>
          </View>
          <Text style={styles.metricTitle}>Expired</Text>
        </View>
      </View>

      {/* Top Action Bar: Search + New Contract */}
      <View style={styles.actionBar}>
        <View style={styles.searchWrap}>
          <Ionicons name="search-outline" size={18} color="#9CA3AF" style={{ marginRight: 6 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search employee, salon..."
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

        <TouchableOpacity
          style={styles.newContractBtn}
          onPress={() => setIsNewContractOpen(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={18} color="#FFFFFF" style={{ marginRight: 4 }} />
          <Text style={styles.newContractBtnText}>New Contract</Text>
        </TouchableOpacity>
      </View>

      {/* Type Filter Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterPillsContent}
      >
        {filterOptions.map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[
              styles.filterPill,
              selectedTypeFilter === opt && styles.filterPillActive,
            ]}
            onPress={() => setSelectedTypeFilter(opt)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.filterPillText,
                selectedTypeFilter === opt && styles.filterPillTextActive,
              ]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Contracts List */}
      <View style={styles.contractsList}>
        {filteredContracts.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="document-text-outline" size={44} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No contracts found</Text>
            <Text style={styles.emptySub}>Try adjusting your search or filters.</Text>
          </View>
        ) : (
          filteredContracts.map((contract) => {
            const typeSty = getTypeStyle(contract.type);
            const statusSty = getStatusStyle(contract.status);

            return (
              <View key={contract.id} style={styles.contractCard}>
                {/* Card Header: Employee & Salon */}
                <View style={styles.contractCardTop}>
                  <View style={styles.employeeInfoWrap}>
                    <View style={styles.employeeAvatar}>
                      <Text style={{ fontSize: 20 }}>{contract.employee.avatarEmoji}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.employeeName}>{contract.employee.name}</Text>
                      <Text style={styles.employeeRole}>{contract.employee.role}</Text>
                    </View>
                  </View>

                  <View style={[styles.statusBadge, { backgroundColor: statusSty.bg }]}>
                    <Text style={[styles.statusBadgeText, { color: statusSty.text }]}>
                      {contract.status}
                    </Text>
                  </View>
                </View>

                {/* Salon & Contract Type Row */}
                <View style={styles.contractDetailsRow}>
                  <View style={styles.salonTagBox}>
                    <Ionicons name="business-outline" size={13} color="#6B7280" style={{ marginRight: 4 }} />
                    <Text style={styles.salonTagName}>{contract.salon.name}</Text>
                  </View>

                  <View
                    style={[
                      styles.typeBadge,
                      { borderColor: typeSty.border, backgroundColor: typeSty.bg },
                    ]}
                  >
                    <Text style={[styles.typeBadgeText, { color: typeSty.text }]}>
                      {contract.type}
                    </Text>
                  </View>
                </View>

                {/* Dates & Salary Row */}
                <View style={styles.datesRow}>
                  <View style={styles.dateCol}>
                    <Text style={styles.dateLabel}>Start Date</Text>
                    <Text style={styles.dateVal}>{contract.startDate}</Text>
                  </View>
                  <View style={styles.dateCol}>
                    <Text style={styles.dateLabel}>End Date</Text>
                    <Text style={styles.dateVal}>{contract.endDate}</Text>
                  </View>
                  {contract.salary && (
                    <View style={styles.dateCol}>
                      <Text style={styles.dateLabel}>Remuneration</Text>
                      <Text style={[styles.dateVal, { color: "#635BFF", fontWeight: "700" }]}>
                        {contract.salary}
                      </Text>
                    </View>
                  )}
                </View>

                {/* Card Actions Footer */}
                <View style={styles.contractCardFooter}>
                  <TouchableOpacity
                    style={styles.footerActionBtn}
                    onPress={() => handleShare(contract)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="share-social-outline" size={15} color="#635BFF" style={{ marginRight: 4 }} />
                    <Text style={styles.footerActionText}>Share</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.footerActionBtn}
                    onPress={() => handleDownload(contract)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="download-outline" size={15} color="#10B981" style={{ marginRight: 4 }} />
                    <Text style={[styles.footerActionText, { color: "#10B981" }]}>Download</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.footerMoreBtn}
                    onPress={() => setActiveMenuContract(contract)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="ellipsis-vertical" size={18} color="#6B7280" />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )}
      </View>

      {/* ================= MODALS ================= */}

      {/* 1. Context Action Modal */}
      {activeMenuContract && (
        <CustomModal
          visible={!!activeMenuContract}
          onClose={() => setActiveMenuContract(null)}
          title={`Contract - ${activeMenuContract.employee.name}`}
        >
          <View style={styles.menuModalContent}>
            <TouchableOpacity
              style={styles.menuModalItem}
              onPress={() => {
                const target = activeMenuContract;
                setActiveMenuContract(null);
                setModifyingContract(target);
                setModifyType(target.type);
                setModifyEndDate(target.endDate);
                setModifySalary(target.salary || "");
                setIsModifyOpen(true);
              }}
              activeOpacity={0.7}
            >
              <Ionicons name="create-outline" size={18} color="#8B5CF6" style={{ marginRight: 12 }} />
              <Text style={styles.menuModalText}>Modify Contract</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuModalItem}
              onPress={() => {
                const target = activeMenuContract;
                setActiveMenuContract(null);
                handleDownload(target);
              }}
              activeOpacity={0.7}
            >
              <Ionicons name="download-outline" size={18} color="#10B981" style={{ marginRight: 12 }} />
              <Text style={styles.menuModalText}>Download PDF</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.menuModalItem, { borderBottomWidth: 0 }]}
              onPress={() => {
                const target = activeMenuContract;
                setActiveMenuContract(null);
                setTerminatingContract(target);
                setIsTerminateOpen(true);
              }}
              activeOpacity={0.7}
            >
              <Ionicons name="close-circle-outline" size={18} color="#EF4444" style={{ marginRight: 12 }} />
              <Text style={[styles.menuModalText, { color: "#EF4444", fontWeight: "700" }]}>
                Terminate Contract
              </Text>
            </TouchableOpacity>
          </View>
        </CustomModal>
      )}

      {/* 2. New Contract Modal */}
      <CustomModal
        visible={isNewContractOpen}
        onClose={() => setIsNewContractOpen(false)}
        title="Draft New Contract"
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          <CustomInput
            label="Employee Full Name *"
            value={newEmployeeName}
            onChangeText={setNewEmployeeName}
            placeholder="e.g. Maria Rodriguez"
            iconName="person-outline"
          />

          <CustomInput
            label="Associated Salon *"
            value={newSalonName}
            onChangeText={setNewSalonName}
            placeholder="e.g. Chic Hair & Beauty"
            iconName="business-outline"
          />

          <Text style={styles.inputLabel}>Contract Type *</Text>
          <View style={styles.modalPillsRow}>
            {(["Full Time", "Part Time", "Vat collaboration", "Stage"] as const).map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.modalPill, newContractType === t && styles.modalPillActive]}
                onPress={() => setNewContractType(t)}
                activeOpacity={0.7}
              >
                <Text
                  style={[styles.modalPillText, newContractType === t && styles.modalPillTextActive]}
                >
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <CustomInput
            label="Start Date *"
            value={newStartDate}
            onChangeText={setNewStartDate}
            placeholder="e.g. 01 Sep 2026"
            iconName="calendar-outline"
          />

          <CustomInput
            label="End Date (or Indefinite) *"
            value={newEndDate}
            onChangeText={setNewEndDate}
            placeholder="e.g. 31 Aug 2027"
            iconName="calendar-outline"
          />

          <CustomInput
            label="Gross Monthly Remuneration"
            value={newSalary}
            onChangeText={setNewSalary}
            placeholder="e.g. €2,400 / month"
            iconName="cash-outline"
          />

          <View style={styles.modalBtnsRow}>
            <CustomButton
              title="Cancel"
              onPress={() => setIsNewContractOpen(false)}
              variant="outline"
              style={{ flex: 1 }}
            />
            <CustomButton
              title="Save & Draft"
              onPress={handleCreateContract}
              variant="primary"
              style={{ flex: 1 }}
            />
          </View>
        </ScrollView>
      </CustomModal>

      {/* 3. Modify Contract Modal */}
      <CustomModal
        visible={isModifyOpen}
        onClose={() => setIsModifyOpen(false)}
        title={`Modify Contract - ${modifyingContract?.employee.name}`}
      >
        <View style={{ paddingTop: 4 }}>
          <Text style={styles.inputLabel}>Contract Type</Text>
          <View style={styles.modalPillsRow}>
            {(["Full Time", "Part Time", "Vat collaboration", "Stage"] as const).map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.modalPill, modifyType === t && styles.modalPillActive]}
                onPress={() => setModifyType(t)}
                activeOpacity={0.7}
              >
                <Text style={[styles.modalPillText, modifyType === t && styles.modalPillTextActive]}>
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <CustomInput
            label="End Date"
            value={modifyEndDate}
            onChangeText={setModifyEndDate}
            placeholder="e.g. 31 Dec 2027"
          />

          <CustomInput
            label="Salary / Commission Terms"
            value={modifySalary}
            onChangeText={setModifySalary}
            placeholder="e.g. €2,500 / month"
          />

          <View style={styles.modalBtnsRow}>
            <CustomButton
              title="Cancel"
              onPress={() => setIsModifyOpen(false)}
              variant="outline"
              style={{ flex: 1 }}
            />
            <CustomButton
              title="Save Changes"
              onPress={handleModifySubmit}
              variant="primary"
              style={{ flex: 1 }}
            />
          </View>
        </View>
      </CustomModal>

      {/* 4. Terminate Contract Modal */}
      <CustomModal
        visible={isTerminateOpen}
        onClose={() => setIsTerminateOpen(false)}
        title="Terminate Contract"
      >
        <View style={{ paddingTop: 4, gap: 12 }}>
          <View style={styles.terminateWarningBox}>
            <Ionicons name="warning-outline" size={24} color="#EF4444" />
            <Text style={styles.terminateWarningText}>
              Are you sure you want to terminate the contract for{" "}
              <Text style={{ fontWeight: "700" }}>{terminatingContract?.employee.name}</Text>? This
              will flag the contract as Inactive in the audit log.
            </Text>
          </View>

          <View style={styles.modalBtnsRow}>
            <CustomButton
              title="Cancel"
              onPress={() => setIsTerminateOpen(false)}
              variant="outline"
              style={{ flex: 1 }}
            />
            <CustomButton
              title="Terminate"
              onPress={handleTerminateConfirm}
              variant="danger"
              style={{ flex: 1 }}
            />
          </View>
        </View>
      </CustomModal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    paddingBottom: 28,
  },
  metricsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  metricCard: {
    flex: 1,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.04)",
  },
  metricIconRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  metricIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  metricVal: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
  },
  metricTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#4B5563",
  },
  actionBar: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  searchWrap: {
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
  newContractBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#635BFF",
    paddingHorizontal: 14,
    height: 42,
    borderRadius: 12,
    shadowColor: "#635BFF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  newContractBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  filterPillsContent: {
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  filterPillActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  filterPillTextActive: {
    color: "#FFFFFF",
  },
  contractsList: {
    gap: 12,
  },
  contractCard: {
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
  contractCardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  employeeInfoWrap: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 10,
  },
  employeeAvatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  employeeName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  employeeRole: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 1,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  contractDetailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 12,
  },
  salonTagBox: {
    flexDirection: "row",
    alignItems: "center",
  },
  salonTagName: {
    fontSize: 12,
    fontWeight: "600",
    color: "#374151",
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 1,
  },
  typeBadgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  datesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  dateCol: {
    flex: 1,
  },
  dateLabel: {
    fontSize: 10,
    color: "#9CA3AF",
    fontWeight: "500",
    marginBottom: 2,
  },
  dateVal: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1F2937",
  },
  contractCardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 10,
  },
  footerActionBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  footerActionText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  footerMoreBtn: {
    padding: 6,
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
  menuModalContent: {
    gap: 4,
  },
  menuModalItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  menuModalText: {
    fontSize: 14,
    color: "#1F2937",
    fontWeight: "600",
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  modalPillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 14,
  },
  modalPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#F3F4F6",
  },
  modalPillActive: {
    backgroundColor: "#635BFF",
  },
  modalPillText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#4B5563",
  },
  modalPillTextActive: {
    color: "#FFFFFF",
  },
  modalBtnsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 16,
  },
  terminateWarningBox: {
    flexDirection: "row",
    backgroundColor: "#FEF2F2",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    gap: 10,
  },
  terminateWarningText: {
    flex: 1,
    fontSize: 12,
    color: "#991B1B",
    lineHeight: 18,
  },
});
