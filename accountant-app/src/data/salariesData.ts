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
    { month: "May", amount: 4200 },
    { month: "Jun", amount: 4600 },
    { month: "Jul", amount: 5400 },
    { month: "Aug", amount: 4700 },
    { month: "Sep", amount: 4400 },
    { month: "Oct", amount: 6000 },
    { month: "Nov", amount: 7200 },
    { month: "Dec", amount: 8400 },
  ],
  "2025": [
    { month: "Jan", amount: 3000 },
    { month: "Feb", amount: 4800 },
    { month: "Mar", amount: 3900 },
    { month: "Apr", amount: 3100 },
    { month: "May", amount: 3500 },
    { month: "Jun", amount: 3800 },
    { month: "Jul", amount: 4500 },
    { month: "Aug", amount: 3900 },
    { month: "Sep", amount: 3700 },
    { month: "Oct", amount: 5000 },
    { month: "Nov", amount: 6000 },
    { month: "Dec", amount: 7000 },
  ],
  "2024": [
    { month: "Jan", amount: 2500 },
    { month: "Feb", amount: 4000 },
    { month: "Mar", amount: 3300 },
    { month: "Apr", amount: 2700 },
    { month: "May", amount: 3000 },
    { month: "Jun", amount: 3200 },
    { month: "Jul", amount: 3800 },
    { month: "Aug", amount: 3300 },
    { month: "Sep", amount: 3100 },
    { month: "Oct", amount: 4200 },
    { month: "Nov", amount: 5100 },
    { month: "Dec", amount: 5900 },
  ],
};

export const SALARY_DISTRIBUTION_BY_YEAR: Record<string, { bracket: string; count: number }[]> = {
  "2026": [
    { bracket: "€1 - 1.5K", count: 8 },
    { bracket: "€1.5 - 2K", count: 6 },
    { bracket: "€2 - 2.5K", count: 13 },
    { bracket: "€2.5 - 3K", count: 11 },
    { bracket: "€3K +", count: 4 },
  ],
  "2025": [
    { bracket: "€1 - 1.5K", count: 10 },
    { bracket: "€1.5 - 2K", count: 7 },
    { bracket: "€2 - 2.5K", count: 12 },
    { bracket: "€2.5 - 3K", count: 8 },
    { bracket: "€3K +", count: 2 },
  ],
  "2024": [
    { bracket: "€1 - 1.5K", count: 12 },
    { bracket: "€1.5 - 2K", count: 9 },
    { bracket: "€2 - 2.5K", count: 8 },
    { bracket: "€2.5 - 3K", count: 5 },
    { bracket: "€3K +", count: 1 },
  ],
};

export interface DeclinedSalaryOverviewItem {
  id: string;
  name: string;
  salon: string;
  reason: string;
  time: string;
  avatarEmoji: string;
}

export const RECENTLY_DECLINED_SALARIES: DeclinedSalaryOverviewItem[] = [
  {
    id: "d1",
    name: "Jane Doe",
    salon: "Glamour Beauty Roma",
    reason: "Incorrect gross amount calculation",
    time: "2 days ago",
    avatarEmoji: "👩",
  },
  {
    id: "d2",
    name: "John Smith",
    salon: "Style Studio Milano",
    reason: "Missing annual TFR severance provision",
    time: "5 days ago",
    avatarEmoji: "👨",
  },
  {
    id: "d3",
    name: "Maria Garcia",
    salon: "Chic Hair & Beauty",
    reason: "Monthly budget exceeded by 15%",
    time: "1 week ago",
    avatarEmoji: "👩‍🦰",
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
}

export const INITIAL_PENDING_SALARIES: PendingSalaryItem[] = [
  {
    id: "ps1",
    name: "Maria Rodriguez",
    uploadedBy: "Maria Rossi",
    avatarEmoji: "👩‍💼",
    salon: "Glamour Beauty Roma",
    period: "December 2026",
    gross: 4200,
    net: 3200,
    status: "Declined",
    uploadedDate: "Dec 01, 2026",
  },
  {
    id: "ps2",
    name: "Marco Rossi",
    uploadedBy: "Maria Rossi",
    avatarEmoji: "👨‍💼",
    salon: "Style Studio Milano",
    period: "December 2026",
    gross: 3900,
    net: 2950,
    status: "Declined",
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
  vendor: string;
  status: "Review" | "Approved";
  avatarEmoji: string;
}

export const MOCK_EXTRACTED_SALARIES: ExtractedSalaryPacket[] = [
  {
    id: "ext1",
    employeeName: "Angelica Bianchi",
    period: "08/2026",
    causale: "Stipendio Agosto 2026",
    netSalary: 1780.0,
    deemed: 241.33,
    grossSalary: 2320.0,
    trfThisYear: 193.33,
    trfPrevYears: 3410.0,
    cf: "BNCGLC92M41H501Z",
    confidence: 96,
    vendor: "OSRA/Wolters Kluwer",
    status: "Approved",
    avatarEmoji: "👩",
  },
  {
    id: "ext2",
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
    vendor: "Zucchetti Paghe",
    status: "Review",
    avatarEmoji: "👨",
  },
  {
    id: "ext3",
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
    vendor: "TeamSystem HR",
    status: "Approved",
    avatarEmoji: "👩‍🦰",
  },
];
