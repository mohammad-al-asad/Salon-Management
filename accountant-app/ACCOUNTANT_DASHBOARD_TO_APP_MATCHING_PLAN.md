# Accountant Dashboard to Mobile App: Screen-by-Screen Match & Comprehensive Implementation Plan

> [!IMPORTANT]
> **Mission Objective**: Align [accountant-app](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app) with [accountant-dashboard](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard) in 100% detail. Every route, screen, modal, subtab, action dropdown, filter, KPI metric, chart, and electronic compliance flow from the web dashboard must have a pixel-perfect, native-tailored mobile counterpart.

---

## 1. Executive Architectural Alignment & Global State

```mermaid
graph TD
    subgraph Global_Context["Global Accountant State (Redux)"]
        GC_Salon["Active Salon Switcher (All Salons / Individual Salon)"]
        GC_Auth["Accountant Authentication & Profile State"]
        GC_Notifs["Global Notifications & Unread Counters"]
        GC_Fiscal["Fiscal Year & Currency State (EUR)"]
    end

    subgraph Navigation_Architecture["Mobile Navigation Layout (Expo Router)"]
        Drawer["Drawer Navigation"]
        Tabs["Native Bottom Tabs (5 Root Modules)"]
        Modals["Modal Stack & Bottom Sheets"]
    end

    Drawer --> Tabs
    Drawer --> D_Salons["Salons & Invitations Screen"]
    Drawer --> D_Notifs["Notifications & Alerts Screen"]
    Drawer --> D_Settings["Settings & Security Screen"]

    Tabs --> T_Dash["1. Dashboard"]
    Tabs --> T_Salaries["2. Salaries & Payroll (4 Subtabs)"]
    Tabs --> T_Taxes["3. Taxes & Compliance (4 Subtabs)"]
    Tabs --> T_Docs["4. Documents (5 Subtabs)"]
    Tabs --> T_Finances["5. Finances & Budgeting (5 Subtabs)"]

    Global_Context -.-> Tabs
    Global_Context -.-> Drawer
```

### Foundational Gap Analysis: Global State & Navigation

| Architectural Component | Web Dashboard (`accountant-dashboard`) | Mobile App Current (`accountant-app`) | Required Change & Implementation Plan |
| :--- | :--- | :--- | :--- |
| **Global Salon Switcher** | `SalonContext` in [Header.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/layout/Header.tsx): Switcher in top navigation bar (`All Salons`, `Glamour Beauty`, `Style Studio`, `Chic Hair & Beauty`) filters every single view, KPI card, and chart across all routes. | Local state only in `DashboardScreen` and `FinancesScreen`. Switching salon does NOT propagate across tabs or screens. | **Create `salonSlice.ts` in Redux**. Bind the top header salon picker globally so switching active salon filters Dashboard, Salaries, Taxes, Documents, Finances, and Notifications simultaneously. |
| **Top Navigation Bar** | Global sticky header: Hamburger menu, Search bar, Global Salon Picker dropdown, Notifications bell with unread badge, User profile avatar menu. | Inconsistent headers across screens; each tab creates its own header view. | Standardize `CustomHeader.tsx` across all drawer and tab screens featuring Drawer toggle, Global Salon Picker bottom sheet trigger, and Notifications icon with live unread badge. |
| **Drawer Navigation** | [Sidebar.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/layout/Sidebar.tsx) collapsible side navigation with nested accordions for Salaries, Taxes, Documents, Budgeting, Salons, plus direct links to Dashboard, Settings, Logout. | [DrawerLayout.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/app/(drawer)/_layout.tsx) only lists `(tabs)`, `salons`, `notifications`, `profile`. | Add explicit drawer items and sub-links: `Settings & Security`, `Salons & Invitations`, `Notifications`, with accountant credentials, ODCEC badge, and quick logout. |
| **Deep-Linking Sub-routes** | Next.js dynamic routing: `/budgeting/payments/sale/[id]`, `/budgeting/payments/import`, `/budgeting/payments/automations`, `/documents/contracts/new`, `/documents/employee-notices/upload`, etc. | Tab screens render subcomponents conditionally via local `activeTab` state. Child screens and modals lack standalone routes. | Maintain subtab toggles for primary views, but add dedicated Stack routes in `accountant-app/src/app/` for complex multi-step flows (`/finances/sale/[id]`, `/finances/import-payments`, `/finances/automations`, `/finances/view-receipt`, `/documents/new-contract`, `/documents/upload-notice`). |

---

## 2. Module 1: Main Dashboard

### Dashboard Comparison Matrix

