import React from "react";

export interface SalariesKPICardData {
  id: string;
  title: string;
  value: string;
  subtext: string;
  change: string;
  icon: string;
  bgColor: string;
  iconBg: string;
}

export const SALARIES_KPI_CONFIG: SalariesKPICardData[] = [
  {
    id: "awaitingApproval",
    title: "Awaiting Approval",
    value: "12",
    subtext: "Avg. 3.5 days waiting",
    change: "+2 from last week",
    icon: "time",
    bgColor: "#FFFBEB",
    iconBg: "#F8C209",
  },
  {
    id: "recentlyDeclined",
    title: "Recently Declined",
    value: "3",
    subtext: "Last 30 days",
    change: "-1 from last month",
    icon: "alert-circle",
    bgColor: "#FDF2F8",
    iconBg: "#FF6692",
  },
  {
    id: "processedThisMonth",
    title: "Processed This Month",
    value: "€127,450",
    subtext: "43 salaries",
    change: "+€12,300 from last month",
    icon: "cash",
    bgColor: "#F0FDFA",
    iconBg: "#16CDC7",
  },
  {
    id: "avgProcessingTime",
    title: "Avg Processing Time",
    value: "2.3 Days",
    subtext: "-0.5 days from last month",
    change: "Down from 2.8 days",
    icon: "checkmark-circle",
    bgColor: "#EEECFF",
    iconBg: "#635BFF",
  },
];

export const MONTHLY_EXPENDITURES_BY_YEAR: Record<string, { month: string; amount: number }[]> = {
  "2026": [
    { month: "Jan", amount: 3600 },
    { month: "Feb", amount: 5700 },
    { month: "Mar", amount: 4700 },
    { month: "Apr", amount: 3700 },
    { month: "May", amount: 6500 },
    { month: "Jun", amount: 6300 },
    { month: "Jul", amount: 7300 },
    { month: "Aug", amount: 5900 },
    { month: "Sep", amount: 4800 },
    { month: "Oct", amount: 6200 },
    { month: "Nov", amount: 4900 },
    { month: "Dec", amount: 7800 },
  ],
  "2025": [
    { month: "Jan", amount: 3200 },
    { month: "Feb", amount: 4800 },
    { month: "Mar", amount: 4200 },
    { month: "Apr", amount: 3400 },
    { month: "May", amount: 5800 },
    { month: "Jun", amount: 5900 },
    { month: "Jul", amount: 6700 },
    { month: "Aug", amount: 5200 },
    { month: "Sep", amount: 4400 },
    { month: "Oct", amount: 5600 },
    { month: "Nov", amount: 4500 },
    { month: "Dec", amount: 7100 },
  ],
  "2024": [
    { month: "Jan", amount: 2900 },
    { month: "Feb", amount: 4200 },
    { month: "Mar", amount: 3800 },
    { month: "Apr", amount: 3100 },
    { month: "May", amount: 5100 },
    { month: "Jun", amount: 5300 },
    { month: "Jul", amount: 6100 },
    { month: "Aug", amount: 4700 },
    { month: "Sep", amount: 3900 },
    { month: "Oct", amount: 5000 },
    { month: "Nov", amount: 4100 },
    { month: "Dec", amount: 6400 },
  ],
};

export interface SalaryDistributionItem {
  label: string;
  bracket?: string;
  count: number;
  percentage: number;
  color: string;
}

