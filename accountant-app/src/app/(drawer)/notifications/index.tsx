import React, { useState } from "react";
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
import { useRouter, useNavigation } from "expo-router";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import {
  NOTIFICATIONS_DATA,
  NotificationItem,
} from "@/data/mockAccountantData";

export default function NotificationsScreen() {
  const router = useRouter();
  const navigation = useNavigation<DrawerNavigationProp<any>>();

  const [activeFilter, setActiveFilter] = useState<"All" | "Unread" | "Approvals" | "Compliance & Tax" | "System">("All");
  const [notifications, setNotifications] = useState<NotificationItem[]>(NOTIFICATIONS_DATA);

  const filteredNotifications = notifications.filter((item) => {
    if (activeFilter === "Unread") return !item.isRead;
    if (activeFilter === "Approvals") return item.category === "Approvals";
    if (activeFilter === "Compliance & Tax") return item.category === "Compliance & Tax";
    if (activeFilter === "System") return item.category === "System";
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    Alert.alert("Completed", "All notifications marked as read.");
  };

  const handleToggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: !n.isRead } : n))
    );
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        {/* Centered Title Wrap */}
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadCountBadge}>
              <Text style={styles.unreadCountText}>{unreadCount}</Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={styles.drawerToggle}
          onPress={() => navigation.openDrawer()}
          activeOpacity={0.7}
        >
          <Ionicons name="menu-outline" size={26} color="#1F2937" />
        </TouchableOpacity>

        {unreadCount > 0 ? (
          <TouchableOpacity
            style={styles.markReadBtn}
            onPress={handleMarkAllRead}
            activeOpacity={0.7}
          >
            <Text style={styles.markReadText}>Mark All Read</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 80 }} />
        )}
      </View>

      {/* Category Filter Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContent}
      >
        {(["All", "Unread", "Approvals", "Compliance & Tax", "System"] as const).map(
          (filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterPill,
                activeFilter === filter && styles.filterPillActive,
              ]}
              onPress={() => setActiveFilter(filter)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.filterPillText,
                  activeFilter === filter && styles.filterPillTextActive,
                ]}
              >
                {filter === "Unread" ? `Unread (${unreadCount})` : filter}
              </Text>
            </TouchableOpacity>
          )
        )}
      </ScrollView>

      <ScrollView
        style={{ backgroundColor: "#F9FAFB" }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredNotifications.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="notifications-off-outline" size={48} color="#9CA3AF" />
            <Text style={styles.emptyCardTitle}>No notifications</Text>
            <Text style={styles.emptyCardSub}>
              You have reviewed all alerts for this category.
            </Text>
          </View>
        ) : (
          filteredNotifications.map((item) => (
            <View
              key={item.id}
              style={[
                styles.notifCard,
                !item.isRead && styles.notifCardUnread,
              ]}
            >
              <View style={styles.notifTopRow}>
                <View style={styles.notifCategoryWrap}>
                  <View
                    style={[
                      styles.iconCircle,
                      item.priority === "high"
                        ? styles.iconHigh
                        : item.priority === "medium"
                        ? styles.iconMed
                        : styles.iconLow,
                    ]}
                  >
                    <Ionicons
                      name={
                        item.category === "Approvals"
                          ? "cash-outline"
                          : item.category === "Compliance & Tax"
                          ? "calculator-outline"
                          : "shield-outline"
                      }
                      size={18}
                      color={
                        item.priority === "high"
                          ? "#EF4444"
                          : item.priority === "medium"
                          ? "#F59E0B"
                          : "#635BFF"
                      }
                    />
                  </View>
                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryBadgeText}>{item.category}</Text>
                  </View>
                </View>

                <View style={styles.topRightRow}>
                  {!item.isRead && <View style={styles.unreadDot} />}
                  <Text style={styles.timestampText}>{item.timestamp}</Text>
                </View>
              </View>

              <Text style={styles.notifTitle}>{item.title}</Text>
              <Text style={styles.notifMessage}>{item.message}</Text>

              {/* Action Buttons */}
              <View style={styles.notifFooter}>
                {item.actionRoute && item.actionText ? (
                  <TouchableOpacity
                    style={styles.actionBtn}
                    onPress={() => {
                      handleToggleRead(item.id);
                      router.push(item.actionRoute as any);
                    }}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.actionBtnText}>{item.actionText}</Text>
                    <Ionicons name="arrow-forward" size={14} color="#635BFF" style={{ marginLeft: 4 }} />
                  </TouchableOpacity>
                ) : (
                  <View />
                )}

                <View style={styles.footerOptions}>
                  <TouchableOpacity
                    style={styles.optionBtn}
                    onPress={() => handleToggleRead(item.id)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={item.isRead ? "mail-unread-outline" : "mail-open-outline"}
                      size={18}
                      color="#6B7280"
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.optionBtn}
                    onPress={() => handleDeleteNotification(item.id)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="trash-outline" size={18} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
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
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  drawerToggle: {
    padding: 6,
    zIndex: 1,
  },
  headerTitleWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#111827",
  },
  unreadCountBadge: {
    backgroundColor: "#635BFF",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 6,
  },
  unreadCountText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  markReadBtn: {
    padding: 6,
    zIndex: 1,
  },
  markReadText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#635BFF",
  },
  filterScroll: {
    height: 52,
    flexGrow: 0,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  filterContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: "center",
  },
  filterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: "#F3F4F6",
    marginRight: 8,
  },
  filterPillActive: {
    backgroundColor: "#635BFF",
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  filterPillTextActive: {
    color: "#FFFFFF",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 36,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 36,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginTop: 40,
  },
  emptyCardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginTop: 12,
  },
  emptyCardSub: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
    textAlign: "center",
  },
  notifCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  notifCardUnread: {
    borderColor: "#635BFF",
    backgroundColor: "#FFFFFF",
    borderLeftWidth: 4,
    borderLeftColor: "#635BFF",
  },
  notifTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  notifCategoryWrap: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  iconHigh: {
    backgroundColor: "#FEF2F2",
  },
  iconMed: {
    backgroundColor: "#FFFBEB",
  },
  iconLow: {
    backgroundColor: "#EEECFF",
  },
  categoryBadge: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#4B5563",
  },
  topRightRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#635BFF",
    marginRight: 6,
  },
  timestampText: {
    fontSize: 11,
    color: "#9CA3AF",
  },
  notifTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  notifMessage: {
    fontSize: 12,
    color: "#6B7280",
    lineHeight: 18,
    marginBottom: 12,
  },
  notifFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 10,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  actionBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  footerOptions: {
    flexDirection: "row",
    gap: 8,
  },
  optionBtn: {
    padding: 4,
  },
});
