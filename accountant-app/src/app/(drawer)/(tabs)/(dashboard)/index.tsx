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
} from "react-native";
import { useRouter, useNavigation } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import {
  SALONS_DATA,
  DASHBOARD_KPIS,
  RECENT_ACTIVITIES,
  ActivityItem,
  Salon,
} from "@/data/mockAccountantData";
import CustomBottomSheet from "@/components/ui/CustomBottomSheet";
import CustomButton from "@/components/ui/CustomButton";

const { width } = Dimensions.get("window");

export default function DashboardScreen() {
  const router = useRouter();
  const navigation = useNavigation<DrawerNavigationProp<any>>();

  const [selectedSalon, setSelectedSalon] = useState<Salon>(SALONS_DATA[0]);
  const [showSalonPicker, setShowSalonPicker] = useState(false);
  const [activityFilter, setActivityFilter] = useState<"All" | "Pending" | "Approved" | "Rejected">("All");
  const [activities, setActivities] = useState<ActivityItem[]>(RECENT_ACTIVITIES);
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);

  const filteredActivities = activities.filter((act) => {
    if (activityFilter === "All") return true;
    return act.status === activityFilter;
  });

  const handleUpdateStatus = (id: string, newStatus: "Approved" | "Rejected") => {
    setActivities((prev) =>
      prev.map((act) => (act.id === id ? { ...act, status: newStatus } : act))
    );
    setSelectedActivity(null);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.drawerToggle}
            onPress={() => navigation.openDrawer()}
            activeOpacity={0.7}
          >
            <Ionicons name="menu-outline" size={26} color="#1F2937" />
          </TouchableOpacity>

          {/* Salon Switcher Pill */}
          <TouchableOpacity
            style={styles.salonPickerBtn}
            onPress={() => setShowSalonPicker(true)}
            activeOpacity={0.8}
          >
            <Image source={{ uri: selectedSalon.logo }} style={styles.salonLogoMini} />
            <View style={styles.salonTextWrap}>
              <Text style={styles.salonLabel}>Active Salon</Text>
              <Text style={styles.salonName} numberOfLines={1}>
                {selectedSalon.name}
              </Text>
            </View>
            <Ionicons name="chevron-down" size={16} color="#635BFF" style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconCircle}
            onPress={() => router.push("/notifications" as any)}
            activeOpacity={0.7}
          >
            <Ionicons name="notifications-outline" size={22} color="#1F2937" />
            <View style={styles.badgeDot} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={{ backgroundColor: "#F9FAFB" }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Accountant Greeting Banner */}
        <View style={styles.welcomeBanner}>
          <View style={styles.welcomeLeft}>
            <Text style={styles.welcomeSubtitle}>Accountant Portal</Text>
            <Text style={styles.welcomeTitle}>Financial Overview</Text>
            <Text style={styles.welcomeDesc}>
              {selectedSalon.pendingApprovals} approvals pending review for this salon.
            </Text>
          </View>
          <View style={styles.welcomeBadge}>
            <Ionicons name="shield-checkmark" size={28} color="#635BFF" />
          </View>
        </View>

        {/* Financial KPI Cards Grid */}
        <View style={styles.kpiGrid}>
          {DASHBOARD_KPIS.map((kpi) => (
            <View key={kpi.id} style={styles.kpiCard}>
              <View style={styles.kpiHeaderRow}>
                <View style={[styles.kpiIconBox, { backgroundColor: kpi.bgColor }]}>
                  <Ionicons name={kpi.icon as any} size={20} color={kpi.color} />
                </View>
                <View
                  style={[
                    styles.tagBadge,
                    { backgroundColor: kpi.isPositive ? "#ECFDF5" : "#FEF2F2" },
                  ]}
                >
                  <Text
                    style={[
                      styles.tagText,
                      { color: kpi.isPositive ? "#10B981" : "#EF4444" },
                    ]}
                  >
                    {kpi.change}
                  </Text>
                </View>
              </View>

              <Text style={styles.kpiAmount}>{kpi.amount}</Text>
              <Text style={styles.kpiTitle}>{kpi.title}</Text>
              <Text style={styles.kpiSubtitle}>{kpi.subtitle}</Text>
            </View>
          ))}
        </View>

        {/* Quick Navigation Action Grid */}
        <Text style={styles.sectionHeading}>Quick Management</Text>
        <View style={styles.quickNavRow}>
          <TouchableOpacity
            style={styles.quickNavCard}
            onPress={() => router.push("/salaries" as any)}
            activeOpacity={0.8}
          >
            <View style={[styles.quickIconCircle, { backgroundColor: "#EEECFF" }]}>
              <Ionicons name="cash-outline" size={24} color="#635BFF" />
            </View>
            <Text style={styles.quickNavTitle}>Salaries</Text>
            <Text style={styles.quickNavSub}>Payroll & Approvals</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickNavCard}
            onPress={() => router.push("/taxes" as any)}
            activeOpacity={0.8}
          >
            <View style={[styles.quickIconCircle, { backgroundColor: "#FEF2F2" }]}>
              <Ionicons name="calculator-outline" size={24} color="#EF4444" />
            </View>
            <Text style={styles.quickNavTitle}>Taxes</Text>
            <Text style={styles.quickNavSub}>VAT & F24 Deadlines</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickNavCard}
            onPress={() => router.push("/documents" as any)}
            activeOpacity={0.8}
          >
            <View style={[styles.quickIconCircle, { backgroundColor: "#ECFDF5" }]}>
              <Ionicons name="document-text-outline" size={24} color="#10B981" />
            </View>
            <Text style={styles.quickNavTitle}>Documents</Text>
            <Text style={styles.quickNavSub}>Contracts & Forms</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickNavCard}
            onPress={() => router.push("/finances" as any)}
            activeOpacity={0.8}
          >
            <View style={[styles.quickIconCircle, { backgroundColor: "#EFF6FF" }]}>
              <Ionicons name="pie-chart-outline" size={24} color="#3B82F6" />
            </View>
            <Text style={styles.quickNavTitle}>Finances</Text>
            <Text style={styles.quickNavSub}>Income & Expenses</Text>
          </TouchableOpacity>
        </View>

        {/* Selected Salon Financial Summary */}
        <View style={styles.salonStatsCard}>
          <View style={styles.salonStatsHeader}>
            <View>
              <Text style={styles.salonStatsTitle}>{selectedSalon.name}</Text>
              <Text style={styles.salonStatsLoc}>{selectedSalon.location}</Text>
            </View>
            <TouchableOpacity
              style={styles.viewDetailsBtn}
              onPress={() => router.push("/finances" as any)}
              activeOpacity={0.7}
            >
              <Text style={styles.viewDetailsText}>Full Report</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.salonMetricsRow}>
            <View style={styles.salonMetricCol}>
              <Text style={styles.salonMetricLabel}>Revenue MTD</Text>
              <Text style={[styles.salonMetricVal, { color: "#10B981" }]}>
                {selectedSalon.totalRevenue}
              </Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.salonMetricCol}>
              <Text style={styles.salonMetricLabel}>Expenses MTD</Text>
              <Text style={[styles.salonMetricVal, { color: "#EF4444" }]}>
                {selectedSalon.totalExpenses}
              </Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.salonMetricCol}>
              <Text style={styles.salonMetricLabel}>Pending Items</Text>
              <Text style={[styles.salonMetricVal, { color: "#F59E0B" }]}>
                {selectedSalon.pendingApprovals}
              </Text>
            </View>
          </View>
        </View>

        {/* Recent Activity & Approvals Feed */}
        <View style={styles.activityHeaderRow}>
          <Text style={styles.sectionHeading}>Recent Approvals & Tasks</Text>
        </View>

        {/* Filter Pills */}
        <View style={styles.filterPillsRow}>
          {(["All", "Pending", "Approved", "Rejected"] as const).map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.pillButton,
                activityFilter === filter && styles.pillButtonActive,
              ]}
              onPress={() => setActivityFilter(filter)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.pillText,
                  activityFilter === filter && styles.pillTextActive,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Activity Items List */}
        <View style={styles.activityList}>
          {filteredActivities.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="checkmark-done-circle-outline" size={48} color="#9CA3AF" />
              <Text style={styles.emptyText}>No items found in {activityFilter}</Text>
            </View>
          ) : (
            filteredActivities.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.activityCard}
                onPress={() => setSelectedActivity(item)}
                activeOpacity={0.8}
              >
                <View style={styles.activityTopRow}>
                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryBadgeText}>{item.category}</Text>
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      item.status === "Approved"
                        ? styles.statusApproved
                        : item.status === "Rejected"
                        ? styles.statusRejected
                        : styles.statusPending,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        item.status === "Approved"
                          ? styles.statusTextApproved
                          : item.status === "Rejected"
                          ? styles.statusTextRejected
                          : styles.statusTextPending,
                      ]}
                    >
                      {item.status}
                    </Text>
                  </View>
                </View>

                <Text style={styles.activityTitle}>{item.title}</Text>
                <Text style={styles.activityDesc}>{item.description}</Text>

                <View style={styles.activityBottomRow}>
                  <View style={styles.salonTag}>
                    <Ionicons name="business-outline" size={14} color="#6B7280" />
                    <Text style={styles.salonTagText}>{item.salon}</Text>
                  </View>
                  {item.amount && <Text style={styles.activityAmount}>{item.amount}</Text>}
                </View>

                <View style={styles.timestampRow}>
                  <Ionicons name="time-outline" size={12} color="#9CA3AF" />
                  <Text style={styles.timestampText}>{item.timestamp}</Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>

      {/* Salon Picker Bottom Sheet */}
      <CustomBottomSheet
        visible={showSalonPicker}
        onClose={() => setShowSalonPicker(false)}
        title="Select Active Salon"
      >
        <ScrollView style={styles.salonListScroll} showsVerticalScrollIndicator={false}>
          {SALONS_DATA.map((salon) => (
            <TouchableOpacity
              key={salon.id}
              style={[
                styles.salonOptionItem,
                selectedSalon.id === salon.id && styles.salonOptionSelected,
              ]}
              onPress={() => {
                setSelectedSalon(salon);
                setShowSalonPicker(false);
              }}
              activeOpacity={0.7}
            >
              <Image source={{ uri: salon.logo }} style={styles.salonOptionLogo} />
              <View style={styles.salonOptionInfo}>
                <Text style={styles.salonOptionName}>{salon.name}</Text>
                <Text style={styles.salonOptionLoc}>{salon.location}</Text>
                <Text style={styles.salonOptionRevenue}>MTD: {salon.totalRevenue}</Text>
              </View>
              {selectedSalon.id === salon.id && (
                <Ionicons name="checkmark-circle" size={24} color="#635BFF" />
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </CustomBottomSheet>

      {/* Activity Details / Action Bottom Sheet */}
      <CustomBottomSheet
        visible={!!selectedActivity}
        onClose={() => setSelectedActivity(null)}
        title="Approval Details"
      >
        {selectedActivity && (
          <View style={styles.modalBody}>
            <View style={styles.modalBadgeRow}>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryBadgeText}>{selectedActivity.category}</Text>
              </View>
              <Text style={styles.modalTime}>{selectedActivity.timestamp}</Text>
            </View>

            <Text style={styles.modalItemTitle}>{selectedActivity.title}</Text>
            <Text style={styles.modalItemDesc}>{selectedActivity.description}</Text>

            <View style={styles.modalInfoBox}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Salon:</Text>
                <Text style={styles.modalInfoVal}>{selectedActivity.salon}</Text>
              </View>
              {selectedActivity.staffName && (
                <View style={styles.modalInfoRow}>
                  <Text style={styles.modalInfoLabel}>Staff Member:</Text>
                  <Text style={styles.modalInfoVal}>{selectedActivity.staffName}</Text>
                </View>
              )}
              {selectedActivity.amount && (
                <View style={styles.modalInfoRow}>
                  <Text style={styles.modalInfoLabel}>Total Amount:</Text>
                  <Text style={styles.modalInfoAmount}>{selectedActivity.amount}</Text>
                </View>
              )}
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Current Status:</Text>
                <Text style={styles.modalInfoVal}>{selectedActivity.status}</Text>
              </View>
            </View>

            {selectedActivity.status === "Pending" ? (
              <View style={styles.modalActionButtons}>
                <TouchableOpacity
                  style={styles.rejectBtn}
                  onPress={() => handleUpdateStatus(selectedActivity.id, "Rejected")}
                  activeOpacity={0.8}
                >
                  <Ionicons name="close-circle-outline" size={18} color="#EF4444" style={{ marginRight: 6 }} />
                  <Text style={styles.rejectBtnText}>Reject</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.approveBtn}
                  onPress={() => handleUpdateStatus(selectedActivity.id, "Approved")}
                  activeOpacity={0.8}
                >
                  <Ionicons name="checkmark-circle-outline" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                  <Text style={styles.approveBtnText}>Approve</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <CustomButton
                title="Close"
                onPress={() => setSelectedActivity(null)}
                variant="secondary"
                style={{ marginTop: 16 }}
              />
            )}
          </View>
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
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  drawerToggle: {
    padding: 6,
    marginRight: 8,
  },
  salonPickerBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    maxWidth: width * 0.65,
  },
  salonLogoMini: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
    backgroundColor: "#E5E7EB",
  },
  salonTextWrap: {
    justifyContent: "center",
  },
  salonLabel: {
    fontSize: 9,
    fontWeight: "500",
    color: "#6B7280",
    textTransform: "uppercase",
  },
  salonName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1F2937",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  badgeDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EF4444",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  welcomeBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  welcomeLeft: {
    flex: 1,
  },
  welcomeSubtitle: {
    fontSize: 11,
    fontWeight: "600",
    color: "#635BFF",
    textTransform: "uppercase",
    marginBottom: 2,
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 4,
  },
  welcomeDesc: {
    fontSize: 12,
    color: "#6B7280",
  },
  welcomeBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  kpiGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  kpiCard: {
    width: (width - 44) / 2,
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
  kpiHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  kpiIconBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  tagBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 10,
    fontWeight: "700",
  },
  kpiAmount: {
    fontSize: 17,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 2,
  },
  kpiTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#374151",
  },
  kpiSubtitle: {
    fontSize: 10,
    color: "#9CA3AF",
    marginTop: 2,
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
    marginTop: 4,
  },
  quickNavRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  quickNavCard: {
    width: (width - 44) / 2,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  quickIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  quickNavTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  quickNavSub: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  salonStatsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  salonStatsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  salonStatsTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },
  salonStatsLoc: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  viewDetailsBtn: {
    backgroundColor: "#EEECFF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  viewDetailsText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  salonMetricsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  salonMetricCol: {
    alignItems: "center",
    flex: 1,
  },
  salonMetricLabel: {
    fontSize: 10,
    color: "#6B7280",
    marginBottom: 2,
  },
  salonMetricVal: {
    fontSize: 13,
    fontWeight: "700",
  },
  metricDivider: {
    width: 1,
    height: 24,
    backgroundColor: "#E5E7EB",
  },
  activityHeaderRow: {
    marginTop: 8,
  },
  filterPillsRow: {
    flexDirection: "row",
    marginBottom: 12,
  },
  pillButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginRight: 8,
  },
  pillButtonActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  pillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7280",
  },
  pillTextActive: {
    color: "#FFFFFF",
  },
  activityList: {
    width: "100%",
  },
  emptyState: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  emptyText: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 8,
  },
  activityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  activityTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  categoryBadge: {
    backgroundColor: "#EEECFF",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#635BFF",
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  statusPending: {
    backgroundColor: "#FFFBEB",
  },
  statusApproved: {
    backgroundColor: "#ECFDF5",
  },
  statusRejected: {
    backgroundColor: "#FEF2F2",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "700",
  },
  statusTextPending: {
    color: "#F59E0B",
  },
  statusTextApproved: {
    color: "#10B981",
  },
  statusTextRejected: {
    color: "#EF4444",
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 3,
  },
  activityDesc: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 10,
  },
  activityBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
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
  activityAmount: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  timestampRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  timestampText: {
    fontSize: 10,
    color: "#9CA3AF",
    marginLeft: 4,
  },
  salonListScroll: {
    maxHeight: 350,
  },
  salonOptionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  salonOptionSelected: {
    borderColor: "#635BFF",
    backgroundColor: "#EEECFF",
  },
  salonOptionLogo: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    backgroundColor: "#E5E7EB",
  },
  salonOptionInfo: {
    flex: 1,
  },
  salonOptionName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  salonOptionLoc: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 1,
  },
  salonOptionRevenue: {
    fontSize: 11,
    fontWeight: "600",
    color: "#10B981",
    marginTop: 2,
  },

  // Modal styles
  modalBody: {
    width: "100%",
  },
  modalBadgeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  modalTime: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  modalItemTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  modalItemDesc: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 16,
  },
  modalInfoBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },
  modalInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  modalInfoLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  modalInfoVal: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1F2937",
  },
  modalInfoAmount: {
    fontSize: 14,
    fontWeight: "800",
    color: "#635BFF",
  },
  modalActionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rejectBtn: {
    flex: 1,
    flexDirection: "row",
    height: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#EF4444",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  rejectBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#EF4444",
  },
  approveBtn: {
    flex: 1,
    flexDirection: "row",
    height: 48,
    borderRadius: 12,
    backgroundColor: "#10B981",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  approveBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