| Feature / Element | Web Dashboard (`/` & [page.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/app/page.tsx)) | Mobile App (`(tabs)/(dashboard)` & [DashboardScreen](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/app/(drawer)/(tabs)/(dashboard)/index.tsx)) | Action Required to Match Dashboard |
| :--- | :--- | :--- | :--- |
| **Page Header & Greeting** | [PageHeader.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/customComponent/PageHeader.tsx): Title "Dashboard" + subtitle "Overview of your financial approvals, budgets, and compliance warnings." | Welcome banner with title & subtitle implemented. | Match typography, spacing, and styling to web. |
| **KPI Metric Cards** | 4 primary cards ([KPICards.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/dashboard/kpiCards/KPICards.tsx)):<br>1. Total Payroll Volume (`€42,850.00`, +8.4%)<br>2. Pending Tax Filings (`€14,200.00`, 3 pending)<br>3. Operating Expenses (`€18,650.00`, 72% budget used)<br>4. Active Salons (`4 Salons`, 100% compliant) | [DashboardKPICards.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/dashboard/DashboardKPICards.tsx): 4 cards present. | **Add interactivity**: Tapping a KPI card must navigate directly to its corresponding tab (Payroll -> Salaries tab; Taxes -> Taxes tab; Expenses -> Finances tab; Salons -> Salons screen). |
| **Salon Overview Card** | [SalonOverview.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/dashboard/salonOverview/SalonOverview.tsx): Salon comparison list showing name, staff count, monthly budget, health status pill (`Optimal`, `Warning`, `Exceeded`), and view details button. | [DashboardSalonOverview.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/dashboard/DashboardSalonOverview.tsx): Basic card list. | Add quick action bottom sheet to view salon details directly when tapping a salon item. Sync with `selectedSalon` context. |
| **Recent Activity Feed** | [RecentActivity.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/dashboard/recentActivity/RecentActivity.tsx): Multi-category activity list with category filter pills (`All`, `Salaries`, `Taxes`, `Documents`, `Payments`), timestamp, salon badge, and direct click-to-review action. | [DashboardRecentActivity.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/dashboard/DashboardRecentActivity.tsx): Flat list with basic icons. | **Add filter chips** (`All`, `Salaries`, `Taxes`, `Finances`) and make each item actionable (tapping a salary activity navigates to the salary item approval). |
| **Comparative Charts** | [Charts.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/dashboard/charts/Charts.tsx):<br>1. `ExpenseBudgetChart`: Monthly Budget vs Actual Expenses multi-bar/line chart with monthly tooltip.<br>2. `PayrollChart`: Departmental / Role payroll distribution. | [DashboardCharts.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/dashboard/DashboardCharts.tsx): Expense vs Budget bar representation. | Add Payroll distribution chart toggle (Bar / Distribution view) and year selector (`2026`, `2025`). |
| **Quick Action Floating Bar** | Quick buttons on web header / layout: "Upload Document", "Log Expense", "Approve Payroll". | Not present on mobile home. | Add a floating quick-action trigger or bottom sheet on the dashboard home for fast accountant tasks. |

---

## 3. Module 2: Salaries & Payroll (`/salaries`)

Web Dashboard divides Salaries into 4 clear pages under `app/salaries/`:
1. `overview/page.tsx`
2. `upload/page.tsx`
3. `pending/page.tsx`
4. `history/page.tsx`

```mermaid
graph LR
    subgraph Salaries_Module["Salaries & Payroll Module"]
        S1["1. Overview Tab"] --> S1_KPI["4 KPI Cards & Annual Trend"]
        S1 --> S1_Dist["Salary Distribution & Department Breakdown"]
        S1 --> S1_Decl["Recently Declined List"]

        S2["2. New Upload Tab"] --> S2_Wiz["3-Step Extraction Wizard"]
        S2_Wiz --> S2_S1["Step 1: Document/ZIP Upload"]
        S2_S1 --> S2_S2["Step 2: AI Cedolini Extraction Review & Inline Edit"]
        S2_S2 --> S2_S3["Step 3: Verification & Batch Submit"]

        S3["3. Pending & Declined Tab"] --> S3_List["Pending Packets List & Search"]
        S3_List --> S3_Approve["Individual / Bulk Approve"]
        S3_List --> S3_Decline["Decline with Reason Modal"]
        S3_List --> S3_Detail["Salary Packet Breakdown Modal"]

        S4["4. History Tab"] --> S4_Filter["Fiscal Year & Month Selector"]
        S4 --> S4_Table["Payroll Ledger Table"]
        S4 --> S4_Payslip["Individual Payslip Modal & PDF Export"]
    end
```

### Detailed Feature-by-Feature Gap & Implementation Plan

#### A. Salaries Overview (`/salaries/overview`)
- **Web Components**: [salariesKPICards](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salaries/overview/salariesKPICards), [SalariesCharts](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salaries/overview/SalariesCharts), [recentlyDeclinedSalaries](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salaries/overview/recentlyDeclinedSalaries).
- **Mobile Equivalent**: [SalariesOverviewTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/salaries/SalariesOverviewTab.tsx).
- **What's Missing / Needs Changing**:
  - **KPI Cards**: Ensure all 4 KPI cards (Total Payroll, Paid to date, Pending Packets, Total Staff) match web data format and include comparative percentage badges.
  - **Monthly Expenditure Chart**: Add interactive tooltip showing exact euro values when tapping each month bar.
  - **Recently Declined Section**: Needs action button to re-open or resolve declined salary packets directly from the overview.

#### B. New Upload (`/salaries/upload`)
- **Web Components**: 19 files in [newUpload](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salaries/newUpload): `SalaryUploadFlow`, `SalaryUploadStep1`, `SalaryUploadStep2`, `SalaryUploadStep3`, `SalaryGrid`, `SalaryList`, `ViewModeToggle`, `ExtractStatusBanner`, `ExtractingOverlay`, `useReextract`, `SalonSelector`, `SalonSelectionWarning`.
- **Mobile Equivalent**: [NewSalaryUploadTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/salaries/NewSalaryUploadTab.tsx).
- **What's Missing / Needs Changing**:
  - **Salon Selector Warning**: Web displays `SalonSelectionWarning` when switching salons mid-upload. Add alert/modal on mobile.
  - **Grid vs List Toggle in Step 2**: Mobile currently only shows a list. Add toggle to switch between card view and compact spreadsheet list.
  - **Re-extract Trigger**: In Step 2, web has `useReextract` button ("Re-extract Cedolini with AI OCR"). Implement this action with progress indicator.
  - **Step 3 Summary Confirmation**: Web has `ApprovedPacketsTable` and `SalarySummaryCard` with breakdown of Gross, Net, INPS, INAIL, and TFR. Mobile needs the full financial breakdown before final submission.

#### C. Pending & Declined (`/salaries/pending`)
- **Web Components**: [PendingSalariesTable.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salaries/pending/PendingSalariesTable.tsx), [PendingDeclinedTable.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salaries/pending/PendingDeclinedTable.tsx), [PendingSalariesActionDropdown.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salaries/pending/PendingSalariesActionDropdown.tsx), [SalaryDetailsModal.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salaries/pending/SalaryDetailsModal.tsx), [DeleteConfirmationModal.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salaries/pending/DeleteConfirmationModal.tsx).
- **Mobile Equivalent**: [SalariesPendingTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/salaries/SalariesPendingTab.tsx).
- **What's Missing / Needs Changing**:
  - **Salary Details Modal**: Mobile has approve/decline modals, but lacks the comprehensive `SalaryDetailsModal` showing breakdown of employee contract type, gross pay, deductions, tax withholding, and bonus items.
  - **Delete / Discard Batch Action**: Add `DeleteConfirmationModal` for removing corrupted or invalid payroll records.
  - **Bulk Selection Checkboxes**: Allow selecting multiple specific rows to approve in bulk, not just "all or nothing".

