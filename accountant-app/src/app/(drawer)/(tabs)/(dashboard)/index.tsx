import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { useRouter, useNavigation } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { DrawerNavigationProp } from "@react-navigation/drawer";

// Modular Dashboard Components matching Web Dashboard
import DashboardKPICards from "@/components/dashboard/DashboardKPICards";
import DashboardRecentActivity from "@/components/dashboard/DashboardRecentActivity";
import DashboardSalonOverview from "@/components/dashboard/DashboardSalonOverview";
import DashboardCharts from "@/components/dashboard/DashboardCharts";
import CustomBottomSheet from "@/components/ui/CustomBottomSheet";

const SALON_OPTIONS = [
  "All Salons",
  "Glamour Beauty Roma",
  "Style Studio Milano",
  "Chic Hair & Beauty",
];

export default function DashboardScreen() {
  const router = useRouter();
  const navigation = useNavigation<DrawerNavigationProp<any>>();

  const [selectedSalon, setSelectedSalon] = useState<string>("All Salons");
  const [showSalonPicker, setShowSalonPicker] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Screen Top Header */}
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
            <Ionicons name="business" size={16} color="#635BFF" style={{ marginRight: 6 }} />
            <View style={styles.salonTextWrap}>
              <Text style={styles.salonLabel}>Active View</Text>
              <Text style={styles.salonName} numberOfLines={1}>
                {selectedSalon}
              </Text>
            </View>
            <Ionicons name="chevron-down" size={14} color="#635BFF" style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconCircle}
            onPress={() => router.push("/notifications" as any)}
            activeOpacity={0.7}
          >
            <Ionicons name="notifications-outline" size={20} color="#1F2937" />
            <View style={styles.badgeDot} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Dashboard Scrollable Content */}
      <ScrollView
        style={{ backgroundColor: "#F9FAFB" }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Dashboard Header Greeting Banner matching Web Dashboard */}
        <View style={styles.welcomeBanner}>
          <Text style={styles.bannerTitle}>Dashboard</Text>
          <Text style={styles.bannerSubtitle}>
            Overview of your financial approvals, budgets, and compliance warnings.
          </Text>
        </View>

        {/* 1. KPI Cards */}
        <DashboardKPICards selectedSalon={selectedSalon} />

        {/* 2. Recent Activity & Alerts */}
        <DashboardRecentActivity selectedSalon={selectedSalon} />

        {/* 3. Salon Overview */}
        <DashboardSalonOverview
          selectedSalon={selectedSalon}
          onSelectSalon={(name) => setSelectedSalon(name)}
        />

        {/* 4. Financial Charts */}
        <DashboardCharts selectedSalon={selectedSalon} />
      </ScrollView>

      {/* Salon Switcher Bottom Sheet */}
      {showSalonPicker && (
        <CustomBottomSheet
          visible={showSalonPicker}
          onClose={() => setShowSalonPicker(false)}
          title="Select Active Salon"
        >
          <View style={{ paddingTop: 4, gap: 10 }}>
            {SALON_OPTIONS.map((salon) => {
              const isSelected = selectedSalon === salon;

              return (
                <TouchableOpacity
                  key={salon}
                  style={[
                    styles.salonModalItem,
                    isSelected && styles.salonModalItemSelected,
                  ]}
                  onPress={() => {
                    setSelectedSalon(salon);
                    setShowSalonPicker(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="business-outline"
                    size={20}
                    color={isSelected ? "#635BFF" : "#6B7280"}
                    style={{ marginRight: 12 }}
                  />
                  <Text
                    style={[
                      styles.salonModalText,
                      isSelected && styles.salonModalTextSelected,
                    ]}
                  >
                    {salon}
                  </Text>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={18} color="#635BFF" style={{ marginLeft: "auto" }} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </CustomBottomSheet>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    backgroundColor: "#FFFFFF",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 10,
  },
  drawerToggle: {
    padding: 6,
    marginRight: 8,
    borderRadius: 8,
  },
  salonPickerBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    flex: 1,
    maxWidth: 220,
  },
  salonTextWrap: {
    flex: 1,
  },
  salonLabel: {
    fontSize: 9,
    fontWeight: "600",
    color: "#635BFF",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  salonName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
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
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
    gap: 16,
  },
  welcomeBanner: {
    marginBottom: 4,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
  },
  bannerSubtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  salonModalItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  salonModalItemSelected: {
    borderColor: "#635BFF",
    backgroundColor: "#EEECFF",
  },
  salonModalText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
  },
  salonModalTextSelected: {
    color: "#635BFF",
    fontWeight: "700",
  },
});
