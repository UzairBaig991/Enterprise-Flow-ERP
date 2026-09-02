import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  Bell,
  Boxes,
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  CircleDollarSign,
  ClipboardCheck,
  Clock3,
  CheckCircle2,
  CircleAlert,
  Download,
  FileBarChart,
  FileText,
  Filter,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Package,
  Plus,
  Printer,
  Receipt,
  Search,
  Settings,
  ShoppingCart,
  Sparkles,
  Truck,
  Trash2,
  Users,
  WalletCards,
  X,
} from "lucide-react";
import "./App.css";

type NavItem = { label: string; icon: typeof LayoutDashboard };
type NavGroup = { title: string; items: NavItem[] };
type WorkspaceRecords = Record<string, string[][]>;

const navGroups: NavGroup[] = [
  { title: "Workspace", items: [{ label: "Dashboard", icon: LayoutDashboard }] },
  {
    title: "Business",
    items: [
      { label: "Customers", icon: Users },
      { label: "Suppliers", icon: BriefcaseBusiness },
      { label: "Sales", icon: ShoppingCart },
      { label: "Bills / Invoices", icon: Receipt },
      { label: "Purchases", icon: FileText },
    ],
  },
  {
    title: "Inventory",
    items: [
      { label: "Products", icon: Package },
      { label: "Warehouses", icon: Building2 },
      { label: "Stock transfers", icon: Truck },
      { label: "Stock adjustments", icon: ClipboardCheck },
      { label: "Inventory reports", icon: FileBarChart },
    ],
  },
  {
    title: "Finance",
    items: [
      { label: "Accounts", icon: CircleDollarSign },
      { label: "Payments", icon: WalletCards },
      { label: "Expenses", icon: FileBarChart },
      { label: "General ledger", icon: FileText },
      { label: "Financial reports", icon: FileBarChart },
    ],
  },
  {
    title: "People",
    items: [
      { label: "Employees", icon: Users },
      { label: "Attendance", icon: Clock3 },
      { label: "Leave", icon: ClipboardCheck },
      { label: "Payroll", icon: WalletCards },
    ],
  },
  {
    title: "Manufacturing",
    items: [
      { label: "Bill of materials", icon: Boxes },
      { label: "Production", icon: Settings },
      { label: "Work orders", icon: ClipboardCheck },
      { label: "Quality control", icon: CheckCircle2 },
    ],
  },
  {
    title: "Logistics",
    items: [
      { label: "Deliveries", icon: Truck },
      { label: "Vehicles", icon: Truck },
      { label: "Routes", icon: Building2 },
    ],
  },
  {
    title: "Analytics",
    items: [
      { label: "Business intelligence", icon: FileBarChart },
      { label: "Forecasting", icon: Sparkles },
    ],
  },
  {
    title: "System",
    items: [
      { label: "AI Assistant", icon: Bot },
      { label: "Users & roles", icon: Users },
      { label: "Approvals", icon: ClipboardCheck },
      { label: "Audit logs", icon: FileText },
    ],
  },
];

const transactions = [
  {
    id: "INV-1024",
    type: "Invoice",
    name: "Al-Fatah Traders",
    amount: "Rs 245,000",
    status: "Paid",
    color: "teal",
  },
  {
    id: "PAY-0445",
    type: "Payment received",
    name: "Metro Office Supplies",
    amount: "Rs 82,400",
    status: "Cleared",
    color: "blue",
  },
  {
    id: "PO-0821",
    type: "Purchase order",
    name: "Tech Distributors Ltd.",
    amount: "Rs 418,600",
    status: "Pending",
    color: "amber",
  },
  {
    id: "ST-0092",
    type: "Stock transfer",
    name: "Main Warehouse → WH-02",
    amount: "128 units",
    status: "In transit",
    color: "slate",
  },
];

const moduleConfig: Record<
  string,
  {
    eyebrow: string;
    title: string;
    description: string;
    metric: string;
    value: string;
    columns: string[];
    rows: string[][];
  }
