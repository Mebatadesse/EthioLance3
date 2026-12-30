
import { useMemo, useState } from "react";
import {
  Users,
  UserRound,
  BriefcaseBusiness,
  Handshake,
  Wallet,
  CircleDollarSign,
  ArrowUpRight,
  ArrowDownRight,
  CalendarDays,
  Activity,
  Clock3,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
  CreditCard,
  Flag,
  Scale,
  TrendingUp,
  RefreshCw,
  ChevronRight,
  CheckCircle2,
  Server,
  Database,
  Globe,
  SearchCheck,
} from "lucide-react";

import "./AdminOverview.css";

const overviewStats = [
  {
    title: "Total Users",
    value: "2,450",
    change: "+12.8%",
    trend: "up",
    note: "Compared with previous period",
    icon: Users,
  },
  {
    title: "Freelancers",
    value: "1,280",
    change: "+8.4%",
    trend: "up",
    note: "Registered professionals",
    icon: UserRound,
  },
  {
    title: "Total Jobs",
    value: "386",
    change: "+15.2%",
    trend: "up",
    note: "All posted jobs",
    icon: BriefcaseBusiness,
  },
  {
    title: "Active Contracts",
    value: "204",
    change: "+6.7%",
    trend: "up",
    note: "Currently in progress",
    icon: Handshake,
  },
  {
    title: "Platform Revenue",
    value: "ETB 245,000",
    change: "+10.5%",
    trend: "up",
    note: "Illustrative total revenue",
    icon: CircleDollarSign,
  },
  {
    title: "Escrow Balance",
    value: "ETB 86,500",
    change: "+4.2%",
    trend: "up",
    note: "Illustrative held funds",
    icon: Wallet,
  },
];

const revenueData = [
  { month: "Jan", revenue: 32000 },
  { month: "Feb", revenue: 42000 },
  { month: "Mar", revenue: 38000 },
  { month: "Apr", revenue: 56000 },
  { month: "May", revenue: 49000 },
  { month: "Jun", revenue: 67000 },
  { month: "Jul", revenue: 59000 },
  { month: "Aug", revenue: 76000 },
  { month: "Sep", revenue: 69000 },
  { month: "Oct", revenue: 91000 },
  { month: "Nov", revenue: 84000 },
  { month: "Dec", revenue: 105000 },
];

const categoryData = [
  { name: "Web Development", percentage: 78, jobs: 124 },
  { name: "UI/UX Design", percentage: 61, jobs: 96 },
  { name: "Mobile Development", percentage: 49, jobs: 78 },
  { name: "Digital Marketing", percentage: 36, jobs: 54 },
  { name: "Content Writing", percentage: 25, jobs: 34 },
];

const activityData = [
  {
    id: 1,
    title: "New freelancer registered",
    description: "A new professional account was created.",
    user: "Abebe Kebede",
    time: "10 minutes ago",
    type: "user",
  },
  {
    id: 2,
    title: "New job posted",
    description: "E-commerce Website Development",
    user: "Mekdes Alemu",
    time: "35 minutes ago",
    type: "job",
  },
  {
    id: 3,
    title: "Payment record created",
    description: "ETB 15,000 escrow transaction",
    user: "Sara Mohammed",
    time: "1 hour ago",
    type: "payment",
  },
  {
    id: 4,
    title: "New dispute submitted",
    description: "Milestone delivery disagreement",
    user: "Client and freelancer",
    time: "2 hours ago",
    type: "dispute",
  },
  {
    id: 5,
    title: "Proposal submitted",
    description: "A freelancer submitted a project bid.",
    user: "Dawit Tesfaye",
    time: "3 hours ago",
    type: "proposal",
  },
];

const attentionItems = [
  {
    id: "users",
    title: "Pending user verification",
    description: "Accounts waiting for administrator review",
    count: 12,
    icon: ShieldCheck,
    priority: "high",
  },
  {
    id: "disputes",
    title: "Open disputes",
    description: "Cases requiring a documented decision",
    count: 4,
    icon: Scale,
    priority: "high",
  },
  {
    id: "reports",
    title: "Reported content",
    description: "Reports waiting for moderation",
    count: 7,
    icon: Flag,
    priority: "medium",
  },
  {
    id: "payments",
    title: "Pending payments",
    description: "Payment records requiring review",
    count: 5,
    icon: CreditCard,
    priority: "medium",
  },
  {
    id: "milestones",
    title: "Milestones awaiting approval",
    description: "Deliverables submitted for review",
    count: 9,
    icon: FileCheck,
    priority: "medium",
  },
];

