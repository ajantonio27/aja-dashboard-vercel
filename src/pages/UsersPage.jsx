import { useState } from "react";
import { usersData } from "../data/mockData";
import { Search, UserPlus, MoreHorizontal } from "lucide-react";
import { useToast } from "../components/Toast";

const statusStyle = (status) => {
  switch (status) {
    case "Active": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    case "Churned": return "bg-red-500/10 text-red-400 border-red-500/20";
    case "Trial": return "bg-orange-500/10 text-orange-400 border-orange-500/20";
    default: return "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
  }
};

const planStyle = (plan) => {
  switch (plan) {
    case "Enterprise": return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    case "Pro": return "text-orange-400 bg-orange-500/10 border-orange-500/20";
    default: return "text-zinc-500 bg-zinc-500/10 border-zinc-500/20";
  }
};

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [filterPlan, setFilterPlan] = useState("All");
  const toast = useToast();

  const filtered = usersData.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchPlan = filterPlan === "All" || u.plan === filterPlan;
    return matchSearch && matchPlan;
  });

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">Users</h2>
          <p className="text-xs text-zinc-500 mt-0.5">{usersData.length} total accounts</p>
        </div>
        <button
          onClick={() => toast({ message: "Add User feature coming soon!", type: "info" })}
          className="flex items-center gap-2 bg-accent hover:bg-accent-dark text-white text-sm font-medium px-4 py-2 rounded-xl transition-all duration-200 shadow-lg shadow-accent/20"
        >
          <UserPlus size={15} />
          Add User
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 bg-surface-card border border-surface-border rounded-xl px-3 py-2 w-64 focus-within:border-accent/40 transition-all duration-200">
          <Search size={14} className="text-zinc-600" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-sm text-white placeholder-zinc-600 outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-2">
          {["All", "Free", "Pro", "Enterprise"].map((plan) => (
            <button
              key={plan}
              onClick={() => {
                setFilterPlan(plan);
                toast({ message: `Filtering by: ${plan}`, type: "success" });
              }}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-all duration-200
                ${filterPlan === plan
                  ? "bg-accent-glow text-accent border-accent/30"
                  : "text-zinc-500 border-surface-border hover:text-zinc-300 hover:border-white/10"
                }`}
            >
              {plan}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface-card border border-surface-border rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-surface-border">
              {["User", "Plan", "Status", "MRR", "Joined", ""].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-xs font-medium text-zinc-600 uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-zinc-600 text-sm">
                  No users found.
                </td>
              </tr>
            ) : filtered.map((user) => (
              <tr key={user.id} className="border-b border-surface-border last:border-0 hover:bg-white/[0.02] transition-colors group">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: user.color }}>
                      {user.initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{user.name}</p>
                      <p className="text-xs text-zinc-600">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${planStyle(user.plan)}`}>
                    {user.plan}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${statusStyle(user.status)}`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm font-mono font-medium text-white">{user.mrr}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-xs text-zinc-600">{user.joined}</span>
                </td>
                <td className="px-5 py-3.5">
                  <button
                    onClick={() => toast({ message: `Viewing ${user.name}'s profile`, type: "info" })}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-white/5 text-zinc-600 hover:text-white"
                  >
                    <MoreHorizontal size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}