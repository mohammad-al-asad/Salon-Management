import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useDispatch } from "react-redux";
import { setSelectedSalon } from "@/redux/slices/salonSlice";
import CustomButton from "@/components/ui/CustomButton";

export default function ViewSalonScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const params = useLocalSearchParams<{
    id?: string;
    name?: string;
    badge?: string;
    ownerName?: string;
    city?: string;
    email?: string;
    plan?: string;
    planPrice?: string;
    paymentStatus?: string;
    nextRenewal?: string;
    referral?: string;
  }>();

  // Fallback / Selected details
  const salonName = params.name || "Beauty Wellness Center";
  const badge = params.badge || "SRL";
  const ownerName = params.ownerName || "Roberto Marini";
  const city = params.city || "Bologna";
  const email = params.email || "roberto@beautywellness.com";
  const plan = params.plan || "Premium";
  const planPrice = params.planPrice || "Annual • €2,000.00 / year";
  const paymentStatus = params.paymentStatus || "In order";
  const nextRenewal = params.nextRenewal || "Dec 01, 2024";
  const referral = params.referral || "30%";

  const handleOpenSalonDashboard = () => {
    dispatch(setSelectedSalon(salonName));
    Alert.alert(
      "Switched Salon",
      `Active salon set to ${salonName}. Redirecting to dashboard...`,
      [
        {
          text: "Open Dashboard",
          onPress: () => router.push("/(drawer)/(tabs)/(dashboard)" as any),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={20} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>View Salon</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Salon Identity Card */}
        <View style={styles.card}>
          <View style={styles.identityRow}>
            <View style={styles.logoGradientBox}>
              <Ionicons name="sparkles" size={24} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.salonTitle}>{salonName}</Text>
              <Text style={styles.salonSubtitle}>{city}, Italy</Text>
            </View>
          </View>

          {/* Referral Banner */}
          <View style={styles.referralBanner}>
            <Ionicons name="trending-up" size={16} color="#7C3AED" style={{ marginRight: 8 }} />
            <Text style={styles.referralText}>
              Salon Referred by You — You are earning {referral} on this salon!
            </Text>
          </View>
        </View>

        {/* Company Information Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Company Information</Text>

          <View style={styles.twoColRow}>
            <View style={styles.colHalf}>
              <Text style={styles.fieldLabel}>Company Name</Text>
              <Text style={styles.fieldValue}>{salonName} {badge}</Text>
            </View>
            <View style={styles.colHalf}>
              <Text style={styles.fieldLabel}>VAT number</Text>
              <Text style={styles.fieldValue}>IT12345678901</Text>
            </View>
          </View>

          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>Address</Text>
            <Text style={styles.fieldValue}>{city}, Italy</Text>
          </View>
        </View>

        {/* Owner Contacts Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Owner Contacts</Text>

          <Text style={[styles.fieldLabel, { marginBottom: 6 }]}>Name</Text>
          <View style={styles.ownerRow}>
            <View style={styles.ownerAvatar}>
              <Text style={{ fontSize: 16 }}>👩‍💼</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.ownerNameText}>{ownerName}</Text>
              <Text style={styles.ownerEmailText}>{email}</Text>
            </View>
          </View>
        </View>

        {/* Subscription Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Subscription</Text>

          <View style={styles.twoColRow}>
            <View style={styles.colHalf}>
              <Text style={styles.fieldLabel}>Plan</Text>
              <View style={styles.planBadge}>
                <Text style={styles.planBadgeText}>{plan}</Text>
              </View>
            </View>

            <View style={styles.colHalf}>
              <Text style={styles.fieldLabel}>Billing</Text>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                <Text style={styles.fieldValue}>Annual</Text>
                <Text style={styles.priceGreenText}>€2,000.00 / year</Text>
              </View>
            </View>
          </View>

          <View style={[styles.twoColRow, { marginTop: 12 }]}>
            <View style={styles.colHalf}>
              <Text style={styles.fieldLabel}>Payment Status</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusBadgeText}>{paymentStatus}</Text>
              </View>
            </View>

            <View style={styles.colHalf}>
              <Text style={styles.fieldLabel}>Next Renewal</Text>
              <Text style={styles.fieldValue}>{nextRenewal}</Text>
            </View>
          </View>
        </View>

        {/* Subscription Earnings / Commission 3 Cards */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Subscription</Text>

          <View style={styles.threeCardsRow}>
            {/* Monthly */}
            <View style={styles.statBox}>
              <Text style={styles.statBoxLabel}>Monthly</Text>
              <Text style={styles.statBoxValue}>€ 50</Text>
            </View>

            {/* Annual */}
            <View style={styles.statBox}>
              <Text style={styles.statBoxLabel}>Annual</Text>
              <Text style={styles.statBoxValue}>€ 600</Text>
            </View>

            {/* Lifetime */}
            <View style={styles.statBox}>
              <Text style={styles.statBoxLabel}>Lifetime</Text>
              <Text style={styles.statBoxValue}>€ 600</Text>
            </View>
          </View>
        </View>

        {/* Connected by Card */}
        <View style={styles.connectedCard}>
          <Text style={styles.connectedLabel}>Connected by</Text>
          <Text style={styles.connectedDate}>January 9, 2024</Text>
        </View>

        {/* Bottom Button */}
        <View style={styles.bottomActionWrap}>
          <CustomButton
            title="Open Salon Dashboard"
            onPress={handleOpenSalonDashboard}
            variant="primary"
            size="medium"
            style={styles.openDashboardBtn}
            icon={<Ionicons name="speedometer-outline" size={16} color="#FFFFFF" />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F3F4F6",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  contentContainer: {
    padding: 16,
    gap: 12,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  identityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  logoGradientBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#635BFF",
    alignItems: "center",
    justifyContent: "center",
  },
  salonTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
  },
  salonSubtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 1,
  },
  referralBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F3FF",
    borderWidth: 1,
    borderColor: "#DDD6FE",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  referralText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#7C3AED",
    flex: 1,
    lineHeight: 15,
  },
  sectionHeading: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },
  twoColRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  colHalf: {
    flex: 1,
    paddingRight: 6,
  },
  fieldBlock: {
    marginTop: 12,
  },
  fieldLabel: {
    fontSize: 10,
    color: "#9CA3AF",
    fontWeight: "600",
    marginBottom: 3,
    textTransform: "uppercase",
  },
  fieldValue: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  priceGreenText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#10B981",
  },
  ownerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#F9FAFB",
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  ownerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  ownerNameText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  ownerEmailText: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 1,
  },
  planBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  planBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#059669",
  },
  statusBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#059669",
  },
  threeCardsRow: {
    flexDirection: "row",
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: "center",
  },
  statBoxLabel: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "500",
    marginBottom: 4,
  },
  statBoxValue: {
    fontSize: 15,
    fontWeight: "900",
    color: "#0284C7",
  },
  connectedCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    padding: 12,
  },
  connectedLabel: {
    fontSize: 10,
    color: "#9CA3AF",
    fontWeight: "600",
    marginBottom: 2,
    textTransform: "uppercase",
  },
  connectedDate: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  bottomActionWrap: {
    marginTop: 6,
  },
  openDashboardBtn: {
    backgroundColor: "#635BFF",
  },
});