const platformServices = [
  {
    name: "Admin authentication",
    description: "Existing administrator login",
    icon: ShieldCheck,
    status: "Configured",
    type: "configured",
  },
  {
    name: "Backend API",
    description: "Live API health check not implemented here",
    icon: Server,
    status: "Not verified",
    type: "unknown",
  },
  {
    name: "Database connection",
    description: "Requires a backend health endpoint",
    icon: Database,
    status: "Not verified",
    type: "unknown",
  },
  {
    name: "Chapa payment integration",
    description: "Payment service status requires verification",
    icon: Wallet,
    status: "Not verified",
    type: "unknown",
  },
];

const formatETB = (amount) =>
  new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: "ETB",
    maximumFractionDigits: 0,
  }).format(amount);

function OverviewStatCard({ item }) {
  const Icon = item.icon;

  return (
    <article className="overview-stat-card">
      <div className="overview-stat-heading">
        <span>{item.title}</span>
        <span className="overview-stat-icon">
          <Icon size={20} />
        </span>
      </div>

      <strong className="overview-stat-value">{item.value}</strong>

      <div className="overview-stat-footer">
        <span className={item.trend === "up" ? "overview-trend-up" : "overview-trend-down"}>
          {item.trend === "up"
            ? <ArrowUpRight size={14} />
            : <ArrowDownRight size={14} />}
          {item.change}
        </span>
        <span>{item.note}</span>
      </div>
    </article>
  );
}

function ActivityIcon({ type }) {
  const icons = {
    user: Users,
    job: BriefcaseBusiness,
    payment: Wallet,
    dispute: Scale,
    proposal: FileCheck,
  };

  const Icon = icons[type] || Activity;

  return (
    <span className={`overview-activity-icon overview-activity-${type}`}>
      <Icon size={18} />
    </span>
  );
}

function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="overview-section-heading">
      <div>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

