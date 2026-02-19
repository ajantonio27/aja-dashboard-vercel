import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";
import { signupData } from "../data/mockData";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0f1117] border border-white/10 rounded-xl p-3 shadow-2xl">
        <p className="text-zinc-400 text-xs mb-2 font-medium">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-xs font-medium capitalize" style={{ color: p.color }}>
            {p.name}: <span className="text-white">{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function SignupsChart() {
  return (
    <div className="bg-surface-card border border-surface-border rounded-2xl p-5 animate-slide-up" style={{ animationDelay: "300ms", animationFillMode: "both" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-semibold text-white">New Signups</h3>
          <p className="text-xs text-zinc-600 mt-0.5">By plan — this week</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-accent inline-block" />Pro</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-amber-300 inline-block" />Enterprise</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-zinc-700 inline-block" />Free</span>
        </div>
      </div>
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
  );
}