#### D. Salaries History (`/salaries/history`)
- **Web Components**: [SalaryHistoryList.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salaries/history/SalaryHistoryList.tsx), [SalaryHistoryTable.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salaries/history/SalaryHistoryTable.tsx).
- **Mobile Equivalent**: [SalariesHistoryTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/salaries/SalariesHistoryTab.tsx).
- **What's Missing / Needs Changing**:
  - **Payslip Viewer Modal**: Tapping any historical record must open an interactive payslip preview card with download/share PDF options.
  - **Batch Export**: Add "Download Fiscal Archive" button for exporting zip/pdf of historical payroll runs for tax authorities.

---

## 4. Module 3: Taxes & Compliance (`/taxes`)

Web Dashboard divides Taxes into 4 pages under `app/taxes/`:
1. `overview/page.tsx`
2. `new-upload/page.tsx`
3. `pending/page.tsx`
4. `history/page.tsx`

```mermaid
graph LR
    subgraph Taxes_Module["Taxes & Compliance Module"]
        T1["1. Overview Tab"] --> T1_KPI["VAT, CIT, PIT, WHT Liability Cards"]
        T1 --> T1_Calendar["Tax Filing Deadline Countdown"]
        T1 --> T1_Charts["Quarterly Tax Comparison Chart"]

        T2["2. New Upload Tab"] --> T2_Form["Tax Filing Entry Form"]
        T2_Form --> T2_Attach["F24 / Declaration Receipt Upload"]
        T2_Form --> T2_Calc["Taxable Base & Net Due Computation"]

        T3["3. Pending Tab"] --> T3_Review["Pending Declarations List"]
        T3_Review --> T3_Approve["Mark as Filed & Paid Modal"]
        T3_Review --> T3_Decline["Reject with Feedback Modal"]

        T4["4. History Tab"] --> T4_Archive["Fiscal Year Tax Ledger"]
        T4_Archive --> T4_Export["Download Official Tax Pack (ZIP/PDF)"]
    end
```

### Detailed Feature-by-Feature Gap & Implementation Plan

#### A. Taxes Overview (`/taxes/overview`)
- **Web Components**: `TaxesKPICards`, `TaxesCharts` ([accountant-dashboard/components/taxes/overview](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/taxes/overview)).
- **Mobile Equivalent**: [TaxesOverviewTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/taxes/TaxesOverviewTab.tsx).
- **What's Missing / Needs Changing**:
  - **Tax Deadline Calendar**: Web features upcoming filing deadlines with urgency badges (`Due in 3 days`, `Overdue`, `Upcoming`). Mobile needs the dedicated upcoming deadlines card.
  - **Quarterly VAT vs Corporate Tax Comparison Chart**: Mobile needs the dual-bar comparison chart with quarterly toggle (`Q1`, `Q2`, `Q3`, `Q4`).

#### B. New Tax Upload (`/taxes/new-upload`)
- **Web Components**: [NewTaxUpload.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/taxes/new-upload/NewTaxUpload.tsx).
- **Mobile Equivalent**: [NewTaxUploadTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/taxes/NewTaxUploadTab.tsx).
- **What's Missing / Needs Changing**:
  - **Tax Categories**: Match all web tax categories: `VAT (IVA)`, `Corporate Tax (IRES)`, `Regional Production Tax (IRAP)`, `Personal Income Withholding (IRPEF)`, `F24 Unified Payment`.
  - **Computation Preview**: Auto-calculate tax liability based on entered taxable income and selected tax rate percentage before submission.
  - **Success Modal**: Add standard `SuccessModal` upon filing upload matching web behavior.

#### C. Pending & Declined Taxes (`/taxes/pending`)
- **Web Components**: [PendingDeclinedTaxes.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/taxes/pending/PendingDeclinedTaxes.tsx).
- **Mobile Equivalent**: [TaxesPendingTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/taxes/TaxesPendingTab.tsx).
- **What's Missing / Needs Changing**:
  - **Mark as Paid & Filed Flow**: Web allows accountant to input the F24 payment protocol number and upload the bank payment receipt. Mobile currently just toggles status without collecting payment reference.
  - **Pagination & Items Per Page**: Implement mobile-optimized pagination / infinite scroll for large tax backlogs.

#### D. Taxes History (`/taxes/history`)
- **Web Components**: [TaxHistory.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/taxes/history/TaxHistory.tsx).
- **Mobile Equivalent**: [TaxesHistoryTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/taxes/TaxesHistoryTab.tsx).
- **What's Missing / Needs Changing**:
  - **Tax Return Detail Modal**: Add comprehensive popup showing filed tax details, protocol number, submission timestamp, and attached F24 receipt preview.
  - **Annual Tax Report Export**: Add export button to generate consolidated tax report for salon owners.

---

## 5. Module 4: Documents & Contracts (`/documents`)

Web Dashboard divides Documents into 5 pages under `app/documents/`:
1. `overview/page.tsx`
2. `contracts/page.tsx` & `contracts/new/page.tsx`
3. `employee-notices/page.tsx` & `employee-notices/upload/page.tsx`
4. `owner-documents/page.tsx`
5. `new-upload/page.tsx` (Complete cloud folder drive system)

