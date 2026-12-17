import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Avatar from "@/components/Avatar";
import {
  initialServices,
  mockMembers,
  ServiceRecord,
  categoryColorMap,
} from "@/components/services/servicesData";
import EditServiceModal from "@/components/services/modals/EditServiceModal";
import DeleteServiceModal from "@/components/services/modals/DeleteServiceModal";

export default function ViewServiceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const foundService = initialServices.find((s) => s.id === id) || initialServices[0];
  const [service, setService] = useState<ServiceRecord>(foundService);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const assignedStaff = mockMembers.filter((m) =>
    service.assignedMembers ? service.assignedMembers.includes(m.id) : true
  );

  const colorStyle = service.categoryStyle || categoryColorMap[service.category] || categoryColorMap["Category 1"];

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 12) }]}>
      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={20} color="#1E293B" />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerTitle}>Service Details</Text>
          <Text style={styles.headerSub}>Inspect pricing, duration and assignments</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerActionBtn}
            onPress={() => setIsEditOpen(true)}
            activeOpacity={0.7}
          >
            <Ionicons name="pencil" size={16} color="#635BFF" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerDeleteBtn}
            onPress={() => setIsDeleteOpen(true)}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={16} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.contentScroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Details Card */}
        <View style={styles.detailsCard}>
          <View style={styles.detailsCardTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.serviceBigName}>{service.name}</Text>
              <View style={styles.tagRow}>
                <View
                  style={[
                    styles.categoryBadge,
                    { backgroundColor: colorStyle.bg, borderColor: colorStyle.border },
                  ]}
                >
                  <Text style={[styles.categoryBadgeText, { color: colorStyle.text }]}>
                    {service.category}
                  </Text>
                </View>

                {service.onlineBooking !== false ? (
                  <View style={styles.onlineBadge}>
                    <View style={styles.onlineDot} />
                    <Text style={styles.onlineBadgeText}>Online Booking Active</Text>
                  </View>
                ) : (
                  <View style={styles.offlineBadge}>
                    <Text style={styles.offlineBadgeText}>Internal Only</Text>
                  </View>
                )}
              </View>
            </View>
          </View>

          {/* Key Metrics Grid */}
          <View style={styles.metricsGrid}>
            <View style={styles.metricBox}>
              <Text style={styles.metricLabel}>Default Duration</Text>
              <Text style={styles.metricValue}>{service.duration}</Text>
            </View>

            <View style={styles.metricBox}>
              <Text style={styles.metricLabel}>Post-Break</Text>
              <Text style={styles.metricValue}>{service.postBreak}</Text>
            </View>

            <View style={styles.metricBox}>
              <Text style={styles.metricLabel}>Service Price</Text>
              <Text style={[styles.metricValue, { color: "#635BFF" }]}>{service.price}</Text>
            </View>

            <View style={styles.metricBox}>
              <Text style={styles.metricLabel}>VAT Included</Text>
              <Text style={styles.metricValue}>{service.vat}</Text>
            </View>
          </View>

          {/* Description */}
          {service.description ? (
            <View style={styles.descriptionBox}>
              <Text style={styles.descriptionLabel}>Description</Text>
              <Text style={styles.descriptionText}>{service.description}</Text>
            </View>
          ) : null}
        </View>

        {/* Assigned Staff Members */}
        <View style={styles.detailsCard}>
          <View style={styles.cardSectionHeader}>
            <Text style={styles.sectionTitle}>Assigned Staff Members ({assignedStaff.length})</Text>
          </View>

          <View style={styles.staffList}>
            {assignedStaff.map((staff) => (
              <View key={staff.id} style={styles.staffItem}>
                <Avatar name={staff.name} uri={staff.avatar} size={42} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.staffName}>{staff.name}</Text>
                  <Text style={styles.staffRole}>{staff.role}</Text>
                </View>
                <View style={styles.activeCheckBadge}>
                  <Ionicons name="checkmark" size={14} color="#16A34A" />
                  <Text style={styles.activeCheckText}>Assigned</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.bottomButtonsRow}>
          <TouchableOpacity
            style={styles.editFullBtn}
            onPress={() => setIsEditOpen(true)}
            activeOpacity={0.8}
          >
            <Ionicons name="create-outline" size={18} color="#FFFFFF" />
            <Text style={styles.editFullBtnText}>Edit Service</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteFullBtn}
            onPress={() => setIsDeleteOpen(true)}
            activeOpacity={0.8}
          >
            <Ionicons name="trash-outline" size={18} color="#EF4444" />
            <Text style={styles.deleteFullBtnText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Edit Service Modal */}
      <EditServiceModal
        visible={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        service={service}
        onSave={(updated) => {
          setService(updated);
          Alert.alert("Success", "Service details updated!");
        }}
      />

      {/* Delete Service Modal */}
      <DeleteServiceModal
        visible={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        serviceName={service.name}
        onConfirm={() => {
          Alert.alert("Deleted", "Service has been deleted.", [
            { text: "OK", onPress: () => router.back() },
          ]);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  topHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  backBtn: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: "#F1F5F9",
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  headerSub: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
    marginTop: 1,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerActionBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#EEF2FF",
  },
  headerDeleteBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#FEE2E2",
  },
  contentScroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    gap: 16,
  },
  detailsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    gap: 16,
  },
  detailsCardTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  serviceBigName: {
    fontSize: 20,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  tagRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  categoryBadgeText: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
  },
  onlineBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#16A34A",
  },
  onlineBadgeText: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#16A34A",
  },
  offlineBadge: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  offlineBadgeText: {
    fontSize: 11,
    fontFamily: "Manrope_600SemiBold",
    color: "#64748B",
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  metricBox: {
    width: "48%",
    backgroundColor: "#F8FAFC",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    gap: 2,
  },
  metricLabel: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#94A3B8",
  },
  metricValue: {
    fontSize: 15,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  descriptionBox: {
    backgroundColor: "#F8FAFC",
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    gap: 4,
  },
  descriptionLabel: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#64748B",
  },
  descriptionText: {
    fontSize: 13,
    fontFamily: "Manrope_500Medium",
    color: "#1E293B",
    lineHeight: 20,
  },
  cardSectionHeader: {
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    paddingBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  staffList: {
    gap: 10,
  },
  staffItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  staffName: {
    fontSize: 13,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  staffRole: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
    marginTop: 1,
  },
  activeCheckBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  activeCheckText: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#16A34A",
  },
  bottomButtonsRow: {
    flexDirection: "row",
    gap: 12,
  },
  editFullBtn: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#635BFF",
    paddingVertical: 12,
    borderRadius: 10,
  },
  editFullBtnText: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
  },
  deleteFullBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#FEE2E2",
    paddingVertical: 12,
    borderRadius: 10,
  },
  deleteFullBtnText: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#EF4444",
  },
});
