import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  DashboardActivity,
  DASHBOARD_ACTIVITIES,
} from "@/data/dashboardData";
import CustomModal from "@/components/ui/CustomModal";
import CustomButton from "@/components/ui/CustomButton";

interface DashboardRecentActivityProps {
  selectedSalon: string;
}

export default function DashboardRecentActivity({ selectedSalon }: DashboardRecentActivityProps) {
  const [priorityFilter, setPriorityFilter] = useState<"All" | "High" | "Medium" | "Low">("All");
  const [selectedActivity, setSelectedActivity] = useState<DashboardActivity | null>(null);

  const activities = DASHBOARD_ACTIVITIES.filter((act) => {
    const matchesSalon = selectedSalon === "All Salons" || act.salon === selectedSalon;
    const matchesPriority = priorityFilter === "All" || act.priority === priorityFilter;
    return matchesSalon && matchesPriority;
  });

  const getPriorityStyle = (priority: DashboardActivity["priority"]) => {
    switch (priority) {
      case "High":
        return { bg: "#FEE2E2", text: "#DC2626" };
      case "Medium":
        return { bg: "#FEF3C7", text: "#D97706" };
      case "Low":
        return { bg: "#DCFCE7", text: "#16A34A" };
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Recent Activity & Alerts</Text>
          <Text style={styles.subtitle}>Critical notifications and audit events</Text>
        </View>
      </View>

      {/* Priority Filter Chips */}
      <View style={styles.priorityFilterRow}>
        {(["All", "High", "Medium", "Low"] as const).map((p) => (
          <TouchableOpacity
            key={p}
            style={[styles.filterChip, priorityFilter === p && styles.filterChipActive]}
            onPress={() => setPriorityFilter(p)}
            activeOpacity={0.8}
          >
            <Text style={[styles.filterChipText, priorityFilter === p && styles.filterChipTextActive]}>
              {p}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Activity List */}
      <View style={styles.activitiesList}>
        {activities.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons name="notifications-off-outline" size={32} color="#9CA3AF" />
            <Text style={styles.emptyText}>No activities found for this filter.</Text>
          </View>
        ) : (
          activities.map((item) => {
            const pStyle = getPriorityStyle(item.priority);

            return (
              <TouchableOpacity
                key={item.id}
                style={styles.activityCard}
                onPress={() => setSelectedActivity(item)}
                activeOpacity={0.8}
              >
                <View style={styles.avatarWrap}>
                  <Text style={{ fontSize: 20 }}>{item.avatarEmoji}</Text>
                </View>

                <View style={styles.activityContent}>
                  <View style={styles.cardTopRow}>
                    <Text style={styles.activityTitle} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <View style={[styles.priorityBadge, { backgroundColor: pStyle.bg }]}>
                      <Text style={[styles.priorityBadgeText, { color: pStyle.text }]}>
                        {item.priority}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.salonName}>{item.salon}</Text>
                  <Text style={styles.reasonText} numberOfLines={2}>
                    {item.reason}
                  </Text>
                  <Text style={styles.dateText}>{item.date}</Text>
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </View>

      {/* Activity Details Modal */}
      {selectedActivity && (
        <CustomModal
          visible={!!selectedActivity}
          onClose={() => setSelectedActivity(null)}
          title="Activity Details"
        >
          <View style={{ paddingTop: 4, gap: 12 }}>
            <View style={styles.modalBanner}>
              <Text style={{ fontSize: 28, marginRight: 10 }}>{selectedActivity.avatarEmoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.modalTitle}>{selectedActivity.title}</Text>
                <Text style={styles.modalSalon}>{selectedActivity.salon}</Text>
              </View>
            </View>

            <View style={styles.modalInfoBox}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Priority Level:</Text>
                <Text
                  style={[
                    styles.modalVal,
                    { color: getPriorityStyle(selectedActivity.priority).text, fontWeight: "700" },
                  ]}
                >
                  {selectedActivity.priority} Priority
                </Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Timestamp:</Text>
                <Text style={styles.modalVal}>{selectedActivity.date}</Text>
              </View>
            </View>

            <Text style={{ fontSize: 12, fontWeight: "700", color: "#374151" }}>Notice Context</Text>
            <View style={styles.noticeContextBox}>
              <Text style={styles.noticeContextText}>{selectedActivity.reason}</Text>
            </View>

            <CustomButton
              title="Close"
              onPress={() => setSelectedActivity(null)}
              variant="outline"
              style={{ marginTop: 8 }}
            />
          </View>
        </CustomModal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
  headerRow: {
    marginBottom: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
  },
  subtitle: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 1,
  },
  priorityFilterRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  filterChipActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  filterChipText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#4B5563",
  },
  filterChipTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  activitiesList: {
    gap: 10,
  },
  activityCard: {
    flexDirection: "row",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  avatarWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  activityContent: {
    flex: 1,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 2,
  },
  activityTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
    flex: 1,
    marginRight: 8,
  },
  priorityBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  priorityBadgeText: {
    fontSize: 9,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  salonName: {
    fontSize: 11,
    fontWeight: "600",
    color: "#635BFF",
    marginBottom: 2,
  },
  reasonText: {
    fontSize: 11,
    color: "#4B5563",
    lineHeight: 16,
    marginBottom: 4,
  },
  dateText: {
    fontSize: 10,
    color: "#9CA3AF",
  },
  emptyBox: {
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 6,
  },
  modalBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    borderRadius: 12,
    padding: 12,
  },
  modalTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  modalSalon: {
    fontSize: 11,
    color: "#635BFF",
    fontWeight: "600",
  },
  modalInfoBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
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
    color: "#111827",
  },
  noticeContextBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  noticeContextText: {
    fontSize: 12,
    color: "#374151",
    lineHeight: 18,
  },
});