```mermaid
graph TD
    subgraph Documents_Module["Documents & Compliance Module"]
        D1["1. Overview Tab"] --> D1_Storage["Storage Meter & Expiry Alerts"]
        D1 --> D1_Recent["Recent Uploads Feed"]

        D2["2. Contracts Tab"] --> D2_List["Contracts Registry (Vendor, Staff, Lease)"]
        D2 --> D2_New["New Contract Form (/documents/contracts/new)"]
        D2 --> D2_Actions["Modify, Renew, Terminate, PDF Download"]

        D3["3. Employee Notices Tab"] --> D3_Board["Notice Board & Delivery Tracking"]
        D3 --> D3_Upload["Issue Formal Notice Form (/employee-notices/upload)"]
        D3 --> D3_Detail["Notice Acknowledgment Audit Modal"]

        D4["4. Owner Documents Tab"] --> D4_Legal["Licenses, Lease Agreements, PEC Registrations"]
        D4 --> D4_Verify["Accountant Verification Badge & Expiry Watchdog"]

        D5["5. Folder-Wise Drive (/new-upload)"] --> D5_Drive["Hierarchical Folder Tree (Employees, Tax, Legal)"]
        D5_Drive --> D5_Modals["Create, Rename, Move, Permissions, Upload Modals"]
    end
```

### Detailed Feature-by-Feature Gap & Implementation Plan

#### A. Documents Overview (`/documents/overview`)
- **Web Components**: [overview](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/documents/overview).
- **Mobile Equivalent**: [DocumentsOverviewTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/documents/DocumentsOverviewTab.tsx).
- **What's Missing / Needs Changing**:
  - **Storage Quota Meter**: Display storage consumption (e.g. `14.2 GB of 50 GB used`) with progress bar matching web.
  - **Expiring Documents Alert**: Dedicated card highlighting documents expiring in less than 30 days with direct renew action.

#### B. Contracts (`/documents/contracts` & `contracts/new`)
- **Web Components**: `ContractsTable`, `ContractsFilters`, `NewContract.tsx` ([accountant-dashboard/components/documents/contracts/NewContract.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/documents/contracts/NewContract.tsx)).
- **Mobile Equivalent**: [ContractsTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/documents/ContractsTab.tsx).
- **What's Missing / Needs Changing**:
  - **Full New Contract Screen / Flow**: Web has a dedicated page `documents/contracts/new` with:
    - Contract Type (`Permanent`, `Temporary`, `Freelance`, `Internship`)
    - Tax ID Code (Codice Fiscale)
    - IBAN account number
    - Start Date & End Date (with Auto-renew toggle)
    - Role & Remuneration Type
    - Salon assignment
    - PDF Contract Upload & Success Modal
    - *Action*: Ensure mobile's New Contract bottom sheet contains every single one of these fields.
  - **Contract Viewer / Preview Modal**: Allow previewing the signed contract PDF within the app.

#### C. Employee Notices (`/documents/employee-notices` & `employee-notices/upload`)
- **Web Components**: [EmployeeNotices.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/documents/employee-notices/EmployeeNotices.tsx), [UploadNotice.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/documents/employee-notices/UploadNotice.tsx), [NoticeDetailsModal.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/documents/employee-notices/NoticeDetailsModal.tsx), [SendNoticeModal.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/documents/employee-notices/SendNoticeModal.tsx).
- **Mobile Equivalent**: [EmployeeNoticesTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/documents/EmployeeNoticesTab.tsx).
- **What's Missing / Needs Changing**:
  - **Acknowledgment Tracking**: Web tracks whether employee has acknowledged the disciplinary/informational notice. Mobile needs read-receipt status indicators.
  - **Target Recipient Selector**: Allow broadcasting notice to: `All Staff`, `Stylists Only`, `Front Desk`, or `Individual Employee`.

#### D. Owner Documents (`/documents/owner-documents`)
- **Web Components**: `OwnerDocumentsTable`, `OwnerDocumentsFilters`.
- **Mobile Equivalent**: [OwnerDocumentsTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/documents/OwnerDocumentsTab.tsx).
- **What's Missing / Needs Changing**:
  - **Compliance Verification Action**: Accountant must be able to mark an owner document as `Verified`, `Action Required`, or `Rejected`.
  - **Document Expiry Date Watchdog**: Badge displaying days until license/insurance expiration.

#### E. Folder-Wise Upload & File Manager (`/documents/new-upload`)
- **Web Components**: 19 files in [new-upload](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/documents/new-upload).
- **Mobile Equivalent**: [FolderWiseUpload.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/documents/FolderWiseUpload.tsx).
- **What's Missing / Needs Changing**:
  - Mobile has implemented good initial structure, but needs:
    - **Manage Permissions Modal**: Configure roles (`View Only`, `Edit Content`, `Add Folder`, `Add Files`) for salon staff members.
    - **Move File / Folder Modal**: Interactive directory picker to move files between folders.
    - **Multi-file Selection Bar**: Floating action bar when multiple files are checked (Download all, Move all, Delete all).

---

## 6. Module 5: Budgeting & Finances (`/budgeting` vs `(tabs)/finances`)

> [!WARNING]
> This is the largest and most feature-dense module in the web dashboard, containing multiple dedicated sub-routes, 7 specialized charts, electronic invoicing, import engines, automation rules, and refund pipelines.

```mermaid
graph TD
    subgraph Finances_Module["Finances & Budgeting Module (Web: /budgeting)"]
        F1["1. Overview Tab (/overview)"] --> F1_KPI["4 KPI Cards & Budget Exceeded Alert Banner"]
        F1 --> F1_Charts["7 Visual Charts (Spending, Suppliers, Categories, Methods)"]
        F1 --> F1_Pay["Upcoming Payables & Latest Transactions"]
        F1 --> F1_Export["Export Overview (PDF / CSV)"]

        F2["2. Expense Management (/expense)"] --> F2_Grid["Grid vs List Toggle & Multi-filters"]
        F2 --> F2_Add["Add Expense Modal (Supplier, Category, Tax Deductible, Receipt)"]
        F2 --> F2_View["View Expense Modal & Attachment Viewer Screen"]
        F2 --> F2_Warn["Budget Exceeded Warning Threshold Modal"]

        F3["3. Income & Revenue (/income)"] --> F3_KPI["Revenue KPI Cards with Detail Modals"]
        F3_KPI --> F3_RevModal["Revenue Detail Modal"]
        F3_KPI --> F3_AvgModal["Average Receipt Analysis Modal"]
        F3 --> F3_Charts["4 Revenue Breakdown Charts"]
        F3 --> F3_Table["Cashier Daily Closures Table & Closure Detail Modal"]

        F4["4. Payments (/payments)"] --> F4_Overview["3 Metric Cards & Filter Bar"]
        F4 --> F4_Table["Payments Table with Pagination"]
        F4_Table --> F4_SaleDetail["View Sale Screen (/payments/sale/[id])"]
        F4_Table --> F4_Refund["Refund Modal"]
        F4_Table --> F4_Print["Print Receipt Modal"]
        F4 --> F4_Import["Import Payments Flow (/payments/import)"]
        F4 --> F4_Auto["Payment Automations (/payments/automations)"]

        F5["5. Receipts & Electronic Invoices (/receipts)"] --> F5_Grid["Receipts Grid & Client Breakdown"]
        F5 --> F5_View["Electronic Invoice Detail View (/receipts/view)"]
        F5_View --> F5_SDI["SDI Code, VAT Breakdown, Legal Notes, PDF Print"]
    end
```

