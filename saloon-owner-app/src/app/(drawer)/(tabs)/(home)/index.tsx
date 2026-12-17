import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Header from "@/components/Header";
import Avatar from "@/components/Avatar";
import StatCards from "@/components/home/StatCards";
import DailySummaryCard from "@/components/home/DailySummaryCard";
import OnlinePaymentCard from "@/components/home/OnlinePaymentCard";
import {
  RevenueTrendChart,
  PeakHoursHeatmap,
  RevenueSplitChart,
} from "@/components/home/HomeCharts";

// Agenda Mock Data
const agendaAppointmentsData = [
  {
    id: "1",
    name: "Maria Rodriguez",
    phone: "+39 345 678 9123",
    service: "Full Balayage & Cut",
    status: "Booked",
    time: "12:00 AM - 12:15 AM",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: "2",
    name: "Maria Rodriguez",
    phone: "+39 345 678 9123",
    service: "Full Balayage & Cut",
    status: "Confirmed",
    time: "12:00 AM - 12:15 AM",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: "3",
    name: "Maria Rodriguez",
    phone: "+39 345 678 9123",
    service: "Full Balayage & Cut",
    status: "Arrived",
    time: "12:00 AM - 12:15 AM",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: "4",
    name: "Maria Rodriguez",
    phone: "+39 345 678 9123",
    service: "Full Balayage & Cut",
    status: "Started",
    time: "12:00 AM - 12:15 AM",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: "5",
    name: "Maria Rodriguez",
    phone: "+39 345 678 9123",
    service: "Full Balayage & Cut",
    status: "Completed",
    time: "12:00 AM - 12:15 AM",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: "6",
    name: "Maria Rodriguez",
    phone: "+39 345 678 9123",
    service: "Full Balayage & Cut",
    status: "Cancelled",
    time: "12:00 AM - 12:15 AM",
    avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=100&q=80",
  },
];

interface StepItem {
  number: number;
  status: "To-do" | "Ongoing" | "Completed" | "Cancelled";
  time: string;
  service: string;
  staff: string;
}

