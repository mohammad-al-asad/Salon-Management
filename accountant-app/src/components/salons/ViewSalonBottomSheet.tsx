import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SalonInfo } from "@/data/salonsData";
import CustomModal from "@/components/ui/CustomModal";
import CustomButton from "@/components/ui/CustomButton";

interface ViewSalonBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  salon: SalonInfo | null;
}

export default function ViewSalonBottomSheet({
  visible,
  onClose,
  salon,
}: ViewSalonBottomSheetProps) {
  if (!salon) return null;

  const handleContactOwner = () => {
    Alert.alert("Contact Salon", `Email drafted to: ${salon.email}`);
  };

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case "SRL":
      case "SRLS":
        return { bg: "#EEECFF", text: "#635BFF" };
      case "SPA":
        return { bg: "#ECFDF5", text: "#10B981" };
      case "SNC":
      case "SAS":
        return { bg: "#FEF3C7", text: "#D97706" };
      default:
        return { bg: "#F3F4F6", text: "#4B5563" };
    }
  };

  const badgeColors = getBadgeColor(salon.badge);

  return (
    <CustomModal visible={visible} onClose={onClose} title="Salon Details">
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollContainer}>
        {/* Salon Header Card */}
        <View style={styles.headerCard}>
          <View style={styles.salonAvatar}>
            <Ionicons name="storefront" size={26} color="#635BFF" />
          </View>
          <View style={styles.headerInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.salonName}>{salon.name}</Text>
              <View style={[styles.badgeWrap, { backgroundColor: badgeColors.bg }]}>
                <Text style={[styles.badgeText, { color: badgeColors.text }]}>
                  {salon.badge}
                </Text>
              </View>
            </View>
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={14} color="#6B7280" />
              <Text style={styles.locationText}>{salon.city}, Italy</Text>
            </View>
          </View>
        </View>

        {/* Section: Company & Owner Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Owner & Contact</Text>
          <View style={styles.infoGrid}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Owner Name</Text>
              <Text style={styles.infoValue}>{salon.ownerName}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Email</Text>
              <Text style={styles.infoValue}>{salon.email}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Location</Text>
              <Text style={styles.infoValue}>{salon.city}</Text>
            </View>
          </View>
        </View>

        {/* Section: Subscription & Plan */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Subscription & Financials</Text>
          <View style={styles.infoGrid}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Plan</Text>
              <View style={styles.planBadge}>
                <Text style={styles.planText}>{salon.plan}</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Pricing</Text>
              <Text style={styles.infoValue}>{salon.planPrice}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Payment Status</Text>
              <View
                style={[
                  styles.statusPill,
                  salon.paymentStatus === "In order"
                    ? styles.statusInOrder
                    : styles.statusLate,
                ]}
              >
                <Ionicons
                  name={
                    salon.paymentStatus === "In order"
                      ? "checkmark-circle"
                      : "alert-circle"
                  }
                  size={12}
                  color={salon.paymentStatus === "In order" ? "#10B981" : "#EF4444"}
                  style={{ marginRight: 4 }}
                />
                <Text
                  style={[
                    styles.statusText,
                    salon.paymentStatus === "In order"
                      ? styles.statusTextInOrder
                      : styles.statusTextLate,
                  ]}
                >
                  {salon.paymentStatus}
                </Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Next Renewal</Text>
              <Text style={styles.infoValue}>{salon.nextRenewal}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Referral Share</Text>
              <Text style={[styles.infoValue, { color: "#635BFF", fontWeight: "700" }]}>
                {salon.referral}
              </Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <CustomButton
            title="Contact Owner"
            onPress={handleContactOwner}
            variant="outline"
            style={styles.contactBtn}
            icon={<Ionicons name="mail-outline" size={16} color="#111827" />}
          />
          <CustomButton
            title="Done"
            onPress={onClose}
            variant="primary"
            style={styles.doneBtn}
          />
        </View>
      </ScrollView>
    </CustomModal>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    maxHeight: 480,
  },
  headerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  salonAvatar: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  salonName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    flexShrink: 1,
  },
  badgeWrap: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: "#6B7280",
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#374151",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  infoGrid: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  infoLabel: {
    fontSize: 13,
    color: "#6B7280",
  },
  infoValue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1F2937",
  },
  planBadge: {
    backgroundColor: "#EEECFF",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  planText: {
    color: "#635BFF",
    fontSize: 12,
    fontWeight: "700",
  },
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  statusInOrder: {
    backgroundColor: "#ECFDF5",
  },
  statusLate: {
    backgroundColor: "#FEF2F2",
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
  },
  statusTextInOrder: {
    color: "#10B981",
  },
  statusTextLate: {
    color: "#EF4444",
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
    marginBottom: 6,
  },
  contactBtn: {
    flex: 1,
  },
  doneBtn: {
    flex: 1,
  },
});
