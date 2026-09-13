import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import CustomButton from "@/components/ui/CustomButton";
import CustomModal from "@/components/ui/CustomModal";

type PaymentMethodTab = "Cash Payment" | "Card Payments" | "Online Payments";

export default function AutomationsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<PaymentMethodTab>("Cash Payment");

  // Automation toggles per tab
  const [automationsState, setAutomationsState] = useState({
    "Cash Payment": { whatsapp: true, email: false, sms: false },
    "Card Payments": { whatsapp: true, email: true, sms: false },
    "Online Payments": { whatsapp: true, email: true, sms: true },
  });

  // Personalization Modal
  const [editingTemplate, setEditingTemplate] = useState<{
    channel: "WhatsApp" | "Email" | "SMS";
    text: string;
  } | null>(null);

  const currentToggles = automationsState[activeTab];

  const handleToggle = (channel: "whatsapp" | "email" | "sms") => {
    setAutomationsState((prev) => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        [channel]: !prev[activeTab][channel],
      },
    }));
  };

  const handleOpenPersonalize = (channel: "WhatsApp" | "Email" | "SMS") => {
    let defaultText = "";
    if (channel === "WhatsApp") {
      defaultText = "Ciao {client_name}! Ecco la tua ricevuta fiscale di €{total_amount} per il servizio presso {salon_name}.";
    } else if (channel === "Email") {
      defaultText = "Gentile {client_name}, le inviamo in allegato la ricevuta n. {receipt_number} relativa al pagamento di €{total_amount}. Grazie per aver scelto {salon_name}.";
    } else {
      defaultText = "{salon_name}: Ricevuta di €{total_amount} emessa. Link fiscale: https://rec.it/{receipt_number}";
    }
    setEditingTemplate({ channel, text: defaultText });
  };

  const handleSaveTemplate = () => {
    Alert.alert("Template Saved", `${editingTemplate?.channel} message template updated successfully.`);
    setEditingTemplate(null);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color="#111827" />
          <Text style={styles.headerTitle}>Automations & Receipts</Text>
        </TouchableOpacity>

        <View style={styles.breadcrumbBadge}>
          <Ionicons name="flash-outline" size={13} color="#635BFF" />
          <Text style={styles.breadcrumbText}>Rules</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Intro Card */}
        <View style={styles.banner}>
          <Ionicons name="sparkles" size={20} color="#635BFF" />
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Automatic Digital Dispatch</Text>
            <Text style={styles.bannerText}>
              Configure automatic sending of electronic receipts and payment confirmations via WhatsApp, Email, or SMS upon cashier checkout.
            </Text>
          </View>
        </View>

        {/* Method Tabs matching web */}
        <View style={styles.tabBar}>
          {(["Cash Payment", "Card Payments", "Online Payments"] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabBtn, isActive && styles.tabBtnActive]}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.7}
              >
                <Text style={[styles.tabBtnText, isActive && styles.tabBtnTextActive]}>
                  {tab.replace(" Payments", "").replace(" Payment", "")}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Channels List matching web AutomationsPage */}
        <View style={styles.cardsList}>
          {/* WhatsApp Card */}
          <View style={styles.channelCard}>
            <View style={styles.channelTop}>
              <View style={[styles.channelIcon, { backgroundColor: "#25D366" }]}>
                <Ionicons name="logo-whatsapp" size={20} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.channelTitle}>WhatsApp Receipt</Text>
                <Text style={styles.channelDesc}>
                  Send instant WhatsApp message with PDF fiscal receipt link
                </Text>
              </View>
              <Switch
                value={currentToggles.whatsapp}
                onValueChange={() => handleToggle("whatsapp")}
                trackColor={{ false: "#E5E7EB", true: "#635BFF" }}
                thumbColor="#FFFFFF"
              />
            </View>

            <TouchableOpacity
              style={styles.personalizeBtn}
              onPress={() => handleOpenPersonalize("WhatsApp")}
              activeOpacity={0.7}
            >
              <Ionicons name="create-outline" size={14} color="#635BFF" />
              <Text style={styles.personalizeBtnText}>Personalize WhatsApp Template</Text>
            </TouchableOpacity>
          </View>

          {/* Email Card */}
          <View style={styles.channelCard}>
            <View style={styles.channelTop}>
              <View style={[styles.channelIcon, { backgroundColor: "#635BFF" }]}>
                <Ionicons name="mail" size={20} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.channelTitle}>Email Receipt</Text>
                <Text style={styles.channelDesc}>
                  Deliver official invoice with XML FatturaPA attachment
                </Text>
              </View>
              <Switch
                value={currentToggles.email}
                onValueChange={() => handleToggle("email")}
                trackColor={{ false: "#E5E7EB", true: "#635BFF" }}
                thumbColor="#FFFFFF"
              />
            </View>

            <TouchableOpacity
              style={styles.personalizeBtn}
              onPress={() => handleOpenPersonalize("Email")}
              activeOpacity={0.7}
            >
              <Ionicons name="create-outline" size={14} color="#635BFF" />
              <Text style={styles.personalizeBtnText}>Personalize Email Template</Text>
            </TouchableOpacity>
          </View>

          {/* SMS / Phone Card */}
          <View style={styles.channelCard}>
            <View style={styles.channelTop}>
              <View style={[styles.channelIcon, { backgroundColor: "#F59E0B" }]}>
                <Ionicons name="chatbubble-ellipses" size={20} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.channelTitle}>SMS Text Message</Text>
                <Text style={styles.channelDesc}>
                  Send SMS notification with short URL verification link
                </Text>
              </View>
              <Switch
                value={currentToggles.sms}
                onValueChange={() => handleToggle("sms")}
                trackColor={{ false: "#E5E7EB", true: "#635BFF" }}
                thumbColor="#FFFFFF"
              />
            </View>

            <TouchableOpacity
              style={styles.personalizeBtn}
              onPress={() => handleOpenPersonalize("SMS")}
              activeOpacity={0.7}
            >
              <Ionicons name="create-outline" size={14} color="#635BFF" />
              <Text style={styles.personalizeBtnText}>Personalize SMS Template</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Personalize Template Modal */}
      {editingTemplate && (
        <CustomModal
          visible={!!editingTemplate}
          onClose={() => setEditingTemplate(null)}
          title={`Edit ${editingTemplate.channel} Template`}
        >
          <View style={{ gap: 12 }}>
            <Text style={{ fontSize: 12, color: "#6B7280" }}>
              Available dynamic tags: <Text style={{ fontFamily: "monospace", color: "#635BFF" }}>{"{client_name}"}</Text>, <Text style={{ fontFamily: "monospace", color: "#635BFF" }}>{"{total_amount}"}</Text>, <Text style={{ fontFamily: "monospace", color: "#635BFF" }}>{"{receipt_number}"}</Text>, <Text style={{ fontFamily: "monospace", color: "#635BFF" }}>{"{salon_name}"}</Text>
            </Text>

            <TextInput
              style={styles.templateInput}
              multiline
              numberOfLines={4}
              value={editingTemplate.text}
              onChangeText={(text) => setEditingTemplate({ ...editingTemplate, text })}
            />

            <View style={{ flexDirection: "row", gap: 10, marginTop: 6 }}>
              <CustomButton
                title="Cancel"
                onPress={() => setEditingTemplate(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Save Template"
                onPress={handleSaveTemplate}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </View>
        </CustomModal>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flex: 1,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
  },
  breadcrumbBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#EEECFF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  breadcrumbText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 16,
    paddingBottom: 40,
  },
  banner: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  bannerTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  bannerText: {
    fontSize: 11,
    color: "#6B7280",
    lineHeight: 16,
    marginTop: 2,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 8,
  },
  tabBtnActive: {
    backgroundColor: "#635BFF",
  },
  tabBtnText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7280",
  },
  tabBtnTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  cardsList: {
    gap: 12,
  },
  channelCard: {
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
  channelTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  channelIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  channelTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  channelDesc: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  personalizeBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#F9FAFB",
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  personalizeBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  templateInput: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 12,
    fontSize: 13,
    color: "#111827",
    minHeight: 100,
    textAlignVertical: "top",
    backgroundColor: "#F9FAFB",
  },
});
