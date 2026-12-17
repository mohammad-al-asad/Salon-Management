import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePathname, useRouter } from "expo-router";

interface DrawerItem {
  label: string;
  icon: keyof typeof Ionicons.prototype.props.name;
  route: string;
  isPlaceholder?: boolean;
}

const mainItems: DrawerItem[] = [
  { label: "Home", icon: "home-outline", route: "/" },
  { label: "Appointments", icon: "calendar-outline", route: "/calendar" },
  { label: "Team", icon: "people-outline", route: "/team" },
  { label: "Salaries", icon: "card-outline", route: "/team/salaries" },
  { label: "Services", icon: "cut-outline", route: "/services" },
];

const otherItems: DrawerItem[] = [
  { label: "Roles", icon: "shield-checkmark-outline", route: "/roles" },
  { label: "Waivers", icon: "document-attach-outline", route: "/waivers" },
  { label: "Files", icon: "folder-outline", route: "/files" },
  { label: "Settings", icon: "settings-outline", route: "/settings" },
  { label: "Support", icon: "help-circle-outline", route: "/support" },
];

export default function CustomDrawerContent({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const router = useRouter();

  const handlePress = (item: DrawerItem) => {
    navigation.closeDrawer();
    if (item.isPlaceholder) {
      Alert.alert(
        "Coming Soon",
        `The ${item.label} feature is currently under development.`,
        [{ text: "OK" }]
      );
      return;
    }

    if (item.route === "/") {
      router.replace("/(drawer)/(tabs)/(home)" as any);
    } else if (item.route === "/calendar") {
      router.replace("/(drawer)/(tabs)/calendar" as any);
    } else if (item.route === "/team") {
      router.replace("/(drawer)/(tabs)/team" as any);
    } else if (item.route === "/team/salaries") {
      router.push("/(drawer)/(tabs)/team/salaries" as any);
    } else if (item.route === "/services") {
      router.push("/(drawer)/services" as any);
    } else if (item.route === "/finance") {
      router.push("/(drawer)/(tabs)/finance" as any);
    } else if (item.route === "/waivers") {
      router.push("/(drawer)/waivers" as any);
    } else if (item.route === "/files") {
      router.push("/(drawer)/files" as any);
    } else if (item.route === "/roles") {
      router.push("/(drawer)/roles" as any);
    } else if (item.route === "/settings") {
      router.push("/(drawer)/settings" as any);
    } else if (item.route === "/support") {
      router.push("/(drawer)/support" as any);
    }
  };

  const renderItem = (item: DrawerItem) => {
    // Check if the current route matches this item
    let isActive = false;
    if (item.route === "/" && (pathname === "/" || pathname.includes("(home)"))) {
      isActive = true;
    } else if (item.route === "/calendar" && pathname.includes("calendar")) {
      isActive = true;
    } else if (item.route === "/team" && pathname.includes("team")) {
      isActive = true;
    } else if (item.route === "/services" && pathname.includes("services")) {
      isActive = true;
    } else if (item.route === "/finance" && pathname.includes("finance")) {
      isActive = true;
    } else if (item.route === "/waivers" && pathname.includes("waivers")) {
      isActive = true;
    } else if (item.route === "/files" && pathname.includes("files")) {
      isActive = true;
    } else if (item.route === "/roles" && pathname.includes("roles")) {
      isActive = true;
    } else if (item.route === "/settings" && pathname.includes("settings")) {
      isActive = true;
    } else if (item.route === "/support" && pathname.includes("support")) {
      isActive = true;
    }

    return (
      <TouchableOpacity
        key={item.label}
        style={[styles.itemContainer, isActive && styles.itemContainerActive]}
        onPress={() => handlePress(item)}
        activeOpacity={0.7}
      >
        <Ionicons
          name={item.icon}
          size={20}
          color={isActive ? "#FFFFFF" : "#6B7280"}
          style={styles.itemIcon}
        />
        <Text style={[styles.itemText, isActive && styles.itemTextActive]}>
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 20), paddingBottom: Math.max(insets.bottom, 20) }]}>
      {/* Brand Header */}
      <View style={styles.headerRow}>
        <View style={styles.brandContainer}>
          <Image
            source={require("../../assets/app/transparentIcon.png")}
            style={styles.brandIcon}
            resizeMode="contain"
          />
          <Text style={styles.brandText}>GlamPro</Text>
        </View>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.closeDrawer()}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={20} color="#4B5563" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Main Section */}
        <Text style={styles.sectionHeader}>Main</Text>
        <View style={styles.sectionContainer}>
          {mainItems.map(renderItem)}
        </View>

        {/* Others Section */}
        <Text style={styles.sectionHeader}>Others</Text>
        <View style={styles.sectionContainer}>
          {otherItems.map(renderItem)}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  brandIcon: {
    width: 28,
    height: 28,
    marginRight: 8,
  },
  brandText: {
    fontFamily: "Manrope_700Bold",
    fontSize: 20,
    color: "#5C55FF",
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 20,
  },
  sectionHeader: {
    fontFamily: "Manrope_600SemiBold",
    fontSize: 12,
    color: "#9CA3AF",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
    marginLeft: 4,
    marginTop: 10,
  },
  sectionContainer: {
    marginBottom: 15,
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 4,
  },
  itemContainerActive: {
    backgroundColor: "#5C55FF",
  },
  itemIcon: {
    marginRight: 12,
    width: 20,
    textAlign: "center",
  },
  itemText: {
    fontFamily: "Manrope_500Medium",
    fontSize: 14,
    color: "#374151",
  },
  itemTextActive: {
    color: "#FFFFFF",
    fontFamily: "Manrope_700Bold",
  },
});