export default function AdminOverview({ admin, onNavigate }) {
  const [period, setPeriod] = useState("12 months");
  const [activityFilter, setActivityFilter] = useState("all");

  const visibleActivity = useMemo(() => {
    if (activityFilter === "all") return activityData;

    return activityData.filter(
      (item) => item.type === activityFilter
    );
  }, [activityFilter]);

  const maxRevenue = Math.max(...revenueData.map((item) => item.revenue));

  const currentDate = new Intl.DateTimeFormat("en", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());

  const navigate = (page) => {
    if (onNavigate) onNavigate(page);
  };

  return (
    <div className="admin-overview">
      {/* WELCOME */}
      <section className="overview-welcome">
        <div className="overview-welcome-content">
          <span className="overview-eyebrow">
            ETHIOLANCE ADMINISTRATION CENTER
          </span>

          <h1>
            Welcome back,{" "}
            {admin?.firstName || admin?.name || "Administrator"}!
          </h1>

          <p>
            Monitor your marketplace, review platform activity and manage
            important administrative tasks from one place.
          </p>

          <div className="overview-welcome-meta">
            <span><CalendarDays size={15} /> {currentDate}</span>
            <span><Globe size={15} /> Ethiopia marketplace</span>
          </div>
        </div>

        <div className="overview-welcome-decoration">
          <div className="overview-welcome-circle">
            <Activity size={45} />
          </div>
        </div>
      </section>

      {/* DEMO DATA NOTICE */}
      <div className="overview-data-notice">
        <AlertTriangle size={18} />
        <div>
          <strong>Illustrative dashboard data</strong>
          <p>
            These figures and activity records are sample frontend data.
            They are not live database or financial records.
          </p>
        </div>
      </div>

      {/* KPI SECTION */}
      <div className="overview-block-heading">
        <div>
          <h2>Marketplace overview</h2>
          <p>Key indicators of your EthioLance platform.</p>
        </div>

        <button
          className="overview-refresh-button"
          onClick={() => window.location.reload()}
          type="button"
        >
          <RefreshCw size={15} /> Refresh page
        </button>
      </div>

      <section className="overview-stats-grid">
        {overviewStats.map((item) => (
          <OverviewStatCard key={item.title} item={item} />
        ))}
      </section>

      {/* FINANCIAL SNAPSHOT */}
      <section className="overview-financial-grid">
        <article className="overview-financial-card">
          <span className="overview-financial-icon"><Wallet size={19} /></span>
          <div>
            <small>Escrow funds held</small>
            <strong>{formatETB(86500)}</strong>
            <span>Illustrative amount</span>
          </div>
        </article>

        <article className="overview-financial-card">
          <span className="overview-financial-icon"><CheckCircle2 size={19} /></span>
          <div>
            <small>Released payments</small>
            <strong>{formatETB(132000)}</strong>
            <span>Illustrative amount</span>
          </div>
        </article>

        <article className="overview-financial-card">
          <span className="overview-financial-icon"><Clock3 size={19} /></span>
          <div>
            <small>Pending payments</small>
            <strong>{formatETB(26500)}</strong>
            <span>Illustrative amount</span>
          </div>
        </article>

        <article className="overview-financial-card">
          <span className="overview-financial-icon"><CircleDollarSign size={19} /></span>
          <div>
            <small>Platform fees</small>
            <strong>{formatETB(24500)}</strong>
            <span>Illustrative amount</span>
          </div>
        </article>
      </section>

      {/* REVENUE CHART AND USER DISTRIBUTION */}
      <section className="overview-main-grid">
        <article className="overview-panel overview-revenue-panel">
          <SectionHeading
            title="Revenue performance"
            subtitle="Illustrative monthly revenue trend"
            action={
              <select
                className="overview-period-select"
                value={period}
                onChange={(event) => setPeriod(event.target.value)}
                aria-label="Revenue chart period"
              >
                <option>12 months</option>
                <option>6 months</option>
                <option>3 months</option>
              </select>
            }
          />

          <div className="overview-chart-summary">
            <div>
              <strong>ETB 245,000</strong>
              <span>Illustrative revenue total</span>
            </div>
            <span className="overview-chart-growth">
              <TrendingUp size={15} /> +10.5%
            </span>
          </div>

          <div className="overview-revenue-chart">
            {(period === "3 months"
              ? revenueData.slice(-3)
              : period === "6 months"
              ? revenueData.slice(-6)
              : revenueData
            ).map((item) => (
              <div className="overview-chart-column" key={item.month}>
                <div className="overview-chart-tooltip">
                  {formatETB(item.revenue)}
                </div>
                <div className="overview-chart-bar-area">
                  <div
                    className="overview-chart-bar"
                    style={{
                      height: `${(item.revenue / maxRevenue) * 100}%`,
                    }}
                    title={`${item.month}: ${formatETB(item.revenue)}`}
                  />
                </div>
                <span>{item.month}</span>
              </div>
            ))}
          </div>

          <div className="overview-chart-legend">
            <span><i /> Monthly revenue (sample)</span>
          </div>
        </article>

        <article className="overview-panel overview-user-panel">
          <SectionHeading
            title="User distribution"
            subtitle="Illustrative registered account breakdown"
          />

          <div className="overview-user-total">
            <strong>2,450</strong>
            <span>Total registered users</span>
          </div>

          <div className="overview-user-bar">
            <span className="overview-user-bar-freelancers" />
            <span className="overview-user-bar-clients" />
          </div>

          <div className="overview-user-legend">
            <div>
              <i className="overview-dot-freelancer" />
              <span>Freelancers</span>
              <strong>1,280</strong>
              <small>52.2%</small>
            </div>
            <div>
              <i className="overview-dot-client" />
              <span>Clients</span>
              <strong>1,170</strong>
              <small>47.8%</small>
            </div>
          </div>

          <button
            className="overview-link-button"
            onClick={() => navigate("users")}
          >
            Manage all users <ChevronRight size={15} />
          </button>
        </article>
      </section>

      {/* ACTIVITY AND PENDING TASKS */}
      <section className="overview-main-grid overview-lower-grid">
        <article className="overview-panel">
          <SectionHeading
            title="Recent platform activity"
            subtitle="Illustrative activity feed across the marketplace"
            action={
              <button
                className="overview-link-button"
                onClick={() => navigate("activity")}
              >
                View all <ArrowUpRight size={15} />
              </button>
            }
          />

          <div className="overview-activity-filter">
            <button
              className={activityFilter === "all" ? "active" : ""}
              onClick={() => setActivityFilter("all")}
            >
              All
            </button>
            <button
              className={activityFilter === "user" ? "active" : ""}
              onClick={() => setActivityFilter("user")}
            >
              Users
            </button>
            <button
              className={activityFilter === "job" ? "active" : ""}
              onClick={() => setActivityFilter("job")}
            >
              Jobs
            </button>
            <button
              className={activityFilter === "payment" ? "active" : ""}
              onClick={() => setActivityFilter("payment")}
            >
              Payments
            </button>
            <button
              className={activityFilter === "dispute" ? "active" : ""}
              onClick={() => setActivityFilter("dispute")}
            >
              Disputes
            </button>
          </div>

          <div className="overview-activity-list">
            {visibleActivity.length ? visibleActivity.map((item) => (
              <div className="overview-activity-item" key={item.id}>
                <ActivityIcon type={item.type} />
                <div className="overview-activity-copy">
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                  <small>{item.user}</small>
                </div>
                <time>{item.time}</time>
              </div>
            )) : (
              <div className="overview-no-activity">
                No activity found for this category.
              </div>
            )}
          </div>
        </article>

        <article className="overview-panel">
          <SectionHeading
            title="Pending attention"
            subtitle="Administrative tasks requiring review"
            action={<span className="overview-pending-total">37 items</span>}
          />

          <div className="overview-attention-list">
            {attentionItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  className="overview-attention-item"
                  key={item.id}
                  onClick={() => navigate(item.id)}
                >
                  <span className={`overview-attention-icon priority-${item.priority}`}>
                    <Icon size={18} />
                  </span>
                  <span className="overview-attention-copy">
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </span>
                  <span className="overview-attention-count">{item.count}</span>
                  <ChevronRight size={16} />
                </button>
              );
            })}
          </div>

          <div className="overview-attention-footer">
            <AlertTriangle size={15} />
            Review high-priority items first.
          </div>
        </article>
      </section>

      {/* CATEGORY PERFORMANCE AND SYSTEM STATUS */}
      <section className="overview-main-grid">
        <article className="overview-panel">
          <SectionHeading
            title="Popular job categories"
            subtitle="Illustrative distribution of posted jobs"
            action={
              <button
                className="overview-link-button"
                onClick={() => navigate("jobs")}
              >
                Manage jobs <ChevronRight size={15} />
              </button>
            }
          />

          <div className="overview-category-list">
            {categoryData.map((item) => (
              <div className="overview-category-item" key={item.name}>
                <div className="overview-category-top">
                  <strong>{item.name}</strong>
                  <span>{item.jobs} jobs</span>
                </div>
                <div className="overview-category-track">
                  <span style={{ width: `${item.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="overview-panel">
          <SectionHeading
            title="Platform service status"
            subtitle="Connection status and integration visibility"
          />

          <div className="overview-service-list">
            {platformServices.map((service) => {
              const Icon = service.icon;

              return (
                <div className="overview-service-item" key={service.name}>
                  <span className="overview-service-icon"><Icon size={18} /></span>
                  <div>
                    <strong>{service.name}</strong>
                    <small>{service.description}</small>
                  </div>
                  <span className={`overview-service-status ${service.type}`}>
                    {service.status}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="overview-service-note">
            <SearchCheck size={15} />
            Live health checks require backend endpoints.
          </div>
        </article>
      </section>

      {/* QUICK ACTIONS */}
      <section className="overview-panel overview-quick-panel">
        <SectionHeading
          title="Quick administration"
          subtitle="Shortcuts to frequently used management sections"
        />

        <div className="overview-quick-actions">
          <button onClick={() => navigate("users")}>
            <Users size={19} />
            <span><strong>Manage users</strong><small>Review accounts</small></span>
            <ChevronRight size={16} />
          </button>

          <button onClick={() => navigate("disputes")}>
            <Scale size={19} />
            <span><strong>Resolve disputes</strong><small>Review open cases</small></span>
            <ChevronRight size={16} />
          </button>

          <button onClick={() => navigate("transactions")}>
            <Wallet size={19} />
            <span><strong>Transactions</strong><small>Review ETB records</small></span>
            <ChevronRight size={16} />
          </button>

          <button onClick={() => navigate("analytics")}>
            <Activity size={19} />
            <span><strong>Analytics</strong><small>View platform reports</small></span>
            <ChevronRight size={16} />
          </button>
        </div>
      </section>

      <div className="overview-footer-note">
        <span>EthioLance Administration</span>
        <span>Frontend overview · Sample data · ETB currency</span>
      </div>
    </div>
  );
}
