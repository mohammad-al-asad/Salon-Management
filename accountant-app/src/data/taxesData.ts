export interface TaxKPICardData {
  id: string;
  title: string;
  value: string;
  subtext: string;
  icon: string;
  bgColor: string;
  iconBg: string;
  iconColor: string;
}

export const TAXES_KPI_CONFIG: TaxKPICardData[] = [
  {
    id: "awaitingApproval",
    title: "Awaiting Approval",
    value: "5",
    subtext: "Avg. 2.1 days waiting",
    icon: "time",
    bgColor: "#FFFBEB",
    iconBg: "#EAB308",
    iconColor: "#FFFFFF",
  },
  {
    id: "dueSoon",
    title: "Due Soon",
    value: "3",
    subtext: "Next 14 days",
    icon: "calendar",
    bgColor: "#FDF2F8",
    iconBg: "#EC4899",
    iconColor: "#FFFFFF",
  },
  {
    id: "totalPaid",
    title: "Total Paid This Year",
    value: "€48,200",
    subtext: "15 payments",
    icon: "cash",
    bgColor: "#F0FDFA",
    iconBg: "#14B8A6",
    iconColor: "#FFFFFF",
  },
  {
    id: "avgApprovalTime",
    title: "Avg Approval Time",
    value: "1.8 Days",
    subtext: "-0.3 days from last Q",
    icon: "checkmark-circle",
    bgColor: "#EEECFF",
    iconBg: "#635BFF",
    iconColor: "#FFFFFF",
  },
];

export interface TaxMonthlyPoint {
  month: string;
  total: number;
  revenue: number;
  taxes: number;
}

export const TAX_CHART_DATA_BY_YEAR: Record<string, TaxMonthlyPoint[]> = {
  "2026": [
    { month: "Jan", total: 1440, revenue: 14000, taxes: 2800 },
    { month: "Feb", total: 1980, revenue: 15400, taxes: 3080 },
    { month: "Mar", total: 2340, revenue: 16800, taxes: 3360 },
    { month: "Apr", total: 3780, revenue: 12600, taxes: 2240 },
    { month: "May", total: 2700, revenue: 17500, taxes: 3920 },
    { month: "Jun", total: 2160, revenue: 15400, taxes: 3080 },
    { month: "Jul", total: 2340, revenue: 18200, taxes: 4200 },
    { month: "Aug", total: 3240, revenue: 16800, taxes: 3640 },
    { month: "Sep", total: 3960, revenue: 19600, taxes: 4480 },
    { month: "Oct", total: 3420, revenue: 18200, taxes: 3920 },
    { month: "Nov", total: 2520, revenue: 21000, taxes: 4760 },
    { month: "Dec", total: 3600, revenue: 22400, taxes: 5040 },
  ],
  "2025": [
    { month: "Jan", total: 1200, revenue: 12000, taxes: 2500 },
    { month: "Feb", total: 1650, revenue: 13200, taxes: 2750 },
    { month: "Mar", total: 1950, revenue: 14400, taxes: 3000 },
    { month: "Apr", total: 3150, revenue: 10800, taxes: 2000 },
    { month: "May", total: 2250, revenue: 15000, taxes: 3500 },
    { month: "Jun", total: 1800, revenue: 13200, taxes: 2750 },
    { month: "Jul", total: 1950, revenue: 15600, taxes: 3750 },
    { month: "Aug", total: 2700, revenue: 14400, taxes: 3250 },
    { month: "Sep", total: 3300, revenue: 16800, taxes: 4000 },
    { month: "Oct", total: 2850, revenue: 15600, taxes: 3500 },
    { month: "Nov", total: 2100, revenue: 18000, taxes: 4250 },
    { month: "Dec", total: 3000, revenue: 19200, taxes: 4500 },
  ],
  "2024": [
    { month: "Jan", total: 960, revenue: 10000, taxes: 2000 },
    { month: "Feb", total: 1320, revenue: 11000, taxes: 2200 },
    { month: "Mar", total: 1560, revenue: 12000, taxes: 2400 },
    { month: "Apr", total: 2520, revenue: 9000, taxes: 1600 },
    { month: "May", total: 1800, revenue: 12500, taxes: 2800 },
    { month: "Jun", total: 1440, revenue: 11000, taxes: 2200 },
    { month: "Jul", total: 1560, revenue: 13000, taxes: 3000 },
    { month: "Aug", total: 2160, revenue: 12000, taxes: 2600 },
    { month: "Sep", total: 2640, revenue: 14000, taxes: 3200 },
    { month: "Oct", total: 2280, revenue: 13000, taxes: 2800 },
    { month: "Nov", total: 1680, revenue: 15000, taxes: 3400 },
    { month: "Dec", total: 2400, revenue: 16000, taxes: 3600 },
  ],
};

export type TaxStatus = "Pending" | "Declined";

