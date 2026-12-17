import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useNavigation } from "expo-router";
import { useDispatch } from "react-redux";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { signOut } from "@/redux/slices/authSlice";
import { SALONS_DATA } from "@/data/mockAccountantData";
import CustomButton from "@/components/ui/CustomButton";
import CustomInput from "@/components/ui/CustomInput";
import CustomSwitch from "@/components/ui/CustomSwitch";
import CustomBottomSheet from "@/components/ui/CustomBottomSheet";

export default function ProfileScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const navigation = useNavigation<DrawerNavigationProp<any>>();

  const [profileName, setProfileName] = useState("Darlene Robertson");
  const [profileEmail, setProfileEmail] = useState("darlene.accountant@harem.it");
  const [profilePhone, setProfilePhone] = useState("+39 06 6987 5432");
  const [profilePec, setProfilePec] = useState("darlene.robertson@pec.commercialisti.it");
  const [profileVat, setProfileVat] = useState("IT09876543210");
  const [profileLicense, setProfileLicense] = useState("ODCEC Roma #44921");

  // Settings Toggles
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailAlertsEnabled, setEmailAlertsEnabled] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState<"English" | "Italiano">("English");

  // Edit Modal State
  const [showEditModal, setShowEditModal] = useState(false);
  const [editName, setEditName] = useState(profileName);
  const [editPhone, setEditPhone] = useState(profilePhone);
  const [editPec, setEditPec] = useState(profilePec);

  const handleSaveProfile = () => {
    setProfileName(editName);
    setProfilePhone(editPhone);
    setProfilePec(editPec);
    setShowEditModal(false);
    Alert.alert("Profile Updated", "Your professional profile information has been saved.");
  };

  const handleSignOut = () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out of your accountant account?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: () => {
            dispatch(signOut());
            router.replace("/auth/signin" as any);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Screen Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.drawerToggle}
          onPress={() => navigation.openDrawer()}
          activeOpacity={0.7}
        >
          <Ionicons name="menu-outline" size={26} color="#1F2937" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Accountant Profile</Text>

        <TouchableOpacity
          style={styles.editHeaderBtn}
          onPress={() => {
            setEditName(profileName);
            setEditPhone(profilePhone);
            setEditPec(profilePec);
            setShowEditModal(true);
          }}
          activeOpacity={0.7}
        >
          <Ionicons name="create-outline" size={20} color="#635BFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ backgroundColor: "#F9FAFB" }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card Header */}
        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&auto=format&fit=crop",
              }}
              style={styles.avatarImage}
            />
            <View style={styles.verifiedBadge}>
              <Ionicons name="shield-checkmark" size={14} color="#FFFFFF" />
            </View>
          </View>

          <Text style={styles.profileNameText}>{profileName}</Text>
          <Text style={styles.profileRoleText}>Senior CPA & Certified Accountant</Text>
          <View style={styles.licensePill}>
            <Text style={styles.licenseText}>{profileLicense}</Text>
          </View>
        </View>

        {/* Contact & Business Info */}
        <Text style={styles.sectionHeading}>Professional Credentials</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="mail-outline" size={18} color="#635BFF" />
            </View>
            <View style={styles.infoTextWrap}>
              <Text style={styles.infoLabel}>Email Address</Text>
              <Text style={styles.infoValue}>{profileEmail}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="call-outline" size={18} color="#635BFF" />
            </View>
            <View style={styles.infoTextWrap}>
              <Text style={styles.infoLabel}>Phone Number</Text>
              <Text style={styles.infoValue}>{profilePhone}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="lock-closed-outline" size={18} color="#635BFF" />
            </View>
            <View style={styles.infoTextWrap}>
              <Text style={styles.infoLabel}>PEC Certified Email</Text>
              <Text style={styles.infoValue}>{profilePec}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="business-outline" size={18} color="#635BFF" />
            </View>
            <View style={styles.infoTextWrap}>
              <Text style={styles.infoLabel}>Partita IVA (Tax ID)</Text>
              <Text style={styles.infoValue}>{profileVat}</Text>
            </View>
          </View>
        </View>

        {/* Managed Salons List */}
        <Text style={styles.sectionHeading}>Assigned Salons Portfolio</Text>
        <View style={styles.salonsCard}>
          {SALONS_DATA.map((salon, index) => (
            <View key={salon.id}>
              <View style={styles.salonItemRow}>
                <Image source={{ uri: salon.logo }} style={styles.salonLogo} />
                <View style={styles.salonInfo}>
                  <Text style={styles.salonTitle}>{salon.name}</Text>
                  <Text style={styles.salonLoc}>{salon.location}</Text>
                  <Text style={styles.salonStats}>
                    Revenue: {salon.totalRevenue} • {salon.pendingApprovals} pending
                  </Text>
                </View>
                <View style={styles.activeTag}>
                  <Text style={styles.activeTagText}>Active</Text>
                </View>
              </View>
              {index < SALONS_DATA.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Security & Authentication Preferences */}
        <Text style={styles.sectionHeading}>Security & App Settings</Text>
        <View style={styles.settingsCard}>
          <View style={styles.switchRow}>
            <View style={styles.switchLeft}>
              <Ionicons name="finger-print-outline" size={20} color="#1F2937" style={{ marginRight: 10 }} />
              <View>
                <Text style={styles.switchTitle}>Biometric Authentication</Text>
                <Text style={styles.switchSub}>Unlock app with FaceID / TouchID</Text>
              </View>
            </View>
            <CustomSwitch
              value={biometricsEnabled}
              onValueChange={setBiometricsEnabled}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.switchLeft}>
              <Ionicons name="shield-outline" size={20} color="#1F2937" style={{ marginRight: 10 }} />
              <View>
                <Text style={styles.switchTitle}>Two-Factor Verification (2FA)</Text>
                <Text style={styles.switchSub}>Require SMS / Auth code for approvals</Text>
              </View>
            </View>
            <CustomSwitch
              value={twoFactorEnabled}
              onValueChange={setTwoFactorEnabled}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.switchLeft}>
              <Ionicons name="notifications-outline" size={20} color="#1F2937" style={{ marginRight: 10 }} />
              <View>
                <Text style={styles.switchTitle}>Push Notifications</Text>
                <Text style={styles.switchSub}>Urgent tax deadlines & approval alerts</Text>
              </View>
            </View>
            <CustomSwitch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
            />
          </View>
        </View>

        {/* Language Preference */}
        <Text style={styles.sectionHeading}>Language & Region</Text>
        <View style={styles.langRow}>
          <TouchableOpacity
            style={[
              styles.langBtn,
              selectedLanguage === "English" && styles.langBtnActive,
            ]}
            onPress={() => setSelectedLanguage("English")}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.langBtnText,
                selectedLanguage === "English" && styles.langBtnTextActive,
              ]}
            >
              English (US / UK)
            </Text>
            {selectedLanguage === "English" && (
              <Ionicons name="checkmark-circle" size={18} color="#635BFF" />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.langBtn,
              selectedLanguage === "Italiano" && styles.langBtnActive,
            ]}
            onPress={() => setSelectedLanguage("Italiano")}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.langBtnText,
                selectedLanguage === "Italiano" && styles.langBtnTextActive,
              ]}
            >
              Italiano (IT)
            </Text>
            {selectedLanguage === "Italiano" && (
              <Ionicons name="checkmark-circle" size={18} color="#635BFF" />
            )}
          </TouchableOpacity>
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity
          style={styles.signOutBtn}
          onPress={handleSignOut}
          activeOpacity={0.8}
        >
          <Ionicons name="log-out-outline" size={20} color="#EF4444" style={{ marginRight: 8 }} />
          <Text style={styles.signOutText}>Sign Out of Accountant Account</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Accountant Portal v2.4.0 • Enterprise Edition</Text>
      </ScrollView>

      {/* Edit Profile Bottom Sheet */}
      <CustomBottomSheet
        visible={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Profile Information"
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <CustomInput
            label="Full Name *"
            placeholder="Darlene Robertson"
            iconName="person-outline"
            value={editName}
            onChangeText={setEditName}
          />

          <CustomInput
            label="Phone Number *"
            placeholder="+39 06 6987 5432"
            iconName="call-outline"
            keyboardType="phone-pad"
            value={editPhone}
            onChangeText={setEditPhone}
          />

          <CustomInput
            label="PEC Certified Email *"
            placeholder="name@pec.commercialisti.it"
            iconName="lock-closed-outline"
            value={editPec}
            onChangeText={setEditPec}
          />

          <CustomButton
            title="Save Changes"
            onPress={handleSaveProfile}
            style={{ marginTop: 20, marginBottom: 16 }}
          />
        </ScrollView>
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
  drawerToggle: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#111827",
  },
  editHeaderBtn: {
    padding: 6,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 36,
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  avatarWrap: {
    position: "relative",
    marginBottom: 12,
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#E5E7EB",
  },
  verifiedBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#10B981",
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  profileNameText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 3,
  },
  profileRoleText: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 8,
  },
  licensePill: {
    backgroundColor: "#EEECFF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  licenseText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 10,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  infoIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  infoTextWrap: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: "#6B7280",
  },
  infoValue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
    marginTop: 1,
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginVertical: 4,
  },
  salonsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  salonItemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  salonLogo: {
    width: 44,
    height: 44,
    borderRadius: 10,
    marginRight: 12,
    backgroundColor: "#E5E7EB",
  },
  salonInfo: {
    flex: 1,
  },
  salonTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  salonLoc: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 1,
  },
  salonStats: {
    fontSize: 11,
    color: "#10B981",
    fontWeight: "500",
    marginTop: 2,
  },
  activeTag: {
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  activeTagText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#10B981",
  },
  settingsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  switchLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 10,
  },
  switchTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  switchSub: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 1,
  },
  langRow: {
    marginBottom: 24,
    gap: 8,
  },
  langBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  langBtnActive: {
    borderColor: "#635BFF",
    backgroundColor: "#EEECFF",
  },
  langBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
  },
  langBtnTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  signOutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FEF2F2",
    borderWidth: 1.5,
    borderColor: "#FECACA",
    borderRadius: 12,
    height: 50,
    marginBottom: 16,
  },
  signOutText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#EF4444",
  },
  versionText: {
    textAlign: "center",
    fontSize: 11,
    color: "#9CA3AF",
  },

  // Modal
});