### Detailed Screen-by-Screen Gap & Implementation Plan

#### A. Budgeting Overview (`/budgeting/overview`)
- **Web Components**: [BudgetingOverview.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/overview/BudgetingOverview.tsx), `BudgetingKPICards`, `UpcomingPayments`, `LatestTransactions`, and 7 dedicated chart components.
- **Mobile Equivalent**: [FinancesOverviewTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/finances/FinancesOverviewTab.tsx).
- **What's Missing in Mobile**:
  1. **Budget Exceeded Alert Banner**: Web displays a dismissible warning banner when a salon approaches or exceeds 70%/85%/92% of budget allocation. Mobile must add this dynamic alert.
  2. **Export Report Dropdown**: Export overview report as PDF or CSV.
  3. **Missing Charts (5 of 7 missing on mobile)**:
     - `TotalMonthlyExpensesChart` (Monthly expenditure trend bar chart)
     - `ExpensesSupplierChart` (Top vendors / suppliers bar breakdown)
     - `ExpensesMacroCategoriesChart` (Macro categories doughnut chart)
     - `ExpensesCategoriesChart` (Operational categories horizontal bar chart)
     - `PaymentMethodsChart` (Distribution across Cash, Terminal, Online, Gift card)
  4. **Upcoming Payments Component**: Section listing upcoming payables with supplier name, due date, amount, and "Pay Now" trigger.

#### B. Expense Management (`/budgeting/expense`)
- **Web Components**: [ExpenseManagement.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/expense/ExpenseManagement.tsx), [AddExpenseModal.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/expense/AddExpenseModal.tsx), [ViewExpenseModal.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/expense/ViewExpenseModal.tsx), [AttachmentModal.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/expense/AttachmentModal.tsx), [BudgetExceededModal.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/expense/BudgetExceededModal.tsx), [ExpenseAttachmentView.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/expense/ExpenseAttachmentView.tsx), [ExpenseFilters.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/expense/ExpenseFilters.tsx), [ExpenseGrid.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/expense/ExpenseGrid.tsx), [ExpenseList.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/expense/ExpenseList.tsx).
- **Mobile Equivalent**: [FinancesExpenseTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/finances/FinancesExpenseTab.tsx).
- **What's Missing in Mobile**:
  1. **View Mode Switcher**: Toggle between Card Grid view and Compact List view.
  2. **Multi-dimensional Filters**: Filter by Date (Month/Year), Macro-category (`Products`, `HR`, `Taxes`, `Services`, `Consumables`, `Utilities`, `Internet`), Category, Supplier, and Payment Method.
  3. **Add Expense Modal Completeness**: Must include Tax Deductibility checkbox, Invoice number, Supplier selection dropdown, and Receipt attachment upload.
  4. **Budget Exceeded Warning Modal**: If entered expense causes category budget to exceed threshold, prompt accountant with warning modal requiring explicit confirmation.
  5. **View Expense Modal**: Detailed card showing expense metadata, created by, timestamp, approval status, and audit trail.
  6. **Expense Attachment Viewer (`ExpenseAttachmentView`)**: Dedicated full-screen modal allowing zoomable receipt/invoice preview and PDF download.

#### C. Income & Revenue (`/budgeting/income`)
- **Web Components**: [IncomeManagement.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/income/IncomeManagement.tsx), [IncomeKPICards.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/income/IncomeKPICards.tsx), [IncomeModals.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/income/IncomeModals.tsx) (`RevenueDetailModal`, `AverageReceiptAnalysisModal`, `CashierClosureModal`), [IncomeCharts.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/income/IncomeCharts.tsx), [IncomeTable.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/income/IncomeTable.tsx), [IncomeFilters.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/income/IncomeFilters.tsx).
- **Mobile Equivalent**: [FinancesIncomeTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/finances/FinancesIncomeTab.tsx).
- **What's Missing in Mobile**:
  1. **Interactive KPI Modals**:
     - Tapping "Total Revenue" KPI opens `RevenueDetailModal` (breakdown by services vs products, VAT collected, net margin).
     - Tapping "Average Receipt" KPI opens `AverageReceiptAnalysisModal` (historical average basket size, peak spending hours).
  2. **4 Revenue Charts**:
     - `Last7DaysTrendsChart`: Daily revenue trajectory.
     - `EmployeePerformanceChart`: Revenue generated per stylist/team member.
     - `MostRequestedServicesChart`: Top services by revenue share (e.g. Balayage, Styling, Cut).
     - `RevenueDistributionChart`: Payment breakdown pie chart.
  3. **Cashier Daily Closures Table & Modal**: Table of end-of-day register closures (`Chiusura di Cassa`) with POS settlement matching, cash discrepancies, and `CashierClosureModal` for detailed audit.

