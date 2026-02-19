import {
  LayoutDashboard, Users, BarChart2, Settings,
  Package, Shield, Globe, LogOut, Zap, ChevronRight,
  PanelLeftClose, PanelLeftOpen
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: Users, label: "Users" },
  { icon: BarChart2, label: "Analytics" },
  { icon: Package, label: "Products" },
  { icon: Globe, label: "Integrations" },
  { icon: Shield, label: "Security" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar({ active, setActive, collapsed, setCollapsed }) {
  return (
    <aside
      className={`
        ${collapsed ? "w-16" : "w-60"} 
        flex-shrink-0 flex flex-col
        bg-surface border-r border-surface-border
        transition-all duration-300 ease-in-out relative
      `}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-surface-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center flex-shrink-0 shadow-lg shadow-accent/20">
            <Zap size={15} className="text-white" />
          </div>
          {!collapsed && (
            <span className="font-bold text-sm tracking-wide text-white whitespace-nowrap">
              AJA Dashboard
            </span>
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg text-zinc-600 hover:text-white hover:bg-white/5 transition-all duration-200 flex-shrink-0"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map(({ icon: Icon, label }) => {
          const isActive = active === label;
          return (
            <button
              key={label}
              onClick={() => setActive(label)}
              title={collapsed ? label : undefined}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                transition-all duration-200 text-sm group relative
                ${isActive
                  ? "bg-accent-glow text-accent font-medium"
                  : "text-zinc-500 hover:text-zinc-200 hover:bg-white/5"
                }
              `}
            >
              <Icon size={17} className="flex-shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left">{label}</span>
                  {isActive && <ChevronRight size={13} className="opacity-60" />}
                </>
              )}
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-accent rounded-r-full" />
              )}
            </button>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className="p-3 border-t border-surface-border space-y-1">
        {!collapsed && (
          <div className="flex items-center gap-3 px-3 py-2 mb-1">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              AJ
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-white truncate">Aaron Joseph Antonio</p>
              <p className="text-xs text-zinc-600 truncate">aaron@ajadashboard.io</p>
            </div>
          </div>
        )}
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-zinc-600 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 text-sm">
          <LogOut size={16} className="flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}