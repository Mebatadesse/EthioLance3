
import { useMemo, useState } from "react";
import {
  LayoutDashboard, Users, BriefcaseBusiness, UserRound, Wallet,
  FileText, Star, Flag, Settings, Search, Bell, Menu, X, LogOut,
  ChevronDown, TrendingUp, ArrowUpRight, MoreHorizontal,
  CheckCircle2, Clock3, ShieldCheck, Eye, BadgeCheck, Ban,
  AlertTriangle, Activity, BarChart3, CreditCard, Receipt,
  MessageSquare, CircleDollarSign, RefreshCw, Download,
  Filter, CalendarDays, LockKeyhole, Globe, Server,
  UserCheck, Handshake, ClipboardList, ChartNoAxesCombined,
  CircleHelp, Plus, ExternalLink, ChevronRight, FileWarning,
  CircleCheck, CircleX, Info, Landmark, History, SearchCheck
} from "lucide-react";

import "./AdminDashboard.css";

const NAVIGATION = [
  {
    title: "MAIN",
    items: [
      { id: "overview", label: "Overview", icon: LayoutDashboard },
    ],
  },
  {
    title: "USER MANAGEMENT",
    items: [
      { id: "users", label: "All Users", icon: Users },
      { id: "freelancers", label: "Freelancers", icon: UserRound },
      { id: "clients", label: "Clients", icon: UserCheck },
    ],
  },
  {
    title: "PLATFORM MANAGEMENT",
    items: [
      { id: "jobs", label: "Job Management", icon: BriefcaseBusiness },
      { id: "proposals", label: "Proposals", icon: FileText },
      { id: "contracts", label: "Contracts", icon: Handshake },
      { id: "milestones", label: "Milestones", icon: ClipboardList },
      { id: "payments", label: "Payments", icon: Wallet },
      { id: "transactions", label: "Transaction History", icon: Receipt },
      { id: "escrow", label: "Escrow Management", icon: Landmark },
    ],
  },
  {
    title: "TRUST & SAFETY",
    items: [
      { id: "disputes", label: "Disputes", icon: AlertTriangle },
      { id: "reviews", label: "Reviews", icon: Star },
      { id: "reports", label: "Reported Content", icon: Flag },
    ],
  },
  {
    title: "REPORTS & SYSTEM",
    items: [
      { id: "analytics", label: "Analytics", icon: ChartNoAxesCombined },
      { id: "activity", label: "Activity Logs", icon: Activity },
      { id: "security", label: "Security & Access", icon: ShieldCheck },
      { id: "settings", label: "Settings", icon: Settings },
    ],
  },
];

const INITIAL_USERS = [
  {
    id: "USR-001",
    name: "Abebe Kebede",
    email: "abebe@example.com",
    role: "FREELANCER",
    status: "ACTIVE",
    verified: true,
    joined: "2026-10-12",
  },
  {
    id: "USR-002",
    name: "Marta Tesfaye",
    email: "marta@example.com",
    role: "CLIENT",
    status: "ACTIVE",
    verified: true,
    joined: "2026-10-15",
  },
  {
    id: "USR-003",
    name: "Dawit Alemu",
    email: "dawit@example.com",
    role: "FREELANCER",
    status: "PENDING",
    verified: false,
    joined: "2026-10-20",
  },
  {
    id: "USR-004",
    name: "Sara Mohammed",
    email: "sara@example.com",
    role: "CLIENT",
    status: "ACTIVE",
    verified: false,
    joined: "2026-10-22",
  },
  {
    id: "USR-005",
    name: "Yonas Girma",
    email: "yonas@example.com",
    role: "FREELANCER",
    status: "SUSPENDED",
    verified: false,
    joined: "2026-10-25",
  },
];

const INITIAL_JOBS = [
  {
    id: "JOB-001",
    title: "E-commerce Website Development",
    client: "Marta Tesfaye",
    category: "Web Development",
    budget: "ETB 25,000",
    status: "OPEN",
    date: "2026-11-01",
  },
  {
    id: "JOB-002",
    title: "Mobile App UI Design",
    client: "Sara Mohammed",
    category: "UI/UX Design",
    budget: "ETB 12,000",
    status: "IN_PROGRESS",
    date: "2026-11-02",
  },
  {
    id: "JOB-003",
    title: "Database Management System",
    client: "Marta Tesfaye",
    category: "Database",
    budget: "ETB 18,000",
    status: "COMPLETED",
    date: "2026-11-03",
  },
];

const INITIAL_TRANSACTIONS = [
  {
    id: "TXN-001",
    paymentId: "PAY-001",
    user: "Abebe Kebede",
    milestone: "Frontend Development",
    type: "ESCROW_HOLD",
    amount: 12000,
    status: "COMPLETED",
    date: "2026-11-01",
  },
  {
    id: "TXN-002",
    paymentId: "PAY-002",
    user: "Marta Tesfaye",
    milestone: "Website Design",
    type: "DEPOSIT",
    amount: 8000,
    status: "COMPLETED",
    date: "2026-11-02",
  },
  {
    id: "TXN-003",
    paymentId: "PAY-003",
    user: "Abebe Kebede",
    milestone: "Backend Development",
    type: "ESCROW_RELEASE",
    amount: 10000,
    status: "PENDING",
    date: "2026-11-03",
  },
  {
    id: "TXN-004",
    paymentId: "PAY-004",
    user: "Sara Mohammed",
    milestone: "Platform service fee",
    type: "PLATFORM_FEE",
    amount: 1000,
    status: "COMPLETED",
    date: "2026-11-04",
  },
];

const INITIAL_DISPUTES = [
  {
    id: "DSP-001",
    title: "Incomplete website delivery",
    client: "Marta Tesfaye",
    freelancer: "Abebe Kebede",
    contract: "CON-001",
    milestone: "Frontend Development",
    escrow: 12000,
    status: "OPEN",
    reason: "",
    justification: "",
    chat: [
      "Client: The agreed frontend work is incomplete.",
      "Freelancer: I have submitted the latest version.",
    ],
  },
  {
    id: "DSP-002",
    title: "Payment disagreement",
    client: "Sara Mohammed",
    freelancer: "Dawit Alemu",
    contract: "CON-002",
    milestone: "UI Design",
    escrow: 5000,
    status: "UNDER_REVIEW",
    reason: "",
    justification: "",
    chat: [
      "Client: I need clarification about the delivered design.",
      "Freelancer: The design follows the approved requirements.",
    ],
  },
];

