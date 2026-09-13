import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Share,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import {
  OwnerDocumentItem,
  MOCK_OWNER_DOCUMENTS,
} from "@/data/documentsData";
import CustomModal from "@/components/ui/CustomModal";
import CustomInput from "@/components/ui/CustomInput";
import CustomButton from "@/components/ui/CustomButton";

export default function OwnerDocumentsTab() {
  const [documents, setDocuments] = useState<OwnerDocumentItem[]>(MOCK_OWNER_DOCUMENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedDoc, setSelectedDoc] = useState<OwnerDocumentItem | null>(null);

  // Upload Document Modal State
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCategory, setUploadCategory] = useState<OwnerDocumentItem["category"]>("Chamber of Commerce");
  const [uploadSalon, setUploadSalon] = useState("Glamour Beauty Roma S.r.l.");
  const [uploadExpiry, setUploadExpiry] = useState("31 Dec 2027");
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string } | null>(null);

  const categories = [
    "All",
    "Chamber of Commerce",
    "Lease Agreement",
    "Trade License",
    "Insurance",
    "Corporate Bylaws",
  ];

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.salon.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handlePickDocument = async () => {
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
          : "1.5 MB";

        setAttachedFile({ name: asset.name, size: sizeStr });
      }
    } catch (e) {
      Alert.alert("Error", "Could not pick document.");
    }
  };

  const handleUploadSubmit = () => {
    if (!uploadTitle.trim()) {
      Alert.alert("Missing Title", "Please specify a document title.");
      return;
    }

    const created: OwnerDocumentItem = {
      id: `od_${Date.now()}`,
      title: uploadTitle,
      category: uploadCategory,
      salon: uploadSalon,
      issueDate: "Today, Just now",
      expiryDate: uploadExpiry || undefined,
      status: "Verified",
      size: attachedFile?.size || "2.1 MB",
    };

    setDocuments([created, ...documents]);
    setIsUploadOpen(false);
    setUploadTitle("");
    setAttachedFile(null);
    Alert.alert("Upload Successful", `"${created.title}" has been saved to corporate repository.`);
  };

  const handleDownload = (doc: OwnerDocumentItem) => {
    Alert.alert("Download", `Downloading official copy of "${doc.title}"...`);
  };

  const handleShare = async (doc: OwnerDocumentItem) => {
    try {
      await Share.share({
        message: `Corporate Document: ${doc.title}\nSalon: ${doc.salon}\nCategory: ${doc.category}\nStatus: ${doc.status}`,
        title: doc.title,
      });
    } catch (e: any) {
      Alert.alert("Share", e.message);
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Action Bar with Upload Corporate Document */}
      <View style={styles.topBar}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={16} color="#9CA3AF" style={{ marginRight: 6 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search corporate files, SCIA..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={16} color="#9CA3AF" />
            </TouchableOpacity>
          ) : null}
        </View>

        <TouchableOpacity
          style={styles.uploadTopBtn}
          onPress={() => setIsUploadOpen(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="cloud-upload-outline" size={16} color="#FFFFFF" />
          <Text style={styles.uploadTopBtnText}>Upload</Text>
        </TouchableOpacity>
      </View>

      {/* Category Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryPill,
              selectedCategory === cat && styles.categoryPillActive,
            ]}
            onPress={() => setSelectedCategory(cat)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.categoryPillText,
                selectedCategory === cat && styles.categoryPillTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Documents List */}
      <View style={styles.docList}>
        {filteredDocs.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="folder-open-outline" size={44} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No documents found</Text>
            <Text style={styles.emptySub}>Try searching for another keyword or category.</Text>
          </View>
        ) : (
          filteredDocs.map((doc) => (
            <View key={doc.id} style={styles.docCard}>
              <View style={styles.docCardHeader}>
                <View style={styles.docIconWrap}>
                  <Ionicons name="ribbon-outline" size={22} color="#635BFF" />
                </View>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={styles.docTitle} numberOfLines={2}>
                    {doc.title}
                  </Text>
                  <Text style={styles.docCategory}>{doc.category}</Text>
                </View>

                <View
                  style={styles.statusBadge}
                >
                  <Text
                    style={styles.statusTextVerified}
                  >
                    {doc.status}
                  </Text>
                </View>
              </View>

              {/* Details Meta Row */}
              <View style={styles.metaRow}>
                <View style={styles.metaCol}>
                  <Text style={styles.metaLabel}>Entity / Salon</Text>
                  <Text style={styles.metaVal}>{doc.salon}</Text>
                </View>
                <View style={styles.metaCol}>
                  <Text style={styles.metaLabel}>Issue Date</Text>
                  <Text style={styles.metaVal}>{doc.issueDate}</Text>
                </View>
                {doc.expiryDate && (
                  <View style={styles.metaCol}>
                    <Text style={styles.metaLabel}>Valid Until</Text>
                    <Text style={[styles.metaVal, { color: "#D97706" }]}>{doc.expiryDate}</Text>
                  </View>
                )}
              </View>

              {/* Card Footer Actions */}
              <View style={styles.cardFooter}>
                <TouchableOpacity
                  style={styles.viewMetaBtn}
                  onPress={() => setSelectedDoc(doc)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="information-circle-outline" size={16} color="#635BFF" style={{ marginRight: 4 }} />
                  <Text style={styles.viewMetaText}>Audit Info</Text>
                </TouchableOpacity>

                <View style={styles.rightActions}>
                  <TouchableOpacity
                    style={styles.iconBtn}
                    onPress={() => handleShare(doc)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="share-social-outline" size={17} color="#4B5563" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.iconBtn}
                    onPress={() => handleDownload(doc)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="download-outline" size={17} color="#635BFF" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </View>

      {/* Upload Corporate Document Modal */}
      <CustomModal
        visible={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        title="Upload Corporate Document"
      >
        <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 480 }}>
          <View style={{ gap: 12, paddingTop: 4 }}>
            <CustomInput
              label="Document Title *"
              value={uploadTitle}
              onChangeText={setUploadTitle}
              placeholder="e.g. Certificato Camerale CCIAA 2026"
              iconName="document-text-outline"
            />

            <Text style={styles.inputLabel}>Category</Text>
            <View style={styles.pillsRow}>
              {(["Chamber of Commerce", "Trade License", "Lease Agreement", "Insurance", "Corporate Bylaws"] as const).map((c) => (
                <TouchableOpacity
                  key={c}
                  style={[styles.modalPill, uploadCategory === c && styles.modalPillActive]}
                  onPress={() => setUploadCategory(c)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.modalPillText, uploadCategory === c && styles.modalPillTextActive]}>
                    {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <CustomInput
              label="Salon / Corporate Entity *"
              value={uploadSalon}
              onChangeText={setUploadSalon}
              placeholder="e.g. Glamour Beauty Roma S.r.l."
              iconName="business-outline"
            />

            <CustomInput
              label="Expiration Date (if applicable)"
              value={uploadExpiry}
              onChangeText={setUploadExpiry}
              placeholder="e.g. 31 Dec 2027"
              iconName="calendar-outline"
            />

            {/* File Attachment Dropzone */}
            <TouchableOpacity
              style={[styles.attachBox, attachedFile && styles.attachBoxActive]}
              onPress={handlePickDocument}
              activeOpacity={0.8}
            >
              <Ionicons
                name={attachedFile ? "checkmark-circle" : "cloud-upload-outline"}
                size={24}
                color={attachedFile ? "#10B981" : "#635BFF"}
              />
              <Text style={styles.attachTitle}>
                {attachedFile ? attachedFile.name : "Tap to pick PDF or document"}
              </Text>
              <Text style={styles.attachSub}>
                {attachedFile ? `Size: ${attachedFile.size}` : "Supported formats: PDF, PNG, JPG up to 25MB"}
              </Text>
            </TouchableOpacity>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 6 }}>
              <CustomButton
                title="Cancel"
                onPress={() => setIsUploadOpen(false)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Save & Upload"
                onPress={handleUploadSubmit}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </View>
        </ScrollView>
      </CustomModal>

      {/* Document Details / Metadata Modal */}
      {selectedDoc && (
        <CustomModal
          visible={!!selectedDoc}
          onClose={() => setSelectedDoc(null)}
          title="Document Audit Metadata"
        >
          <View style={{ gap: 12 }}>
            <View style={styles.modalDocHeader}>
              <Ionicons name="ribbon" size={28} color="#635BFF" />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.modalDocTitle}>{selectedDoc.title}</Text>
                <Text style={styles.modalDocCategory}>{selectedDoc.category}</Text>
              </View>
            </View>

            <View style={styles.metaAuditBox}>
              <View style={styles.metaAuditRow}>
                <Text style={styles.metaAuditLabel}>Legal Entity:</Text>
                <Text style={styles.metaAuditVal}>{selectedDoc.salon}</Text>
              </View>
              <View style={styles.metaAuditRow}>
                <Text style={styles.metaAuditLabel}>Issued On:</Text>
                <Text style={styles.metaAuditVal}>{selectedDoc.issueDate}</Text>
              </View>
              {selectedDoc.expiryDate && (
                <View style={styles.metaAuditRow}>
                  <Text style={styles.metaAuditLabel}>Expiry / Renewal:</Text>
                  <Text style={[styles.metaAuditVal, { color: "#D97706" }]}>{selectedDoc.expiryDate}</Text>
                </View>
              )}
              <View style={styles.metaAuditRow}>
                <Text style={styles.metaAuditLabel}>File Size:</Text>
                <Text style={styles.metaAuditVal}>{selectedDoc.size}</Text>
              </View>
              <View style={styles.metaAuditRow}>
                <Text style={styles.metaAuditLabel}>Compliance Status:</Text>
                <Text style={[styles.metaAuditVal, { color: "#10B981" }]}>{selectedDoc.status}</Text>
              </View>
            </View>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 4 }}>
              <CustomButton
                title="Close"
                onPress={() => setSelectedDoc(null)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <CustomButton
                title="Download Copy"
                onPress={() => {
                  handleDownload(selectedDoc);
                  setSelectedDoc(null);
                }}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </View>
        </CustomModal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
    paddingBottom: 28,
  },
  topBar: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 42,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: "#111827",
  },
  uploadTopBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#635BFF",
    paddingHorizontal: 12,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
  },
  uploadTopBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  categoriesContent: {
    gap: 6,
  },
  categoryPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  categoryPillActive: {
    backgroundColor: "#635BFF",
    borderColor: "#635BFF",
  },
  categoryPillText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#4B5563",
  },
  categoryPillTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  docList: {
    gap: 10,
  },
  docCard: {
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
  docCardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  docIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#EEECFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  docTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  docCategory: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: "#DCFCE7",
  },
  statusTextVerified: {
    fontSize: 10,
    fontWeight: "700",
    color: "#16A34A",
  },
  metaRow: {
    flexDirection: "row",
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
    gap: 12,
  },
  metaCol: {
    flex: 1,
  },
  metaLabel: {
    fontSize: 9,
    color: "#6B7280",
    textTransform: "uppercase",
    fontWeight: "600",
  },
  metaVal: {
    fontSize: 11,
    fontWeight: "700",
    color: "#111827",
    marginTop: 2,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  viewMetaBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  viewMetaText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#635BFF",
  },
  rightActions: {
    flexDirection: "row",
    gap: 6,
  },
  iconBtn: {
    width: 30,
    height: 30,
    borderRadius: 7,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginTop: 10,
  },
  emptySub: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 4,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 4,
  },
  pillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  modalPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: "#F3F4F6",
  },
  modalPillActive: {
    backgroundColor: "#EEECFF",
  },
  modalPillText: {
    fontSize: 10,
    color: "#4B5563",
  },
  modalPillTextActive: {
    color: "#635BFF",
    fontWeight: "700",
  },
  attachBox: {
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderStyle: "dashed",
    gap: 4,
  },
  attachBoxActive: {
    backgroundColor: "#ECFDF5",
    borderColor: "#10B981",
  },
  attachTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
  },
  attachSub: {
    fontSize: 10,
    color: "#6B7280",
  },
  modalDocHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEECFF",
    padding: 12,
    borderRadius: 12,
  },
  modalDocTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111827",
  },
  modalDocCategory: {
    fontSize: 11,
    color: "#635BFF",
    marginTop: 1,
  },
  metaAuditBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  metaAuditRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metaAuditLabel: {
    fontSize: 11,
    color: "#6B7280",
  },
  metaAuditVal: {
    fontSize: 11,
    fontWeight: "700",
    color: "#111827",
  },
});