export const SALARY_DISTRIBUTION_BY_YEAR: Record<string, SalaryDistributionItem[]> = {
  "2026": [
    { label: "< €1.5k", bracket: "< €1.5k", count: 8, percentage: 19, color: "#16CDC7" },
    { label: "€1.5k - €2.5k", bracket: "€1.5k - €2.5k", count: 18, percentage: 42, color: "#635BFF" },
    { label: "€2.5k - €3.5k", bracket: "€2.5k - €3.5k", count: 12, percentage: 28, color: "#F8C209" },
    { label: "> €3.5k", bracket: "> €3.5k", count: 5, percentage: 11, color: "#FF6692" },
  ],
  "2025": [
    { label: "< €1.5k", bracket: "< €1.5k", count: 10, percentage: 24, color: "#16CDC7" },
    { label: "€1.5k - €2.5k", bracket: "€1.5k - €2.5k", count: 17, percentage: 41, color: "#635BFF" },
    { label: "€2.5k - €3.5k", bracket: "€2.5k - €3.5k", count: 10, percentage: 24, color: "#F8C209" },
    { label: "> €3.5k", bracket: "> €3.5k", count: 4, percentage: 11, color: "#FF6692" },
  ],
  "2024": [
    { label: "< €1.5k", bracket: "< €1.5k", count: 12, percentage: 32, color: "#16CDC7" },
    { label: "€1.5k - €2.5k", bracket: "€1.5k - €2.5k", count: 15, percentage: 40, color: "#635BFF" },
    { label: "€2.5k - €3.5k", bracket: "€2.5k - €3.5k", count: 8, percentage: 21, color: "#F8C209" },
    { label: "> €3.5k", bracket: "> €3.5k", count: 3, percentage: 7, color: "#FF6692" },
  ],
};

export interface DeclinedSalaryItem {
  id: string;
  name: string;
  empId: string;
  avatarEmoji: string;
  salon: string;
  period: string;
  gross: number;
  net: number;
  reason: string;
  declinedDate: string;
  time?: string;
}

export const RECENTLY_DECLINED_SALARIES: DeclinedSalaryItem[] = [
  {
    id: "ds1",
    name: "Marco Rossi",
    empId: "EMP001",
    avatarEmoji: "👨‍💼",
    salon: "Glamour Beauty Roma",
    period: "August 2026",
    gross: 3800,
    net: 2850,
    reason: "Incorrect bonus calculation",
    declinedDate: "Aug 15, 2026",
    time: "2 hours ago",
  },
  {
    id: "ds2",
    name: "Giulia Bianchi",
    empId: "EMP002",
    avatarEmoji: "👩‍💼",
    salon: "Style Studio Milano",
    period: "August 2026",
    gross: 3200,
    net: 2400,
    reason: "Overtime hours not approved",
    declinedDate: "Aug 14, 2026",
    time: "Yesterday",
  },
  {
    id: "ds3",
    name: "Alessandro Romano",
    empId: "EMP003",
    avatarEmoji: "👨",
    salon: "Chic Hair Napoli",
    period: "July 2026",
    gross: 4100,
    net: 3100,
    reason: "Missing tax deduction form",
    declinedDate: "Aug 10, 2026",
    time: "3 days ago",
  },
];

export interface PendingSalaryItem {
  id: string;
  name: string;
  uploadedBy: string;
  avatarEmoji: string;
  salon: string;
  period: string;
  gross: number;
  net: number;
  status: "Pending" | "Declined";
  uploadedDate: string;
  reason?: string;
}

