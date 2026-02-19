import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { planData, activityFeed } from "../data/mockData";
import { ArrowUpRight, UserPlus, UserMinus, Plug } from "lucide-react";

const activityIcon = (type) => {
  if (type === "upgrade") return <ArrowUpRight size={13} className="text-emerald-400" />;
  if (type === "churn") return <UserMinus size={13} className="text-red-400" />;
  if (type === "trial") return <UserPlus size={13} className="text-accent" />;
  return <Plug size={13} className="text-blue-400" />;
};

const activityBg = (type) => {
  if (type === "upgrade") return "bg-emerald-500/10";
  if (type === "churn") return "bg-red-500/10";
  if (type === "trial") return "bg-accent-glow";
  return "bg-blue-500/10";
};

export default function PlanBreakdown() {
  return (
    <div className="flex flex-col gap-4">
      {/* Donut Chart */}
      <div className="bg-surface-card border border-surface-border rounded-2xl p-5 animate-slide-up" style={{ animationDelay: "350ms", animationFillMode: "both" }}>
        <h3 className="text-sm font-semibold text-white mb-1">Plan Distribution</h3>
        <p className="text-xs text-zinc-600 mb-4">Active subscribers by plan</p>

        <div className="flex items-center gap-4">
          <ResponsiveContainer width={100} height={100}>
            <PieChart>
              <Pie
                data={planData}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={46}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {planData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val) => [`${val}%`, ""]}
                contentStyle={{
                  background: "#0f1117",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px",
                  fontSize: "12px",
                  color: "#fff"
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="flex flex-col gap-2 flex-1">
            {planData.map((p) => (
              <div key={p.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs text-zinc-400">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
                  {p.name}
                </span>
                <span className="text-xs font-semibold text-white">{p.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="bg-surface-card border border-surface-border rounded-2xl p-5 flex-1 animate-slide-up" style={{ animationDelay: "400ms", animationFillMode: "both" }}>
        <h3 className="text-sm font-semibold text-white mb-1">Recent Activity</h3>
        <p className="text-xs text-zinc-600 mb-4">Live user events</p>

        <div className="space-y-3">
          {activityFeed.map((item) => (
            <div key={item.id} className="flex items-start gap-3">
              <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${activityBg(item.type)}`}>
                {activityIcon(item.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-zinc-300 leading-relaxed">
                  <span className="font-medium text-white">{item.user}</span>{" "}
                  {item.action}
                </p>
                <p className="text-xs text-zinc-600 mt-0.5">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}