import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import CustomButton from "@/components/ui/CustomButton";

export default function ViewReceiptScreen() {
  const router = useRouter();

  const handlePrint = () => {
    Alert.alert("Print Document", "Sending electronic invoice PDF to AirPrint / system printer...");
  };

  const handleSendPEC = () => {
    Alert.alert("Transmit PEC", "Invoice FatturaPA XML & PDF queued for certified PEC dispatch.");
  };

  const handleDownloadXML = () => {
    Alert.alert("Download XML", "FatturaPA IT09876543211_00123.xml generated.");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* Header Bar */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color="#111827" />
          <Text style={styles.headerTitle}>Fattura Elettronica #2025-000123</Text>
        </TouchableOpacity>

        <View style={styles.badgeSdi}>
          <Ionicons name="shield-checkmark" size={13} color="#10B981" />
          <Text style={styles.badgeSdiText}>SDI Consegnata</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Electronic Invoice Meta Header Card */}
        <View style={styles.metaCard}>
          <View style={styles.metaTop}>
            <View>
              <Text style={styles.metaSub}>Tipo Documento</Text>
              <Text style={styles.metaTitle}>TD01 - Fattura Ordinaria</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.metaSub}>Data Emissione</Text>
              <Text style={styles.metaDate}>30 Nov 2024</Text>
            </View>
          </View>

          <View style={styles.metaDivider} />

          <View style={styles.metaRow}>
            <View style={styles.metaCol}>
              <Text style={styles.metaLabel}>Codice SDI</Text>
              <Text style={styles.metaValMono}>M5UXCR1</Text>
            </View>
            <View style={styles.metaCol}>
              <Text style={styles.metaLabel}>Identificativo SDI</Text>
              <Text style={styles.metaValMono}>#789124018</Text>
            </View>
            <View style={styles.metaCol}>
              <Text style={styles.metaLabel}>Valuta</Text>
              <Text style={styles.metaVal}>EUR (€)</Text>
            </View>
          </View>
        </View>

        {/* Provider (Cedente/Prestatore) & Client (Cessionario/Committente) */}
        <View style={styles.twoColRow}>
          {/* Provider Card */}
          <View style={[styles.card, { flex: 1 }]}>
            <View style={styles.cardTag}>
              <Ionicons name="business" size={12} color="#635BFF" />
              <Text style={styles.cardTagText}>Cedente / Prestatore</Text>
            </View>
            <Text style={styles.partyName}>Glamour Beauty Roma S.R.L.</Text>
            <Text style={styles.partyDetails}>P.IVA: IT09876543211</Text>
            <Text style={styles.partyDetails}>C.F.: 09876543211</Text>
            <Text style={styles.partyDetails}>Via del Corso 124, Roma (RM)</Text>
            <Text style={styles.partyPec}>glamourroma@pec.it</Text>
          </View>

          {/* Client Card */}
          <View style={[styles.card, { flex: 1 }]}>
            <View style={styles.cardTag}>
              <Ionicons name="person" size={12} color="#10B981" />
              <Text style={[styles.cardTagText, { color: "#10B981" }]}>Committente</Text>
            </View>
            <Text style={styles.partyName}>Maria Rodriguez</Text>
            <Text style={styles.partyDetails}>C.F.: RDGMAR85M41H501Z</Text>
            <Text style={styles.partyDetails}>Cliente Privato / B2C</Text>
            <Text style={styles.partyDetails}>Piazza Navona 12, Roma</Text>
            <Text style={styles.partyPec}>maria.rodriguez@email.com</Text>
          </View>
        </View>

        {/* Itemized Services Description Card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Dettaglio Righe e Servizi</Text>

          <View style={styles.lineItem}>
            <View style={styles.lineHeader}>
              <Text style={styles.lineName}>1. Taglio e Piega Stylist Senior</Text>
              <Text style={styles.linePrice}>€60.00</Text>
            </View>
            <View style={styles.lineMeta}>
              <Text style={styles.lineMetaText}>Q.tà: 1 • Prezzo Unit: €60.00</Text>
              <View style={styles.vatPill}>
                <Text style={styles.vatPillText}>IVA 22%</Text>
              </View>
            </View>
          </View>

          <View style={styles.lineItem}>
            <View style={styles.lineHeader}>
              <Text style={styles.lineName}>2. Trattamento Ricostruzione Cheratina</Text>
              <Text style={styles.linePrice}>€45.00</Text>
            </View>
            <View style={styles.lineMeta}>
              <Text style={styles.lineMetaText}>Q.tà: 1 • Prezzo Unit: €45.00</Text>
              <View style={styles.vatPill}>
                <Text style={styles.vatPillText}>IVA 22%</Text>
              </View>
            </View>
          </View>

          <View style={styles.lineItem}>
            <View style={styles.lineHeader}>
              <Text style={styles.lineName}>3. Shampoo Ristrutturante 250ml</Text>
              <Text style={styles.linePrice}>€22.00</Text>
            </View>
            <View style={styles.lineMeta}>
              <Text style={styles.lineMetaText}>Q.tà: 1 • Prezzo Unit: €22.00</Text>
              <View style={styles.vatPill}>
                <Text style={styles.vatPillText}>IVA 22%</Text>
              </View>
            </View>
          </View>
        </View>

        {/* VAT Split Summary & Totals */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Riepilogo IVA e Totale Documento</Text>

          <View style={styles.vatTable}>
            <View style={styles.vatHeaderRow}>
              <Text style={[styles.vatTh, { flex: 1 }]}>Aliquota</Text>
              <Text style={[styles.vatTh, { flex: 1.5, textAlign: "right" }]}>Imponibile</Text>
              <Text style={[styles.vatTh, { flex: 1.5, textAlign: "right" }]}>Imposta</Text>
            </View>
            <View style={styles.vatBodyRow}>
              <Text style={[styles.vatTd, { flex: 1, fontWeight: "700" }]}>IVA 22%</Text>
              <Text style={[styles.vatTd, { flex: 1.5, textAlign: "right" }]}>€104.10</Text>
              <Text style={[styles.vatTd, { flex: 1.5, textAlign: "right" }]}>€22.90</Text>
            </View>
          </View>

          <View style={styles.totalsBox}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Totale Imponibile (Net)</Text>
              <Text style={styles.totalVal}>€104.10</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Totale Imposta IVA</Text>
              <Text style={styles.totalVal}>€22.90</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Bollo Virtuale (Assolto)</Text>
              <Text style={styles.totalVal}>€0.00</Text>
            </View>
            <View style={[styles.totalRow, styles.grandTotalRow]}>
              <Text style={styles.grandTotalLabel}>Totale Fattura / Documento</Text>
              <Text style={styles.grandTotalVal}>€127.00</Text>
            </View>
          </View>
        </View>

        {/* Payment & Legal Notes */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Metodo di Pagamento & Note Fiscali</Text>
          <View style={styles.payInfoRow}>
            <Ionicons name="card-outline" size={18} color="#635BFF" />
            <Text style={styles.payInfoText}>POS Elettronico / Carta di Credito (TRN: #8912-4018)</Text>
          </View>
          <Text style={styles.legalNotes}>
            Operazione soggetta a trasmissione telematica dei corrispettivi ai sensi del D.Lgs. 127/2015 e s.m.i.
          </Text>
        </View>

        {/* Action Buttons matching ReceiptFooter.tsx */}
        <View style={styles.actionsBar}>
          <CustomButton
            title="Print PDF"
            onPress={handlePrint}
            variant="outline"
            style={{ flex: 1 }}
            icon={<Ionicons name="print-outline" size={16} color="#111827" />}
          />
          <CustomButton
            title="Download XML"
            onPress={handleDownloadXML}
            variant="outline"
            style={{ flex: 1 }}
            icon={<Ionicons name="code-download-outline" size={16} color="#111827" />}
          />
        </View>

        <CustomButton
          title="Send via Certified PEC"
          onPress={handleSendPEC}
          variant="primary"
          style={{ width: "100%" }}
          icon={<Ionicons name="mail-unread-outline" size={18} color="#FFFFFF" />}
        />
      </ScrollView>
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
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
  },
  badgeSdi: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeSdiText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#065F46",
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 14,
    paddingBottom: 40,
  },
  metaCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  metaTop: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metaSub: {
    fontSize: 10,
    color: "#6B7280",
    textTransform: "uppercase",
  },
  metaTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
    marginTop: 2,
  },
  metaDate: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
    marginTop: 2,
  },
  metaDivider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginVertical: 12,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metaCol: {
    flex: 1,
  },
  metaLabel: {
    fontSize: 10,
    color: "#9CA3AF",
  },
  metaValMono: {
    fontSize: 12,
    fontWeight: "700",
    fontFamily: "monospace",
    color: "#635BFF",
    marginTop: 2,
  },
  metaVal: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
    marginTop: 2,
  },
  twoColRow: {
    flexDirection: "row",
    gap: 12,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  cardTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 8,
  },
  cardTagText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#635BFF",
    textTransform: "uppercase",
  },
  partyName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  partyDetails: {
    fontSize: 11,
    color: "#4B5563",
    lineHeight: 16,
  },
  partyPec: {
    fontSize: 11,
    color: "#635BFF",
    marginTop: 4,
    fontWeight: "500",
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 10,
  },
  lineItem: {
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  lineHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  lineName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
    flex: 1,
    marginRight: 8,
  },
  linePrice: {
    fontSize: 12,
    fontWeight: "800",
    color: "#111827",
  },
  lineMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
  },
  lineMetaText: {
    fontSize: 11,
    color: "#6B7280",
  },
  vatPill: {
    backgroundColor: "#EEECFF",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  vatPillText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#635BFF",
  },
  vatTable: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 12,
  },
  vatHeaderRow: {
    flexDirection: "row",
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  vatTh: {
    fontSize: 10,
    fontWeight: "700",
    color: "#6B7280",
    textTransform: "uppercase",
  },
  vatBodyRow: {
    flexDirection: "row",
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  vatTd: {
    fontSize: 11,
    color: "#374151",
  },
  totalsBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 12,
    gap: 6,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  totalLabel: {
    fontSize: 11,
    color: "#6B7280",
  },
  totalVal: {
    fontSize: 11,
    fontWeight: "600",
    color: "#111827",
  },
  grandTotalRow: {
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingTop: 8,
    marginTop: 4,
  },
  grandTotalLabel: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111827",
  },
  grandTotalVal: {
    fontSize: 15,
    fontWeight: "800",
    color: "#635BFF",
  },
  payInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  payInfoText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#374151",
  },
  legalNotes: {
    fontSize: 10,
    color: "#9CA3AF",
    lineHeight: 14,
    fontStyle: "italic",
  },
  actionsBar: {
    flexDirection: "row",
    gap: 10,
  },
});
