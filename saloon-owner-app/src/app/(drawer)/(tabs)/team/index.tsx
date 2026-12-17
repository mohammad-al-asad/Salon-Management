import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  RefreshControl,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Header from "@/components/Header";
import Avatar from "@/components/Avatar";
import TeamStatCards from "@/components/team/TeamStatCards";
import {
  initialTeamMembers,
  initialPendingSalaries,
  initialApprovedSalaries,
  initialScheduledShiftsData,
  initialWorkedShiftsData,
  MemberData,
  SalaryRecord,
  ScheduledShiftRecord,
  WorkedShiftRecord,
} from "@/components/team/teamData";
import { teamStore } from "@/components/team/CreateTeam/teamStore";

// Modals
import AddOptionsDropdownModal from "@/components/team/modals/AddOptionsDropdownModal";
import AddTimeOffModal from "@/components/team/modals/AddTimeOffModal";
import AddBlockedTimeModal from "@/components/team/modals/AddBlockedTimeModal";
import AddClosedPeriodModal from "@/components/team/modals/AddClosedPeriodModal";
import AddWorkedShiftModal from "@/components/team/modals/AddWorkedShiftModal";
import EditShiftModal from "@/components/team/modals/EditShiftModal";
import EditWorkedShiftModal from "@/components/team/modals/EditWorkedShiftModal";
import DeleteConfirmModal from "@/components/team/modals/DeleteConfirmModal";
import ViewWorkedShiftModal from "@/components/team/modals/ViewWorkedShiftModal";
import ViewPayslipModal from "@/components/team/modals/ViewPayslipModal";

type SectionTab = "Members" | "Salaries" | "Scheduled Shifts" | "Worked Shifts";

