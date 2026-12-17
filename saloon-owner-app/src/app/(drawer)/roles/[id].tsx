import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PERMISSION_CATEGORIES, INITIAL_ROLES_DATA, getRoleBadgeStyle } from "@/components/roles/rolesData";
import CustomSwitch from "@/components/ui/CustomSwitch";

export default function RoleDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();

  const roleName = (params.roleName as string) || "Admin";

  const assignedUsers = INITIAL_ROLES_DATA.filter((r) => r.role === roleName || roleName === "Owner");

  const [permissions, setPermissions] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    PERMISSION_CATEGORIES.forEach((cat) => {
      cat.items.forEach((it) => {
        initial[it.id] = it.defaultChecked;
      });
    });
    return initial;
  });

  const togglePermission = (id: string) => {
    setPermissions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const badge = getRoleBadgeStyle(roleName);

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 12) }]}>
      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={20} color="#1E293B" />
        </TouchableOpacity>

        <View style={styles.headerInfo}>
          <View style={styles.titleRow}>
            <Text style={styles.headerTitle}>{roleName}</Text>
            <View style={styles.countPill}>
              <Text style={styles.countPillText}>{assignedUsers.length || 1}</Text>
            </View>
          </View>
          <Text style={styles.headerSubtitle}>Role details and assigned staff</Text>
        </View>

        <View style={[styles.roleBadge, { backgroundColor: badge.bg, borderColor: badge.border }]}>
          <Text style={[styles.roleBadgeText, { color: badge.text }]}>{roleName}</Text>
        </View>
      </View>

      <ScrollView
        style={styles.contentScroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Basic Details Card */}
        <View style={styles.card}>
          <Text style={styles.cardSectionTitle}>Basic Details</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Role Name</Text>
            <Text style={styles.detailVal}>{roleName}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Authority Level</Text>
            <Text style={styles.detailVal}>
              {roleName === "Owner"
                ? "Full unrestricted administrative access across the entire salon workspace."
                : roleName === "Admin"
                ? "Manage staff, appointments, billing and client communications with high privilege."
                : "Standard operating permissions tailored to daily salon duties."}
            </Text>
          </View>
        </View>

        {/* Assigned Staff Members */}
        <View style={styles.card}>
          <View style={styles.assignedHeader}>
            <Text style={styles.cardSectionTitle}>Assigned Staff</Text>
            <Text style={styles.assignedCount}>{assignedUsers.length} members</Text>
          </View>

          <View style={styles.assignedList}>
            {assignedUsers.map((user) => (
              <View key={user.id} style={styles.userItem}>
                <View style={[styles.avatarBox, { backgroundColor: user.avatarBg }]}>
                  <Image source={{ uri: user.avatarUrl }} style={styles.avatarImg} />
                </View>

                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userEmail}>{user.email}</Text>
                </View>

                <View style={styles.userMeta}>
                  <Text style={styles.userDateLabel}>Assigned</Text>
                  <Text style={styles.userDateVal}>{user.date}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Permissions Groups */}
        <View style={styles.permissionsSection}>
          <Text style={styles.permissionsHeading}>Configured Permissions</Text>

          {PERMISSION_CATEGORIES.map((category) => (
            <View key={category.id} style={styles.card}>
              <View style={styles.categoryHeader}>
                <Ionicons name="shield-checkmark-outline" size={16} color="#635BFF" />
                <Text style={styles.categoryTitle}>{category.title}</Text>
              </View>

              <View style={styles.permissionItemsList}>
                {category.items.map((item, idx) => {
                  const isChecked = !!permissions[item.id];
                  const isLast = idx === category.items.length - 1;

                  return (
                    <View
                      key={item.id}
                      style={[styles.permissionRow, !isLast && styles.permissionRowBorder]}
                    >
                      <View style={styles.permissionInfo}>
                        <Text style={styles.permissionTitle}>{item.title}</Text>
                        <Text style={styles.permissionSubtitle}>{item.subtitle}</Text>
                      </View>

                      <CustomSwitch
                        value={isChecked}
                        onValueChange={() => togglePermission(item.id)}
                      />
                    </View>
                  );
                })}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
    gap: 12,
  },
  backBtn: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: "#F1F5F9",
  },
  headerInfo: {
    flex: 1,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: "Manrope_800ExtraBold",
    color: "#1E293B",
  },
  countPill: {
    backgroundColor: "#635BFF",
    borderRadius: 12,
    paddingHorizontal: 7,
    paddingVertical: 1,
  },
  countPillText: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#FFFFFF",
  },
  headerSubtitle: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#94A3B8",
  },
  roleBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  roleBadgeText: {
    fontSize: 12,
    fontFamily: "Manrope_700Bold",
  },
  contentScroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    gap: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  cardSectionTitle: {
    fontSize: 15,
    fontFamily: "Manrope_800ExtraBold",
    color: "#1E293B",
    marginBottom: 10,
  },
  detailRow: {
    marginBottom: 12,
    gap: 4,
  },
  detailLabel: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#94A3B8",
    textTransform: "uppercase",
  },
  detailVal: {
    fontSize: 13,
    fontFamily: "Manrope_500Medium",
    color: "#1E293B",
    lineHeight: 18,
  },
  assignedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  assignedCount: {
    fontSize: 12,
    fontFamily: "Manrope_600SemiBold",
    color: "#635BFF",
  },
  assignedList: {
    gap: 10,
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  avatarBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImg: {
    width: 34,
    height: 34,
    resizeMode: "contain",
  },
  userInfo: {
    flex: 1,
    gap: 2,
  },
  userName: {
    fontSize: 13.5,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  userEmail: {
    fontSize: 11.5,
    fontFamily: "Manrope_500Medium",
    color: "#64748B",
  },
  userMeta: {
    alignItems: "flex-end",
    gap: 2,
  },
  userDateLabel: {
    fontSize: 10,
    fontFamily: "Manrope_600SemiBold",
    color: "#94A3B8",
  },
  userDateVal: {
    fontSize: 11,
    fontFamily: "Manrope_700Bold",
    color: "#334155",
  },
  permissionsSection: {
    gap: 12,
  },
  permissionsHeading: {
    fontSize: 15,
    fontFamily: "Manrope_800ExtraBold",
    color: "#1E293B",
    marginTop: 4,
  },
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 14,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  permissionItemsList: {
    gap: 2,
  },
  permissionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    gap: 12,
  },
  permissionRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#F8FAFC",
  },
  permissionInfo: {
    flex: 1,
    gap: 2,
  },
  permissionTitle: {
    fontSize: 13,
    fontFamily: "Manrope_700Bold",
    color: "#1E293B",
  },
  permissionSubtitle: {
    fontSize: 11,
    fontFamily: "Manrope_500Medium",
    color: "#94A3B8",
    lineHeight: 15,
  },
});