export interface PendingTaxItem {
  id: string;
  taxType: "VAT" | "Income Tax" | "Corporate Tax" | "Sales Tax" | "Social Security";
  salon: string;
  period: string;
  amount: string;
  dueDate: string;
  status: TaxStatus;
  tributoCode?: string;
}

export const INITIAL_PENDING_TAXES: PendingTaxItem[] = [
  {
    id: "p1",
    taxType: "VAT",
    salon: "Glamour Beauty Roma",
    period: "December 2026",
    amount: "€ 4,200.00",
    dueDate: "Dec 01, 2026",
    status: "Declined",
    tributoCode: "F24 - Cod. 6031 (IVA Trimestrale)",
  },
  {
    id: "p2",
    taxType: "Income Tax",
    salon: "Chic Hair & Beauty",
    period: "December 2026",
    amount: "€ 4,200.00",
    dueDate: "Dec 01, 2026",
    status: "Pending",
    tributoCode: "F24 - Cod. 1001 (Ritenute IRPEF)",
  },
  {
    id: "p3",
    taxType: "Corporate Tax",
    salon: "Urban Elegance",
    period: "November 2026",
    amount: "€ 8,500.00",
    dueDate: "Nov 05, 2026",
    status: "Declined",
    tributoCode: "F24 - Cod. 2001 (IRES Acconto)",
  },
  {
    id: "p4",
    taxType: "VAT",
    salon: "Luxe Lounge Milano",
    period: "November 2026",
    amount: "€ 3,100.00",
    dueDate: "Nov 10, 2026",
    status: "Pending",
    tributoCode: "F24 - Cod. 6001 (IVA Mensile)",
  },
  {
    id: "p5",
    taxType: "Sales Tax",
    salon: "Radiant Salon",
    period: "October 2026",
    amount: "€ 1,250.00",
    dueDate: "Oct 12, 2026",
    status: "Pending",
    tributoCode: "F24 - Cod. 3801 (Addizionale Reg.)",
  },
  {
    id: "p6",
    taxType: "Income Tax",
    salon: "Style Studio Milano",
    period: "October 2026",
    amount: "€ 5,400.00",
    dueDate: "Oct 15, 2026",
    status: "Pending",
    tributoCode: "F24 - Cod. 1040 (Ritenute Autonomi)",
  },
  {
    id: "p7",
    taxType: "VAT",
    salon: "Glamour Beauty Roma",
    period: "September 2026",
    amount: "€ 4,100.00",
    dueDate: "Sep 01, 2026",
    status: "Declined",
    tributoCode: "F24 - Cod. 6033 (IVA Trimestre 3)",
  },
  {
    id: "p8",
    taxType: "Corporate Tax",
    salon: "Chic Hair & Beauty",
    period: "September 2026",
    amount: "€ 7,200.00",
    dueDate: "Sep 05, 2026",
    status: "Declined",
    tributoCode: "F24 - Cod. 3812 (IRAP Saldo)",
  },
];

export type TaxHistoryStatus = "Approved" | "Declined" | "Cancelled";

export interface TaxHistoryItem {
  id: string;
  taxType: string;
  salon: string;
  period: string;
  amount: string;
  paidDate: string;
  status: TaxHistoryStatus;
  tributoCode?: string;
}

export const INITIAL_TAX_HISTORY: TaxHistoryItem[] = [
  {
    id: "h1",
    taxType: "VAT",
    salon: "Glamour Beauty Roma",
    period: "December 2025",
    amount: "€ 4,200.00",
    paidDate: "Dec 01, 2025",
    status: "Approved",
    tributoCode: "F24 - Cod. 6031",
  },
  {
    id: "h2",
    taxType: "Income Tax",
    salon: "Chic Hair & Beauty",
    period: "December 2025",
    amount: "€ 4,200.00",
    paidDate: "Dec 01, 2025",
    status: "Approved",
    tributoCode: "F24 - Cod. 1001",
  },
  {
    id: "h3",
    taxType: "Corporate Tax",
    salon: "Urban Elegance",
    period: "November 2025",
    amount: "€ 8,500.00",
    paidDate: "Nov 05, 2025",
    status: "Declined",
    tributoCode: "F24 - Cod. 2001",
  },
  {
    id: "h4",
    taxType: "VAT",
    salon: "Luxe Lounge Milano",
    period: "November 2025",
    amount: "€ 3,100.00",
    paidDate: "Nov 10, 2025",
    status: "Approved",
    tributoCode: "F24 - Cod. 6001",
  },
  {
    id: "h5",
    taxType: "Sales Tax",
    salon: "Radiant Salon",
    period: "October 2025",
    amount: "€ 1,250.00",
    paidDate: "Oct 12, 2025",
    status: "Cancelled",
    tributoCode: "F24 - Cod. 3801",
  },
  {
    id: "h6",
    taxType: "Income Tax",
    salon: "Style Studio Milano",
    period: "October 2025",
    amount: "€ 5,400.00",
    paidDate: "Oct 15, 2025",
    status: "Approved",
    tributoCode: "F24 - Cod. 1040",
  },
];