export const INITIAL_PENDING_SALARIES: PendingSalaryItem[] = [
  {
    id: "ps1",
    name: "Maria Rodriguez",
    uploadedBy: "Lisa Owner",
    avatarEmoji: "👩‍💼",
    salon: "Glamour Beauty Roma",
    period: "December 2026",
    gross: 4200,
    net: 3200,
    status: "Pending",
    uploadedDate: "Dec 01, 2026",
  },
  {
    id: "ps2",
    name: "Marco Rossi",
    uploadedBy: "Lisa Owner",
    avatarEmoji: "👨‍💼",
    salon: "Style Studio Milano",
    period: "December 2026",
    gross: 3900,
    net: 2950,
    status: "Pending",
    uploadedDate: "Dec 01, 2026",
  },
  {
    id: "ps3",
    name: "Elena Romano",
    uploadedBy: "Maria Rossi",
    avatarEmoji: "👩",
    salon: "Style Studio Milano",
    period: "December 2026",
    gross: 3600,
    net: 2700,
    status: "Declined",
    uploadedDate: "Dec 01, 2026",
    reason: "Incorrect gross amount calculation. Please verify the overtime hours.",
  },
  {
    id: "ps4",
    name: "Sofia Conti",
    uploadedBy: "Maria Rossi",
    avatarEmoji: "👩‍🦱",
    salon: "Chic Hair & Beauty",
    period: "December 2026",
    gross: 4200,
    net: 3200,
    status: "Pending",
    uploadedDate: "Dec 01, 2026",
  },
  {
    id: "ps5",
    name: "Luca Moretti",
    uploadedBy: "Maria Rossi",
    avatarEmoji: "👨",
    salon: "Chic Hair & Beauty",
    period: "December 2026",
    gross: 4100,
    net: 3100,
    status: "Pending",
    uploadedDate: "Dec 01, 2026",
  },
  {
    id: "ps6",
    name: "Chiara Ferrari",
    uploadedBy: "Maria Rossi",
    avatarEmoji: "👩‍🦰",
    salon: "Style Studio Milano",
    period: "December 2026",
    gross: 3800,
    net: 2850,
    status: "Pending",
    uploadedDate: "Dec 01, 2026",
  },
  {
    id: "ps7",
    name: "Jane Smith",
    uploadedBy: "Alice Johnson",
    avatarEmoji: "👱‍♀️",
    salon: "Glamour Beauty Roma",
    period: "December 2026",
    gross: 4400,
    net: 3350,
    status: "Pending",
    uploadedDate: "Dec 02, 2026",
  },
];

export interface SalaryHistoryItem {
  id: string;
  name: string;
  empId: string;
  avatarEmoji: string;
  salon: string;
  period: string;
  gross: number;
  net: number;
  status: "Approved" | "Declined" | "Cancelled";
  approvedDate?: string;
  approvedBy?: string;
  paymentDate?: string;
  paymentStatus?: "pending" | "completed";
}

export const INITIAL_SALARY_HISTORY: SalaryHistoryItem[] = [
  {
    id: "sh1",
    name: "Maria Rodriguez",
    empId: "EMP005",
    avatarEmoji: "👩‍💼",
    salon: "Glamour Beauty Roma",
    period: "November 2026",
    gross: 4200,
    net: 3200,
    status: "Approved",
    approvedDate: "Nov 28, 2026",
    approvedBy: "Lisa Owner",
    paymentDate: "Dec 01, 2026",
    paymentStatus: "completed",
  },
  {
    id: "sh2",
    name: "Marco Rossi",
    empId: "EMP006",
    avatarEmoji: "👨‍💼",
    salon: "Style Studio Milano",
    period: "November 2026",
    gross: 3900,
    net: 2950,
    status: "Approved",
    approvedDate: "Nov 28, 2026",
    approvedBy: "Lisa Owner",
    paymentDate: "Dec 01, 2026",
    paymentStatus: "completed",
  },
  {
    id: "sh3",
    name: "Elena Romano",
    empId: "EMP007",
    avatarEmoji: "👩",
    salon: "Style Studio Milano",
    period: "November 2026",
    gross: 3600,
    net: 2700,
    status: "Declined",
    approvedDate: "Nov 28, 2026",
    approvedBy: "Lisa Owner",
    paymentDate: "Dec 01, 2026",
    paymentStatus: "pending",
  },
  {
    id: "sh4",
    name: "Sofia Conti",
    empId: "EMP008",
    avatarEmoji: "👩‍🦱",
    salon: "Chic Hair & Beauty",
    period: "November 2026",
    gross: 4200,
    net: 3200,
    status: "Approved",
    approvedDate: "Nov 29, 2026",
    approvedBy: "Lisa Owner",
    paymentDate: "Dec 01, 2026",
    paymentStatus: "completed",
  },
  {
    id: "sh5",
    name: "Luca Moretti",
    empId: "EMP009",
    avatarEmoji: "👨",
    salon: "Chic Hair & Beauty",
    period: "November 2026",
    gross: 4100,
    net: 3100,
    status: "Approved",
    approvedDate: "Nov 29, 2026",
    approvedBy: "Lisa Owner",
    paymentDate: "Dec 01, 2026",
    paymentStatus: "pending",
  },
  {
    id: "sh6",
    name: "Chiara Ferrari",
    empId: "EMP010",
    avatarEmoji: "👩‍🦰",
    salon: "Style Studio Milano",
    period: "October 2026",
    gross: 3800,
    net: 2850,
    status: "Cancelled",
  },
];