> = {
  Customers: {
    eyebrow: "CRM / CUSTOMER DIRECTORY",
    title: "Customers",
    description:
      "Manage customer profiles, credit limits, balances, and activity.",
    metric: "Active customers",
    value: "842",
    columns: ["Customer", "Contact", "Credit limit", "Outstanding", "Status"],
    rows: [
      [
        "Al-Fatah Traders",
        "accounts@alfatah.pk",
        "Rs 1.5M",
        "Rs 245,000",
        "Active",
      ],
      [
        "Metro Office Supplies",
        "finance@metro.pk",
        "Rs 800K",
        "Rs 82,400",
        "Active",
      ],
      ["Capital Stationers", "hello@capital.pk", "Rs 500K", "Rs 0", "Active"],
      [
        "Blue Ridge Technologies",
        "billing@blueridge.pk",
        "Rs 2.0M",
        "Rs 418,600",
        "Review",
      ],
    ],
  },
  Suppliers: {
    eyebrow: "PROCUREMENT / PARTNERS",
    title: "Suppliers",
    description:
      "Track supplier performance, products supplied, and payable balances.",
    metric: "Approved suppliers",
    value: "126",
    columns: ["Supplier", "Products", "Last order", "Payable", "Status"],
    rows: [
      [
        "Tech Distributors Ltd.",
        "48 products",
        "PO-0821 · Today",
        "Rs 418,600",
        "Approved",
      ],
      [
        "Office Hub Pakistan",
        "31 products",
        "PO-0817 · 28 Aug",
        "Rs 82,400",
        "Approved",
      ],
      [
        "Global Components",
        "76 products",
        "PO-0804 · 19 Aug",
        "Rs 1.2M",
        "On hold",
      ],
      [
        "Pak Packaging Co.",
        "12 products",
        "PO-0799 · 16 Aug",
        "Rs 0",
        "Approved",
      ],
    ],
  },
  Sales: {
    eyebrow: "REVENUE / SALES OPERATIONS",
    title: "Sales orders",
    description:
      "Follow quotations, orders, invoicing, delivery, and customer payments.",
    metric: "Orders this month",
    value: "1,284",
    columns: ["Order", "Customer", "Date", "Total", "Status"],
    rows: [
      ["SO-2184", "Al-Fatah Traders", "01 Sep 2026", "Rs 245,000", "Confirmed"],
      [
        "SO-2183",
        "Metro Office Supplies",
        "01 Sep 2026",
        "Rs 82,400",
        "Delivered",
      ],
      [
        "SO-2182",
        "Capital Stationers",
        "31 Aug 2026",
        "Rs 164,900",
        "Processing",
      ],
      [
        "SO-2181",
        "Blue Ridge Technologies",
        "31 Aug 2026",
        "Rs 418,600",
        "Awaiting payment",
      ],
    ],
  },
  Purchases: {
    eyebrow: "PROCUREMENT / ORDER PIPELINE",
    title: "Purchase orders",
    description:
      "Coordinate requisitions, approvals, receiving, invoices, and supplier payments.",
    metric: "Pending approvals",
    value: "3",
    columns: ["Reference", "Supplier", "Requested by", "Total", "Status"],
    rows: [
      [
        "PO-0821",
        "Tech Distributors Ltd.",
        "Ayesha Malik",
        "Rs 418,600",
        "Pending approval",
      ],
      [
        "PO-0820",
        "Office Hub Pakistan",
        "Bilal Ahmed",
        "Rs 82,400",
        "Goods received",
      ],
      [
        "PO-0819",
        "Global Components",
        "Usman Raza",
        "Rs 1.2M",
        "Finance review",
      ],
      [
        "PR-1028",
        "Internal request",
        "Production team",
        "Rs 235,000",
        "Waiting for finance",
      ],
    ],
  },
  Products: {
    eyebrow: "INVENTORY / CATALOG",
    title: "Products",
    description:
      "Control SKUs, pricing, batches, tax rules, and stock thresholds.",
    metric: "Catalog items",
    value: "4,286",
    columns: ["Product", "SKU", "Category", "Available", "Stock status"],
    rows: [
      ["HP LaserJet M404", "PRN-HP-404", "Printers", "245 units", "Healthy"],
      ["Canon 054 Toner", "TON-CN-054", "Consumables", "18 units", "Low stock"],
      ["Lenovo ThinkPad E14", "LAP-LN-E14", "Computers", "96 units", "Healthy"],
      ["Logitech K380", "ACC-LG-K380", "Accessories", "7 units", "Critical"],
    ],
  },
  Warehouses: {
    eyebrow: "INVENTORY / LOCATIONS",
    title: "Warehouses",
    description:
      "Monitor capacity, locations, responsible teams, and stock valuation.",
    metric: "Warehouses",
    value: "4",
    columns: ["Warehouse", "Location", "Manager", "Utilization", "Status"],
    rows: [
      [
        "Main Warehouse",
        "Islamabad · WH-01",
        "Hassan Ali",
        "78%",
        "Operational",
      ],
      ["Warehouse 02", "Rawalpindi · WH-02", "Sana Noor", "62%", "Operational"],
      [
        "Returns Center",
        "Islamabad · WH-03",
        "Hassan Ali",
        "34%",
        "Operational",
      ],
      ["Transit Hub", "Lahore · WH-04", "Usman Raza", "91%", "Near capacity"],
    ],
  },
  "Stock transfers": {
    eyebrow: "INVENTORY / MOVEMENT",
    title: "Stock transfers",
    description:
      "Move inventory between warehouses with a complete movement audit trail.",
    metric: "In transit",
    value: "8",
    columns: ["Transfer", "From", "To", "Items", "Status"],
    rows: [
      ["ST-0092", "Main Warehouse", "WH-02", "128 units", "In transit"],
      ["ST-0091", "WH-02", "Returns Center", "24 units", "Received"],
      ["ST-0090", "Main Warehouse", "Transit Hub", "410 units", "In transit"],
      ["ST-0089", "Transit Hub", "Main Warehouse", "82 units", "Received"],
    ],
  },
  Accounts: {
    eyebrow: "FINANCE / CHART OF ACCOUNTS",
    title: "Accounts",
    description:
      "Maintain the chart of accounts and see balances across every entity.",
    metric: "Net assets",
    value: "Rs 18.4M",
    columns: ["Account", "Type", "Code", "Balance", "Status"],
    rows: [
      ["Cash and equivalents", "Asset", "1000", "Rs 4.8M", "Active"],
      ["Inventory asset", "Asset", "1200", "Rs 8.2M", "Active"],
      ["Accounts receivable", "Asset", "1300", "Rs 2.1M", "Active"],
      ["Accounts payable", "Liability", "2000", "Rs 1.6M", "Active"],
    ],
  },
  Payments: {
    eyebrow: "FINANCE / CASH MANAGEMENT",
    title: "Payments",
    description:
      "Track incoming and outgoing payments, reconciliation, and payment status.",
    metric: "Collected this month",
    value: "Rs 1.84M",
    columns: ["Payment", "Party", "Method", "Amount", "Status"],
    rows: [
      [
        "PAY-0445",
        "Metro Office Supplies",
        "Bank transfer",
        "Rs 82,400",
        "Cleared",
      ],
      ["PAY-0444", "Al-Fatah Traders", "Cheque", "Rs 245,000", "Cleared"],
      [
        "PAY-0443",
        "Tech Distributors Ltd.",
        "Bank transfer",
        "Rs 418,600",
        "Scheduled",
      ],
      ["PAY-0442", "Capital Stationers", "Cash", "Rs 64,900", "Cleared"],
    ],
  },
  Employees: {
    eyebrow: "PEOPLE / ORGANIZATION",
    title: "Employees",
    description:
      "Manage employee profiles, departments, documents, and employment status.",
    metric: "Active employees",
    value: "248",
    columns: ["Employee", "Department", "Position", "Joined", "Status"],
    rows: [
      [
        "Ayesha Malik",
        "Procurement",
        "Purchase Manager",
        "12 Mar 2022",
        "Active",
      ],
      ["Bilal Ahmed", "Sales", "Sales Manager", "08 Jun 2021", "Active"],
      ["Sana Noor", "Warehouse", "Warehouse Staff", "19 Jan 2024", "On leave"],
      [
        "Usman Raza",
        "Production",
        "Production Manager",
        "03 Sep 2020",
        "Active",
      ],
    ],
  },
  Attendance: {
    eyebrow: "PEOPLE / TIME & ATTENDANCE",
    title: "Attendance",
    description:
      "Review today's attendance, late arrivals, overtime, and exceptions.",
    metric: "Present today",
    value: "232 / 248",
    columns: ["Employee", "Department", "Check in", "Hours", "Status"],
    rows: [
      ["Ayesha Malik", "Procurement", "08:42 AM", "8h 12m", "Present"],
      ["Bilal Ahmed", "Sales", "08:58 AM", "7h 56m", "Present"],
      ["Sana Noor", "Warehouse", "—", "—", "On leave"],
      ["Usman Raza", "Production", "09:16 AM", "7h 38m", "Late"],
    ],
  },
  "Bill of materials": {
    eyebrow: "MANUFACTURING / RECIPES",
    title: "Bill of materials",
    description:
      "Define components, quantities, production costs, and finished goods.",
    metric: "Active BOMs",
    value: "84",
    columns: ["Finished good", "Version", "Components", "Unit cost", "Status"],
    rows: [
      [
        "Enterprise Laptop E14",
        "BOM-014 · v3",
        "18 components",
        "Rs 148,500",
        "Active",
      ],
      [
        "Network Kit Pro",
        "BOM-009 · v2",
        "9 components",
        "Rs 42,800",
        "Active",
      ],
      [
        "Office Starter Pack",
        "BOM-021 · v1",
        "12 components",
        "Rs 18,250",
        "Draft",
      ],
      ["Printer Bundle", "BOM-018 · v4", "6 components", "Rs 64,900", "Active"],
    ],
  },
  Production: {
    eyebrow: "MANUFACTURING / SHOP FLOOR",
    title: "Production orders",
    description:
      "Plan production, consume material, track wastage, and receive finished goods.",
    metric: "Open orders",
    value: "16",
    columns: ["Order", "Product", "Planned", "Due date", "Status"],
    rows: [
      [
        "MO-0048",
        "Enterprise Laptop E14",
        "50 units",
        "06 Sep 2026",
        "In production",
      ],
      [
        "MO-0047",
        "Network Kit Pro",
        "120 units",
        "04 Sep 2026",
        "Materials issued",
      ],
      [
        "MO-0046",
        "Office Starter Pack",
        "200 units",
        "02 Sep 2026",
        "Quality check",
      ],
      ["MO-0045", "Printer Bundle", "80 units", "01 Sep 2026", "Completed"],
    ],
  },
  Deliveries: {
    eyebrow: "LOGISTICS / LAST MILE",
    title: "Deliveries",
    description:
      "Coordinate dispatches, drivers, routes, tracking, and proof of delivery.",
    metric: "Out for delivery",
    value: "24",
    columns: ["Delivery", "Customer", "Driver", "Route", "Status"],
    rows: [
      [
        "DEL-0342",
        "Al-Fatah Traders",
        "Hamza R.",
        "ISB-04",
        "Out for delivery",
      ],
      ["DEL-0341", "Metro Office Supplies", "Zara K.", "RWP-02", "Delivered"],
      ["DEL-0340", "Capital Stationers", "Hamza R.", "ISB-01", "Packed"],
      ["DEL-0339", "Blue Ridge Technologies", "Ali S.", "LHR-03", "In transit"],
    ],
  },
  "Business intelligence": {
    eyebrow: "ANALYTICS / DECISION SUPPORT",
    title: "Business intelligence",
    description:
      "Understand revenue, margin, stock turns, and operational performance.",
    metric: "Gross margin",
    value: "26.2%",
    columns: ["Insight", "Period", "Current", "Change", "Signal"],
    rows: [
      ["Revenue growth", "Aug 2026", "Rs 2.45M", "+12.4%", "Positive"],
      ["Stock turnover", "Aug 2026", "4.8x", "+0.6x", "Positive"],
      ["Overdue receivables", "Aug 2026", "Rs 640K", "-8.2%", "Positive"],
      ["Fulfillment rate", "Aug 2026", "94.6%", "+2.1%", "Positive"],
    ],
  },
  "Users & roles": {
    eyebrow: "SYSTEM / ACCESS CONTROL",
    title: "Users & roles",
    description:
      "Configure granular permissions, roles, sessions, and access policies.",
    metric: "Active users",
    value: "38",
    columns: ["User", "Role", "Last active", "2FA", "Status"],
    rows: [
      ["Admin Khan", "Super Admin", "Just now", "Enabled", "Active"],
      ["Ayesha Malik", "Purchase Manager", "5 min ago", "Enabled", "Active"],
      ["Bilal Ahmed", "Sales Manager", "18 min ago", "Enabled", "Active"],
      ["Sana Noor", "Warehouse Staff", "1 hour ago", "Required", "Active"],
    ],
  },
  "Audit logs": {
    eyebrow: "SYSTEM / GOVERNANCE",
    title: "Audit logs",
    description:
      "Trace who changed what and when across your business operations.",
    metric: "Events today",
    value: "1,842",
    columns: ["User", "Action", "Entity", "Time", "Risk"],
    rows: [
      ["Finance Manager", "Updated invoice", "INV-1092", "10:42 AM", "Low"],
      ["Admin Khan", "Changed permission", "Role: Sales", "10:18 AM", "Medium"],
      ["Ayesha Malik", "Approved purchase", "PO-0820", "09:56 AM", "Low"],
      ["System", "Generated journal", "JE-3812", "09:42 AM", "Low"],
    ],
  },
};