export default function TeamScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SectionTab>("Members");
  const [refreshing, setRefreshing] = useState(false);

  // Members data state from store
  const [members, setMembers] = useState<MemberData[]>(initialTeamMembers);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [selectedContract, setSelectedContract] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  // Salaries state
  const [salariesSubTab, setSalariesSubTab] = useState<"Pending Approval" | "Payment History">("Pending Approval");
  const [pendingSalaries, setPendingSalaries] = useState<SalaryRecord[]>(initialPendingSalaries);
  const [approvedSalaries, setApprovedSalaries] = useState<SalaryRecord[]>(initialApprovedSalaries);
  const [expandedSalaryIds, setExpandedSalaryIds] = useState<string[]>(["1"]);
  const [salarySearch, setSalarySearch] = useState("");

  // Shifts state
  const [scheduledShifts, setScheduledShifts] = useState<ScheduledShiftRecord[]>(initialScheduledShiftsData);
  const [workedShifts, setWorkedShifts] = useState<WorkedShiftRecord[]>(initialWorkedShiftsData);

  // Modals state
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const [isTimeOffOpen, setIsTimeOffOpen] = useState(false);
  const [isBlockedTimeOpen, setIsBlockedTimeOpen] = useState(false);
  const [isClosedPeriodOpen, setIsClosedPeriodOpen] = useState(false);
  const [isAddWorkedShiftOpen, setIsAddWorkedShiftOpen] = useState(false);

  // Edit / Delete / View item modals
  const [editingScheduledShift, setEditingScheduledShift] = useState<ScheduledShiftRecord | null>(null);
  const [editingWorkedShift, setEditingWorkedShift] = useState<WorkedShiftRecord | null>(null);
  const [deletingItem, setDeletingItem] = useState<{ type: "scheduled" | "worked"; id: string; name: string } | null>(null);
  const [viewingWorkedShift, setViewingWorkedShift] = useState<WorkedShiftRecord | null>(null);
  const [viewingPayslip, setViewingPayslip] = useState<SalaryRecord | null>(null);

  // Member Action Modal
  const [actionMember, setActionMember] = useState<MemberData | null>(null);
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = teamStore.subscribe(() => {
      const storeMembers = teamStore.getMembers();
      setMembers((prev) =>
        prev.map((m) => {
          const found = storeMembers.find((sm) => sm.id === m.id);
          return found ? { ...m, ...found } : m;
        })
      );
    });
    return unsubscribe;
  }, []);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 600);
  }, []);

  const roles = ["All", "Manager", "Staff", "Accountant"];
  const contracts = ["All", "Full Time", "Part Time", "Stage", "Vat collaboration"];

  // Handlers for Add menu options
  const handleSelectAddOption = (option: "time_off" | "blocked_time" | "closed_period" | "employee" | "shift") => {
    if (option === "time_off") setIsTimeOffOpen(true);
    else if (option === "blocked_time") setIsBlockedTimeOpen(true);
    else if (option === "closed_period") setIsClosedPeriodOpen(true);
    else if (option === "employee") router.push("/(drawer)/(tabs)/team/add" as any);
    else if (option === "shift") setIsAddWorkedShiftOpen(true);
  };

  // Salary actions
  const toggleSalaryRow = (id: string) => {
    if (expandedSalaryIds.includes(id)) {
      setExpandedSalaryIds(expandedSalaryIds.filter((item) => item !== id));
    } else {
      setExpandedSalaryIds([...expandedSalaryIds, id]);
    }
  };

  const handleApproveSalary = (id: string) => {
    const record = pendingSalaries.find((s) => s.id === id);
    if (record) {
      setPendingSalaries(pendingSalaries.filter((s) => s.id !== id));
      setApprovedSalaries([...approvedSalaries, { ...record, status: "Approved", month: undefined }]);
      Alert.alert("Approved", `Salary for ${record.name} has been approved.`);
    }
  };

  const handleRejectSalary = (id: string) => {
    const record = pendingSalaries.find((s) => s.id === id);
    if (record) {
      setPendingSalaries(pendingSalaries.filter((s) => s.id !== id));
      Alert.alert("Rejected", `Salary review for ${record.name} rejected.`);
    }
  };

  const handleApproveAll = () => {
    if (pendingSalaries.length === 0) return;
    const count = pendingSalaries.length;
    setApprovedSalaries([
      ...approvedSalaries,
      ...pendingSalaries.map((s) => ({ ...s, status: "Approved" as const, month: undefined })),
    ]);
    setPendingSalaries([]);
    Alert.alert("Success", `All ${count} pending salaries approved successfully!`);
  };

  const handleReapproveAll = () => {
    Alert.alert("Reapproval Initiated", `Re-evaluating ${pendingSalaries.length} pending salary entries.`);
  };

  // Delete handlers
  const handleConfirmDelete = () => {
    if (!deletingItem) return;
    if (deletingItem.type === "scheduled") {
      setScheduledShifts(scheduledShifts.filter((s) => s.id !== deletingItem.id));
      Alert.alert("Deleted", "Scheduled shift deleted.");
    } else if (deletingItem.type === "worked") {
      setWorkedShifts(workedShifts.filter((w) => w.id !== deletingItem.id));
      Alert.alert("Deleted", "Worked shift log deleted.");
    }
    setDeletingItem(null);
  };

  // Status badges
  const getRoleBadgeStyle = (role: string) => {
    switch (role) {
      case "Manager":
        return { bg: "#E0F7FA", text: "#00838F", border: "#B2EBF2" };
      case "Staff":
        return { bg: "#FFF9C4", text: "#F57F17", border: "#FFF59D" };
      case "Accountant":
        return { bg: "#F3E8FF", text: "#7E22CE", border: "#E9D5FF" };
      default:
        return { bg: "#F1F5F9", text: "#475569", border: "#E2E8F0" };
    }
  };

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case "Active":
        return { bg: "#DCFCE7", text: "#15803D", dot: "#22C55E" };
      case "Pending":
      case "pending":
        return { bg: "#FEF9C3", text: "#A16207", dot: "#EAB308" };
      case "Inactive":
        return { bg: "#FEE2E2", text: "#B91C1C", dot: "#EF4444" };
      case "Approved":
        return { bg: "#DCFCE7", text: "#16A34A", dot: "#22C55E" };
      default:
        return { bg: "#F1F5F9", text: "#64748B", dot: "#94A3B8" };
    }
  };

  // Filtered members
  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === "All" || member.role === selectedRole;
    const matchesContract = selectedContract === "All" || member.contractType === selectedContract;
    const matchesStatus = selectedStatus === "All" || member.status === selectedStatus;
    return matchesSearch && matchesRole && matchesContract && matchesStatus;
  });

  return (
    <View style={styles.container}>
      <Header />

      {/* TOP HUB HEADER */}
      <View style={styles.topHubHeader}>
        <View style={styles.hubHeaderContainer}>
          <View style={styles.hubTitleRow}>
            <View style={styles.hubTitleCol}>
              <Text style={styles.hubTitle} numberOfLines={1}>Team</Text>
              <Text style={styles.hubSubtitle} numberOfLines={1}>Staff, scheduling & payroll</Text>
            </View>

            {/* Action Buttons in the same row with dedicated spacing */}
            <View style={styles.topActionsRow}>
              <TouchableOpacity
                style={styles.exportBtn}
                onPress={() => Alert.alert("Export Data", "Exporting team and payroll data to CSV...")}
                activeOpacity={0.75}
              >
                <Ionicons name="download-outline" size={14} color="#635BFF" />
                <Text style={styles.exportBtnText}>Export</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.addDropdownBtn}
                onPress={() => setIsAddMenuOpen(true)}
                activeOpacity={0.85}
              >
                <Text style={styles.addDropdownBtnText}>Add</Text>
                <Ionicons name="chevron-down" size={13} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* 4 Navigation Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabsScroll}
          contentContainerStyle={styles.tabsContainer}
        >
          {(["Members", "Salaries", "Scheduled Shifts", "Worked Shifts"] as SectionTab[]).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabButton, isActive && styles.tabButtonActive]}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.7}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  {tab}
                </Text>
                {isActive && <View style={styles.activeTabIndicator} />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        style={styles.contentScrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* ========================================================================= */}
        {/* TAB 1: MEMBERS */}
        {/* ========================================================================= */}
        {activeTab === "Members" && (
          <View style={styles.sectionWrapper}>
            <TeamStatCards membersCount={members.length} />

            <View style={styles.searchBarContainer}>
              <Ionicons name="search" size={18} color="#94A3B8" style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search member by name or email..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor="#94A3B8"
              />
              {searchQuery ? (
                <TouchableOpacity onPress={() => setSearchQuery("")}>
                  <Ionicons name="close-circle" size={18} color="#94A3B8" />
                </TouchableOpacity>
              ) : null}
            </View>

            {/* Filter Chips */}
            <View style={styles.filterGroup}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
                {roles.map((role) => (
                  <TouchableOpacity
                    key={role}
                    style={[styles.chip, selectedRole === role && styles.chipActive]}
                    onPress={() => setSelectedRole(role)}
                  >
                    <Text style={[styles.chipText, selectedRole === role && styles.chipTextActive]}>
                      {role}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Members List */}
            <View style={styles.cardsList}>
              {filteredMembers.map((member) => {
                const roleBadge = getRoleBadgeStyle(member.role);
                const statusBadge = getStatusBadgeStyle(member.status);

                return (
                  <TouchableOpacity
                    key={member.id}
                    style={styles.memberCard}
                    onPress={() => router.push(`/(drawer)/(tabs)/team/details/${member.id}` as any)}
                    activeOpacity={0.8}
                  >
                    <View style={styles.cardHeader}>
                      <Avatar name={member.name} uri={member.avatarUrl} size={48} />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.memberName}>{member.name}</Text>
                        <Text style={styles.memberEmail}>{member.email}</Text>
                      </View>

                      <TouchableOpacity
                        style={styles.moreButton}
                        onPress={() => {
                          setActionMember(member);
                          setIsActionModalOpen(true);
                        }}
                      >
                        <Ionicons name="ellipsis-vertical" size={18} color="#64748B" />
                      </TouchableOpacity>
                    </View>

                    <View style={styles.badgesRow}>
                      <View style={[styles.roleBadge, { backgroundColor: roleBadge.bg, borderColor: roleBadge.border }]}>
                        <Text style={[styles.roleBadgeText, { color: roleBadge.text }]}>{member.role}</Text>
                      </View>
                      <View style={[styles.statusBadge, { backgroundColor: statusBadge.bg }]}>
                        <View style={[styles.statusDot, { backgroundColor: statusBadge.dot }]} />
                        <Text style={[styles.statusBadgeText, { color: statusBadge.text }]}>{member.status}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: SALARIES (Exact Flow like Image 2) */}
        {/* ========================================================================= */}
        {activeTab === "Salaries" && (
          <View style={styles.sectionWrapper}>
            {/* Sub Tabs */}
            <View style={styles.salarySubTabsRow}>
              <TouchableOpacity
                style={[styles.salarySubTab, salariesSubTab === "Pending Approval" && styles.salarySubTabActive]}
                onPress={() => setSalariesSubTab("Pending Approval")}
              >
                <Text style={[styles.salarySubTabText, salariesSubTab === "Pending Approval" && styles.salarySubTabTextActive]}>
                  Pending Approval ({pendingSalaries.length})
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.salarySubTab, salariesSubTab === "Payment History" && styles.salarySubTabActive]}
                onPress={() => setSalariesSubTab("Payment History")}
              >
                <Text style={[styles.salarySubTabText, salariesSubTab === "Payment History" && styles.salarySubTabTextActive]}>
                  Payment History ({approvedSalaries.length})
                </Text>
              </TouchableOpacity>
            </View>

            {/* Pending Approval Section */}
            {salariesSubTab === "Pending Approval" && (
              <View style={styles.salariesSection}>
                {/* Search and Bulk Action Buttons like Image 2 */}
                <View style={styles.bulkActionsCard}>
                  <View style={styles.bulkHeaderRow}>
                    <Text style={styles.bulkActionsTitle}>Pending Review</Text>
                    <View style={styles.pendingBadge}>
                      <Text style={styles.pendingBadgeText}>{pendingSalaries.length} Pending</Text>
                    </View>
                  </View>

                  <View style={styles.bulkButtonsRow}>
                    <TouchableOpacity
                      style={styles.reapprovalBtn}
                      onPress={handleReapproveAll}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.reapprovalBtnText}>Reapproval All ({pendingSalaries.length})</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.approvalAllBtn}
                      onPress={handleApproveAll}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.approvalAllBtnText}>Approval All ({pendingSalaries.length})</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Salary Cards List */}
                <View style={styles.salaryCardsContainer}>
                  {pendingSalaries.map((salary) => {
                    const isExpanded = expandedSalaryIds.includes(salary.id);

                    return (
                      <View key={salary.id} style={styles.salaryCardItem}>
                        {/* Top Main Row */}
                        <View style={styles.salaryCardTop}>
                          <Avatar name={salary.name} uri={salary.avatarUrl} size={40} />
                          <View style={{ flex: 1 }}>
                            <Text style={styles.salaryCardName}>{salary.name}</Text>
                            <Text style={styles.salaryCardUploader}>Uploaded by: {salary.uploader}</Text>
                          </View>

                          {/* Quick Actions matching Image 2 */}
                          <View style={styles.salaryCardActions}>
                            {/* Expand/Collapse */}
                            <TouchableOpacity
                              style={styles.salaryActionIconBtn}
                              onPress={() => toggleSalaryRow(salary.id)}
                            >
                              <Ionicons
                                name={isExpanded ? "chevron-up" : "chevron-down"}
                                size={18}
                                color="#635BFF"
                              />
                            </TouchableOpacity>

                            {/* Quick Approve Button */}
                            <TouchableOpacity
                              style={styles.quickApproveBtn}
                              onPress={() => handleApproveSalary(salary.id)}
                              activeOpacity={0.75}
                            >
                              <Ionicons name="checkmark" size={16} color="#0D9488" />
                            </TouchableOpacity>

                            {/* Quick Reject Button */}
                            <TouchableOpacity
                              style={styles.quickRejectBtn}
                              onPress={() => handleRejectSalary(salary.id)}
                              activeOpacity={0.75}
                            >
                              <Ionicons name="close" size={16} color="#F43F5E" />
                            </TouchableOpacity>
                          </View>
                        </View>

                        {/* Mid Info Row */}
                        <View style={styles.salaryCardMidInfo}>
                          <View style={styles.salaryCardRolePill}>
                            <Text style={styles.salaryCardRoleText}>{salary.role}</Text>
                          </View>
                          <Text style={styles.salaryCardMonth}>{salary.month}</Text>
                          <Text style={styles.salaryCardAmount}>{salary.netAmount}</Text>
                        </View>

                        {/* Expandable Breakdown Details matching Image 2 */}
                        {isExpanded && (
                          <View style={styles.salaryExpandedBox}>
                            <View style={styles.breakdownGrid}>
                              <View style={styles.breakdownItem}>
                                <Text style={styles.breakdownLabel}>Gross Salary</Text>
                                <Text style={styles.breakdownVal}>{salary.grossSalary}</Text>
                              </View>
                              <View style={styles.breakdownItem}>
                                <Text style={styles.breakdownLabel}>Net Salary</Text>
                                <Text style={styles.breakdownVal}>{salary.netSalary}</Text>
                              </View>
                              <View style={styles.breakdownItem}>
                                <Text style={styles.breakdownLabel}>TRF (Monthly)</Text>
                                <Text style={styles.breakdownVal}>{salary.trfMonthly}</Text>
                              </View>
                              <View style={styles.breakdownItem}>
                                <Text style={styles.breakdownLabel}>Cumulative TRF</Text>
                                <Text style={styles.breakdownVal}>{salary.cumulativeTrf}</Text>
                              </View>
                              <View style={[styles.breakdownItem, { width: "100%" }]}>
                                <Text style={styles.breakdownLabel}>IBAN</Text>
                                <Text style={styles.breakdownValMono}>{salary.iban}</Text>
                              </View>
                            </View>

                            {/* View Payslip Button matching Image 2 */}
                            <TouchableOpacity
                              style={styles.viewPayslipBtn}
                              onPress={() => setViewingPayslip(salary)}
                              activeOpacity={0.8}
                            >
                              <Ionicons name="eye-outline" size={16} color="#635BFF" />
                              <Text style={styles.viewPayslipBtnText}>View Payslip</Text>
                            </TouchableOpacity>
                          </View>
                        )}
                      </View>
                    );
                  })}
                </View>

                {/* Total Summary */}
                <View style={styles.salaryTotalBanner}>
                  <Text style={styles.salaryTotalLabel}>Total Amount</Text>
                  <Text style={styles.salaryTotalValue}>€ 16,000.00</Text>
                </View>
              </View>
            )}

            {/* Payment History Tab */}
            {salariesSubTab === "Payment History" && (
              <View style={styles.salariesSection}>
                <Text style={styles.approvedSectionTitle}>Approved and Ready for Payment</Text>
                <View style={styles.salaryCardsContainer}>
                  {approvedSalaries.map((salary) => (
                    <View key={salary.id} style={styles.salaryCardItem}>
                      <View style={styles.salaryCardTop}>
                        <Avatar name={salary.name} uri={salary.avatarUrl} size={40} />
                        <View style={{ flex: 1 }}>
                          <Text style={styles.salaryCardName}>{salary.name}</Text>
                          <Text style={styles.salaryCardUploader}>Approved on {salary.date}</Text>
                        </View>
                        <View style={styles.approvedStatusPill}>
                          <Text style={styles.approvedStatusText}>Approved</Text>
                        </View>
                      </View>
                      <View style={styles.salaryCardMidInfo}>
                        <View style={styles.salaryCardRolePill}>
                          <Text style={styles.salaryCardRoleText}>{salary.role}</Text>
                        </View>
                        <Text style={styles.salaryCardAmount}>{salary.netAmount}</Text>
                      </View>
                    </View>
                  ))}
                </View>

                <TouchableOpacity
                  style={styles.revolutPayoutBtn}
                  onPress={() => router.push("/(drawer)/(tabs)/team/revolut/payment" as any)}
                  activeOpacity={0.85}
                >
                  <Ionicons name="flash" size={16} color="#FFFFFF" />
                  <Text style={styles.revolutPayoutBtnText}>Batch Payout with Revolut Business</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: SCHEDULED SHIFTS */}
        {/* ========================================================================= */}
        {activeTab === "Scheduled Shifts" && (
          <View style={styles.sectionWrapper}>
            <View style={styles.subHeaderBanner}>
              <View>
                <Text style={styles.subBannerTitle}>Current Week Schedules</Text>
                <Text style={styles.subBannerSub}>Aug 11 - Aug 17, 2024</Text>
              </View>
              <TouchableOpacity
                style={styles.addShiftBtn}
                onPress={() => setIsAddWorkedShiftOpen(true)}
                activeOpacity={0.75}
              >
                <Ionicons name="add" size={16} color="#635BFF" />
                <Text style={styles.addShiftBtnText}>Add Shift</Text>
              </TouchableOpacity>
            </View>

            {scheduledShifts.map((shift) => (
              <View key={shift.id} style={styles.shiftCard}>
                <View style={styles.shiftHeader}>
                  <Avatar name={shift.name} uri={shift.avatarUrl} size={40} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.shiftName}>{shift.name}</Text>
                    <Text style={styles.shiftDays}>{shift.day} • {shift.weeklyTotal}</Text>
                  </View>
                  <View style={styles.shiftTimeBadge}>
                    <Ionicons name="time-outline" size={13} color="#635BFF" />
                    <Text style={styles.shiftTimeText}>{shift.time}</Text>
                  </View>
                </View>

                {/* Edit and Delete Actions */}
                <View style={styles.shiftActionsRow}>
                  <TouchableOpacity
                    style={styles.editShiftBtn}
                    onPress={() => setEditingScheduledShift(shift)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="pencil-outline" size={14} color="#475569" />
                    <Text style={styles.editShiftBtnText}>Edit Shift</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteShiftBtn}
                    onPress={() => setDeletingItem({ type: "scheduled", id: shift.id, name: shift.name })}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="trash-outline" size={14} color="#EF4444" />
                    <Text style={styles.deleteShiftBtnText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: WORKED SHIFTS */}
        {/* ========================================================================= */}
        {activeTab === "Worked Shifts" && (
          <View style={styles.sectionWrapper}>
            <View style={styles.subHeaderBanner}>
              <View>
                <Text style={styles.subBannerTitle}>Clock-in / Clock-out Logs</Text>
                <Text style={styles.subBannerSub}>Daily attendance and logged hours</Text>
              </View>
              <TouchableOpacity
                style={styles.addShiftBtn}
                onPress={() => setIsAddWorkedShiftOpen(true)}
                activeOpacity={0.75}
              >
                <Ionicons name="add" size={16} color="#635BFF" />
                <Text style={styles.addShiftBtnText}>Add Shift</Text>
              </TouchableOpacity>
            </View>

            {workedShifts.map((work) => (
              <View key={work.id} style={styles.workedCard}>
                <View style={styles.workedTopRow}>
                  <Avatar name={work.name} uri={work.avatarUrl} size={42} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.workedName}>{work.name}</Text>
                    <Text style={styles.workedRole}>{work.role} • {work.date}</Text>
                  </View>
                  <View style={styles.workedHoursBadge}>
                    <Text style={styles.workedHoursText}>{work.totalHours}</Text>
                  </View>
                </View>

                <View style={styles.workedMetricsRow}>
                  <View style={styles.workedCol}>
                    <Text style={styles.workedColLabel}>Clock In</Text>
                    <Text style={styles.workedColVal}>{work.clockIn}</Text>
                  </View>
                  <View style={styles.workedCol}>
                    <Text style={styles.workedColLabel}>Clock Out</Text>
                    <Text style={styles.workedColVal}>{work.clockOut}</Text>
                  </View>
                  <View style={styles.workedCol}>
                    <Text style={styles.workedColLabel}>Days Worked</Text>
                    <Text style={styles.workedColVal}>{work.daysWorked} Days</Text>
                  </View>
                  <View style={styles.workedCol}>
                    <Text style={styles.workedColLabel}>Avg / Day</Text>
                    <Text style={styles.workedColVal}>{work.avgDay}</Text>
                  </View>
                </View>

                {/* Card Actions (View Details, Edit, Delete) */}
                <View style={styles.workedActionsRow}>
                  <TouchableOpacity
                    style={styles.viewDetailsBtn}
                    onPress={() => setViewingWorkedShift(work)}
                    activeOpacity={0.75}
                  >
                    <Ionicons name="eye-outline" size={14} color="#635BFF" />
                    <Text style={styles.viewDetailsBtnText}>View Details</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.editWorkedBtn}
                    onPress={() => setEditingWorkedShift(work)}
                    activeOpacity={0.75}
                  >
                    <Ionicons name="pencil-outline" size={14} color="#475569" />
                    <Text style={styles.editWorkedBtnText}>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteWorkedBtn}
                    onPress={() => setDeletingItem({ type: "worked", id: work.id, name: work.name })}
                    activeOpacity={0.75}
                  >
                    <Ionicons name="trash-outline" size={14} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* ========================================================================= */}
      {/* ALL MODALS */}
      {/* ========================================================================= */}
      {/* Add Options Dropdown (matching Image 1) */}
      <AddOptionsDropdownModal
        visible={isAddMenuOpen}
        onClose={() => setIsAddMenuOpen(false)}
        onSelectOption={handleSelectAddOption}
      />

      {/* Add Time Off Modal */}
      <AddTimeOffModal
        visible={isTimeOffOpen}
        onClose={() => setIsTimeOffOpen(false)}
      />

      {/* Add Blocked Time Modal */}
      <AddBlockedTimeModal
        visible={isBlockedTimeOpen}
        onClose={() => setIsBlockedTimeOpen(false)}
      />

      {/* Business Closed Period Modal */}
      <AddClosedPeriodModal
        visible={isClosedPeriodOpen}
        onClose={() => setIsClosedPeriodOpen(false)}
      />

      {/* Add Worked Shift Modal */}
      <AddWorkedShiftModal
        visible={isAddWorkedShiftOpen}
        onClose={() => setIsAddWorkedShiftOpen(false)}
        onSave={(data) => {
          setWorkedShifts([
            {
              id: `work_${Date.now()}`,
              name: data.member,
              role: "Staff",
              date: data.date,
              totalHours: "9h 00m",
              daysWorked: 1,
              avgDay: "9.0h",
              clockIn: data.timeIn,
              clockOut: data.timeOut,
              breakDuration: "30 min",
              overtime: "0.0h",
              avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
            },
            ...workedShifts,
          ]);
        }}
      />

      {/* Edit Scheduled Shift Modal */}
      <EditShiftModal
        visible={!!editingScheduledShift}
        onClose={() => setEditingScheduledShift(null)}
        initialTime={editingScheduledShift?.time}
        memberName={editingScheduledShift?.name}
        onSave={(startTime, endTime) => {
          if (editingScheduledShift) {
            setScheduledShifts(
              scheduledShifts.map((s) =>
                s.id === editingScheduledShift.id ? { ...s, time: `${startTime} - ${endTime}` } : s
              )
            );
          }
        }}
      />

      {/* Edit Worked Shift Modal */}
      <EditWorkedShiftModal
        visible={!!editingWorkedShift}
        onClose={() => setEditingWorkedShift(null)}
        initialData={
          editingWorkedShift
            ? {
                memberName: editingWorkedShift.name,
                date: editingWorkedShift.date,
                clockIn: editingWorkedShift.clockIn,
                clockOut: editingWorkedShift.clockOut,
              }
            : undefined
        }
        onSave={(date, clockIn, clockOut) => {
          if (editingWorkedShift) {
            setWorkedShifts(
              workedShifts.map((w) =>
                w.id === editingWorkedShift.id ? { ...w, date, clockIn, clockOut } : w
              )
            );
          }
        }}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        visible={!!deletingItem}
        onClose={() => setDeletingItem(null)}
        title={deletingItem?.type === "scheduled" ? "Delete Scheduled Shift" : "Delete Worked Shift"}
        message={`Are you sure you want to delete this shift for ${deletingItem?.name}? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
      />

      {/* View Worked Shift Details Modal */}
      <ViewWorkedShiftModal
        visible={!!viewingWorkedShift}
        onClose={() => setViewingWorkedShift(null)}
        shiftData={viewingWorkedShift}
        onEdit={() => {
          const item = viewingWorkedShift;
          setViewingWorkedShift(null);
          setEditingWorkedShift(item);
        }}
      />

      {/* View Payslip Modal (matching Image 2) */}
      <ViewPayslipModal
        visible={!!viewingPayslip}
        onClose={() => setViewingPayslip(null)}
        record={viewingPayslip}
      />

      {/* Member Action Sheet */}
      <Modal
        visible={isActionModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsActionModalOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlayCenter}
          activeOpacity={1}
          onPress={() => setIsActionModalOpen(false)}
        >
          {actionMember && (
            <View style={styles.actionSheet}>
              <View style={styles.actionSheetHeader}>
                <Avatar name={actionMember.name} uri={actionMember.avatarUrl} size={40} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.actionSheetTitle}>{actionMember.name}</Text>
                  <Text style={styles.actionSheetRole}>{actionMember.role} • {actionMember.email}</Text>
                </View>
                <TouchableOpacity onPress={() => setIsActionModalOpen(false)}>
                  <Ionicons name="close" size={20} color="#94A3B8" />
                </TouchableOpacity>
              </View>

              <View style={styles.actionSheetDivider} />

              <TouchableOpacity
                style={styles.actionSheetItem}
                onPress={() => {
                  setIsActionModalOpen(false);
                  router.push(`/(drawer)/(tabs)/team/details/${actionMember.id}` as any);
                }}
              >
                <Ionicons name="person-circle-outline" size={20} color="#635BFF" />
                <Text style={styles.actionSheetItemText}>View Full Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionSheetItem}
                onPress={() => {
                  setIsActionModalOpen(false);
                  setIsAddWorkedShiftOpen(true);
                }}
              >
                <Ionicons name="calendar-outline" size={20} color="#0D9488" />
                <Text style={styles.actionSheetItemText}>Assign Work Shift</Text>
              </TouchableOpacity>
            </View>
          )}
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  topHubHeader: {
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
    paddingTop: 10,
  },
  hubHeaderContainer: {
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  hubTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  hubTitleCol: {
    flex: 1,
    paddingRight: 6,
  },
  hubTitle: {
    fontSize: 18,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  hubSubtitle: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
    marginTop: 1,
  },
  topActionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
  },
  exportBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 10,
    height: 35,
    borderRadius: 8,
  },
  exportBtnText: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
    color: "#635BFF",
  },
  addDropdownBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    backgroundColor: "#635BFF",
    paddingHorizontal: 13,
    height: 35,
    borderRadius: 8,
    shadowColor: "#635BFF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  addDropdownBtnText: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
  },
  tabsScroll: {
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  tabsContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 16,
  },
  tabButton: {
    paddingVertical: 12,
    position: "relative",
  },
  tabButtonActive: {},
  tabText: {
    fontSize: 13,
    fontFamily: "Manrope_600SemiBold",
    color: "#64748B",
  },
  tabTextActive: {
    color: "#635BFF",
    fontFamily: "Manrope_700Bold",
  },
  activeTabIndicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: "#635BFF",
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },

  contentScrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionWrapper: {
    gap: 14,
  },

  // Search & Filters
  searchBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 12,
    height: 42,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    fontFamily: "Manrope_500Medium",
    color: "#1E293B",
  },
  filterGroup: {
    marginBottom: 4,
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  chipActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  chipText: {
    fontSize: 12,
    fontFamily: "Manrope_600SemiBold",
    color: "#64748B",
  },
  chipTextActive: {
    color: "#FFFFFF",
    fontFamily: "Manrope_700Bold",
  },

  // Members Card
  cardsList: {
    gap: 12,
  },
  memberCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  memberName: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  memberEmail: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
    marginTop: 2,
  },
  moreButton: {
    padding: 4,
  },
  badgesRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  roleBadgeText: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusBadgeText: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
  },

  // Salaries Tab Styles matching Image 2
  salarySubTabsRow: {
    flexDirection: "row",
    backgroundColor: "#E2E8F0",
    borderRadius: 10,
    padding: 3,
  },
  salarySubTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 8,
  },
  salarySubTabActive: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  salarySubTabText: {
    fontSize: 12,
    fontFamily: "Manrope_600SemiBold",
    color: "#64748B",
  },
  salarySubTabTextActive: {
    color: "#635BFF",
    fontFamily: "Manrope_700Bold",
  },
  salariesSection: {
    gap: 12,
  },
  bulkActionsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 12,
  },
  bulkHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bulkActionsTitle: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  pendingBadge: {
    backgroundColor: "#FEF9C3",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  pendingBadgeText: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#A16207",
  },
  bulkButtonsRow: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
  },
  reapprovalBtn: {
    flex: 1,
    backgroundColor: "#FCE7F3",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  reapprovalBtnText: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
    color: "#F43F5E",
    textAlign: "center",
  },
  approvalAllBtn: {
    flex: 1,
    backgroundColor: "#14B8A6",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  approvalAllBtnText: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
    textAlign: "center",
  },
  salaryCardsContainer: {
    gap: 10,
  },
  salaryCardItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    overflow: "hidden",
  },
  salaryCardTop: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  salaryCardName: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  salaryCardUploader: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#94A3B8",
    marginTop: 2,
  },
  salaryCardActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  salaryActionIconBtn: {
    padding: 6,
  },
  quickApproveBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#CCFBF1",
    alignItems: "center",
    justifyContent: "center",
  },
  quickRejectBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#FCE7F3",
    alignItems: "center",
    justifyContent: "center",
  },
  salaryCardMidInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingBottom: 12,
  },
  salaryCardRolePill: {
    backgroundColor: "#FEF9C3",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  salaryCardRoleText: {
    fontSize: 10,
    fontFamily: "Manrope_700Bold",
    color: "#A16207",
  },
  salaryCardMonth: {
    fontSize: 12,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
  },
  salaryCardAmount: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  salaryExpandedBox: {
    backgroundColor: "#F8FAFC",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    padding: 14,
    gap: 12,
  },
  breakdownGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  breakdownItem: {
    width: "47%",
  },
  breakdownLabel: {
    fontSize: 10,
    fontFamily: "Manrope_700Bold",
    color: "#94A3B8",
    textTransform: "uppercase",
  },
  breakdownVal: {
    fontSize: 13,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
    marginTop: 2,
  },
  breakdownValMono: {
    fontSize: 12,
    fontFamily: "Manrope_600SemiBold",
    color: "#1E293B",
    marginTop: 2,
  },
  viewPayslipBtn: {
    backgroundColor: "#EEF2FF",
    borderRadius: 8,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  viewPayslipBtnText: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
    color: "#635BFF",
  },
  salaryTotalBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  salaryTotalLabel: {
    fontSize: 13,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  salaryTotalValue: {
    fontSize: 15,
    fontFamily: "Manrope_700Bold",
    color: "#635BFF",
  },
  approvedSectionTitle: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
    marginBottom: 4,
  },
  approvedStatusPill: {
    backgroundColor: "#22C55E",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  approvedStatusText: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
  },
  revolutPayoutBtn: {
    backgroundColor: "#0075EB",
    borderRadius: 10,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#0075EB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  revolutPayoutBtnText: {
    fontSize: 13,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
  },

  // Scheduled Shifts
  subHeaderBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  subBannerTitle: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  subBannerSub: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
    marginTop: 2,
  },
  addShiftBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  addShiftBtnText: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
    color: "#635BFF",
  },
  shiftCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 14,
    gap: 12,
  },
  shiftHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  shiftName: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  shiftDays: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
    marginTop: 2,
  },
  shiftTimeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  shiftTimeText: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#635BFF",
  },
  shiftActionsRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingTop: 10,
  },
  editShiftBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: "#F1F5F9",
  },
  editShiftBtnText: {
    fontSize: 12,
    fontFamily: "Manrope_600SemiBold",
    color: "#475569",
  },
  deleteShiftBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: "#FEE2E2",
  },
  deleteShiftBtnText: {
    fontSize: 12,
    fontFamily: "Manrope_600SemiBold",
    color: "#EF4444",
  },

  // Worked Shifts
  workedCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 14,
    gap: 12,
  },
  workedTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  workedName: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  workedRole: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
    marginTop: 2,
  },
  workedHoursBadge: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  workedHoursText: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
    color: "#635BFF",
  },
  workedMetricsRow: {
    flexDirection: "row",
    backgroundColor: "#F8FAFC",
    borderRadius: 8,
    padding: 10,
    justifyContent: "space-between",
  },
  workedCol: {
    alignItems: "center",
  },
  workedColLabel: {
    fontSize: 10,
    fontFamily: "Manrope_600SemiBold",
    color: "#94A3B8",
    marginBottom: 2,
  },
  workedColVal: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  workedActionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingTop: 10,
  },
  viewDetailsBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: "#EEF2FF",
  },
  viewDetailsBtnText: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
    color: "#635BFF",
  },
  editWorkedBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: "#F1F5F9",
  },
  editWorkedBtnText: {
    fontSize: 12,
    fontFamily: "Manrope_600SemiBold",
    color: "#475569",
  },
  deleteWorkedBtn: {
    padding: 6,
    borderRadius: 6,
    backgroundColor: "#FEE2E2",
  },

  // Action Sheet
  modalOverlayCenter: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  actionSheet: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  actionSheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  actionSheetTitle: {
    fontSize: 15,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  actionSheetRole: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
    marginTop: 1,
  },
  actionSheetDivider: {
    height: 1,
    backgroundColor: "#F1F5F9",
    marginVertical: 12,
  },
  actionSheetItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },
  actionSheetItemText: {
    fontSize: 13,
    fontFamily: "Manrope_600SemiBold",
    color: "#334155",
  },
});
