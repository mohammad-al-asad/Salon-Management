import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  TextInput,
  Alert,
  Share,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as DocumentPicker from "expo-document-picker";
import { Ionicons } from "@expo/vector-icons";
import {
  DOCUMENTS_DATA,
  DocumentItem,
  SALONS_DATA,
} from "@/data/mockAccountantData";
import CustomButton from "@/components/ui/CustomButton";
import CustomInput from "@/components/ui/CustomInput";
import CustomBottomSheet from "@/components/ui/CustomBottomSheet";

const { width } = Dimensions.get("window");

export default function DocumentsScreen() {

  const [activeTab, setActiveTab] = useState<"Overview" | "Contracts" | "Notices" | "OwnerDocs" | "Upload">("Overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [documentsList, setDocumentsList] = useState<DocumentItem[]>(DOCUMENTS_DATA);
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const [selectedSalonFilter, setSelectedSalonFilter] = useState<string>("All");

  // Upload Document State
  const [newDocTitle, setNewDocTitle] = useState("");
  const [newDocCategory, setNewDocCategory] = useState<DocumentItem["category"]>("Contracts");
  const [newDocSalon, setNewDocSalon] = useState(SALONS_DATA[0].name);
  const [attachedFile, setAttachedFile] = useState<{ name: string; uri: string; size: string } | null>(null);

  const pickDocument = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: ["application/pdf", "image/*"],
        copyToCacheDirectory: true,
      });

      if (!res.canceled) {
        const asset = res.assets[0];
        const sizeInMb = asset.size ? asset.size / (1024 * 1024) : 0;
        const sizeStr = asset.size
          ? sizeInMb >= 1
            ? `${sizeInMb.toFixed(2)} MB`
            : `${(asset.size / 1024).toFixed(0)} KB`
          : "Unknown size";

        setAttachedFile({
          name: asset.name,
          uri: asset.uri,
          size: sizeStr,
        });

        if (!newDocTitle) {
          // Auto-fill title with file name (without extension)
          const nameWithoutExtension = asset.name.replace(/\.[^/.]+$/, "");
          setNewDocTitle(nameWithoutExtension);
        }
      }
    } catch (err) {
      Alert.alert("Error", "Failed to select document.");
    }
  };

  const filteredDocs = documentsList.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSalon = selectedSalonFilter === "All" || doc.salon === selectedSalonFilter;

    if (activeTab === "Contracts") {
      return matchesSearch && matchesSalon && doc.category === "Contracts";
    }
    if (activeTab === "Notices") {
      return matchesSearch && matchesSalon && doc.category === "Employee Notices";
    }
    if (activeTab === "OwnerDocs") {
      return matchesSearch && matchesSalon && doc.category === "Owner Documents";
    }
    return matchesSearch && matchesSalon;
  });

  const handleUploadDocument = () => {
    if (!newDocTitle) {
      Alert.alert("Missing Title", "Please enter a document title.");
      return;
    }

    if (!attachedFile) {
      Alert.alert("No File Selected", "Please select a file to upload.");
      return;
    }

    const createdDoc: DocumentItem = {
      id: `doc_${Date.now()}`,
      title: newDocTitle.endsWith(".pdf") ? newDocTitle : `${newDocTitle}.pdf`,
      category: newDocCategory,
      salon: newDocSalon,
      uploadedBy: "Accountant (You)",
      date: "Today",
      size: attachedFile.size,
      status: "Verified",
      downloadUrl: attachedFile.uri,
    };

    setDocumentsList([createdDoc, ...documentsList]);
    setNewDocTitle("");
    setAttachedFile(null);
    Alert.alert("Document Saved", "Document successfully stored in secure vault.");
    setActiveTab("Overview");
  };

  const handleDeleteDocument = (id: string) => {
    setDocumentsList((prev) => prev.filter((d) => d.id !== id));
    setSelectedDoc(null);
    Alert.alert("Document Removed", "Document has been deleted from archive.");
  };

  const handleShareDocument = async (title: string, downloadUrl?: string) => {
    try {
      const message = downloadUrl
        ? `Here is the document "${title}": ${downloadUrl}`
        : `Here is the document: "${title}"`;
      await Share.share({
        message,
        title,
      });
    } catch (error: any) {
      Alert.alert("Share Error", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Screen Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>Document Archive</Text>
          <Text style={styles.headerTitle}>Legal & Financial Docs</Text>
        </View>

        <TouchableOpacity
          style={styles.uploadNavBtn}
          onPress={() => setActiveTab("Upload")}
          activeOpacity={0.8}
        >
          <Ionicons name="cloud-upload-outline" size={16} color="#FFFFFF" style={{ marginRight: 4 }} />
          <Text style={styles.uploadNavBtnText}>Upload Doc</Text>
        </TouchableOpacity>
      </View>

      {/* Sub Tabs */}
      <View style={styles.subTabsContainer}>
        {(["Overview", "Contracts", "Notices", "OwnerDocs", "Upload"] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.subTabButton, activeTab === tab && styles.subTabButtonActive]}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.8}
          >
            <Text style={[styles.subTabText, activeTab === tab && styles.subTabTextActive]}>
              {tab === "OwnerDocs" ? "Owner Docs" : tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={{ backgroundColor: "#F9FAFB" }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab !== "Upload" ? (
          <>
            {/* Search Input Bar */}
            <View style={styles.searchBar}>
              <Ionicons name="search-outline" size={20} color="#9CA3AF" style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search contracts, invoices, notices..."
                placeholderTextColor="#9CA3AF"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery ? (
                <TouchableOpacity onPress={() => setSearchQuery("")}>
                  <Ionicons name="close-circle" size={18} color="#9CA3AF" />
                </TouchableOpacity>
              ) : null}
            </View>

            {/* Document Vault Summary */}
            <View style={styles.metricsRow}>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Total Vault</Text>
                <Text style={styles.metricVal}>{documentsList.length} Files</Text>
                <Text style={styles.metricSub}>Encrypted</Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Contracts</Text>
                <Text style={[styles.metricVal, { color: "#635BFF" }]}>
                  {documentsList.filter((d) => d.category === "Contracts").length} Active
                </Text>
                <Text style={styles.metricSub}>Signed</Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Pending</Text>
                <Text style={[styles.metricVal, { color: "#F59E0B" }]}>
                  {documentsList.filter((d) => d.status === "Pending Review").length} Review
                </Text>
                <Text style={styles.metricSub}>Requires Action</Text>
              </View>
            </View>

            {/* Salon Filter Pills */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.salonFilterScroll}
              contentContainerStyle={styles.salonFilterContent}
            >
              {["All", ...SALONS_DATA.map((s) => s.name)].map((salonName) => (
                <TouchableOpacity
                  key={salonName}
                  style={[
                    styles.salonFilterPill,
                    selectedSalonFilter === salonName && styles.salonFilterPillActive,
                  ]}
                  onPress={() => setSelectedSalonFilter(salonName)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.salonFilterPillText,
                      selectedSalonFilter === salonName && styles.salonFilterPillTextActive,
                    ]}
                  >
                    {salonName}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Document Cards List */}
            <View style={styles.docList}>
              {filteredDocs.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Ionicons name="document-text-outline" size={44} color="#9CA3AF" />
                  <Text style={styles.emptyCardText}>No documents found.</Text>
                </View>
              ) : (
                filteredDocs.map((doc) => (
                  <TouchableOpacity
                    key={doc.id}
                    style={styles.docCard}
                    onPress={() => setSelectedDoc(doc)}
                    activeOpacity={0.85}
                  >
                    <View style={styles.docCardHeader}>
                      <View style={styles.docIconBox}>
                        <Ionicons name="document-text" size={24} color="#635BFF" />
                      </View>

                      <View style={styles.docMainInfo}>
                        <Text style={styles.docTitle} numberOfLines={2}>
                          {doc.title}
                        </Text>
                        <Text style={styles.docMeta}>
                          {doc.category} • {doc.size} • {doc.date}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.docStatusBadge,
                          doc.status === "Verified"
                            ? styles.statusVerified
                            : doc.status === "Expired"
                            ? styles.statusExpired
                            : styles.statusPending,
                        ]}
                      >
                        <Text
                          style={[
                            styles.docStatusText,
                            doc.status === "Verified"
                              ? styles.statusTextVerified
                              : doc.status === "Expired"
                              ? styles.statusTextExpired
                              : styles.statusTextPending,
                          ]}
                        >
                          {doc.status}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.docCardFooter}>
                      <View style={styles.docSalonTag}>
                        <Ionicons name="business-outline" size={12} color="#6B7280" />
                        <Text style={styles.docSalonText}>{doc.salon}</Text>
                      </View>

                      <View style={styles.docActionsRow}>
                        <TouchableOpacity
                          style={styles.docActionIconBtn}
                          onPress={() => {
                            Alert.alert("Download", `Downloading ${doc.title}...`);
                          }}
                          activeOpacity={0.7}
                        >
                          <Ionicons name="download-outline" size={16} color="#635BFF" />
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={styles.docActionIconBtn}
                          onPress={() => handleShareDocument(doc.title, doc.downloadUrl)}
                          activeOpacity={0.7}
                        >
                          <Ionicons name="share-social-outline" size={16} color="#635BFF" />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </View>
          </>
        ) : (
          /* ================= UPLOAD DOCUMENT FORM ================= */
          <View style={styles.uploadFormCard}>
            <Text style={styles.uploadFormTitle}>Upload New Document</Text>
            <Text style={styles.uploadFormSub}>
              Archive business agreements, employee contracts, or tax documents.
            </Text>

            <CustomInput
              label="Document Title *"
              placeholder="e.g. Commercial Lease Amendment 2026"
              iconName="document-text-outline"
              value={newDocTitle}
              onChangeText={setNewDocTitle}
            />

            {/* Category Selector */}
            <Text style={styles.fieldLabel}>Category *</Text>
            <View style={styles.categoryPillsRow}>
              {(["Contracts", "Employee Notices", "Owner Documents", "Tax Forms", "Invoices"] as const).map(
                (cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.categoryPill,
                      newDocCategory === cat && styles.categoryPillSelected,
                    ]}
                    onPress={() => setNewDocCategory(cat)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.categoryPillText,
                        newDocCategory === cat && styles.categoryPillTextSelected,
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                )
              )}
            </View>

            {/* Target Salon Selector */}
            <Text style={styles.fieldLabel}>Associated Salon *</Text>
            <View style={styles.salonRadioGroup}>
              {SALONS_DATA.map((salon) => (
                <TouchableOpacity
                  key={salon.id}
                  style={[
                    styles.salonRadioItem,
                    newDocSalon === salon.name && styles.salonRadioItemSelected,
                  ]}
                  onPress={() => setNewDocSalon(salon.name)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={newDocSalon === salon.name ? "radio-button-on" : "radio-button-off"}
                    size={18}
                    color={newDocSalon === salon.name ? "#635BFF" : "#9CA3AF"}
                  />
                  <Text
                    style={[
                      styles.salonRadioText,
                      newDocSalon === salon.name && styles.salonRadioTextSelected,
                    ]}
                  >
                    {salon.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* File Picker Box */}
            <Text style={styles.fieldLabel}>Attach File *</Text>
            <TouchableOpacity
              style={[
                styles.filePickerBox,
                !!attachedFile && styles.filePickerBoxSelected,
              ]}
              onPress={pickDocument}
              activeOpacity={0.8}
            >
              <Ionicons
                name={attachedFile ? "document-attach" : "cloud-upload-outline"}
                size={32}
                color={attachedFile ? "#10B981" : "#635BFF"}
              />
              <Text style={styles.filePickerTitle}>
                {attachedFile ? attachedFile.name : "Tap to browse PDF or image"}
              </Text>
              <Text style={styles.filePickerSub}>
                {attachedFile ? `File size: ${attachedFile.size}` : "Supports PDF, PNG, JPEG up to 25MB"}
              </Text>
            </TouchableOpacity>

            <CustomButton
              title="Upload & Archive Document"
              onPress={handleUploadDocument}
              style={{ marginTop: 24 }}
            />
          </View>
        )}
      </ScrollView>

      {/* Document Details Bottom Sheet */}
      <CustomBottomSheet
        visible={!!selectedDoc}
        onClose={() => setSelectedDoc(null)}
        title="Document Metadata"
      >
        {selectedDoc && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.modalDocBanner}>
              <View style={styles.modalDocIconBox}>
                <Ionicons name="document-text" size={32} color="#635BFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.modalDocTitle}>{selectedDoc.title}</Text>
                <Text style={styles.modalDocCategory}>{selectedDoc.category}</Text>
              </View>
            </View>

            <View style={styles.modalInfoBox}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Salon:</Text>
                <Text style={styles.modalInfoVal}>{selectedDoc.salon}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Uploaded By:</Text>
                <Text style={styles.modalInfoVal}>{selectedDoc.uploadedBy}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Date Uploaded:</Text>
                <Text style={styles.modalInfoVal}>{selectedDoc.date}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>File Size:</Text>
                <Text style={styles.modalInfoVal}>{selectedDoc.size}</Text>
              </View>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalInfoLabel}>Verification Status:</Text>
                <Text style={[styles.modalInfoVal, { color: "#10B981" }]}>
                  {selectedDoc.status}
                </Text>
              </View>
            </View>

            {/* Modal Action Buttons */}
            <View style={styles.modalActionButtons}>
              <TouchableOpacity
                style={styles.modalDownloadBtn}
                onPress={() => {
                  Alert.alert("Download", `Downloading ${selectedDoc.title}...`);
                  setSelectedDoc(null);
                }}
                activeOpacity={0.8}
              >
                <Ionicons name="download-outline" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                <Text style={styles.modalDownloadText}>Download File</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalDeleteBtn}
                onPress={() => handleDeleteDocument(selectedDoc.id)}
                activeOpacity={0.8}
              >
                <Ionicons name="trash-outline" size={18} color="#EF4444" style={{ marginRight: 4 }} />
                <Text style={styles.modalDeleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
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
  headerSubtitle: {
    fontSize: 11,
    color: "#635BFF",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
  },
  uploadNavBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#635BFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  uploadNavBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  subTabsContainer: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  subTabButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 8,
  },
  subTabButtonActive: {
    backgroundColor: "#EEECFF",
  },
  subTabText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7280",
  },
  subTabTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 46,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: "#1F2937",
    fontFamily: "System",
  },
  metricsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  metricBox: {
    width: (width - 48) / 3,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
  },
  metricLabel: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "500",
    marginBottom: 4,
  },
  metricVal: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 2,
  },
  metricSub: {
    fontSize: 9,
    color: "#9CA3AF",
  },
  salonFilterScroll: {
    marginBottom: 14,
  },
  salonFilterContent: {
    paddingRight: 8,
  },
  salonFilterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginRight: 8,
  },
  salonFilterPillActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  salonFilterPillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  salonFilterPillTextActive: {
    color: "#FFFFFF",
  },
  docList: {
    width: "100%",
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  emptyCardText: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 8,
  },
  docCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  docCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  docIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  docMainInfo: {
    flex: 1,
  },
  docTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 2,
  },
  docMeta: {
    fontSize: 11,
    color: "#6B7280",
  },
  docStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusVerified: {
    backgroundColor: "#ECFDF5",
  },
  statusPending: {
    backgroundColor: "#FFFBEB",
  },
  statusExpired: {
    backgroundColor: "#FEF2F2",
  },
  docStatusText: {
    fontSize: 10,
    fontWeight: "700",
  },
  statusTextVerified: {
    color: "#10B981",
  },
  statusTextPending: {
    color: "#F59E0B",
  },
  statusTextExpired: {
    color: "#EF4444",
  },
  docCardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 10,
    marginTop: 4,
  },
  docSalonTag: {
    flexDirection: "row",
    alignItems: "center",
  },
  docSalonText: {
    fontSize: 11,
    color: "#6B7280",
    marginLeft: 4,
  },
  docActionsRow: {
    flexDirection: "row",
    gap: 8,
  },
  docActionIconBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
  },

  // Upload Form
  uploadFormCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  uploadFormTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 4,
  },
  uploadFormSub: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 18,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
  },
  categoryPillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  categoryPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  categoryPillSelected: {
    backgroundColor: "#EEECFF",
    borderColor: "#635BFF",
  },
  categoryPillText: {
    fontSize: 12,
    color: "#4B5563",
    fontWeight: "500",
  },
  categoryPillTextSelected: {
    color: "#635BFF",
    fontWeight: "700",
  },
  salonRadioGroup: {
    marginBottom: 16,
  },
  salonRadioItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 6,
  },
  salonRadioItemSelected: {
    borderColor: "#635BFF",
    backgroundColor: "#EEECFF",
  },
  salonRadioText: {
    fontSize: 13,
    color: "#4B5563",
    marginLeft: 8,
  },
  salonRadioTextSelected: {
    color: "#635BFF",
    fontWeight: "600",
  },
  filePickerBox: {
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#635BFF",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EEECFF15",
  },
  filePickerBoxSelected: {
    borderColor: "#10B981",
    backgroundColor: "#ECFDF5",
  },
  filePickerTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1F2937",
    marginTop: 8,
    textAlign: "center",
  },
  filePickerSub: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 2,
  },

  // Modal
  modalDocBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  modalDocIconBox: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  modalDocTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  modalDocCategory: {
    fontSize: 12,
    color: "#635BFF",
    marginTop: 2,
  },
  modalInfoBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  modalInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  modalInfoLabel: {
    fontSize: 13,
    color: "#6B7280",
  },
  modalInfoVal: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1F2937",
  },
  modalActionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  modalDownloadBtn: {
    flex: 2,
    flexDirection: "row",
    backgroundColor: "#635BFF",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  modalDownloadText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  modalDeleteBtn: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#FEF2F2",
    borderWidth: 1.5,
    borderColor: "#EF4444",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  modalDeleteText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#EF4444",
  },
});