const INITIAL_ACTIVITY = [
  {
    id: "LOG-001",
    actor: "Admin User",
    action: "Admin dashboard opened",
    category: "SECURITY",
    date: "2026-11-10 09:30",
  },
  {
    id: "LOG-002",
    actor: "Abebe Kebede",
    action: "Freelancer profile updated",
    category: "USER",
    date: "2026-11-10 10:15",
  },
  {
    id: "LOG-003",
    actor: "Marta Tesfaye",
    action: "New job created",
    category: "JOB",
    date: "2026-11-10 11:20",
  },
];

const INITIAL_PROPOSALS = [
  {
    id: "PROP-001",
    job: "E-commerce Website Development",
    freelancer: "Abebe Kebede",
    bid: "ETB 22,000",
    status: "PENDING",
    date: "2026-11-02",
  },
  {
    id: "PROP-002",
    job: "Mobile App UI Design",
    freelancer: "Dawit Alemu",
    bid: "ETB 10,000",
    status: "ACCEPTED",
    date: "2026-11-03",
  },
];

const INITIAL_CONTRACTS = [
  {
    id: "CON-001",
    title: "E-commerce Website",
    client: "Marta Tesfaye",
    freelancer: "Abebe Kebede",
    amount: "ETB 25,000",
    status: "ACTIVE",
    date: "2026-11-02",
  },
  {
    id: "CON-002",
    title: "Mobile App Design",
    client: "Sara Mohammed",
    freelancer: "Dawit Alemu",
    amount: "ETB 12,000",
    status: "DISPUTED",
    date: "2026-11-03",
  },
];

const INITIAL_MILESTONES = [
  {
    id: "MIL-001",
    contract: "CON-001",
    title: "Frontend Development",
    amount: "ETB 12,000",
    status: "IN_PROGRESS",
    due: "2026-11-20",
  },
  {
    id: "MIL-002",
    contract: "CON-001",
    title: "Backend Development",
    amount: "ETB 13,000",
    status: "PENDING",
    due: "2026-11-30",
  },
];

const INITIAL_REPORTS = [
  {
    id: "REP-001",
    reporter: "Marta Tesfaye",
    target: "Abebe Kebede",
    type: "USER",
    reason: "Inappropriate communication",
    status: "PENDING",
    date: "2026-11-05",
  },
  {
    id: "REP-002",
    reporter: "Abebe Kebede",
    target: "Job JOB-003",
    type: "JOB",
    reason: "Suspicious job description",
    status: "UNDER_REVIEW",
    date: "2026-11-06",
  },
];

const INITIAL_REVIEWS = [
  {
    id: "REV-001",
    reviewer: "Marta Tesfaye",
    reviewed: "Abebe Kebede",
    rating: 5,
    comment: "Excellent communication and delivery.",
    status: "VISIBLE",
    date: "2026-11-04",
  },
  {
    id: "REV-002",
    reviewer: "Sara Mohammed",
    reviewed: "Dawit Alemu",
    rating: 2,
    comment: "The delivery did not meet expectations.",
    status: "FLAGGED",
    date: "2026-11-05",
  },
];

const INITIAL_PAYMENTS = [
  {
    id: "PAY-001",
    transaction: "TXN-001",
    user: "Abebe Kebede",
    amount: "ETB 12,000",
    provider: "Chapa",
    status: "COMPLETED",
    date: "2026-11-01",
  },
  {
    id: "PAY-002",
    transaction: "TXN-002",
    user: "Marta Tesfaye",
    amount: "ETB 8,000",
    provider: "Chapa",
    status: "COMPLETED",
    date: "2026-11-02",
  },
];

const formatETB = (amount) =>
  new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: "ETB",
    maximumFractionDigits: 2,
  }).format(amount);

const PAGE_INFO = {
  overview: ["Platform Overview", "Monitor the EthioLance marketplace."],
  users: ["All Users", "Manage client and freelancer accounts."],
  freelancers: ["Freelancers", "Review and manage freelancer accounts."],
  clients: ["Clients", "Manage client accounts and activity."],
  jobs: ["Job Management", "Monitor jobs posted on the platform."],
  proposals: ["Proposals", "Monitor freelancer bids and proposals."],
  contracts: ["Contracts", "Review agreements between clients and freelancers."],
  milestones: ["Milestones", "Track contract milestones and delivery."],
  payments: ["Payments", "Monitor payment records and provider status."],
  transactions: ["Transaction History", "Review the platform financial ledger."],
  escrow: ["Escrow Management", "Monitor deposits, holds, releases, and refunds."],
  disputes: ["Dispute Management", "Review cases and record administrative decisions."],
  reviews: ["Reviews", "Monitor ratings and feedback."],
  reports: ["Reported Content", "Review reported users and platform content."],
  analytics: ["Analytics & Reports", "Review marketplace growth and revenue indicators."],
  activity: ["Activity Logs", "Monitor platform activity records."],
  security: ["Security & Access", "Review access controls and security information."],
  settings: ["Platform Settings", "Review administrative settings."],
};

function StatusBadge({ status }) {
  const value = String(status || "UNKNOWN").replaceAll("_", " ");
  const className = String(status || "unknown").toLowerCase().replaceAll("_", "-");

  return (
    <span className={`admin-status admin-status-${className}`}>
      {value}
    </span>
  );
}