export interface ExtractedSalaryPacket {
  id: string;
  employeeName: string;
  period: string;
  causale: string;
  netSalary: number;
  deemed: number;
  grossSalary: number;
  trfThisYear: number;
  trfPrevYears: number;
  cf: string;
  confidence: number;
  confidenceLevel?: "Low" | "Medium" | "High";
  mapped: boolean;
  vendor: string;
  status: "Review" | "Approved";
  avatarEmoji: string;
  pagesCount?: number;
  tfrMonthly?: number;
  totalTfrAmount?: string;
  // Per-field OCR confidence percentages matching dashboard
  cfConfidence?: number;
  periodConfidence?: number;
  grossConfidence?: number;
  deemedConfidence?: number;
  netConfidence?: number;
  tfrMonthlyConfidence?: number;
  tfrThisYearConfidence?: number;
  tfrPrevYearsConfidence?: number;
}

export const MOCK_EXTRACTED_SALARIES: ExtractedSalaryPacket[] = [
  {
    id: "ext1",
    employeeName: "Angelica Spalluto",
    period: "08/2026",
    causale: "Stipendio Agosto 2026",
    netSalary: 622.03,
    deemed: 190.24,
    grossSalary: 812.27,
    trfThisYear: 921.38,
    trfPrevYears: 15227.0,
    cf: "SPLLCA88M58F839V",
    confidence: 76,
    confidenceLevel: "Medium",
    mapped: true,
    vendor: "OSRA/Wolters Kluwer",
    status: "Review",
    avatarEmoji: "👩",
    pagesCount: 9,
    tfrMonthly: 62.48,
    totalTfrAmount: "31/12/2024",
    cfConfidence: 76,
    periodConfidence: 83,
    grossConfidence: 76,
    deemedConfidence: 83,
    netConfidence: 99,
    tfrMonthlyConfidence: 71,
    tfrThisYearConfidence: 71,
    tfrPrevYearsConfidence: 72,
  },
  {
    id: "ext2",
    employeeName: "Angelica Bianchi",
    period: "07/2025",
    causale: "Stipendio Luglio 2025",
    netSalary: 780.0,
    deemed: 141.33,
    grossSalary: 921.38,
    trfThisYear: 921.38,
    trfPrevYears: 14116.0,
    cf: "SLNLC87W6W88WJ",
    confidence: 71,
    confidenceLevel: "Medium",
    mapped: false,
    vendor: "OSRA/Wolters Kluwer",
    status: "Review",
    avatarEmoji: "👱‍♀️",
    pagesCount: 9,
    tfrMonthly: 70.87,
    totalTfrAmount: "31/12/2024",
    cfConfidence: 71,
    periodConfidence: 85,
    grossConfidence: 78,
    deemedConfidence: 80,
    netConfidence: 98,
    tfrMonthlyConfidence: 71,
    tfrThisYearConfidence: 71,
    tfrPrevYearsConfidence: 70,
  },
  {
    id: "ext3",
    employeeName: "Davide Ricci",
    period: "08/2026",
    causale: "Stipendio Agosto 2026",
    netSalary: 1950.0,
    deemed: 280.0,
    grossSalary: 2540.0,
    trfThisYear: 211.66,
    trfPrevYears: 4200.0,
    cf: "RCCDVD88A12H501K",
    confidence: 88,
    confidenceLevel: "High",
    mapped: true,
    vendor: "Zucchetti Paghe",
    status: "Approved",
    avatarEmoji: "👨",
    pagesCount: 9,
    tfrMonthly: 195.38,
    totalTfrAmount: "31/12/2024",
    cfConfidence: 90,
    periodConfidence: 92,
    grossConfidence: 88,
    deemedConfidence: 86,
    netConfidence: 99,
    tfrMonthlyConfidence: 85,
    tfrThisYearConfidence: 88,
    tfrPrevYearsConfidence: 87,
  },
  {
    id: "ext4",
    employeeName: "Federica Galli",
    period: "08/2026",
    causale: "Stipendio Agosto 2026",
    netSalary: 1620.0,
    deemed: 195.5,
    grossSalary: 2100.0,
    trfThisYear: 175.0,
    trfPrevYears: 2150.0,
    cf: "GLLFDR95T60F205W",
    confidence: 92,
    confidenceLevel: "High",
    mapped: true,
    vendor: "TeamSystem HR",
    status: "Review",
    avatarEmoji: "👩‍🦰",
    pagesCount: 9,
    tfrMonthly: 161.53,
    totalTfrAmount: "31/12/2024",
    cfConfidence: 94,
    periodConfidence: 96,
    grossConfidence: 92,
    deemedConfidence: 90,
    netConfidence: 99,
    tfrMonthlyConfidence: 89,
    tfrThisYearConfidence: 91,
    tfrPrevYearsConfidence: 93,
  },
  {
    id: "ext5",
    employeeName: "Marco Rossi",
    period: "08/2026",
    causale: "Stipendio Agosto 2026",
    netSalary: 1850.0,
    deemed: 230.0,
    grossSalary: 2400.0,
    trfThisYear: 200.0,
    trfPrevYears: 3800.0,
    cf: "RSSMRC85M15F205X",
    confidence: 95,
    confidenceLevel: "High",
    mapped: true,
    vendor: "Zucchetti Paghe",
    status: "Approved",
    avatarEmoji: "👨‍💼",
    pagesCount: 9,
    tfrMonthly: 184.61,
    totalTfrAmount: "31/12/2024",
    cfConfidence: 97,
    periodConfidence: 98,
    grossConfidence: 95,
    deemedConfidence: 94,
    netConfidence: 100,
    tfrMonthlyConfidence: 93,
    tfrThisYearConfidence: 95,
    tfrPrevYearsConfidence: 96,
  },
];