#### D. Payments Overview & Sub-flows (`/budgeting/payments`)
- **Web Components**: [PaymentsOverview.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/payments/PaymentsOverview.tsx), [PaymentsHeader.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/payments/PaymentsHeader.tsx), [PaymentsFilterBar.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/payments/PaymentsFilterBar.tsx), [PaymentsTable.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/payments/PaymentsTable.tsx), [RefundModal.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/payments/RefundModal.tsx).
- **Sub-pages on Web**:
  - `/budgeting/payments/import`: [ImportPayments.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/payments/ImportPayments.tsx), `ImportBanner`, `ImportTemplatesAndFile`, `ImportedListTable`.
  - `/budgeting/payments/automations`: [AutomationsPage.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/payments/AutomationsPage.tsx).
  - `/budgeting/payments/sale/[id]`: [ViewSalePage.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/payments/ViewSalePage.tsx), `SaleBasicDetails`, `SaleActivityTimeline`, `SaleDetails`, `SaleRefundDetails`, `SalePrintReceiptModal`.
- **Mobile Equivalent**: [FinancesPaymentsTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/finances/FinancesPaymentsTab.tsx).
- **What's Completely Missing in Mobile**:
  1. **Sub-Flow 1: Import Payments Flow**:
     - Mobile has no import screen.
     - Add `app/(drawer)/(tabs)/finances/import-payments.tsx` with CSV/XLSX document picker, template download preview, imported record verification table, inline edit, and bulk save.
  2. **Sub-Flow 2: Payment Automations Flow**:
     - Mobile has no automations screen.
     - Add `app/(drawer)/(tabs)/finances/automations.tsx` with tabs (`Cash Payment`, `Card Payments`, `Online Payments`), toggles for WhatsApp receipt, Email receipt, SMS notification, and "Personalize Message Template" modal.
  3. **Sub-Flow 3: View Sale Detail Screen (`/sale/[id]`)**:
     - Mobile only has a basic row.
     - Add `app/(drawer)/(tabs)/finances/sale/[id].tsx` containing:
       - `SaleBasicDetails`: Client info, staff member, salon, transaction ID, payment status badge.
       - `SaleActivityTimeline`: Step-by-step audit trail (Appointment scheduled -> Service delivered -> Payment processed -> Receipt issued).
       - `SaleDetails`: Itemized service and product lines with tax, discounts, tip, subtotal, and total.
       - `SaleRefundDetails`: Refund history, partial refund calculations.
       - `SalePrintReceiptModal`: Modal to print receipt or send digital copy.
  4. **Refund Action Modal**: Quick refund modal triggerable directly from the payments list.

#### E. Receipts & Electronic Invoicing (`/budgeting/receipts` & `receipts/view`)
- **Web Components**: [ReceiptDetailView.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/receipts/ReceiptDetailView.tsx), [ElectronicInvoiceCard.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/budgeting/receipts/ElectronicInvoiceCard.tsx), `ProviderCard`, `ClientCard`, `ServiceDescriptionCard`, `VATSummaryCard`, `DocumentTotalsCard`, `PaymentMethodsCard`, `LegalNotesCard`, `ReceiptFooter`.
- **Mobile Equivalent**: [FinancesReceiptsTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/finances/FinancesReceiptsTab.tsx).
- **What's Missing in Mobile**:
  - Mobile only has a basic flat list of receipts.
  - Add `app/(drawer)/(tabs)/finances/view-receipt.tsx` (or full-screen modal) rendering the complete Italian Electronic Invoice (Fattura Elettronica / Corrispettivo Telematico) specification:
    - Electronic invoice number, transmission date, SDI transmission code
    - Salon tax credentials (Partita IVA, Codice Fiscale, PEC)
    - Client fiscal information
    - Itemized services table with split VAT rates (10%, 22%)
    - Legal fiscal notes and exemption disclaimers
    - Actions: Print, Download PDF, Share via PEC/Email

---

## 7. Module 6: Salons & Invitations (`/salons`)

Web Dashboard manages Salons across 3 routes under `app/salons/`:
1. `my-salons/page.tsx`
2. `pending-invitations/page.tsx`
3. `request-access/page.tsx`
With sub-tabs for `Invitations Sent`, `Revenue Share`, `Payouts`, and `Salon Settings`.

```mermaid
graph TD
    subgraph Salons_Module["Salons & Invitations Module"]
        S_My["1. My Salons Tab"] --> S_Grid["Managed Salons Grid & Search"]
        S_Grid --> S_ViewModal["View Salon Details Sheet"]
        S_Grid --> S_SettingsModal["Salon Settings Sheet"]

        S_Inv["2. Invitations Tab"] --> S_Recv["Invitations Received (Accept / Reject)"]
        S_Inv --> S_Sent["Invitations Sent (Plan, Rev Share %, Resend)"]
        S_Inv --> S_NewInv["Invite Salon Bottom Sheet (Email, Plan, Share %)"]

        S_Req["3. Request Access Tab"] --> S_SearchCode["Search by Salon Code / ID"]
        S_Req --> S_Perms["Select Permissions & Send Access Request"]

        S_Rev["4. Revenue Share Tab"] --> S_RevCards["Total Revenue, My Commission, Avg Share"]
        S_Rev --> S_RevTable["Salon Commission Breakdown Ledger"]

        S_Pay["5. Payouts Tab"] --> S_Balance["Available Balance & Pending Payouts"]
        S_Pay --> S_PayHistory["Disbursement History Ledger"]
        S_Pay --> S_ReqSheet["Request Payout Bottom Sheet (Bank Account, Amount)"]
    end
```

### Gap Analysis & Changes Needed