function EmptyState({ title = "No records found", description = "There is no data available for this section." }) {
  return (
    <div className="admin-empty-state">
      <div className="admin-empty-icon">
        <SearchCheck size={25} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function Modal({ title, subtitle, onClose, children }) {
  return (
    <div className="admin-modal-overlay" onMouseDown={onClose}>
      <div
        className="admin-modal"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="admin-modal-header">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button className="admin-icon-button" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <div className="admin-modal-body">{children}</div>
      </div>
    </div>
  );
}

function AdminDashboard({ admin, onLogout }) {
  const [activePage, setActivePage] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [modal, setModal] = useState(null);

  const [users, setUsers] = useState(INITIAL_USERS);
  const [jobs] = useState(INITIAL_JOBS);
  const [transactions] = useState(INITIAL_TRANSACTIONS);
  const [disputes, setDisputes] = useState(INITIAL_DISPUTES);
  const [activities] = useState(INITIAL_ACTIVITY);
  const [proposals] = useState(INITIAL_PROPOSALS);
  const [contracts] = useState(INITIAL_CONTRACTS);
  const [milestones] = useState(INITIAL_MILESTONES);
  const [payments] = useState(INITIAL_PAYMENTS);
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);

  const [userReason, setUserReason] = useState("");
  const [disputeDecision, setDisputeDecision] = useState("");
  const [disputeJustification, setDisputeJustification] = useState("");
  const [reviewNote, setReviewNote] = useState("");

  const [analyticsPeriod, setAnalyticsPeriod] = useState("30");
  const [chartAvailable, setChartAvailable] = useState(true);
  const [activityCategory, setActivityCategory] = useState("ALL");

  const pageInfo = PAGE_INFO[activePage] || PAGE_INFO.overview;

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("ALL");
    setDateFrom("");
    setDateTo("");
  };

  const allUsersCount = users.length;
  const freelancerCount = users.filter((u) => u.role === "FREELANCER").length;
  const clientCount = users.filter((u) => u.role === "CLIENT").length;
  const pendingUsers = users.filter((u) => u.status === "PENDING").length;
  const openDisputes = disputes.filter(
    (d) => d.status === "OPEN" || d.status === "UNDER_REVIEW"
  ).length;
  const pendingTransactions = transactions.filter(
    (t) => t.status === "PENDING"
  ).length;

  const visibleUsers = useMemo(() => {
    let result = users;

    if (activePage === "freelancers") {
      result = result.filter((u) => u.role === "FREELANCER");
    } else if (activePage === "clients") {
      result = result.filter((u) => u.role === "CLIENT");
    }

    return result.filter((item) => {
      const matchesSearch = [
        item.name,
        item.email,
        item.id,
        item.role,
      ].join(" ").toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" || item.status === statusFilter;

      const matchesDate =
        (!dateFrom || item.joined >= dateFrom) &&
        (!dateTo || item.joined <= dateTo);

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [users, activePage, search, statusFilter, dateFrom, dateTo]);

  const visibleTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const matchesSearch = [
        item.id,
        item.paymentId,
        item.user,
        item.milestone,
        item.type,
      ].join(" ").toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" || item.status === statusFilter;

      const matchesDate =
        (!dateFrom || item.date >= dateFrom) &&
        (!dateTo || item.date <= dateTo);

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [transactions, search, statusFilter, dateFrom, dateTo]);

  const visibleActivities = useMemo(() => {
    return activities.filter((item) => {
      const matchesSearch = [
        item.id,
        item.actor,
        item.action,
        item.category,
      ].join(" ").toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activityCategory === "ALL" || item.category === activityCategory;

      const activityDate = item.date.slice(0, 10);
      const matchesDate =
        (!dateFrom || activityDate >= dateFrom) &&
        (!dateTo || activityDate <= dateTo);

      return matchesSearch && matchesCategory && matchesDate;
    });
  }, [activities, search, activityCategory, dateFrom, dateTo]);

  const openUserAction = (user, action) => {
    setUserReason("");
    setModal({ type: "user-action", user, action });
  };

  const confirmUserAction = () => {
    if (!modal?.user || !modal?.action) return;

    if (
      (modal.action === "SUSPENDED" || modal.action === "FLAGGED") &&
      !userReason.trim()
    ) {
      showToast("Please provide a reason before continuing.");
      return;
    }

    setUsers((previous) =>
      previous.map((user) => {
        if (user.id !== modal.user.id) return user;

        if (modal.action === "VERIFIED") {
          return { ...user, verified: true };
        }

        return {
          ...user,
          status: modal.action,
        };
      })
    );

    showToast(
      `Demo action recorded: ${modal.user.name} â€” ${modal.action.replaceAll("_", " ")}.`
    );
    setModal(null);
  };

  const openDispute = (dispute) => {
    setDisputeDecision("");
    setDisputeJustification("");
    setModal({ type: "dispute", dispute });
  };

  const resolveDispute = () => {
    if (!disputeDecision) {
      showToast("Select a dispute decision.");
      return;
    }

    if (!disputeJustification.trim()) {
      showToast("Written justification is required.");
      return;
    }

    const selected = modal.dispute;

    setDisputes((previous) =>
      previous.map((item) =>
        item.id === selected.id
          ? {
            ...item,
            status: "RESOLVED",
            decision: disputeDecision,
            justification: disputeJustification,
          }
          : item
      )
    );

    showToast(
      "Demo decision recorded. No actual escrow payment was processed."
    );
    setModal(null);
  };

  const exportTransactionsCSV = () => {
    const headers = [
      "Transaction ID",
      "Payment ID",
      "User",
      "Milestone",
      "Type",
      "Amount ETB",
      "Status",
      "Date",
    ];

    const rows = visibleTransactions.map((item) => [
      item.id,
      item.paymentId,
      item.user,
      item.milestone,
      item.type,
      item.amount,
      item.status,
      item.date,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "ethiolance-transactions-demo.csv";
    link.click();

    URL.revokeObjectURL(url);
    showToast("Demo transaction CSV exported.");
  };

  const handleReportAction = (report, status) => {
    setReports((previous) =>
      previous.map((item) =>
        item.id === report.id ? { ...item, status } : item
      )
    );
    showToast(`Demo report status changed to ${status}.`);
  };

  const handleReviewAction = (review, status) => {
    setReviews((previous) =>
      previous.map((item) =>
        item.id === review.id ? { ...item, status } : item
      )
    );
    showToast(`Demo review status changed to ${status}.`);
  };

  const renderFilters = (showDate = false) => (
    <div className="admin-filter-bar">
      <div className="admin-filter-search">
        <Search size={17} />
        <input
          type="search"
          placeholder="Search records..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <select
        value={statusFilter}
        onChange={(event) => setStatusFilter(event.target.value)}
        aria-label="Filter by status"
      >
        <option value="ALL">All statuses</option>
        <option value="ACTIVE">Active</option>
        <option value="PENDING">Pending</option>
        <option value="COMPLETED">Completed</option>
        <option value="SUSPENDED">Suspended</option>
        <option value="OPEN">Open</option>
        <option value="RESOLVED">Resolved</option>
        <option value="FLAGGED">Flagged</option>
      </select>

      {showDate && (
        <>
          <label className="admin-date-filter">
            <CalendarDays size={15} />
            <input
              type="date"
              value={dateFrom}
              onChange={(event) => setDateFrom(event.target.value)}
              aria-label="Start date"
            />
          </label>
          <label className="admin-date-filter">
            <CalendarDays size={15} />
            <input
              type="date"
              value={dateTo}
              onChange={(event) => setDateTo(event.target.value)}
              aria-label="End date"
            />
          </label>
        </>
      )}

      <button className="admin-button admin-button-light" onClick={resetFilters}>
        <RefreshCw size={15} />
        Reset
      </button>
    </div>
  );

  const renderTable = (columns, rows, emptyTitle) => (
    <div className="admin-table-wrapper">
      {rows.length === 0 ? (
        <EmptyState title={emptyTitle || "No matching records"} />
      ) : (
        <div className="admin-table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column.key}>{column.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  {columns.map((column) => (
                    <td key={column.key}>
                      {column.render
                        ? column.render(row)
                        : row[column.key] ?? "â€”"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderUserPage = () => (
    <>
      <div className="admin-stat-grid">
        <StatCard label="Total Users" value={allUsersCount} icon={Users} />
        <StatCard label="Freelancers" value={freelancerCount} icon={UserRound} />
        <StatCard label="Clients" value={clientCount} icon={UserCheck} />
        <StatCard label="Pending Review" value={pendingUsers} icon={Clock3} />
      </div>

      <SectionCard
        title={pageInfo[0]}
        description="Manage account status and verification records."
      >
        {renderFilters(true)}
        {renderTable(
          [
            { key: "id", label: "User ID" },
            { key: "name", label: "Name" },
            { key: "email", label: "Email" },
            {
              key: "role",
              label: "Role",
              render: (row) => <StatusBadge status={row.role} />,
            },
            {
              key: "verified",
              label: "Verification",
              render: (row) => (
                <StatusBadge status={row.verified ? "VERIFIED" : "PENDING"} />
              ),
            },
            {
              key: "status",
              label: "Account Status",
              render: (row) => <StatusBadge status={row.status} />,
            },
            { key: "joined", label: "Joined" },
            {
              key: "actions",
              label: "Actions",
              render: (row) => (
                <div className="admin-table-actions">
                  {!row.verified && (
                    <button
                      className="admin-action-button"
                      title="Verify user"
                      onClick={() => openUserAction(row, "VERIFIED")}
                    >
                      <BadgeCheck size={16} />
                    </button>
                  )}
                  <button
                    className="admin-action-button"
                    title="Flag user"
                    onClick={() => openUserAction(row, "FLAGGED")}
                  >
                    <Flag size={16} />
                  </button>
                  <button
                    className="admin-action-button admin-action-danger"
                    title="Suspend user"
                    onClick={() => openUserAction(row, "SUSPENDED")}
                    disabled={row.status === "SUSPENDED"}
                  >
                    <Ban size={16} />
                  </button>
                  {row.status === "SUSPENDED" && (
                    <button
                      className="admin-action-button"
                      title="Reactivate user"
                      onClick={() => openUserAction(row, "ACTIVE")}
                    >
                      <RefreshCw size={16} />
                    </button>
                  )}
                </div>
              ),
            },
          ],
          visibleUsers,
          "No users match your filters"
        )}
      </SectionCard>
    </>
  );

  const renderTransactions = () => (
    <SectionCard
      title="Financial Ledger"
      description="Deposits, escrow holds, releases, refunds, and platform fees."
      action={
        <button
          className="admin-button admin-button-primary"
          onClick={exportTransactionsCSV}
        >
          <Download size={16} /> Export CSV
        </button>
      }
    >
      <div className="admin-info-banner">
        <Info size={18} />
        <span>
          Demo ledger records only. Platform fee policy is configured at 8â€“10%
          according to the project requirements.
        </span>
      </div>

      {renderFilters(true)}

      {renderTable(
        [
          { key: "id", label: "Transaction ID" },
          { key: "paymentId", label: "Payment ID" },
          { key: "user", label: "User" },
          { key: "milestone", label: "Milestone / Description" },
          {
            key: "type",
            label: "Transaction Type",
            render: (row) => <StatusBadge status={row.type} />,
          },
          {
            key: "amount",
            label: "Amount",
            render: (row) => <strong>{formatETB(row.amount)}</strong>,
          },
          {
            key: "status",
            label: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          { key: "date", label: "Date" },
          {
            key: "receipt",
            label: "Receipt",
            render: (row) => (
              <button
                className="admin-action-button"
                onClick={() =>
                  setModal({ type: "receipt", transaction: row })
                }
                title="View receipt"
              >
                <Receipt size={17} />
              </button>
            ),
          },
        ],
        visibleTransactions,
        "No transactions found for the selected date range"
      )}
    </SectionCard>
  );

  const renderDisputes = () => (
    <SectionCard
      title="Dispute Cases"
      description="Review case details and record a justified administrative decision."
    >
      <div className="admin-info-banner">
        <AlertTriangle size={18} />
        <span>
          Decisions in this frontend demo do not release or refund real escrow
          funds. Actual Chapa integration and user notifications require backend
          support.
        </span>
      </div>

      {renderFilters(false)}

      {renderTable(
        [
          { key: "id", label: "Case ID" },
          { key: "title", label: "Dispute" },
          { key: "client", label: "Client" },
          { key: "freelancer", label: "Freelancer" },
          { key: "contract", label: "Contract" },
          {
            key: "escrow",
            label: "Escrow Amount",
            render: (row) => formatETB(row.escrow),
          },
          {
            key: "status",
            label: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            key: "action",
            label: "Case Review",
            render: (row) => (
              <button
                className="admin-button admin-button-light admin-button-small"
                onClick={() => openDispute(row)}
              >
                <Eye size={15} /> Review
              </button>
            ),
          },
        ],
        disputes.filter((item) =>
          [item.id, item.title, item.client, item.freelancer]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase())
        ),
        "No dispute cases found"
      )}
    </SectionCard>
  );

  const renderActivity = () => (
    <SectionCard
      title="Platform Activity Records"
      description="Filter activity records by user, category, and date."
    >
      <div className="admin-filter-bar">
        <div className="admin-filter-search">
          <Search size={17} />
          <input
            placeholder="Search user or activity..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={activityCategory}
          onChange={(event) => setActivityCategory(event.target.value)}
        >
          <option value="ALL">All categories</option>
          <option value="USER">User</option>
          <option value="JOB">Job</option>
          <option value="PAYMENT">Payment</option>
          <option value="SECURITY">Security</option>
        </select>

        <input
          type="date"
          value={dateFrom}
          onChange={(event) => setDateFrom(event.target.value)}
        />
        <input
          type="date"
          value={dateTo}
          onChange={(event) => setDateTo(event.target.value)}
        />

        <button
          className="admin-button admin-button-light"
          onClick={() => {
            setSearch("");
            setDateFrom("");
            setDateTo("");
            setActivityCategory("ALL");
          }}
        >
          Reset
        </button>
      </div>

      {renderTable(
        [
          { key: "id", label: "Log ID" },
          { key: "actor", label: "User / Actor" },
          { key: "action", label: "Activity Description" },
          {
            key: "category",
            label: "Category",
            render: (row) => <StatusBadge status={row.category} />,
          },
          { key: "date", label: "Timestamp" },
        ],
        visibleActivities,
        "No activity records found"
      )}

      <div className="admin-info-banner">
        <Clock3 size={18} />
        <span>
          SRS requirement: if the live activity feed fails, show cached activity
          from the last five minutes. This demo uses sample records and does not
          implement a live feed or cache.
        </span>
      </div>
    </SectionCard>
  );

  const renderAnalytics = () => {
    const metrics = [
      { label: "Users", value: allUsersCount, change: "Demo records" },
      { label: "Freelancers", value: freelancerCount, change: "Demo records" },
      { label: "Clients", value: clientCount, change: "Demo records" },
      { label: "Completed Contracts", value: contracts.filter((c) => c.status === "COMPLETED").length, change: "Demo records" },
    ];

    const revenue = transactions
      .filter((item) => item.status === "COMPLETED")
      .reduce((total, item) => total + item.amount, 0);

    return (
      <>
        <div className="admin-analytics-toolbar">
          <label>
            <CalendarDays size={16} />
            <select
              value={analyticsPeriod}
              onChange={(event) => setAnalyticsPeriod(event.target.value)}
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="365">Last year</option>
            </select>
          </label>

          <button
            className="admin-button admin-button-light"
            onClick={() => setChartAvailable((value) => !value)}
          >
            <RefreshCw size={15} />
            Toggle chart preview
          </button>
        </div>

        <div className="admin-stat-grid">
          {metrics.map((metric) => (
            <StatCard
              key={metric.label}
              label={metric.label}
              value={metric.value}
              icon={TrendingUp}
              note={metric.change}
            />
          ))}
        </div>

        <SectionCard
          title="Revenue Flow"
          description={`Sample financial activity for the selected ${analyticsPeriod}-day period.`}
        >
          <div className="admin-revenue-highlight">
            <div>
              <span>Recorded completed transactions</span>
              <h2>{formatETB(revenue)}</h2>
              <small>Calculated from the sample ledger only</small>
            </div>
            <CircleDollarSign size={35} />
          </div>

          {chartAvailable ? (
            <div className="admin-chart-placeholder">
              <div className="admin-chart-bars">
                {[35, 60, 45, 78, 55, 90, 68, 48, 75, 95, 62, 82].map(
                  (height, index) => (
                    <div className="admin-chart-column" key={index}>
                      <span style={{ height: `${height}%` }} />
                    </div>
                  )
                )}
              </div>
              <div className="admin-chart-labels">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month) => (
                  <span key={month}>{month}</span>
                ))}
              </div>
            </div>
          ) : (
            <div className="admin-info-banner">
              <Info size={18} />
              Chart preview unavailable. The SRS requires a table fallback
              when chart rendering fails.
            </div>
          )}

          {!chartAvailable &&
            renderTable(
              [
                { key: "id", label: "Transaction" },
                { key: "date", label: "Date" },
                { key: "type", label: "Type" },
                { key: "amount", label: "Amount (ETB)" },
              ],
              transactions.map((item) => ({
                ...item,
                amount: item.amount.toLocaleString(),
              })),
              "No analytics data available"
            )}
        </SectionCard>

        <SectionCard
          title="Marketplace Categories"
          description="Sample distribution of job categories."
        >
          {renderTable(
            [
              { key: "category", label: "Category" },
              { key: "jobs", label: "Jobs" },
              { key: "activity", label: "Activity" },
            ],
            [
              { id: "1", category: "Web Development", jobs: 1, activity: "Sample" },
              { id: "2", category: "UI/UX Design", jobs: 1, activity: "Sample" },
              { id: "3", category: "Database", jobs: 1, activity: "Sample" },
            ],
            "No category data available"
          )}
        </SectionCard>
      </>
    );
  };

  const renderGenericPage = () => {
    const config = {
      jobs: {
        data: jobs,
        columns: [
          { key: "id", label: "Job ID" },
          { key: "title", label: "Job Title" },
          { key: "client", label: "Client" },
          { key: "category", label: "Category" },
          { key: "budget", label: "Budget" },
          { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          { key: "date", label: "Date" },
        ],
      },
      proposals: {
        data: proposals,
        columns: [
          { key: "id", label: "Proposal ID" },
          { key: "job", label: "Job" },
          { key: "freelancer", label: "Freelancer" },
          { key: "bid", label: "Bid Amount" },
          { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          { key: "date", label: "Date" },
        ],
      },
      contracts: {
        data: contracts,
        columns: [
          { key: "id", label: "Contract ID" },
          { key: "title", label: "Contract" },
          { key: "client", label: "Client" },
          { key: "freelancer", label: "Freelancer" },
          { key: "amount", label: "Amount" },
          { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          { key: "date", label: "Date" },
        ],
      },
      milestones: {
        data: milestones,
        columns: [
          { key: "id", label: "Milestone ID" },
          { key: "contract", label: "Contract" },
          { key: "title", label: "Milestone" },
          { key: "amount", label: "Amount" },
          { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          { key: "due", label: "Due Date" },
        ],
      },
      payments: {
        data: payments,
        columns: [
          { key: "id", label: "Payment ID" },
          { key: "transaction", label: "Transaction" },
          { key: "user", label: "User" },
          { key: "amount", label: "Amount" },
          { key: "provider", label: "Provider" },
          { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          { key: "date", label: "Date" },
        ],
      },
      escrow: {
        data: transactions.filter((item) =>
          ["ESCROW_HOLD", "ESCROW_RELEASE"].includes(item.type)
        ),
        columns: [
          { key: "id", label: "Ledger ID" },
          { key: "paymentId", label: "Payment ID" },
          { key: "user", label: "User" },
          { key: "milestone", label: "Milestone" },
          { key: "type", label: "Escrow Action", render: (r) => <StatusBadge status={r.type} /> },
          { key: "amount", label: "Amount (ETB)", render: (r) => formatETB(r.amount) },
          { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
        ],
      },
      reviews: {
        data: reviews,
        columns: [
          { key: "id", label: "Review ID" },
          { key: "reviewer", label: "Reviewer" },
          { key: "reviewed", label: "Reviewed User" },
          { key: "rating", label: "Rating", render: (r) => <span className="admin-rating">â˜… {r.rating}/5</span> },
          { key: "comment", label: "Comment" },
          { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          {
            key: "actions",
            label: "Actions",
            render: (r) => (
              <div className="admin-table-actions">
                <button
                  className="admin-action-button"
                  title="Make visible"
                  onClick={() => handleReviewAction(r, "VISIBLE")}
                >
                  <Eye size={16} />
                </button>
                <button
                  className="admin-action-button admin-action-danger"
                  title="Flag review"
                  onClick={() => handleReviewAction(r, "FLAGGED")}
                >
                  <Flag size={16} />
                </button>
              </div>
            ),
          },
        ],
      },
      reports: {
        data: reports,
        columns: [
          { key: "id", label: "Report ID" },
          { key: "reporter", label: "Reporter" },
          { key: "target", label: "Reported Item" },
          { key: "type", label: "Type" },
          { key: "reason", label: "Reason" },
          { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
          {
            key: "actions",
            label: "Actions",
            render: (r) => (
              <div className="admin-table-actions">
                <button
                  className="admin-action-button"
                  title="Mark reviewed"
                  onClick={() => handleReportAction(r, "REVIEWED")}
                >
                  <CheckCircle2 size={16} />
                </button>
                <button
                  className="admin-action-button admin-action-danger"
                  title="Dismiss report"
                  onClick={() => handleReportAction(r, "DISMISSED")}
                >
                  <Ban size={16} />
                </button>
              </div>
            ),
          },
        ],
      },
    };

    const current = config[activePage];

    if (!current) return renderSystemPage();

    const filtered = current.data.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    return (
      <SectionCard
        title={pageInfo[0]}
        description={pageInfo[1]}
      >
        {renderFilters(false)}
        {renderTable(current.columns, filtered, `No ${pageInfo[0].toLowerCase()} found`)}
      </SectionCard>
    );
  };

  const renderSystemPage = () => {
    if (activePage === "security") {
      return (
        <>
          <div className="admin-stat-grid">
            <StatCard label="Admin Role" value="ADMIN" icon={ShieldCheck} />
            <StatCard label="Access Control" value="RBAC" icon={LockKeyhole} />
            <StatCard label="Session Policy" value="7 Days*" icon={Clock3} />
            <StatCard label="Environment" value="Demo UI" icon={Server} />
          </div>

          <SectionCard title="Security & Access" description="Administrative access information.">
            <div className="admin-settings-list">
              <SettingRow
                icon={ShieldCheck}
                title="Role-based access control"
                description="Admin-only dashboard access is checked by the existing login flow."
                value="Configured in login flow"
              />
              <SettingRow
                icon={LockKeyhole}
                title="Authentication"
                description="The existing application uses JWT authentication."
                value="Backend dependent"
              />
              <SettingRow
                icon={History}
                title="Session termination"
                description="Suspending an active user should terminate their session through backend support."
                value="Not connected"
              />
              <SettingRow
                icon={Globe}
                title="Admin access audit"
                description="Production access events should be recorded by the backend."
                value="Demo records"
              />
            </div>
            <p className="admin-small-note">
              *The seven-day session value reflects the existing backend configuration.
              This page does not change authentication or backend security.
            </p>
          </SectionCard>
        </>
      );
    }

    return (
      <SectionCard title="Platform Settings" description="EthioLance administrative configuration overview.">
        <div className="admin-settings-list">
          <SettingRow
            icon={Globe}
            title="Platform name"
            description="Marketplace identity."
            value="EthioLance"
          />
          <SettingRow
            icon={Landmark}
            title="Payment provider"
            description="Payment integration scope."
            value="Chapa Sandbox"
          />
          <SettingRow
            icon={CircleDollarSign}
            title="Platform fee"
            description="The SRS specifies a platform fee range of 8â€“10%."
            value="8â€“10%"
          />
          <SettingRow
            icon={MessageSquare}
            title="Platform languages"
            description="Supported interface languages."
            value="English / Amharic"
          />
          <SettingRow
            icon={ShieldCheck}
            title="Identity verification"
            description="Fayda integration is outside the current project scope."
            value="Out of scope"
          />
        </div>
        <div className="admin-info-banner">
          <Info size={18} />
          <span>
            These settings are informational UI values. Editing and saving
            production configuration requires dedicated backend endpoints.
          </span>
        </div>
      </SectionCard>
    );
  };

  const renderOverview = () => (
    <>
      <div className="admin-welcome-banner">
        <div>
          <span className="admin-eyebrow">ADMINISTRATION CENTER</span>
          <h2>Welcome back, {admin?.firstName || admin?.name || "Admin"}!</h2>
          <p>
            Monitor users, marketplace operations, payments, and platform activity.
          </p>
          <button
            className="admin-button admin-button-dark"
            onClick={() => setActivePage("analytics")}
          >
            View analytics <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="admin-welcome-decoration">
          <ShieldCheck size={90} strokeWidth={1.2} />
        </div>
      </div>

      <div className="admin-demo-notice">
        <Info size={17} />
        <span>
          Frontend demonstration: the displayed records are sample data, not live
          database statistics.
        </span>
      </div>

      <div className="admin-stat-grid">
        <StatCard
          label="Total Users"
          value={allUsersCount}
          icon={Users}
          note="Sample records"
        />
        <StatCard
          label="Freelancers"
          value={freelancerCount}
          icon={UserRound}
          note="Sample records"
        />
        <StatCard
          label="Clients"
          value={clientCount}
          icon={UserCheck}
          note="Sample records"
        />
        <StatCard
          label="Open Disputes"
          value={openDisputes}
          icon={AlertTriangle}
          note="Requires attention"
          warning
        />
      </div>

      <div className="admin-overview-grid">
        <SectionCard
          title="Platform Activity"
          description="Recent sample activity records."
          action={
            <button
              className="admin-text-button"
              onClick={() => setActivePage("activity")}
            >
              View all <ChevronRight size={15} />
            </button>
          }
        >
          <div className="admin-activity-list">
            {activities.slice(0, 4).map((item) => (
              <div className="admin-activity-item" key={item.id}>
                <div className="admin-activity-icon">
                  <Activity size={17} />
                </div>
                <div>
                  <strong>{item.action}</strong>
                  <p>{item.actor} Â· {item.date}</p>
                </div>
                <StatusBadge status={item.category} />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Pending Attention"
          description="Items requiring administrative review."
        >
          <div className="admin-attention-list">
            <AttentionItem
              icon={Clock3}
              label="Users pending review"
              value={pendingUsers}
              onClick={() => setActivePage("users")}
            />
            <AttentionItem
              icon={AlertTriangle}
              label="Open disputes"
              value={openDisputes}
              onClick={() => setActivePage("disputes")}
            />
            <AttentionItem
              icon={Wallet}
              label="Pending transactions"
              value={pendingTransactions}
              onClick={() => setActivePage("transactions")}
            />
            <AttentionItem
              icon={Flag}
              label="Pending reports"
              value={reports.filter((r) => r.status === "PENDING").length}
              onClick={() => setActivePage("reports")}
            />
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="Quick Actions"
        description="Navigate to frequently used administrative functions."
      >
        <div className="admin-quick-actions">
          {[
            { label: "Manage Users", icon: Users, page: "users" },
            { label: "Review Disputes", icon: AlertTriangle, page: "disputes" },
            { label: "Transaction Ledger", icon: Receipt, page: "transactions" },
            { label: "View Analytics", icon: BarChart3, page: "analytics" },
          ].map((action) => (
            <button
              className="admin-quick-action"
              key={action.page}
              onClick={() => setActivePage(action.page)}
            >
              <action.icon size={21} />
              <span>{action.label}</span>
              <ArrowUpRight size={16} />
            </button>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Platform Configuration" description="Project-level configuration summary.">
        <div className="admin-config-grid">
          <div><span>Platform</span><strong>EthioLance</strong></div>
          <div><span>Payment provider</span><strong>Chapa Sandbox</strong></div>
          <div><span>Supported languages</span><strong>English & Amharic</strong></div>
          <div><span>Platform fee</span><strong>8â€“10%</strong></div>
        </div>
      </SectionCard>
    </>
  );

  const renderContent = () => {
    if (activePage === "overview") return renderOverview();
    if (["users", "freelancers", "clients"].includes(activePage)) return renderUserPage();
    if (activePage === "transactions") return renderTransactions();
    if (activePage === "disputes") return renderDisputes();
    if (activePage === "activity") return renderActivity();
    if (activePage === "analytics") return renderAnalytics();
    return renderGenericPage();
  };

  return (
    <div className="ethio-admin-dashboard">
      {sidebarOpen && (
        <button
          className="admin-mobile-overlay"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`admin-sidebar ${sidebarOpen ? "admin-sidebar-open" : ""}`}>
        <div className="admin-brand">
          <div className="admin-brand-mark"><img src="/ethiolance-emblem.png" alt="EthioLance logo" /></div>
          <div>
            <h2>EthioLance</h2>
            <span>ADMINISTRATION</span>
          </div>
          <button
            className="admin-sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="admin-sidebar-label">WORKSPACE</div>

        <nav className="admin-navigation">
          {NAVIGATION.map((group) => (
            <div className="admin-nav-group" key={group.title}>
              <div className="admin-nav-group-title">{group.title}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`admin-nav-item ${activePage === item.id ? "active" : ""}`}
                    onClick={() => {
                      setActivePage(item.id);
                      setSearch("");
                      setStatusFilter("ALL");
                      setSidebarOpen(false);
                    }}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                    {item.id === "disputes" && openDisputes > 0 && (
                      <span className="admin-nav-count">{openDisputes}</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-admin-profile">
            <div className="admin-avatar">
              {(admin?.firstName || admin?.name || "A").charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>
                {admin?.firstName || admin?.name || "Administrator"}
              </strong>
              <span>Platform Admin</span>
            </div>
          </div>
          <button className="admin-logout-button" onClick={onLogout}>
            <LogOut size={17} />
            Sign out
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              className="admin-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>
            <div className="admin-breadcrumb">
              <span>Admin</span>
              <ChevronRight size={14} />
              <strong>{pageInfo[0]}</strong>
            </div>
          </div>

          <div className="admin-topbar-right">
            <div className="admin-topbar-search">
              <Search size={17} />
              <input
                placeholder="Search this page..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="admin-popover-wrapper">
              <button
                className="admin-icon-button admin-notification-button"
                onClick={() => {
                  setNotificationOpen((value) => !value);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
              >
                <Bell size={19} />
                {openDisputes > 0 && <span className="admin-notification-dot" />}
              </button>

              {notificationOpen && (
                <div className="admin-popover">
                  <h3>Notifications</h3>
                  <div className="admin-popover-item">
                    <AlertTriangle size={17} />
                    <span>{openDisputes} dispute cases need review.</span>
                  </div>
                  <div className="admin-popover-item">
                    <Clock3 size={17} />
                    <span>{pendingUsers} users are pending review.</span>
                  </div>
                  <div className="admin-popover-item">
                    <Wallet size={17} />
                    <span>{pendingTransactions} transactions are pending.</span>
                  </div>
                </div>
              )}
            </div>

            <div className="admin-popover-wrapper">
              <button
                className="admin-profile-trigger"
                onClick={() => {
                  setProfileOpen((value) => !value);
                  setNotificationOpen(false);
                }}
              >
                <div className="admin-avatar">
                  {(admin?.firstName || admin?.name || "A").charAt(0).toUpperCase()}
                </div>
                <span>{admin?.firstName || admin?.name || "Admin"}</span>
                <ChevronDown size={15} />
              </button>

              {profileOpen && (
                <div className="admin-popover admin-profile-popover">
                  <h3>Administrator</h3>
                  <p>{admin?.email || "Admin account"}</p>
                  <button onClick={onLogout}>
                    <LogOut size={16} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="admin-page-content">
          <div className="admin-page-heading">
            <div>
              <span className="admin-eyebrow">ETHIOLANCE ADMIN PANEL</span>
              <h1>{pageInfo[0]}</h1>
              <p>{pageInfo[1]}</p>
            </div>
            <div className="admin-page-date">
              <CalendarDays size={16} />
              <span>{new Date().toLocaleDateString()}</span>
            </div>
          </div>

          {renderContent()}

          <footer className="admin-footer">
            <span>Â© {new Date().getFullYear()} EthioLance</span>
            <span>Admin Dashboard Â· Frontend Demo</span>
          </footer>
        </div>
      </main>

      {modal?.type === "user-action" && (
        <Modal
          title={`${modal.action === "VERIFIED" ? "Verify" : modal.action === "ACTIVE" ? "Reactivate" : modal.action === "FLAGGED" ? "Flag" : "Suspend"} User`}
          subtitle={`Administrative action for ${modal.user.name}`}
          onClose={() => setModal(null)}
        >
          <div className="admin-modal-detail">
            <span>User</span>
            <strong>{modal.user.name}</strong>
            <span>Email</span>
            <strong>{modal.user.email}</strong>
            <span>Current status</span>
            <StatusBadge status={modal.user.status} />
          </div>

          {["SUSPENDED", "FLAGGED"].includes(modal.action) && (
            <label className="admin-form-field">
              <span>Reason <b>*</b></span>
              <textarea
                value={userReason}
                onChange={(event) => setUserReason(event.target.value)}
                placeholder="Enter the reason for this action..."
                rows={4}
              />
            </label>
          )}

          <div className="admin-modal-actions">
            <button className="admin-button admin-button-light" onClick={() => setModal(null)}>
              Cancel
            </button>
            <button className="admin-button admin-button-primary" onClick={confirmUserAction}>
              Confirm action
            </button>
          </div>
        </Modal>
      )}

      {modal?.type === "dispute" && (
        <Modal
          title="Review Dispute Case"
          subtitle={`${modal.dispute.id} Â· ${modal.dispute.title}`}
          onClose={() => setModal(null)}
        >
          <div className="admin-dispute-details">
            <div><span>Client</span><strong>{modal.dispute.client}</strong></div>
            <div><span>Freelancer</span><strong>{modal.dispute.freelancer}</strong></div>
            <div><span>Contract</span><strong>{modal.dispute.contract}</strong></div>
            <div><span>Milestone</span><strong>{modal.dispute.milestone}</strong></div>
            <div><span>Escrow amount</span><strong>{formatETB(modal.dispute.escrow)}</strong></div>
            <div><span>Case status</span><StatusBadge status={modal.dispute.status} /></div>
          </div>

          <h3 className="admin-modal-section-title">Project conversation records</h3>
          <div className="admin-chat-log">
            {modal.dispute.chat.map((message, index) => (
              <p key={index}>{message}</p>
            ))}
          </div>

          {modal.dispute.status !== "RESOLVED" ? (
            <>
              <label className="admin-form-field">
                <span>Administrative decision <b>*</b></span>
                <select
                  value={disputeDecision}
                  onChange={(event) => setDisputeDecision(event.target.value)}
                >
                  <option value="">Select a decision</option>
                  <option value="RELEASE_ESCROW">Release escrow to freelancer</option>
                  <option value="REFUND_CLIENT">Refund client</option>
                </select>
              </label>

              <label className="admin-form-field">
                <span>Written justification <b>*</b></span>
                <textarea
                  rows={4}
                  value={disputeJustification}
                  onChange={(event) => setDisputeJustification(event.target.value)}
                  placeholder="Explain the evidence and reason for your decision..."
                />
              </label>

              <div className="admin-info-banner">
                <AlertTriangle size={18} />
                <span>
                  Confirming records a demo decision only. Actual escrow
                  processing, Chapa failure handling, payment-pending escalation,
                  ticket closure, and notifications are not connected.
                </span>
              </div>

              <div className="admin-modal-actions">
                <button className="admin-button admin-button-light" onClick={() => setModal(null)}>
                  Cancel
                </button>
                <button className="admin-button admin-button-primary" onClick={resolveDispute}>
                  Confirm decision
                </button>
              </div>
            </>
          ) : (
            <div className="admin-info-banner">
              <CheckCircle2 size={18} />
              <span>
                Decision: {modal.dispute.decision?.replaceAll("_", " ")}.
                {modal.dispute.justification}
              </span>
            </div>
          )}
        </Modal>
      )}

      {modal?.type === "receipt" && (
        <Modal
          title="Transaction Receipt"
          subtitle="Demo transaction receipt"
          onClose={() => setModal(null)}
        >
          <div className="admin-receipt">
            <div className="admin-receipt-brand">
              <div className="admin-brand-mark">E</div>
              <strong>EthioLance</strong>
            </div>
            <div className="admin-receipt-amount">
              <span>Transaction amount</span>
              <h2>{formatETB(modal.transaction.amount)}</h2>
            </div>
            <div className="admin-receipt-row">
              <span>Payment ID</span><strong>{modal.transaction.paymentId}</strong>
            </div>
            <div className="admin-receipt-row">
              <span>Transaction ID</span><strong>{modal.transaction.id}</strong>
            </div>
            <div className="admin-receipt-row">
              <span>Milestone</span><strong>{modal.transaction.milestone}</strong>
            </div>
            <div className="admin-receipt-row">
              <span>User</span><strong>{modal.transaction.user}</strong>
            </div>
            <div className="admin-receipt-row">
              <span>Date</span><strong>{modal.transaction.date}</strong>
            </div>
            <div className="admin-receipt-row">
              <span>Status</span><StatusBadge status={modal.transaction.status} />
            </div>
          </div>
          <div className="admin-modal-actions">
            <button className="admin-button admin-button-primary" onClick={() => window.print()}>
              <Download size={16} /> Print receipt
            </button>
          </div>
        </Modal>
      )}

      {toast && (
        <div className="admin-toast">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, icon: Icon, note, warning }) {
  return (
    <div className={`admin-stat-card ${warning ? "admin-stat-warning" : ""}`}>
      <div className="admin-stat-top">
        <span>{label}</span>
        <div className="admin-stat-icon"><Icon size={20} /></div>
      </div>
      <h2>{value}</h2>
      <p>{note || "Platform indicator"}</p>
    </div>
  );
}

function SectionCard({ title, description, action, children }) {
  return (
    <section className="admin-section-card">
      <div className="admin-section-heading">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        {action && <div className="admin-section-action">{action}</div>}
      </div>
      <div className="admin-section-body">{children}</div>
    </section>
  );
}

function AttentionItem({ icon: Icon, label, value, onClick }) {
  return (
    <button className="admin-attention-item" onClick={onClick}>
      <span className="admin-attention-icon"><Icon size={18} /></span>
      <span className="admin-attention-label">{label}</span>
      <strong>{value}</strong>
      <ChevronRight size={16} />
    </button>
  );
}

function SettingRow({ icon: Icon, title, description, value }) {
  return (
    <div className="admin-setting-row">
      <div className="admin-setting-icon"><Icon size={19} /></div>
      <div className="admin-setting-content">
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
      <span className="admin-setting-value">{value}</span>
    </div>
  );
}

export default AdminDashboard;

