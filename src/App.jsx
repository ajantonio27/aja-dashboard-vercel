import { useState } from "react";
import { DollarSign, Users, Activity, TrendingDown } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import StatCard from "./components/StatCard";
import RevenueChart from "./components/RevenueChart";
import SignupsChart from "./components/SignupsChart";
import PlanBreakdown from "./components/PlanBreakdown";
import UsersTable from "./components/UsersTable";
import UsersPage from "./pages/UsersPage";
import AnalyticsPage from "./pages/AnalyticsPage";

const stats = [
  { icon: DollarSign, label: "Monthly Recurring Revenue", value: "$134,000", change: "+13.5%", positive: true, sub: "vs $118k last month" },
  { icon: Users, label: "Total Active Users", value: "3,450", change: "+11.3%", positive: true, sub: "348 new this month" },
  { icon: Activity, label: "Active Subscriptions", value: "2,814", change: "+8.7%", positive: true, sub: "81.6% activation rate" },
  { icon: TrendingDown, label: "Churn Rate", value: "2.4%", change: "+0.3%", positive: false, sub: "34 churned this month" },
];

function OverviewPage() {
  return (
    <main className="flex-1 overflow-y-auto p-6 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <StatCard key={s.label} {...s} delay={i * 75} />
        ))}
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 flex flex-col gap-4">
          <RevenueChart />
          <SignupsChart />
        </div>
        <div>
          <PlanBreakdown />
        </div>
      </div>
      <UsersTable />
    </main>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState("Overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const renderPage = () => {
    switch (activeNav) {
      case "Users": return <div className="flex-1 overflow-y-auto"><UsersPage /></div>;
      case "Analytics": return <div className="flex-1 overflow-y-auto"><AnalyticsPage /></div>;
      default: return <OverviewPage />;
    }
  };

  return (
    <div className={`flex h-screen overflow-hidden transition-colors duration-300 ${darkMode ? "bg-[#080a0e]" : "bg-slate-100"}`}>
      <Sidebar
        active={activeNav}
        setActive={setActiveNav}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        darkMode={darkMode}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar
          title={activeNav}
          onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
        {renderPage()}
      </div>
    </div>
  );
}