| Sub-feature | Web Dashboard | Mobile App Current | Changes Needed |
| :--- | :--- | :--- | :--- |
| **My Salons View** | [MySalonsTab.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salons/MySalonsTab.tsx) with grid cards, revenue, staff count, status pills, and dropdown actions (`View Details`, `Settings`, `Revenue Share`, `Request Payout`). | [MySalonsList.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/salons/MySalonsList.tsx). | Add direct quick-action buttons on each card to trigger Payout and Revenue share views for that specific salon. |
| **View Salon Detail** | Comprehensive drawer with salon tax ID, address, contact person, connected bank account, assigned staff, and contract expiration. | [ViewSalonBottomSheet.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/salons/ViewSalonBottomSheet.tsx). | Ensure all fields (VAT number, SDI code, PEC email, bank IBAN) are displayed and editable. |
| **Request Access Form** | [RequestAccess.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salons/RequestAccess.tsx): Live salon lookup by code/ID, permission toggles (Accounting, Payroll, Taxes, Invoices), and confirmation alert. | [RequestAccessView.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/salons/RequestAccessView.tsx). | Add interactive validation: querying mock salon code displays preview of the target salon before accountant submits access request. |
| **Revenue Share Breakdown** | [RevenueShareCards.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salons/RevenueShareCards.tsx) and [BreakdownTable.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salons/BreakdownTable.tsx). | [RevenueShareView.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/salons/RevenueShareView.tsx). | Match the exact breakdown columns (Monthly Gross, Accountant Commission %, Net Earned, Status). |
| **Payouts & Bank Settings** | [PayoutsSummaryCard.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salons/PayoutsSummaryCard.tsx), [PayoutsTable.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salons/PayoutsTable.tsx), [TransactionHistoryTable.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/salons/TransactionHistoryTable.tsx). | [PayoutsView.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/salons/PayoutsView.tsx), [RequestPayoutBottomSheet.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/components/salons/RequestPayoutBottomSheet.tsx). | Wire real balance deduction when requesting payout, and add download payout receipt action. |

---

## 8. Module 7: Notifications (`/notifications`)

### Gap Analysis & Implementation Plan

| Web Feature ([NotificationsPage.tsx](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/app/notifications/page.tsx)) | Mobile App Current ([NotificationsScreen](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/app/(drawer)/notifications/index.tsx)) | Action Required |
| :--- | :--- | :--- |
| **Salon-Specific Filtering** | Web filters notifications by `selectedSalon` from global context (`All Salons` or specific salon). | Mobile notifications ignore active salon selection. | Connect notifications list to global `selectedSalon` Redux state so changing salon filters notifications. |
| **Module Category Tabs** | Web has category pills: `All`, `Salaries`, `Taxes`, `Documents`, `Budgeting`, `Salons`. | Mobile only has `All`, `Unread`, `Read`. | Add the module category pills so accountants can triage notifications by functional domain. |
| **Interactive Deep Navigation** | Clicking a notification row navigates directly to the referenced entity (e.g. salary pending item, tax declaration, or document). | Notifications in mobile only toggle read status without navigating. | Implement deep-link handlers: tapping a Salary alert switches to Salaries Pending tab; tapping a Tax alert switches to Taxes Pending tab; tapping an Expense alert switches to Finances Expense tab. |
| **Badge Counter Sync** | Unread counter in top layout header updates dynamically. | Unread dot is static in mobile top header. | Bind the unread notification count badge in `CustomHeader` to the active notification store. |

---

## 9. Module 8: Settings, Security & Profile (`/settings`)

Web Dashboard has a rich Settings suite with two major tabs: **Profile** and **Security**, plus active session management:
1. `components/settings/ProfileTab.tsx` ([EditProfile](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/settings/EditProfile.tsx), [ProfileDetails](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/settings/ProfileDetails.tsx))
2. `components/settings/SecurityTab.tsx` ([SecuritySettingsList](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/settings/SecuritySettingsList.tsx), [SecurityDevicesList](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/settings/SecurityDevicesList.tsx), [ChangePassword](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/settings/ChangePassword.tsx), [EditRecoveryPhone](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/settings/EditRecoveryPhone.tsx), [SetupRecoveryEmail](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/settings/SetupRecoveryEmail.tsx), [SocialConnectModal](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/settings/SocialConnectModal.tsx), [SignOutDeviceModal](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/settings/SignOutDeviceModal.tsx), [SignOutAllDevicesModal](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-dashboard/components/settings/SignOutAllDevicesModal.tsx))

### Gap Analysis & Implementation Plan

```mermaid
graph TD
    subgraph Settings_Architecture["Mobile Profile & Settings Reorganization"]
        P_Screen["Profile & Settings Screen"]
        P_Screen --> Tab1["Tab 1: Professional Profile"]
        Tab1 --> T1_Info["Personal & Professional Credentials (PEC, ODCEC, VAT)"]
        Tab1 --> T1_Edit["Edit Profile Bottom Sheet"]

        P_Screen --> Tab2["Tab 2: Security & Credentials"]
        Tab2 --> T2_Pass["Change Password Modal"]
        Tab2 --> T2_2FA["Two-Factor Authentication (SMS / Authenticator)"]
        Tab2 --> T2_Rec["Recovery Email & Recovery Phone Modals"]
        Tab2 --> T2_Social["Connected Accounts (Google, Apple, Microsoft)"]
        Tab2 --> T2_Devices["Active Device Sessions List & Remote Sign-Out"]

        P_Screen --> Tab3["Tab 3: Payout & Bank Config"]
        Tab3 --> T3_Bank["Accountant IBAN, BIC/SWIFT, Bank Name"]

        P_Screen --> Tab4["Tab 4: Notification Preferences"]
        Tab4 --> T4_Toggles["Push, Email & SMS switches for Payroll, Taxes, Expenses"]
    end
```