type ModuleFormConfig = { action: string; fieldOne: string; fieldTwo: string; fieldThree: string; placeholderOne: string; placeholderTwo: string; placeholderThree: string; quickActions: string[] };
const moduleFormConfig: Record<string, ModuleFormConfig> = {
  Customers: { action: "Add customer", fieldOne: "Customer / company name", fieldTwo: "Email or phone", fieldThree: "Credit limit (Rs)", placeholderOne: "Legal or trading name", placeholderTwo: "Primary contact details", placeholderThree: "0.00", quickActions: ["Customer ledger", "Payment history"] },
  Suppliers: { action: "Add supplier", fieldOne: "Supplier name", fieldTwo: "Contact details", fieldThree: "Payment terms", placeholderOne: "Registered supplier name", placeholderTwo: "Email or phone", placeholderThree: "e.g. Net 30", quickActions: ["Supplier performance", "Purchase history"] },
  Sales: { action: "Create sales order", fieldOne: "Customer name", fieldTwo: "Product or service", fieldThree: "Order total (Rs)", placeholderOne: "Select customer", placeholderTwo: "Add order item", placeholderThree: "0.00", quickActions: ["Quotations", "Invoices", "Returns"] },
  Purchases: { action: "Create purchase request", fieldOne: "Supplier / request", fieldTwo: "Product or material", fieldThree: "Estimated cost (Rs)", placeholderOne: "Supplier or internal request", placeholderTwo: "Add required item", placeholderThree: "0.00", quickActions: ["Approval queue", "Goods receiving", "Purchase invoices"] },
  Products: { action: "Add product", fieldOne: "Product name", fieldTwo: "SKU / barcode", fieldThree: "Opening quantity", placeholderOne: "Product or service name", placeholderTwo: "Unique SKU or barcode", placeholderThree: "0", quickActions: ["Categories", "Price lists", "Low stock"] },
  Warehouses: { action: "Add warehouse", fieldOne: "Warehouse name", fieldTwo: "Location", fieldThree: "Capacity", placeholderOne: "e.g. Main Warehouse", placeholderTwo: "City or branch", placeholderThree: "Storage capacity", quickActions: ["Locations", "Stock valuation"] },
  Accounts: { action: "Add account", fieldOne: "Account name", fieldTwo: "Account type", fieldThree: "Account code", placeholderOne: "e.g. Cash and equivalents", placeholderTwo: "Asset, liability, revenue", placeholderThree: "e.g. 1000", quickActions: ["Journal entry", "Account categories"] },
  Payments: { action: "Record payment", fieldOne: "Payer / payee", fieldTwo: "Payment method", fieldThree: "Amount (Rs)", placeholderOne: "Customer or supplier", placeholderTwo: "Cash, bank, card", placeholderThree: "0.00", quickActions: ["Reconciliation", "Receivables", "Payables"] },
  Employees: { action: "Add employee", fieldOne: "Employee name", fieldTwo: "Department / role", fieldThree: "Joining date", placeholderOne: "Full name", placeholderTwo: "Department and position", placeholderThree: "DD/MM/YYYY", quickActions: ["Documents", "Salary structures"] },
  Attendance: { action: "Record attendance", fieldOne: "Employee", fieldTwo: "Attendance status", fieldThree: "Work hours", placeholderOne: "Select employee", placeholderTwo: "Present, absent, late", placeholderThree: "e.g. 8.0", quickActions: ["Daily register", "Overtime"] },
  "Bill of materials": { action: "Create BOM", fieldOne: "Finished product", fieldTwo: "Component / material", fieldThree: "Required quantity", placeholderOne: "Finished good", placeholderTwo: "Raw material or component", placeholderThree: "0", quickActions: ["Production orders", "Cost roll-up"] },
  Production: { action: "Create production order", fieldOne: "Product to produce", fieldTwo: "BOM version", fieldThree: "Planned quantity", placeholderOne: "Finished good", placeholderTwo: "Select BOM", placeholderThree: "0", quickActions: ["Material issue", "Quality checks"] },
  Deliveries: { action: "Schedule delivery", fieldOne: "Customer / order", fieldTwo: "Driver / vehicle", fieldThree: "Delivery date", placeholderOne: "Customer or sales order", placeholderTwo: "Assign delivery team", placeholderThree: "DD/MM/YYYY", quickActions: ["Dispatch board", "Proof of delivery"] },
  "Users & roles": { action: "Invite user", fieldOne: "User name", fieldTwo: "Email address", fieldThree: "Role", placeholderOne: "Full name", placeholderTwo: "user@company.com", placeholderThree: "Select access role", quickActions: ["Permissions", "Sessions"] },
};

