import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function ViewReceiptScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    code?: string;
    client?: string;
    salon?: string;
    amount?: string;
    date?: string;
    method?: string;
  }>();

  const handleDownloadPDF = () => {
    Alert.alert("Download PDF", "Downloading Italian Fiscal Electronic Invoice PDF...");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* 1. Header Bar with Back Button and Download PDF */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={22} color="#111827" />
          <View>
            <Text style={styles.headerTitle}>Service Receipt</Text>
            <Text style={styles.headerSubtitle}>Italian Fiscal Invoice</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.downloadPdfBtn}
          onPress={handleDownloadPDF}
          activeOpacity={0.8}
        >
          <Ionicons name="download-outline" size={15} color="#635BFF" style={{ marginRight: 6 }} />
          <Text style={styles.downloadPdfBtnText}>Download PDF</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 2. ELECTRONIC INVOICE Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeaderTitle}>ELECTRONIC INVOICE</Text>

          <View style={styles.twoBoxesRow}>
            <View style={styles.invoiceMetaBox}>
              <Text style={styles.invoiceMetaVal}>2025-000123</Text>
              <Text style={styles.invoiceMetaLabel}>Receipt No</Text>
            </View>

            <View style={styles.invoiceMetaBox}>
              <Text style={styles.invoiceMetaVal}>11/30/2024</Text>
              <Text style={styles.invoiceMetaLabel}>Date</Text>
            </View>
          </View>
        </View>

        {/* 3. TRANSFEROR/PROVIDER & TRANSFEREE/CLIENT Cards */}
        <View style={styles.card}>
          <Text style={styles.sectionHeaderTitle}>TRANSFEROR/PROVIDER</Text>

          <Text style={styles.partyName}>Bella Vista Salon</Text>
          <Text style={styles.partyAddress}>Via Roma, 123</Text>
          <Text style={styles.partyAddress}>20121 Milan (MI) - Italy</Text>

          <View style={styles.gridDetails}>
            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>P.IVA</Text>
              <Text style={styles.fieldVal}>IT12345678901</Text>
            </View>
            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>TAX CODE</Text>
              <Text style={styles.fieldVal}>12345678901</Text>
            </View>
          </View>

          <View style={styles.gridDetails}>
            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>PEC</Text>
              <Text style={styles.fieldVal}>amministrazione@pec.salonflow.it</Text>
            </View>
            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>RECIPIENT CODE</Text>
              <Text style={styles.fieldVal}>XXXXXXX</Text>
            </View>
          </View>

          <View style={styles.gridDetails}>
            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>TELEPHONE</Text>
              <Text style={styles.fieldVal}>+39 02 1234567</Text>
            </View>
            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>EMAIL</Text>
              <Text style={styles.fieldVal}>fatturazione@salonflow.it</Text>
            </View>
          </View>
        </View>

        {/* TRANSFEREE / CLIENT */}
        <View style={styles.card}>
          <Text style={styles.sectionHeaderTitle}>TRANSFEREE/CLIENT</Text>

          <Text style={styles.partyName}>{params.client || "Maria Rodriguez"}</Text>
          <Text style={styles.partyAddress}>Via Esempio, 456</Text>
          <Text style={styles.partyAddress}>10100 Turin (TO) - Italy</Text>

          <View style={[styles.gridDetails, { marginTop: 10 }]}>
            <View style={styles.gridCol}>
              <Text style={styles.fieldLabel}>TAX CODE</Text>
              <Text style={styles.fieldVal}>98765432109</Text>
            </View>
          </View>
        </View>

        {/* 4. SERVICE DESCRIPTION Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeaderTitle}>SERVICE DESCRIPTION</Text>

          {/* Table Header */}
          <View style={styles.tableHeaderRow}>
            <Text style={[styles.thText, { flex: 2 }]}>Name</Text>
            <Text style={[styles.thText, { flex: 1, textAlign: "center" }]}>Amount</Text>
            <Text style={[styles.thText, { flex: 1.3, textAlign: "right" }]}>Unit Price</Text>
            <Text style={[styles.thText, { flex: 1, textAlign: "center" }]}>VAT Rate</Text>
            <Text style={[styles.thText, { flex: 1.3, textAlign: "right" }]}>Total Price</Text>
          </View>

          {/* Table Row */}
          <View style={styles.tableBodyRow}>
            <Text style={[styles.tbText, { flex: 2, fontWeight: "600" }]}>Haircut</Text>
            <Text style={[styles.tbText, { flex: 1, textAlign: "center" }]}>1</Text>
            <Text style={[styles.tbText, { flex: 1.3, textAlign: "right" }]}>€ 246.08</Text>
            <Text style={[styles.tbText, { flex: 1, textAlign: "center" }]}>22%</Text>
            <Text style={[styles.tbText, { flex: 1.3, textAlign: "right", fontWeight: "700" }]}>€ 246.08</Text>
          </View>
        </View>

        {/* 5. VAT SUMMARY & DOCUMENT TOTALS */}
        <View style={styles.card}>
          <Text style={styles.sectionHeaderTitle}>VAT SUMMARY</Text>

          <View style={styles.tableHeaderRow}>
            <Text style={[styles.thText, { flex: 1 }]}>Rate</Text>
            <Text style={[styles.thText, { flex: 1, textAlign: "center" }]}>Taxable</Text>
            <Text style={[styles.thText, { flex: 1, textAlign: "right" }]}>IVA</Text>
          </View>

          <View style={styles.tableBodyRow}>
            <Text style={[styles.tbText, { flex: 1 }]}>0%</Text>
            <Text style={[styles.tbText, { flex: 1, textAlign: "center" }]}>€ 0</Text>
            <Text style={[styles.tbText, { flex: 1, textAlign: "right" }]}>€ 0</Text>
          </View>
        </View>

        {/* DOCUMENT TOTALS */}
        <View style={styles.card}>
          <Text style={styles.sectionHeaderTitle}>DOCUMENT TOTALS</Text>

          <View style={styles.docTotalsRow}>
            <Text style={styles.docTotalLabel}>Total Taxable Amount</Text>
            <Text style={styles.docTotalVal}>€ 170</Text>
          </View>

          <View style={styles.docTotalsRow}>
            <Text style={styles.docTotalLabel}>Total VAT</Text>
            <Text style={styles.docTotalVal}>€ 0</Text>
          </View>

          <View style={styles.docTotalDivider} />

          <View style={styles.docTotalsRow}>
            <Text style={styles.grandTotalLabel}>Document Total</Text>
            <Text style={styles.grandTotalVal}>€ 170</Text>
          </View>
        </View>

        {/* 6. PAYMENT METHODS Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeaderTitle}>PAYMENT METHODS</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={{ minWidth: 500 }}>
              <View style={styles.tableHeaderRow}>
                <Text style={[styles.thText, { width: 110 }]}>MODE</Text>
                <Text style={[styles.thText, { width: 110 }]}>PAYMENT DATE</Text>
                <Text style={[styles.thText, { width: 100 }]}>DEADLINE</Text>
                <Text style={[styles.thText, { width: 100 }]}>AMOUNT PAID</Text>
                <Text style={[styles.thText, { width: 80 }]}>STATUS</Text>
              </View>

              <View style={styles.tableBodyRow}>
                <Text style={[styles.tbText, { width: 110, fontWeight: "600" }]}>Credit Card</Text>
                <Text style={[styles.tbText, { width: 110 }]}>12/02/2024</Text>
                <Text style={[styles.tbText, { width: 100 }]}>12/14/2024</Text>
                <Text style={[styles.tbText, { width: 100, fontWeight: "700" }]}>€ 170</Text>
                <View style={{ width: 80 }}>
                  <View style={styles.paidBadge}>
                    <Text style={styles.paidBadgeText}>Paid</Text>
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>

        {/* 7. LEGAL NOTES Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeaderTitle}>LEGAL NOTES</Text>

          <View style={styles.legalNotesList}>
            <Text style={styles.legalNoteBullet}>
              • Invoice issued pursuant to art. 21 of Presidential Decree 26 October 1972, n. 633 and subsequent amendments.
            </Text>
            <Text style={styles.legalNoteBullet}>
              • VAT paid by the purchaser pursuant to art. 17, paragraph 6, of Presidential Decree 26 October 1972, n. 633.
            </Text>
            <Text style={styles.legalNoteBullet}>
              • Digitally signed electronic document pursuant to Legislative Decree 82/2005.
            </Text>
            <Text style={styles.legalNoteBullet}>
              • Replacement storage of documents pursuant to the Ministerial Decree of 17 June 2014.
            </Text>
            <Text style={styles.legalNoteBullet}>
              • Competent court: Milan. Applicable law: Italian.
            </Text>
            <Text style={styles.legalNoteBullet}>
              • Company subject to the management and coordination of [Holding Company].
            </Text>
          </View>
        </View>

        {/* 8. Bottom Company Footer */}
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            SalonFlow S.r.L. - Via Roma, 123 - 20121 Milan (MI) - VAT number: IT12345678901
          </Text>
          <Text style={styles.footerText}>
            Share Capital: €10,000.00 i.v. - REA MI-1234567 - SDI Code: XXXXXXX
          </Text>
          <Text style={styles.footerText}>
            www.salonflow.it - info@salonflow.it - Tel: +39 02 1234567
          </Text>
        </View>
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
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
  },
  headerSubtitle: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "500",
  },
  downloadPdfBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  downloadPdfBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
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
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  sectionHeaderTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: "#111827",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  twoBoxesRow: {
    flexDirection: "row",
    gap: 12,
  },
  invoiceMetaBox: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  invoiceMetaVal: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 2,
  },
  invoiceMetaLabel: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "500",
  },
  partyName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 2,
  },
  partyAddress: {
    fontSize: 11,
    color: "#6B7280",
    lineHeight: 16,
  },
  gridDetails: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  gridCol: {
    flex: 1,
  },
  fieldLabel: {
    fontSize: 9,
    fontWeight: "700",
    color: "#9CA3AF",
    textTransform: "uppercase",
    marginBottom: 1,
  },
  fieldVal: {
    fontSize: 11,
    fontWeight: "600",
    color: "#111827",
  },
  tableHeaderRow: {
    flexDirection: "row",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  thText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#6B7280",
  },
  tableBodyRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  tbText: {
    fontSize: 11,
    color: "#111827",
  },
  docTotalsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  docTotalLabel: {
    fontSize: 11,
    color: "#6B7280",
    fontWeight: "500",
  },
  docTotalVal: {
    fontSize: 11,
    fontWeight: "700",
    color: "#111827",
  },
  docTotalDivider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginVertical: 6,
  },
  grandTotalLabel: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111827",
  },
  grandTotalVal: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
  },
  paidBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  paidBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#16A34A",
  },
  legalNotesList: {
    gap: 6,
  },
  legalNoteBullet: {
    fontSize: 10,
    color: "#6B7280",
    lineHeight: 15,
  },
  footerContainer: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
    gap: 3,
  },
  footerText: {
    fontSize: 9,
    color: "#9CA3AF",
    textAlign: "center",
  },
});