- **What Needs to be Added in Mobile**:
  1. **Segmented Tabs in Profile Screen**: Split [ProfileScreen](file:///C:/Users/asad/Monorepos/Salon-Management/accountant-app/src/app/(drawer)/profile/index.tsx) into: `Profile`, `Security`, `Bank & Payout`, and `Preferences`.
  2. **Security Tab Features**:
     - `Change Password Modal`: Old password, new password, confirm password with validation rules.
     - `Recovery Contact Modals`: Edit recovery phone and recovery email.
     - `Connected Social Accounts Modal`: Connect/disconnect Google, Apple, Microsoft logins.
     - `Active Devices & Sessions List`: List of active logins (Device name, OS, IP address, Last active) with "Sign out of this device" and "Sign out of all other devices" confirmation modals.
  3. **Accountant Bank Details Section**: Manage IBAN and Swift codes for receiving monthly salon revenue share payouts.

---

## 10. Master Step-by-Step Implementation Roadmap

```mermaid
timeline
    title Step-by-Step Execution Phases
    Phase 1 : Global State & Navigation Sync : Redux salonSlice : Global CustomHeader with Salon Switcher
    Phase 2 : Budgeting & Finances Overhaul : 7 Charts in Overview : Expense Add/View/Attachment Modals : Sale Detail & Electronic Invoice Screens
    Phase 3 : Payments Automations & Import : Payments Import Sub-flow : Payments Automations Sub-flow : Refund & Print Modals
    Phase 4 : Documents & Contracts Deepening : New Contract Form Complete Sync : Employee Notice Tracking : Folder Permissions & File Move
    Phase 5 : Salaries & Taxes Compliance : Salary Extraction Step 3 Breakdown : Tax Payment Protocol & Receipt Upload : Payslip Preview
    Phase 6 : Settings & Security Suite : Security Devices Session List : Change Password & Recovery Modals : Deep Notification Routing
```

### Phase 1: Foundation & Global State Synchronization
1. **Create `salonSlice.ts` in Redux**:
   - Holds `selectedSalon` (default `"All Salons"`) and list of registered salons.
   - Provide actions `setSelectedSalon(string)`.
2. **Standardize Header across all Drawer & Tab screens**:
   - Reusable `CustomHeader` featuring menu toggle, active salon picker badge, and notification bell with live badge.
   - Salon switcher bottom sheet updates global Redux salon state.

### Phase 2: Finances & Budgeting Overhaul (Core Matching)
1. **Implement Missing Charts in `FinancesOverviewTab`**:
   - `TotalMonthlyExpensesChart`, `ExpensesSupplierChart`, `ExpensesMacroCategoriesChart`, `ExpensesCategoriesChart`, `PaymentMethodsChart`.
   - Add Upcoming Payments list with "Pay Now" trigger.
   - Add Budget Exceeded alert banner with dismiss action.
2. **Upgrade `FinancesExpenseTab`**:
   - Add Grid vs List toggle.
   - Add comprehensive multi-filter bar (Date, Macro-category, Supplier, Method).
   - Implement `AddExpenseModal` with Tax Deductible checkbox and invoice file picker.
   - Implement `BudgetExceededModal` trigger.
   - Implement `ViewExpenseModal` and `ExpenseAttachmentView` full-screen image/PDF preview.
3. **Upgrade `FinancesIncomeTab`**:
   - Add `RevenueDetailModal` and `AverageReceiptAnalysisModal` triggered from KPI cards.
   - Implement 4 revenue charts (7-day trend, staff performance, top services, payment distribution).
   - Add Cashier Closures table and `CashierClosureModal`.

### Phase 3: Payments Sub-flows & Electronic Invoicing
1. **Add dedicated screen `/finances/sale/[id]`**:
   - `SaleBasicDetails`, `SaleActivityTimeline`, `SaleDetails`, `SaleRefundDetails`, `SalePrintReceiptModal`.
2. **Add dedicated screen `/finances/import-payments`**:
   - Document picker for CSV/Excel, template download, review table, inline edit, batch commit.
3. **Add dedicated screen `/finances/automations`**:
   - Method tabs (Cash, Card, Online), toggle switches for WhatsApp/Email/SMS, message customization modal.
4. **Add dedicated screen `/finances/view-receipt`**:
   - Electronic Invoice layout (SDI code, provider card, client card, split VAT rates 10%/22%, totals, legal notes, PDF print/share).

### Phase 4: Documents & Contracts Enhancements
1. **Synchronize New Contract Form**:
   - Match all fields from web: Contract Type, Tax ID Code, IBAN, Start/End Date, Role, Remuneration Type, Salon, File Upload, and `SuccessModal`.
2. **Add Employee Notice Tracking**:
   - Read/Unread delivery status and target audience selector (All Staff, Specific Roles).
3. **Upgrade Folder-Wise Drive**:
   - Add `ManagePermissionsModal` and `MoveFolderModal`.

### Phase 5: Salaries & Taxes Compliance Perfection
1. **Refine New Salary Upload Flow**:
   - Add Step 3 financial summary table (Gross, Net, INPS, INAIL, TFR).
   - Add `SalaryDetailsModal` and `DeleteConfirmationModal` to Pending tab.
2. **Enhance Taxes Flow**:
   - Add tax calculation preview to New Tax Upload.
   - Add payment reference protocol input and receipt upload to Pending Taxes "Mark as Paid" action.
   - Add quarterly tax comparison chart to Taxes Overview.

### Phase 6: Settings, Security & Notifications
1. **Upgrade ProfileScreen to multi-tab Settings**:
   - Add `SecurityTab` with active devices list, session revocation modals, change password, recovery contacts, and social account links.
   - Add Payout / Bank details configuration.
2. **Enhance Notifications**:
   - Connect notifications to global `selectedSalon` filter.
   - Add category pills (`Salaries`, `Taxes`, `Documents`, `Finances`).
   - Wire deep-linking navigation on notification item press.

---

## 11. Verification Checklist

- [ ] Every web screen in `accountant-dashboard/app/**` has an accessible counterpart in `accountant-app`.
- [ ] Global Salon Switcher in top navigation filters all tabs and screens simultaneously.
- [ ] All 7 Budgeting Overview charts and upcoming payables exist on mobile.
- [ ] Complete 3-step Salaries extraction wizard and full payroll breakdown match web.
- [ ] New Contract form has all fields (Tax ID, IBAN, Remuneration, Dates, Salon, File).
- [ ] Folder-wise drive supports permissions, renaming, moving, and file uploading.
- [ ] Payments has Sale Details screen, Import Receipts flow, Automations flow, and Electronic Invoice viewer.
- [ ] Profile contains full Security management (Active devices, password change, recovery contacts).
- [ ] Notifications support category filtering, salon filtering, and deep-link routing.
- [ ] All forms include validation, error states, and success confirmations.