export default function HomeScreen() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedApptFilter, setSelectedApptFilter] = useState("All");
  const [expandedApptId, setExpandedApptId] = useState<string | null>("1");

  const apptFilters = [
    "All",
    "Booked",
    "Confirmed",
    "Arrived",
    "Started",
    "Completed",
    "Cancelled",
  ];

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 800);
  }, []);

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case "Booked":
        return { bg: "#EEF2FF", text: "#635BFF" };
      case "Confirmed":
        return { bg: "#D1FAE5", text: "#10B981" };
      case "Arrived":
        return { bg: "#FEF3C7", text: "#D97706" };
      case "Started":
        return { bg: "#F1F5F9", text: "#1E293B" };
      case "Completed":
        return { bg: "#ECFDF5", text: "#059669" };
      case "Cancelled":
        return { bg: "#FFE4E6", text: "#FF4C6A" };
      default:
        return { bg: "#F3F4F6", text: "#4B5563" };
    }
  };

  const getFilterColors = (filter: string) => {
    switch (filter) {
      case "Booked":
        return { bg: "#635BFF", text: "#FFFFFF" };
      case "Confirmed":
        return { bg: "#10B981", text: "#FFFFFF" };
      case "Arrived":
        return { bg: "#F59E0B", text: "#FFFFFF" };
      case "Started":
        return { bg: "#1E293B", text: "#FFFFFF" };
      case "Completed":
        return { bg: "#059669", text: "#FFFFFF" };
      case "Cancelled":
        return { bg: "#EF4444", text: "#FFFFFF" };
      default:
        return { bg: "#635BFF", text: "#FFFFFF" };
    }
  };

  const getStepData = (apptStatus: string): StepItem[] => {
    switch (apptStatus) {
      case "Completed":
        return [
          { number: 1, status: "Completed", time: "12:00-12:05", service: "Shampoo", staff: "Angelica" },
          { number: 2, status: "Completed", time: "12:05-12:12", service: "Balayage Cut", staff: "Angelica" },
          { number: 3, status: "Completed", time: "12:12-12:15", service: "Blow Dry", staff: "Angelica" },
        ];
      case "Cancelled":
        return [
          { number: 1, status: "Cancelled", time: "12:00-12:05", service: "Shampoo", staff: "Angelica" },
          { number: 2, status: "Cancelled", time: "12:05-12:12", service: "Balayage Cut", staff: "Angelica" },
          { number: 3, status: "Cancelled", time: "12:12-12:15", service: "Blow Dry", staff: "Angelica" },
        ];
      case "Started":
        return [
          { number: 1, status: "Completed", time: "12:00-12:05", service: "Shampoo", staff: "Angelica" },
          { number: 2, status: "Ongoing", time: "12:05-12:12", service: "Balayage Cut", staff: "Angelica" },
          { number: 3, status: "To-do", time: "12:12-12:15", service: "Blow Dry", staff: "Angelica" },
        ];
      default:
        return [
          { number: 1, status: "To-do", time: "12:00-12:05", service: "Shampoo", staff: "Angelica" },
          { number: 2, status: "To-do", time: "12:05-12:12", service: "Balayage Cut", staff: "Angelica" },
          { number: 3, status: "To-do", time: "12:12-12:15", service: "Blow Dry", staff: "Angelica" },
        ];
    }
  };

  const toggleApptExpand = (id: string) => {
    setExpandedApptId((prev) => (prev === id ? null : id));
  };

  const renderExpandedContent = (item: any) => {
    const steps = getStepData(item.status);

    return (
      <View style={styles.expandedWrapper}>
        <Text style={styles.expandedTitle}>Booking Order</Text>

        <View style={styles.timelineContainer}>
          <View style={styles.timelineLine} />

          <View style={styles.stepsRow}>
            {steps.map((step, idx) => {
              const isCompleted = step.status === "Completed";
              const isCancelled = step.status === "Cancelled";
              const isOngoing = step.status === "Ongoing";

              let badgeBg = "#FEF3C7";
              let badgeText = "#D97706";
              let circleBg = "#FEF3C7";

              if (isCompleted) {
                badgeBg = "#ECFDF5";
                badgeText = "#10B981";
                circleBg = "#ECFDF5";
              } else if (isCancelled) {
                badgeBg = "#FFE4E6";
                badgeText = "#EF4444";
                circleBg = "#FFE4E6";
              } else if (isOngoing) {
                badgeBg = "#EEF2FF";
                badgeText = "#635BFF";
                circleBg = "#EEF2FF";
              }

              return (
                <View key={step.number} style={styles.stepItem}>
                  <View style={[styles.stepCircle, { backgroundColor: circleBg }]}>
                    <Text style={[styles.stepNumber, { color: badgeText }]}>
                      {step.number}
                    </Text>
                  </View>

                  <View style={[styles.stepBadge, { backgroundColor: badgeBg }]}>
                    <Text style={[styles.stepBadgeText, { color: badgeText }]}>
                      {step.status}
                    </Text>
                  </View>

                  <Text style={styles.stepTime}>{step.time}</Text>
                  <Text style={styles.stepService} numberOfLines={1}>
                    {step.service}
                  </Text>
                  <Text style={styles.stepStaff} numberOfLines={1}>
                    {step.staff}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </View>
    );
  };

  const filteredAppointments = agendaAppointmentsData.filter((apt) => {
    if (selectedApptFilter === "All") return true;
    return apt.status === selectedApptFilter;
  });

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#635BFF"]} />
        }
      >
        {/* Dashboard Header Actions Bar */}
        <View style={styles.actionBar}>
          <View style={styles.titleWrapper}>
            <Text style={styles.dashboardTitle}>Dashboard</Text>
            <Text style={styles.dashboardSubtitle} numberOfLines={1}>
              Overview & updates
            </Text>
          </View>

          <View style={styles.actionButtonsRow}>
            <TouchableOpacity
              style={styles.refreshIconBtn}
              onPress={onRefresh}
              activeOpacity={0.7}
            >
              <Ionicons name="refresh-outline" size={17} color="#64748B" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.viewAllBtn}
              onPress={() => router.push("/appointments")}
              activeOpacity={0.85}
            >
              <Ionicons name="eye-outline" size={15} color="#FFFFFF" />
              <Text style={styles.viewAllBtnText}>Appointments</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 1. StatCards 8-Metrics Grid */}
        <StatCards />

        {/* 2. Daily Summary & Cash Register Operations Card */}
        <DailySummaryCard />

        {/* 3. Revenue Trend Chart */}
        <RevenueTrendChart />

        {/* 4. Online Payment Card */}
        <OnlinePaymentCard />

        {/* 5. Agenda - Appointments Section */}
        <View style={styles.agendaCard}>
          <View style={styles.agendaHeader}>
            <View>
              <Text style={styles.agendaTitle}>Agenda - Appointments</Text>
              <Text style={styles.agendaSubtitle}>Real-time salon bookings</Text>
            </View>

            <View style={styles.agendaHeaderRight}>
              <TouchableOpacity
                style={styles.datePickerChip}
                onPress={() =>
                  Alert.alert("Date Filter", "Showing appointments for today.")
                }
                activeOpacity={0.7}
              >
                <Ionicons name="calendar-outline" size={13} color="#64748B" />
                <Text style={styles.datePickerChipText}>Today</Text>
                <Ionicons name="chevron-down" size={11} color="#64748B" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Status Filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterScroll}
          >
            {apptFilters.map((filter) => {
              const isActive = selectedApptFilter === filter;
              const filterColors = getFilterColors(filter);
              return (
                <TouchableOpacity
                  key={filter}
                  style={[
                    styles.filterChip,
                    isActive && {
                      backgroundColor: filterColors.bg,
                      borderColor: filterColors.bg,
                    },
                  ]}
                  onPress={() => setSelectedApptFilter(filter)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.filterText,
                      isActive && { color: filterColors.text },
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Appointments List */}
          <View style={styles.appointmentsList}>
            {filteredAppointments.map((item) => {
              const badge = getStatusBadgeStyle(item.status);
              const isExpanded = expandedApptId === item.id;
              return (
                <View key={item.id} style={styles.appointmentItemCard}>
                  <TouchableOpacity
                    style={styles.appointmentHeaderPressable}
                    onPress={() => toggleApptExpand(item.id)}
                    activeOpacity={0.7}
                  >
                    <Avatar name={item.name} uri={item.avatar} size={44} />
                    <View style={styles.appointmentInfo}>
                      <View style={styles.appointmentTopRow}>
                        <Text style={styles.clientName}>{item.name}</Text>
                        <View style={[styles.badge, { backgroundColor: badge.bg }]}>
                          <Text style={[styles.badgeText, { color: badge.text }]}>
                            {item.status}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.serviceText}>{item.service}</Text>
                      <Text style={styles.timeText}>{item.time}</Text>
                    </View>

                    <View style={styles.expandChevron}>
                      <Ionicons
                        name={isExpanded ? "chevron-up" : "chevron-down"}
                        size={18}
                        color="#94A3B8"
                      />
                    </View>
                  </TouchableOpacity>

                  {isExpanded && renderExpandedContent(item)}
                </View>
              );
            })}
          </View>

          <TouchableOpacity
            style={styles.agendaViewAllLink}
            onPress={() => router.push("/appointments")}
            activeOpacity={0.7}
          >
            <Text style={styles.agendaViewAllText}>View All Appointments</Text>
            <Ionicons name="arrow-forward" size={14} color="#635BFF" />
          </TouchableOpacity>
        </View>

        {/* 6. Peak Hours Heatmap */}
        <PeakHoursHeatmap />

        {/* 7. Revenue by Category Split Chart */}
        <RevenueSplitChart />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  actionBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  titleWrapper: {
    flexShrink: 1,
    marginRight: 8,
  },
  dashboardTitle: {
    fontSize: 17,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  dashboardSubtitle: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#94A3B8",
    marginTop: 1,
  },
  actionButtonsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  refreshIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  viewAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#635BFF",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 36,
    gap: 6,
    shadowColor: "#635BFF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  viewAllBtnText: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
  },

  // Agenda Card Styles
  agendaCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 16,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  agendaHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  agendaTitle: {
    fontSize: 16,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  agendaSubtitle: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#94A3B8",
    marginTop: 2,
  },
  agendaHeaderRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  datePickerChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "#F8FAFC",
  },
  datePickerChipText: {
    fontSize: 11,
    fontFamily: "Manrope_600SemiBold",
    color: "#1E293B",
  },
  filterScroll: {
    gap: 8,
    paddingBottom: 12,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    backgroundColor: "#FFFFFF",
  },
  filterText: {
    fontSize: 11,
    fontFamily: "Manrope_600SemiBold",
    color: "#64748B",
  },
  appointmentsList: {
    gap: 10,
    marginTop: 4,
  },
  appointmentItemCard: {
    borderWidth: 1,
    borderColor: "#F1F5F9",
    borderRadius: 14,
    padding: 12,
    backgroundColor: "#FFFFFF",
  },
  appointmentHeaderPressable: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  clientName: {
    fontSize: 13,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontFamily: "Manrope_700Bold",
  },
  serviceText: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
    marginTop: 2,
  },
  timeText: {
    fontSize: 10,
    fontFamily: "Manrope_500Medium",
    color: "#94A3B8",
    marginTop: 2,
  },
  expandChevron: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F8FAFC",
    alignItems: "center",
    justifyContent: "center",
  },
  expandedWrapper: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  expandedTitle: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
    marginBottom: 10,
    textAlign: "center",
  },
  timelineContainer: {
    position: "relative",
  },
  timelineLine: {
    position: "absolute",
    top: 14,
    left: 20,
    right: 20,
    height: 2,
    backgroundColor: "#E2E8F0",
    zIndex: 0,
  },
  stepsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    zIndex: 1,
  },
  stepItem: {
    alignItems: "center",
    width: "30%",
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  stepNumber: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
  },
  stepBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 4,
  },
  stepBadgeText: {
    fontSize: 9,
    fontFamily: "Manrope_700Bold",
  },
  stepTime: {
    fontSize: 9,
    fontFamily: "Manrope_500Medium",
    color: "#94A3B8",
  },
  stepService: {
    fontSize: 10,
    fontFamily: "Manrope_600SemiBold",
    color: "#1E293B",
    marginTop: 2,
  },
  stepStaff: {
    fontSize: 9,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
  },
  agendaViewAllLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 14,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  agendaViewAllText: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
    color: "#635BFF",
  },
});