export interface UploadedPdfFileInfo {
  uri?: string;
  name: string;
  size: string;
}

let activeUploadedPdf: UploadedPdfFileInfo | null = {
  name: "cedolini_agosto_2026.pdf",
  size: "2.4 MB",
};

export function setUploadedPdf(file: UploadedPdfFileInfo | null) {
  activeUploadedPdf = file;
}

export function getUploadedPdf(): UploadedPdfFileInfo | null {
  return activeUploadedPdf;
}

type SalaryListener = (packets: ExtractedSalaryPacket[]) => void;
const salaryListeners: Set<SalaryListener> = new Set();

export function subscribeToSalaryPackets(listener: SalaryListener): () => void {
  salaryListeners.add(listener);
  return () => {
    salaryListeners.delete(listener);
  };
}

export function getMockSalaryPacket(id: string): ExtractedSalaryPacket | undefined {
  return MOCK_EXTRACTED_SALARIES.find((p) => p.id === id);
}

export function updateMockSalaryPacket(packet: ExtractedSalaryPacket) {
  const idx = MOCK_EXTRACTED_SALARIES.findIndex((p) => p.id === packet.id);
  if (idx !== -1) {
    MOCK_EXTRACTED_SALARIES[idx] = { ...packet };
  } else {
    MOCK_EXTRACTED_SALARIES.push({ ...packet });
  }
  salaryListeners.forEach((fn) => fn([...MOCK_EXTRACTED_SALARIES]));
}
