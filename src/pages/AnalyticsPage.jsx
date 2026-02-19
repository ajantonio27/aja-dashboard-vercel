import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { revenueData, signupData } from "../data/mockData";
import { TrendingUp, Users, DollarSign, Activity } from "lucide-react";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0f1117] border border-white/10 rounded-xl p-3 shadow-2xl">
        <p className="text-zinc-400 text-xs mb-2">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-xs font-semibold" style={{ color: p.color }}>
            {p.name}: <span className="text-white">{typeof p.value === "number" && p.value > 999 ? `$${(p.value / 1000).toFixed(0)}k` : p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const kpis = [
  { icon: DollarSign, label: "Total Revenue", value: "$912,000", change: "+22.4% YTD" },
  { icon: Users, label: "Total Signups", value: "3,450", change: "+18.1% YTD" },
  { icon: TrendingUp, label: "Avg MRR Growth", value: "+12.8%", change: "Month over month" },
  { icon: Activity, label: "Avg Churn", value: "2.1%", change: "Below industry avg" },
];

export default function AnalyticsPage() {
  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-lg font-bold text-white">Analytics</h2>
        <p className="text-xs text-zinc-500 mt-0.5">Full year performance overview</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-surface-card border border-surface-border rounded-2xl p-4 hover:border-accent/25 transition-all duration-300 group">
            <div className="p-2 bg-white/5 rounded-xl w-fit mb-3 group-hover:bg-accent-glow transition-all duration-300">
              <k.icon size={15} className="text-zinc-400 group-hover:text-accent transition-colors duration-300" />
            </div>
            <div className="text-xl font-bold text-white mb-0.5">{k.value}</div>
            <div className="text-xs text-zinc-500 font-medium">{k.label}</div>
            <div className="text-xs text-zinc-700 mt-0.5">{k.change}</div>
          </div>
        ))}
      </div>

      {/* MRR Chart */}
      <div className="bg-surface-card border border-surface-border rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-white mb-1">MRR Growth</h3>
        <p className="text-xs text-zinc-500 mb-5">Monthly recurring revenue — full year</p>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="mrrGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" tick={{ fill: "#52525b", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#52525b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="mrr" stroke="#f97316" strokeWidth={2.5} fill="url(#mrrGrad2)" dot={false} activeDot={{ r: 5, fill: "#f97316", stroke: "#080a0e", strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* User Growth */}
        <div className="bg-surface-card border border-surface-border rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-white mb-1">User Growth</h3>
          <p className="text-xs text-zinc-500 mb-5">Cumulative users — full year</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: "#52525b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#52525b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="users" stroke="#fbbf24" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: "#fbbf24", stroke: "#080a0e", strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Signups */}
        <div className="bg-surface-card border border-surface-border rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-white mb-1">Signups by Plan</h3>
          <p className="text-xs text-zinc-500 mb-5">This week — broken down by tier</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={signupData} barSize={8} barGap={3} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: "#52525b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#52525b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Bar dataKey="pro" fill="#f97316" radius={[3, 3, 0, 0]} />
              <Bar dataKey="enterprise" fill="#fbbf24" radius={[3, 3, 0, 0]} />
              <Bar dataKey="free" fill="#27272a" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}