import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";
import { revenueData } from "../data/mockData";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0f1117] border border-white/10 rounded-xl p-3 shadow-2xl">
        <p className="text-zinc-400 text-xs mb-2 font-medium">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-sm font-semibold" style={{ color: p.color }}>
            {p.name === "mrr" ? "MRR" : "New Users"}:{" "}
            <span className="text-white">
              {p.name === "mrr" ? `$${(p.value / 1000).toFixed(0)}k` : p.value}
            </span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function RevenueChart() {
  return (
    <div className="bg-surface-card border border-surface-border rounded-2xl p-5 animate-slide-up" style={{ animationDelay: "200ms", animationFillMode: "both" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-semibold text-white">Revenue Overview</h3>
          <p className="text-xs text-zinc-500 mt-0.5">MRR growth — last 12 months</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-zinc-500">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-accent inline-block" />
            MRR
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-300 inline-block" />
            New Users
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f97316" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="usersGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="month" tick={{ fill: "#52525b", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis yAxisId="mrr" orientation="left" tick={{ fill: "#52525b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} domain={[30000, 150000]} />
          <YAxis yAxisId="users" orientation="right" tick={{ fill: "#52525b", fontSize: 11 }} axisLine={false} tickLine={false} domain={[1000, 4000]} />
          <Tooltip content={<CustomTooltip />} />
          <Area yAxisId="mrr" type="monotone" dataKey="mrr" stroke="#f97316" strokeWidth={2.5} fill="url(#mrrGrad)" dot={false} activeDot={{ r: 5, fill: "#f97316", stroke: "#080a0e", strokeWidth: 2 }} />
          <Area yAxisId="users" type="monotone" dataKey="users" stroke="#fbbf24" strokeWidth={1.5} strokeDasharray="4 4" fill="url(#usersGrad)" dot={false} activeDot={{ r: 4, fill: "#fbbf24", stroke: "#080a0e", strokeWidth: 2 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}