function ModuleView({ module, search, records, onRecordsChange }: { module: string; search: string; records: string[][]; onRecordsChange: (records: string[][]) => void }) {
  const [showFilter, setShowFilter] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All records");
  const [notice, setNotice] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<string[] | null>(null);
  const [recordFormOpen, setRecordFormOpen] = useState(false);
  const [recordName, setRecordName] = useState("");
  const [recordDetail, setRecordDetail] = useState("");
  const [recordValue, setRecordValue] = useState("");
  const data = moduleConfig[module] ?? {
    eyebrow: "ERP OPERATIONS / WORKSPACE",
    title: module,
    description: `Manage ${module.toLowerCase()} workflows, records, and operational activity.`,
    metric: "Open records",
    value: "24",
    columns: ["Reference", "Owner", "Updated", "Priority", "Status"],
    rows: [
      ["WF-1028", "Operations team", "Today, 10:42 AM", "High", "In progress"],
      ["WF-1027", "Admin Khan", "Today, 09:56 AM", "Medium", "Active"],
      ["WF-1026", "Finance team", "Yesterday", "Low", "Completed"],
      ["WF-1025", "System automation", "Yesterday", "Medium", "Active"],
    ],
  };
  const formConfig = moduleFormConfig[module] ?? { action: `Add ${module.toLowerCase()}`, fieldOne: "Name or reference", fieldTwo: "Details", fieldThree: "Value", placeholderOne: "Enter a name or reference", placeholderTwo: "Add relevant details", placeholderThree: "Enter a value", quickActions: ["Activity", "Reports"] };
  const rows = records.filter((row) => {
    const matchesSearch = row.join(" ").toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All records" || row[row.length - 1] === statusFilter;
    return matchesSearch && matchesStatus;
  });
  const saveRecord = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = [
      [
        recordName,
        recordDetail || "No details added",
        recordValue || "Not specified",
        "User entered",
        "Active",
      ],
      ...records,
    ];
    onRecordsChange(next);
    window.dispatchEvent(new Event("erp-data-changed"));
    setRecordName("");
    setRecordDetail("");
    setRecordValue("");
    setRecordFormOpen(false);
    setNotice("Record saved to this workspace.");
  };
  const exportRecords = () => {
    if (!records.length) {
      setNotice("Add a record before exporting this workspace.");
      return;
    }
    const csv = [data.columns, ...records].map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = `${module.toLowerCase().replaceAll(" ", "-")}-export.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
    setNotice("CSV export downloaded.");
  };
  const deleteRecord = (record: string[]) => {
    setDeleteTarget(record);
  };
  const confirmDelete = () => {
    if (!deleteTarget) return;
    const deletedName = deleteTarget[0];
    onRecordsChange(records.filter((candidate) => candidate !== deleteTarget));
    setDeleteTarget(null);
    setNotice(`${deletedName} deleted from ${data.title}.`);
  };
  return (
    <div className="module-view">
      <div className="module-title-row">
        <div>
          <p className="eyebrow">{data.eyebrow}</p>
          <h1>{data.title}</h1>
          <p className="subheading">{data.description}</p>
        </div>
        <button
          className="primary-button"
          onClick={() => setRecordFormOpen(!recordFormOpen)}
        >
          <Plus size={16} />
          {formConfig.action}
        </button>
      </div>
      <div className="module-quick-actions"><span>Quick actions</span>{formConfig.quickActions.map((action) => <button key={action} onClick={() => setNotice(`${action} opened for ${data.title}.`)}>{action}<ArrowUpRight size={13} /></button>)}</div>
      {recordFormOpen && (
        <form className="record-form" onSubmit={saveRecord}>
          <div>
            <label>
              {formConfig.fieldOne}
              <input
                required
                value={recordName}
                onChange={(event) => setRecordName(event.target.value)}
                placeholder={formConfig.placeholderOne}
              />
            </label>
          </div>
          <div>
            <label>
              {formConfig.fieldTwo}
              <input
                value={recordDetail}
                onChange={(event) => setRecordDetail(event.target.value)}
                placeholder={formConfig.placeholderTwo}
              />
            </label>
          </div>
          <div>
            <label>
              {formConfig.fieldThree}
              <input
                value={recordValue}
                onChange={(event) => setRecordValue(event.target.value)}
                placeholder={formConfig.placeholderThree}
              />
            </label>
          </div>
          <button className="primary-button" type="submit">
            <CheckCircle2 size={15} />
            Save record
          </button>
        </form>
      )}
      {notice && (
        <div className="action-notice">
          <CheckCircle2 size={16} />
          {notice}
          <button onClick={() => setNotice("")}>Dismiss</button>
        </div>
      )}
      <div className="module-summary">
        <div>
          <span>Overview</span>
          <strong>{records.length}</strong>
          <small>{data.metric} entered by you</small>
        </div>
        <div>
          <span>Open tasks</span>
          <strong>{records.length ? records.length : "0"}</strong>
          <small>Needs attention</small>
        </div>
        <div>
          <span>Updated</span>
          <strong>{records.length ? "Just now" : "No activity"}</strong>
          <small>Local workspace data</small>
        </div>
        <div className="summary-signal">
          <CheckCircle2 size={17} />
          <span>System ready</span>
        </div>
      </div>
      <div className="module-panel panel">
        <div className="panel-heading">
          <div>
            <h2>{data.title} directory</h2>
            <p>
              {rows.length
                ? `${rows.length} records matching current view`
                : "No records yet. Add your first record to begin."}
            </p>
          </div>
          <div className="table-actions">
            <button
              className="secondary-button"
              onClick={() => setShowFilter(!showFilter)}
            >
              <Filter size={14} />
              Filters
            </button>
            <button className="secondary-button" onClick={exportRecords}>
              <Download size={14} />
              Export
            </button>
            <button className="icon-button">
              <MoreHorizontal size={18} />
            </button>
          </div>
        </div>
        {showFilter && (
          <div className="filter-bar">
            <span>Filter by status</span>
            <button className={`filter-chip ${statusFilter === "All records" ? "active" : ""}`} onClick={() => setStatusFilter("All records")}>All records</button>
            <button className={`filter-chip ${statusFilter === "Needs attention" ? "active" : ""}`} onClick={() => setStatusFilter("Needs attention")}>Needs attention</button>
            <button className={`filter-chip ${statusFilter === "Active" ? "active" : ""}`} onClick={() => setStatusFilter("Active")}>Active</button>
          </div>
        )}
        {rows.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {data.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                  <th> </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={`${row[0]}-${index}`}>
                    {row.map((cell, cellIndex) => (
                      <td key={`${cell}-${cellIndex}`}>
                        {cellIndex === 0 ? (
                          <strong>{cell}</strong>
                        ) : cellIndex === row.length - 1 ? (
                          <span className="status teal">{cell}</span>
                        ) : (
                          <span>{cell}</span>
                        )}
                      </td>
                    ))}
                    <td>
                      <button className="more-button delete-record-button" onClick={() => deleteRecord(row)} aria-label={`Delete ${row[0]}`} title="Delete record">
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <Package size={28} />
            <strong>Your workspace is empty</strong>
            <span>
              Use “New record” to add information that belongs to your
              organization.
            </span>
            <button
              className="text-button"
              onClick={() => setRecordFormOpen(true)}
            >
              <Plus size={14} />
              Add first record
            </button>
          </div>
        )}
      </div>
      {(module === "Purchases" || module === "Approvals") && (
        <div className="approval-flow panel">
          <div>
            <p className="eyebrow">WORKFLOW ENGINE</p>
            <h2>Configure your approval path</h2>
            <p>
              Add purchase requests first, then assign reviewers from Users &
              roles.
            </p>
          </div>
          <div className="flow-steps">
            <span className="current">
              <CircleAlert size={15} />
              Waiting for records
            </span>
            <span>
              <span className="step-dot" />
              Manager review
            </span>
            <span>
              <span className="step-dot" />
              Finance review
            </span>
            <span>
              <span className="step-dot" />
              Purchase order
            </span>
          </div>
        </div>
      )}
      {deleteTarget && (
        <div className="dialog-backdrop" role="presentation" onClick={() => setDeleteTarget(null)}>
          <div className="delete-dialog" role="dialog" aria-modal="true" aria-labelledby="delete-dialog-title" onClick={(event) => event.stopPropagation()}>
            <div className="delete-dialog-icon"><Trash2 size={20} /></div>
            <h2 id="delete-dialog-title">Delete this record?</h2>
            <p>This will permanently remove <strong>{deleteTarget[0]}</strong> from {data.title}. This action cannot be undone.</p>
            <div className="dialog-actions"><button className="cancel-dialog" onClick={() => setDeleteTarget(null)}>Cancel</button><button className="danger-button" onClick={confirmDelete}><Trash2 size={15} />Delete record</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

type Bill = { id: string; customer: string; item: string; quantity: number; unitPrice: number; tax: number; discount: number; total: number; createdAt: string };

export function BillingView() {
  const [customer, setCustomer] = useState("");
  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState(0);
  const [tax, setTax] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [bills, setBills] = useState<Bill[]>(() => {
    try { return JSON.parse(localStorage.getItem("erp-bills") ?? "[]") as Bill[]; } catch { return []; }
  });
  const [notice, setNotice] = useState("");
  const subtotal = Math.max(0, quantity) * Math.max(0, unitPrice);
  const total = Math.max(0, subtotal + (subtotal * Math.max(0, tax)) / 100 - Math.min(subtotal, Math.max(0, discount)));
  const createBill = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const bill: Bill = { id: `INV-${String(bills.length + 1).padStart(4, "0")}`, customer: customer.trim(), item: item.trim(), quantity, unitPrice, tax, discount, total, createdAt: new Date().toLocaleDateString() };
    const next = [bill, ...bills];
    setBills(next);
    localStorage.setItem("erp-bills", JSON.stringify(next));
    setNotice(`${bill.id} created successfully.`);
    setCustomer(""); setItem(""); setQuantity(1); setUnitPrice(0); setTax(0); setDiscount(0);
  };
  const printBill = (bill: Bill) => {
    const receipt = document.querySelector<HTMLDivElement>("#thermal-receipt");
    if (!receipt) return;
    receipt.innerHTML = `<strong>ENTERPRISEFLOW</strong><span>Sales receipt</span><hr><b>${bill.id}</b><span>${bill.createdAt}</span><span>Customer: ${bill.customer}</span><hr><span>${bill.item}</span><span>${bill.quantity} x Rs ${bill.unitPrice.toFixed(2)}</span><span>Subtotal: Rs ${(bill.quantity * bill.unitPrice).toFixed(2)}</span><span>Tax: ${bill.tax}%</span><span>Discount: Rs ${bill.discount.toFixed(2)}</span><hr><strong>TOTAL: Rs ${bill.total.toFixed(2)}</strong><span>Thank you for your business.</span>`;
    window.print();
  };
  return <div className="billing-view"><div className="module-title-row"><div><p className="eyebrow">SALES / BILLING</p><h1>Bills & invoices</h1><p className="subheading">Create customer bills, calculate totals, and print receipts for thermal printers.</p></div><span className="ready-badge"><CheckCircle2 size={14} />Thermal print ready</span></div>{notice && <div className="action-notice"><CheckCircle2 size={16} />{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}<div className="billing-grid"><form className="bill-form panel" onSubmit={createBill}><div className="panel-heading"><div><h2>Create a new bill</h2><p>Enter the transaction details below</p></div><Receipt size={19} className="panel-icon" /></div><div className="bill-fields"><label>Customer name<input required value={customer} onChange={(event) => setCustomer(event.target.value)} placeholder="e.g. Customer or company" /></label><label>Product or service<input required value={item} onChange={(event) => setItem(event.target.value)} placeholder="e.g. Product name" /></label><div className="field-row"><label>Quantity<input type="number" min="1" step="1" value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} /></label><label>Unit price (Rs)<input type="number" min="0" step="0.01" value={unitPrice} onChange={(event) => setUnitPrice(Number(event.target.value))} /></label></div><div className="field-row"><label>Tax (%)<input type="number" min="0" step="0.01" value={tax} onChange={(event) => setTax(Number(event.target.value))} /></label><label>Discount (Rs)<input type="number" min="0" step="0.01" value={discount} onChange={(event) => setDiscount(Number(event.target.value))} /></label></div></div><div className="bill-total"><span>Subtotal <b>Rs {subtotal.toFixed(2)}</b></span><span>Tax <b>Rs {((subtotal * Math.max(0, tax)) / 100).toFixed(2)}</b></span><span>Discount <b>- Rs {Math.min(subtotal, Math.max(0, discount)).toFixed(2)}</b></span><strong>Total <b>Rs {total.toFixed(2)}</b></strong></div><button className="primary-button bill-submit" type="submit"><Receipt size={16} />Generate bill</button></form><aside className="bill-side"><div className="bill-preview panel"><div className="preview-heading"><span>LIVE PREVIEW</span><Printer size={16} /></div><div className="preview-paper"><strong>ENTERPRISEFLOW</strong><span>SALES RECEIPT</span><hr /><b>{customer || "Customer name"}</b><span>{item || "Product or service"}</span><span>{quantity} x Rs {unitPrice.toFixed(2)}</span><hr /><span>Subtotal <b>Rs {subtotal.toFixed(2)}</b></span><span>Tax <b>Rs {((subtotal * tax) / 100).toFixed(2)}</b></span><strong>TOTAL <b>Rs {total.toFixed(2)}</b></strong></div></div><div className="thermal-note panel"><Printer size={18} /><div><strong>Thermal printer support</strong><p>Use any 58mm or 80mm receipt printer available to your computer. Choose it in the browser print dialog.</p></div></div></aside></div><div className="recent-bills panel"><div className="panel-heading"><div><h2>Generated bills</h2><p>{bills.length ? `${bills.length} bills saved in this browser` : "Your generated bills will appear here"}</p></div></div>{bills.length ? <div className="bill-history">{bills.map((bill) => <div className="bill-history-row" key={bill.id}><span className="transaction-icon teal"><Receipt size={15} /></span><div><strong>{bill.id}</strong><span>{bill.customer} · {bill.item}</span></div><b>Rs {bill.total.toFixed(2)}</b><button className="secondary-button" onClick={() => printBill(bill)}><Printer size={14} />Print</button></div>)}</div> : <div className="empty-state"><Receipt size={28} /><strong>No bills generated yet</strong><span>Create your first bill above.</span></div>}</div><div id="thermal-receipt" /></div>;
}

type InvoiceLine = { description: string; quantity: number; price: number };
type EnterpriseInvoice = { id: string; business: string; businessContact: string; businessAddress: string; customer: string; customerContact: string; lines: InvoiceLine[]; tax: number; discount: number; paymentMethod: string; notes: string; total: number; date: string };

function EnterpriseBillingView() {
  const [business, setBusiness] = useState(() => localStorage.getItem("erp-business-name") ?? "");
  const [businessContact, setBusinessContact] = useState(() => localStorage.getItem("erp-business-contact") ?? "");
  const [businessAddress, setBusinessAddress] = useState(() => localStorage.getItem("erp-business-address") ?? "");
  const [customer, setCustomer] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [lines, setLines] = useState<InvoiceLine[]>([{ description: "", quantity: 1, price: 0 }]);
  const [tax, setTax] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [notes, setNotes] = useState("");
  const [invoices, setInvoices] = useState<EnterpriseInvoice[]>(() => { try { return JSON.parse(localStorage.getItem("erp-enterprise-invoices") ?? "[]") as EnterpriseInvoice[]; } catch { return []; } });
  const [selectedInvoice, setSelectedInvoice] = useState<EnterpriseInvoice | null>(null);
  const [notice, setNotice] = useState("");
  const subtotal = lines.reduce((sum, line) => sum + Math.max(0, line.quantity) * Math.max(0, line.price), 0);
  const taxAmount = subtotal * Math.max(0, tax) / 100;
  const total = Math.max(0, subtotal + taxAmount - Math.min(subtotal, Math.max(0, discount)));
  const updateLine = (index: number, field: keyof InvoiceLine, value: string) => setLines((current) => current.map((line, lineIndex) => lineIndex === index ? { ...line, [field]: field === "description" ? value : Number(value) } : line));
  const createInvoice = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); const invoice: EnterpriseInvoice = { id: `INV-${String(invoices.length + 1).padStart(4, "0")}`, business: business.trim(), businessContact: businessContact.trim(), businessAddress: businessAddress.trim(), customer: customer.trim(), customerContact: customerContact.trim(), lines: lines.filter((line) => line.description.trim()), tax, discount, paymentMethod, notes: notes.trim(), total, date: new Date().toLocaleDateString() }; const next = [invoice, ...invoices]; setInvoices(next); localStorage.setItem("erp-enterprise-invoices", JSON.stringify(next)); localStorage.setItem("erp-business-name", business.trim()); localStorage.setItem("erp-business-contact", businessContact.trim()); localStorage.setItem("erp-business-address", businessAddress.trim()); window.dispatchEvent(new Event("erp-data-changed")); setNotice(`${invoice.id} generated successfully.`); setSelectedInvoice(invoice); setCustomer(""); setCustomerContact(""); setLines([{ description: "", quantity: 1, price: 0 }]); setTax(0); setDiscount(0); setNotes(""); };
  const printInvoice = (invoice: EnterpriseInvoice) => {
    setSelectedInvoice(invoice);
    requestAnimationFrame(() => setTimeout(() => window.print(), 250));
  };
  return <div className="enterprise-billing"><div className="module-title-row"><div><p className="eyebrow">SALES / ENTERPRISE INVOICING</p><h1>Professional bills</h1><p className="subheading">Create branded invoices with clear business, customer, payment, and tax information.</p></div><span className="ready-badge"><Printer size={14} />Thermal & A4 ready</span></div>{notice && <div className="action-notice"><CheckCircle2 size={16} />{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}<form className="enterprise-invoice-form" onSubmit={createInvoice}><section className="invoice-section panel"><div className="panel-heading"><div><p className="eyebrow">ISSUER DETAILS</p><h2>Your business information</h2></div><Building2 size={18} className="panel-icon" /></div><div className="invoice-fields"><label>Business name<input required value={business} onChange={(event) => setBusiness(event.target.value)} placeholder="Your registered business name" /></label><label>Phone / email<input value={businessContact} onChange={(event) => setBusinessContact(event.target.value)} placeholder="Phone, email, or website" /></label><label className="wide-field">Business address<input value={businessAddress} onChange={(event) => setBusinessAddress(event.target.value)} placeholder="Street, city, country" /></label></div></section><section className="invoice-section panel"><div className="panel-heading"><div><p className="eyebrow">BILL TO</p><h2>Customer information</h2></div><Users size={18} className="panel-icon" /></div><div className="invoice-fields"><label>Customer name<input required value={customer} onChange={(event) => setCustomer(event.target.value)} placeholder="Customer or company name" /></label><label>Phone / email<input value={customerContact} onChange={(event) => setCustomerContact(event.target.value)} placeholder="Customer contact details" /></label></div></section><section className="invoice-section panel line-items-section"><div className="panel-heading"><div><p className="eyebrow">ITEMS</p><h2>Invoice line items</h2></div><button type="button" className="secondary-button" onClick={() => setLines([...lines, { description: "", quantity: 1, price: 0 }])}><Plus size={14} />Add item</button></div><div className="line-item-head"><span>Description</span><span>Qty</span><span>Unit price (Rs)</span><span>Total</span></div>{lines.map((line, index) => <div className="line-item" key={index}><input required value={line.description} onChange={(event) => updateLine(index, "description", event.target.value)} placeholder="Product or service" /><input required type="number" min="1" value={line.quantity} onChange={(event) => updateLine(index, "quantity", event.target.value)} /><input required type="number" min="0" step="0.01" value={line.price} onChange={(event) => updateLine(index, "price", event.target.value)} /><strong>Rs {(line.quantity * line.price).toFixed(2)}</strong>{lines.length > 1 && <button type="button" className="remove-line" onClick={() => setLines(lines.filter((_, lineIndex) => lineIndex !== index))} aria-label="Remove line item">×</button>}</div>)}</section><section className="invoice-section panel invoice-bottom-fields"><label>Tax (%)<input type="number" min="0" value={tax} onChange={(event) => setTax(Number(event.target.value))} /></label><label>Discount (Rs)<input type="number" min="0" value={discount} onChange={(event) => setDiscount(Number(event.target.value))} /></label><label>Payment method<select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}><option>Cash</option><option>Bank transfer</option><option>Card</option><option>Credit</option></select></label><label>Notes<input value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Thank you message or terms" /></label><div className="invoice-grand-total"><span>Subtotal <b>Rs {subtotal.toFixed(2)}</b></span><span>Tax <b>Rs {taxAmount.toFixed(2)}</b></span><span>Discount <b>- Rs {Math.min(subtotal, Math.max(0, discount)).toFixed(2)}</b></span><strong>Grand total <b>Rs {total.toFixed(2)}</b></strong></div><button className="primary-button generate-invoice" type="submit"><Receipt size={16} />Generate professional bill</button></section></form><section className="recent-bills panel"><div className="panel-heading"><div><h2>Invoice history</h2><p>{invoices.length ? `${invoices.length} invoices saved in this browser` : "Generated invoices will appear here"}</p></div></div>{invoices.length ? <div className="bill-history">{invoices.map((invoice) => <div className="bill-history-row" key={invoice.id}><span className="transaction-icon teal"><Receipt size={15} /></span><div><strong>{invoice.id} · {invoice.business}</strong><span>{invoice.customer} · {invoice.date} · {invoice.paymentMethod}</span></div><b>Rs {invoice.total.toFixed(2)}</b><button className="secondary-button" onClick={() => printInvoice(invoice)}><Printer size={14} />Print</button></div>)}</div> : <div className="empty-state"><Receipt size={28} /><strong>No invoices generated yet</strong><span>Complete the form above to create your first professional bill.</span></div>}</section>{selectedInvoice && <div id="thermal-receipt" className="printable-invoice"><div className="receipt-brand"><strong>{selectedInvoice.business || "Your business"}</strong><span>{selectedInvoice.businessContact}</span><span>{selectedInvoice.businessAddress}</span></div><hr /><div className="receipt-meta"><span>Invoice <b>{selectedInvoice.id}</b></span><span>Date <b>{selectedInvoice.date}</b></span><span>Bill to <b>{selectedInvoice.customer}</b></span><span>{selectedInvoice.customerContact}</span></div><hr /><div className="receipt-items">{selectedInvoice.lines.map((line, index) => <div key={index}><span>{line.description}</span><span>{line.quantity} × Rs {line.price.toFixed(2)} = Rs {(line.quantity * line.price).toFixed(2)}</span></div>)}</div><hr /><div className="receipt-totals"><span>Subtotal <b>Rs {selectedInvoice.lines.reduce((sum, line) => sum + line.quantity * line.price, 0).toFixed(2)}</b></span><span>Tax <b>{selectedInvoice.tax}%</b></span><span>Discount <b>Rs {selectedInvoice.discount.toFixed(2)}</b></span><span>Payment <b>{selectedInvoice.paymentMethod}</b></span><strong>GRAND TOTAL <b>Rs {selectedInvoice.total.toFixed(2)}</b></strong></div>{selectedInvoice.notes && <><hr /><span>{selectedInvoice.notes}</span></>}<hr /><span className="receipt-thanks">Thank you for your business.</span></div>}</div>;
}

function EmptyDashboard({
  userName,
  onSaveName,
  records,
}: {
  userName: string;
  onSaveName: (name: string) => void;
  records: WorkspaceRecords;
}) {
  const [name, setName] = useState(userName);
  const [profileEditing, setProfileEditing] = useState(!userName);
  const saveName = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim()) {
      onSaveName(name.trim());
      setProfileEditing(false);
    }
  };
  const recordCount = Object.values(records).reduce((total, moduleRecords) => total + moduleRecords.length, 0);
  const productCount = records.Products?.length ?? 0;
  const customerCount = records.Customers?.length ?? 0;
  const supplierCount = records.Suppliers?.length ?? 0;
  const invoiceCount = (() => { try { return (JSON.parse(localStorage.getItem("erp-enterprise-invoices") ?? "[]") as unknown[]).length; } catch { return 0; } })();
  const activeModules = Object.entries(records).filter(([, moduleRecords]) => moduleRecords.length > 0);
  const [moduleColors, setModuleColors] = useState<Record<string, string>>({});
  const chartModules = activeModules.length ? activeModules : [["No records", []] as [string, string[]]];
  const chartTotal = chartModules.reduce((total, [, moduleRecords]) => total + moduleRecords.length, 0);
  const chartGradient = chartModules.map(([module], index) => `${moduleColors[module] ?? ["#168f88", "#4e82a4", "#d49740", "#8b6ba1"][index % 4]} ${(index / Math.max(chartModules.length, 1)) * 100}% ${((index + 1) / Math.max(chartModules.length, 1)) * 100}%`).join(", ");
  return (
    <div className="empty-dashboard">
      <div className="welcome-row">
        <div>
          <p className="eyebrow">YOUR ERP WORKSPACE</p>
          <h1>
            {userName ? `Welcome, ${userName}` : "Set up your workspace"}{" "}
            <span>👋</span>
          </h1>
          <p className="subheading">
            {userName
              ? "Your business overview will appear here as you add records."
              : "Add your name to personalize this workspace."}
          </p>
        </div>
        <button
          className="primary-button"
          onClick={() => setProfileEditing(true)}
        >
          <Users size={16} />
          {userName ? "Edit profile" : "Set up profile"}
        </button>
      </div>
      {profileEditing && (
        <form className="profile-setup panel" onSubmit={saveName}>
          <div className="profile-setup-icon">
            <Users size={22} />
          </div>
          <div>
            <h2>Tell us who you are</h2>
            <p>
              This name is stored only in this browser and can be changed later.
            </p>
          </div>
          <input
            id="profile-name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
          />
          <button className="primary-button" type="submit">
            Save profile
          </button>
          {userName && (
            <button
              className="cancel-profile"
              type="button"
              onClick={() => {
                setName(userName);
                setProfileEditing(false);
              }}
            >
              Cancel
            </button>
          )}
        </form>
      )}
      <div className="empty-overview">
        <div className="empty-overview-header">
          <div>
            <h2>Business overview</h2>
            <p>Live totals update as you enter your own records</p>
          </div>
          <span className="ready-badge">
            <CheckCircle2 size={14} />
            Ready for your data
          </span>
        </div>
        <div className="empty-kpi-grid">
          {[
            ["Customers", String(customerCount)],
            ["Suppliers", String(supplierCount)],
            ["Products", String(productCount)],
            ["Activity", String(recordCount + invoiceCount)],
          ].map(([label, value]) => (
            <div className="empty-kpi" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
              <small>{recordCount ? "Based on your records" : "No records yet"}</small>
            </div>
          ))}
        </div>
        <div className="live-analytics panel">
          <div>
            <p className="eyebrow">LIVE ANALYTICS</p>
            <h2>{recordCount ? "Your business data is flowing" : "Analytics will activate with your first record"}</h2>
            <p>{recordCount ? `${recordCount} records across ${activeModules.length} modules are now reflected in this workspace.` : "Create records in Customers, Products, Sales, Purchases, or any other module to see activity here."}</p>
          </div>
          <div className="analytics-pills">
            {activeModules.length ? activeModules.slice(0, 4).map(([module, moduleRecords]) => <span key={module}>{module}: <strong>{moduleRecords.length}</strong></span>) : <span>No module activity yet</span>}
          </div>
        </div>
        <div className="analytics-dashboard-grid">
          <section className="analytics-card panel">
            <div className="analytics-card-heading"><div><p className="eyebrow">DISTRIBUTION</p><h2>Records by module</h2><span>{chartTotal} total records</span></div><div className="donut-chart" style={{ background: `conic-gradient(${chartGradient || "#dce8e6 0 100%"})` }}><div><strong>{chartTotal}</strong><span>Total</span></div></div></div>
            <div className="chart-legend">{chartModules.slice(0, 5).map(([module, moduleRecords], index) => <div key={module}><i style={{ backgroundColor: moduleColors[module] ?? ["#168f88", "#4e82a4", "#d49740", "#8b6ba1"][index % 4] }} /><span>{module}</span><strong>{moduleRecords.length}</strong></div>)}</div>
          </section>
          <section className="analytics-card panel">
            <div className="analytics-card-heading"><div><p className="eyebrow">COMPARISON</p><h2>Module activity</h2><span>Change colors for each module</span></div><FileBarChart size={18} className="panel-icon" /></div>
            <div className="module-bars">{chartModules.slice(0, 6).map(([module, moduleRecords], index) => { const color = moduleColors[module] ?? ["#168f88", "#4e82a4", "#d49740", "#8b6ba1"][index % 4]; return <div className="module-bar-row" key={module}><span>{module}</span><div className="bar-track"><i style={{ width: `${chartTotal ? Math.max(4, (moduleRecords.length / chartTotal) * 100) : 4}%`, backgroundColor: color }} /></div><b>{moduleRecords.length}</b><input type="color" value={color} onChange={(event) => setModuleColors((current) => ({ ...current, [module]: event.target.value }))} aria-label={`Choose color for ${module}`} /></div> })}</div>
          </section>
        </div>
        <div className="empty-dashboard-lower">
          <div className="empty-card">
            <FileBarChart size={25} />
            <h3>Your analytics will appear here</h3>
            <p>
              Sales, purchases, profit, stock, and cash flow charts will
              populate from your records.
            </p>
          </div>
          <div className="empty-card">
            <Package size={25} />
            <h3>Start with your catalog</h3>
            <p>
              Add products, warehouses, customers, and suppliers from the
              navigation.
            </p>
          </div>
          <div className="empty-card">
            <ClipboardCheck size={25} />
            <h3>Workflows are ready</h3>
            <p>
              Approval paths, audit history, and role-based operations are ready
              for setup.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

type ChatMessage = { role: "user" | "assistant"; content: string };

function AiAssistant({ records }: { records: WorkspaceRecords }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "I can help you understand your ERP data, design workflows, draft reports, and answer operational questions. What would you like to explore?",
    },
  ]);
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [connection, setConnection] = useState("Local assistant");
  const [connectionError, setConnectionError] = useState("");
  const suggestions = [
    "Which products are low on stock?",
    "Explain how to improve cash flow",
    "Create a purchase approval workflow",
  ];
  const localAnswer = (question: string) => {
    const normalized = question.toLowerCase();
    const totalRecords = Object.values(records).reduce((sum, moduleRecords) => sum + moduleRecords.length, 0);
    if (normalized.includes("stock") || normalized.includes("inventory") || normalized.includes("product")) return `Inventory guidance: you currently have ${records.Products?.length ?? 0} product records and ${totalRecords} total ERP records. Add product quantities, minimum stock levels, and stock movements to identify low-stock and reorder risks.`;
    if (normalized.includes("customer") || normalized.includes("client") || normalized.includes("receivable")) return `Customer insight: ${records.Customers?.length ?? 0} customer records are available. Add credit limits, invoices, and payment history to calculate receivables and flag overdue accounts.`;
    if (normalized.includes("supplier") || normalized.includes("vendor") || normalized.includes("payable")) return `Supplier insight: ${records.Suppliers?.length ?? 0} supplier records are available. Add purchase orders, delivery dates, and invoices to compare supplier performance and payables.`;
    if (normalized.includes("sale") || normalized.includes("order") || normalized.includes("revenue")) return `Sales insight: ${records.Sales?.length ?? 0} sales records are available. Add order totals and invoice status to calculate revenue, conversion, and outstanding payments.`;
    if (normalized.includes("cash") || normalized.includes("profit") || normalized.includes("finance") || normalized.includes("expense")) return "Finance guidance: record income, expenses, payments, taxes, and account movements. That gives the ERP enough information to calculate cash flow, profit, receivables, and payables accurately.";
    if (normalized.includes("approval") || normalized.includes("workflow")) return "Workflow guidance: define the document, approval roles, thresholds, and final action. A practical purchase flow is Employee request → Department manager → Finance → Purchase manager → Purchase order.";
    if (normalized.includes("report") || normalized.includes("analytics") || normalized.includes("dashboard")) return `Analytics status: ${totalRecords} records are currently available across ${Object.values(records).filter((moduleRecords) => moduleRecords.length > 0).length} modules. Add consistent amounts, dates, statuses, and categories to make reports more meaningful.`;
    return `Local guidance for “${question}”: I can help with ERP operations, inventory, customers, suppliers, sales, purchasing, finance, HR, workflows, reports, and billing. Your workspace currently contains ${totalRecords} records. Connect OpenAI for a full natural-language answer to this question.`;
  };
  const context = Object.fromEntries(Object.entries(records).filter(([, moduleRecords]) => moduleRecords.length > 0));
  const askAssistant = async (
    event?: FormEvent<HTMLFormElement>,
    suggestedPrompt?: string,
  ) => {
    event?.preventDefault();
    const question = (suggestedPrompt ?? prompt).trim();
    if (!question || isLoading) return;
    setMessages((current) => [...current, { role: "user", content: question }]);
    setPrompt("");
    setIsLoading(true);
    setConnectionError("");
    try {
      const response = await fetch(
        import.meta.env.VITE_AI_API_URL ?? "/api/ai",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [...messages, { role: "user", content: question }],
              context,
          }),
        },
      );
      if (!response.ok) {
        const errorPayload = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(errorPayload.error || `AI request failed with HTTP ${response.status}.`);
      }
      const result = (await response.json()) as { answer?: string };
      setConnection("OpenAI connected");
      setMessages((current) => [
        ...current,
        { role: "assistant", content: result.answer ?? localAnswer(question) },
      ]);
    } catch (error) {
      setConnection("Local assistant");
      setConnectionError(error instanceof Error ? error.message : "OpenAI request failed. Check your API account quota and server terminal.");
      setMessages((current) => [
        ...current,
        { role: "assistant", content: localAnswer(question) },
      ]);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="ai-workspace">
      <div className="ai-hero">
        <div className="ai-icon">
          <Bot size={25} />
        </div>
        <div>
          <p className="eyebrow">INTELLIGENCE / BUSINESS ASSISTANT</p>
          <h1>AI Assistant</h1>
          <p className="subheading">
            Ask questions about operations, finance, inventory, people, and
            workflows.
          </p>
        </div>
        <span
          className={`connection-badge ${connection === "OpenAI connected" ? "connected" : ""}`}
        >
          <span />
          {connection}
        </span>
      </div>
      {connectionError && <div className="ai-connection-warning"><CircleAlert size={16} /><span>{connectionError}</span></div>}
      <div className="ai-grid">
        <section className="ai-chat panel">
          <div className="chat-header">
            <div>
              <h2>Conversation</h2>
              <p>Answers are grounded in the data you choose to add.</p>
            </div>
            <button
              className="secondary-button"
              onClick={() => setMessages([])}
            >
              Clear chat
            </button>
          </div>
          <div className="chat-messages">
            {messages.length === 0 && (
              <div className="chat-empty">
                <Bot size={26} />
                <strong>Start a new conversation</strong>
                <span>Ask a question below or choose a prompt.</span>
              </div>
            )}
            {messages.map((message, index) => (
              <div
                className={`message ${message.role}`}
                key={`${message.role}-${index}`}
              >
                <span className="message-avatar">
                  {message.role === "assistant" ? <Bot size={14} /> : "You"}
                </span>
                <div>
                  <strong>
                    {message.role === "assistant" ? "EnterpriseFlow AI" : "You"}
                  </strong>
                  <p>{message.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="message assistant">
                <span className="message-avatar">
                  <Bot size={14} />
                </span>
                <div>
                  <strong>EnterpriseFlow AI</strong>
                  <p className="typing">
                    Thinking<span>.</span>
                    <span>.</span>
                    <span>.</span>
                  </p>
                </div>
              </div>
            )}
          </div>
          <form className="chat-input" onSubmit={askAssistant}>
            <input
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="Ask anything about your business..."
            />
            <button
              className="primary-button"
              type="submit"
              disabled={isLoading}
            >
              <Sparkles size={15} />
              Ask AI
            </button>
          </form>
        </section>
        <aside className="ai-side">
          <div className="ai-side-card panel">
            <p className="eyebrow">TRY ASKING</p>
            <h2>Useful prompts</h2>
            {suggestions.map((suggestion) => (
              <button
                className="suggestion"
                key={suggestion}
                onClick={() => askAssistant(undefined, suggestion)}
              >
                {suggestion}
                <ArrowUpRight size={14} />
              </button>
            ))}
          </div>
          <div className="ai-side-card panel">
            <p className="eyebrow">AI CAPABILITIES</p>
            <div className="capability">
              <CircleDollarSign size={16} />
              <span>Explain profit, receivables, and cash flow</span>
            </div>
            <div className="capability">
              <Package size={16} />
              <span>Identify stock risks and demand patterns</span>
            </div>
            <div className="capability">
              <ClipboardCheck size={16} />
              <span>Draft approval paths and operating policies</span>
            </div>
            <div className="capability">
              <FileBarChart size={16} />
              <span>Summarize reports and highlight exceptions</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

const readWorkspaceRecords = (): WorkspaceRecords => {
  const stored: WorkspaceRecords = {};
  for (const group of navGroups) {
    for (const item of group.items) {
      try {
        stored[item.label] = JSON.parse(localStorage.getItem(`erp-records-${item.label}`) ?? "[]") as string[][];
      } catch {
        stored[item.label] = [];
      }
    }
  }
  return stored;
};

function App() {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [period, setPeriod] = useState("Last 30 days");
  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [userName, setUserName] = useState(
    () => localStorage.getItem("erp-user-name") ?? "",
  );
  const [workspaceRecords, setWorkspaceRecords] = useState<WorkspaceRecords>(readWorkspaceRecords);
  useEffect(() => {
    const refreshWorkspace = () => setWorkspaceRecords(readWorkspaceRecords());
    window.addEventListener("erp-data-changed", refreshWorkspace);
    return () => window.removeEventListener("erp-data-changed", refreshWorkspace);
  }, []);
  const saveUserName = (name: string) => {
    setUserName(name);
    localStorage.setItem("erp-user-name", name);
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "is-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Boxes size={20} />
          </div>
          <div>
            <strong>
              Enterprise<span>Flow</span>
            </strong>
            <small>ERP OPERATIONS</small>
          </div>
          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>
        <div className="company-switcher">
          <div className="company-icon">
            <Building2 size={18} />
          </div>
          <div>
            <small>Workspace</small>
            <strong>EnterpriseFlow</strong>
          </div>
          <ChevronDown size={15} />
        </div>
        <nav>
          {navGroups.map((group) => (
            <div className="nav-group" key={group.title}>
              <span className="nav-label">{group.title}</span>
              {group.items.map(({ label, icon: Icon }) => (
                <button
                  className={`nav-item ${activeItem === label ? "active" : ""}`}
                  key={label}
                  onClick={() => {
                    setActiveItem(label);
                    setSidebarOpen(false);
                  }}
                >
                  <Icon size={17} />
                  <span>{label}</span>
                  {label === "Purchases" && <em>3</em>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button
            className={`nav-item ${activeItem === "Settings" ? "active" : ""}`}
            onClick={() => {
              setActiveItem("Settings");
              setSidebarOpen(false);
            }}
          >
            <Settings size={17} />
            Settings
          </button>
          <div className="user-card">
            <div className="avatar">
              {userName ? userName.slice(0, 2).toUpperCase() : "YN"}
            </div>
            <div>
              <strong>{userName || "Your account"}</strong>
              <small>{userName ? "Workspace member" : "Profile not set"}</small>
            </div>
            <ChevronDown size={14} />
          </div>
        </div>
      </aside>
      <button
        className="floating-ai-button"
        onClick={() => setActiveItem("AI Assistant")}
        aria-label="Open AI Assistant"
        title="AI Assistant"
      >
        <Bot size={21} />
      </button>

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={21} />
          </button>
          <div className="breadcrumbs">
            <span>Workspace</span>
            <span>/</span>
            <strong>{activeItem}</strong>
          </div>
          <div className="top-actions">
            <div className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search your records..."
              />
            </div>
            <button
              className="icon-button notification-button"
              onClick={() => setShowNotifications(!showNotifications)}
              aria-label="Show notifications"
            >
              <Bell size={19} />
            </button>
            {showNotifications && (
              <div className="notification-popover">
                <strong>No notifications</strong>
                <p>Your activity alerts will appear here.</p>
              </div>
            )}
            <div className="top-avatar">
              {userName ? userName.slice(0, 2).toUpperCase() : "YN"}
            </div>
          </div>
        </header>

        <div className="content-wrap">
          {activeItem === "Dashboard" ? (
            <EmptyDashboard userName={userName} onSaveName={saveUserName} records={workspaceRecords} />
          ) : activeItem === "AI Assistant" ? (
            <AiAssistant records={workspaceRecords} />
          ) : activeItem === "Bills / Invoices" ? (
            <EnterpriseBillingView />
          ) : activeItem === "__legacy" ? (
            <>
              <section className="welcome-row">
                <div>
                  <p className="eyebrow">Tuesday, 01 September 2026</p>
                  <h1>
                    Good morning, Admin <span>👋</span>
                  </h1>
                  <p className="subheading">
                    Here is what is happening across your business today.
                  </p>
                </div>
                <button className="primary-button">
                  <Sparkles size={16} />
                  Create new <ChevronDown size={15} />
                </button>
              </section>
              <section className="insight-banner">
                <div className="insight-icon">
                  <Sparkles size={19} />
                </div>
                <div>
                  <strong>Operations are looking healthy</strong>
                  <p>
                    Revenue is up 12.4% this month. You have{" "}
                    <b>8 low-stock products</b> that may need attention.
                  </p>
                </div>
                <button>
                  View inventory <ArrowUpRight size={15} />
                </button>
              </section>
              <div className="section-heading">
                <div>
                  <h2>Business overview</h2>
                  <p>Key performance indicators across your organization</p>
                </div>
                <div className="period-select">
                  <span>Period</span>
                  <select
                    value={period}
                    onChange={(event) => setPeriod(event.target.value)}
                  >
                    <option>Last 30 days</option>
                    <option>Last 7 days</option>
                    <option>This year</option>
                  </select>
                  <ChevronDown size={14} />
                </div>
              </div>
              <section className="kpi-grid">
                <div className="kpi-card revenue">
                  <div className="kpi-top">
                    <span className="kpi-icon">
                      <CircleDollarSign size={18} />
                    </span>
                    <span className="trend positive">
                      <ArrowUpRight size={14} />
                      12.4%
                    </span>
                  </div>
                  <p>Total revenue</p>
                  <strong>
                    Rs 2.45 <small>M</small>
                  </strong>
                  <span className="comparison">vs Rs 2.18M last month</span>
                </div>
                <div className="kpi-card orders">
                  <div className="kpi-top">
                    <span className="kpi-icon">
                      <ShoppingCart size={18} />
                    </span>
                    <span className="trend positive">
                      <ArrowUpRight size={14} />
                      8.2%
                    </span>
                  </div>
                  <p>Total orders</p>
                  <strong>1,284</strong>
                  <span className="comparison">vs 1,186 last month</span>
                </div>
                <div className="kpi-card stock">
                  <div className="kpi-top">
                    <span className="kpi-icon">
                      <Package size={18} />
                    </span>
                    <span className="trend negative">
                      <ArrowDownRight size={14} />
                      2.1%
                    </span>
                  </div>
                  <p>Inventory value</p>
                  <strong>
                    Rs 8.2 <small>M</small>
                  </strong>
                  <span className="comparison">vs Rs 8.4M last month</span>
                </div>
                <div className="kpi-card profit">
                  <div className="kpi-top">
                    <span className="kpi-icon">
                      <FileBarChart size={18} />
                    </span>
                    <span className="trend positive">
                      <ArrowUpRight size={14} />
                      14.8%
                    </span>
                  </div>
                  <p>Net profit</p>
                  <strong>
                    Rs 640 <small>K</small>
                  </strong>
                  <span className="comparison">vs Rs 558K last month</span>
                </div>
              </section>

              <section className="dashboard-grid">
                <div className="panel sales-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Revenue overview</h2>
                      <p>Monthly sales performance</p>
                    </div>
                    <div className="legend">
                      <span>
                        <i className="sales-dot" />
                        Revenue
                      </span>
                      <span>
                        <i className="purchase-dot" />
                        Purchases
                      </span>
                    </div>
                  </div>
                  <div className="chart">
                    <div className="chart-y">
                      <span>500k</span>
                      <span>400k</span>
                      <span>300k</span>
                      <span>200k</span>
                      <span>100k</span>
                      <span>0</span>
                    </div>
                    <div className="chart-area">
                      <div className="grid-lines">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                      <svg
                        viewBox="0 0 720 230"
                        preserveAspectRatio="none"
                        aria-label="Revenue chart"
                      >
                        <defs>
                          <linearGradient
                            id="areaFill"
                            x1="0"
                            x2="0"
                            y1="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#168f88"
                              stopOpacity=".19"
                            />
                            <stop
                              offset="100%"
                              stopColor="#168f88"
                              stopOpacity="0"
                            />
                          </linearGradient>
                        </defs>
                        <path
                          className="area"
                          d="M0,180 C35,160 50,168 82,143 S130,140 158,150 S200,110 238,126 S285,108 316,115 S365,78 398,92 S450,76 478,87 S530,52 556,65 S600,46 636,57 S680,31 720,37 V230 H0 Z"
                        />
                        <path
                          className="line sales-line"
                          d="M0,180 C35,160 50,168 82,143 S130,140 158,150 S200,110 238,126 S285,108 316,115 S365,78 398,92 S450,76 478,87 S530,52 556,65 S600,46 636,57 S680,31 720,37"
                        />
                        <path
                          className="line purchase-line"
                          d="M0,198 C36,190 55,199 82,181 S130,177 158,188 S205,165 238,178 S285,151 316,162 S365,145 398,155 S448,134 478,143 S530,122 556,130 S603,110 636,121 S680,92 720,105"
                        />
                      </svg>
                      <div className="chart-x">
                        <span>Mar</span>
                        <span>Apr</span>
                        <span>May</span>
                        <span>Jun</span>
                        <span>Jul</span>
                        <span>Aug</span>
                        <span>Sep</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="panel top-products">
                  <div className="panel-heading">
                    <div>
                      <h2>Top products</h2>
                      <p>Best performers this month</p>
                    </div>
                    <button className="text-button">
                      View all <ArrowUpRight size={14} />
                    </button>
                  </div>
                  <div className="product-list">
                    <div className="product-row">
                      <span className="product-index">01</span>
                      <div className="product-thumb printer">▦</div>
                      <div className="product-name">
                        <strong>HP LaserJet M404</strong>
                        <span>Printers</span>
                      </div>
                      <div className="product-sales">
                        <strong>245</strong>
                        <span>units sold</span>
                      </div>
                    </div>
                    <div className="product-row">
                      <span className="product-index">02</span>
                      <div className="product-thumb toner">▧</div>
                      <div className="product-name">
                        <strong>Canon 054 Toner</strong>
                        <span>Consumables</span>
                      </div>
                      <div className="product-sales">
                        <strong>187</strong>
                        <span>units sold</span>
                      </div>
                    </div>
                    <div className="product-row">
                      <span className="product-index">03</span>
                      <div className="product-thumb laptop">▱</div>
                      <div className="product-name">
                        <strong>Lenovo ThinkPad E14</strong>
                        <span>Computers</span>
                      </div>
                      <div className="product-sales">
                        <strong>96</strong>
                        <span>units sold</span>
                      </div>
                    </div>
                    <div className="product-row">
                      <span className="product-index">04</span>
                      <div className="product-thumb keyboard">⌨</div>
                      <div className="product-name">
                        <strong>Logitech K380</strong>
                        <span>Accessories</span>
                      </div>
                      <div className="product-sales">
                        <strong>82</strong>
                        <span>units sold</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="panel transactions-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Recent transactions</h2>
                    <p>Latest activity across your business</p>
                  </div>
                  <button className="text-button">
                    View all transactions <ArrowUpRight size={14} />
                  </button>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Reference</th>
                        <th>Details</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th> </th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((transaction) => (
                        <tr key={transaction.id}>
                          <td>
                            <span
                              className={`transaction-icon ${transaction.color}`}
                            >
                              {transaction.type === "Invoice" ? (
                                <FileText size={15} />
                              ) : transaction.type === "Payment received" ? (
                                <WalletCards size={15} />
                              ) : transaction.type === "Purchase order" ? (
                                <ShoppingCart size={15} />
                              ) : (
                                <Truck size={15} />
                              )}
                            </span>
                            <strong>{transaction.id}</strong>
                          </td>
                          <td>
                            <strong>{transaction.type}</strong>
                            <span>{transaction.name}</span>
                          </td>
                          <td>
                            <strong>{transaction.amount}</strong>
                            <span>01 Sep 2026</span>
                          </td>
                          <td>
                            <span className={`status ${transaction.color}`}>
                              {transaction.status}
                            </span>
                          </td>
                          <td>
                            <button
                              className="more-button"
                              aria-label={`More options for ${transaction.id}`}
                            >
                              •••
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          ) : (
            <ModuleView key={activeItem} module={activeItem} search={search} records={workspaceRecords[activeItem] ?? []} onRecordsChange={(nextRecords) => { setWorkspaceRecords((current) => ({ ...current, [activeItem]: nextRecords })); localStorage.setItem(`erp-records-${activeItem}`, JSON.stringify(nextRecords)); }} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
