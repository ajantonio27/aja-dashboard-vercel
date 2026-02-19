import { TrendingUp, TrendingDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function useCountUp(target, duration = 1500, delay = 0) {
  const [current, setCurrent] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      startedRef.current = true;
      const startTime = performance.now();
      const num = parseFloat(target.toString().replace(/[^0-9.]/g, ""));

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setCurrent(Math.floor(eased * num));
        if (progress < 1) requestAnimationFrame(tick);
        else setCurrent(num);
      };

      requestAnimationFrame(tick);
    }, delay);

    return () => clearTimeout(timeout);
  }, [target, duration, delay]);

  return current;
}

function formatValue(raw, animated) {
  const str = raw.toString();
  if (str.startsWith("$")) {
    if (str.includes(",")) return "$" + animated.toLocaleString();
    return "$" + animated.toFixed(1) + "%";
  }
  if (str.endsWith("%")) return animated.toFixed(1) + "%";
  return animated.toLocaleString();
}

export default function StatCard({ icon: Icon, label, value, change, positive, sub, delay = 0 }) {
  const animated = useCountUp(value, 1400, delay);

  // Format display value
  const display = (() => {
    const str = value.toString();
    if (str.startsWith("$") && str.includes(",")) return "$" + animated.toLocaleString();
    if (str.endsWith("%")) return animated.toFixed(1) + "%";
    if (str.startsWith("$")) return "$" + animated.toLocaleString();
    return animated.toLocaleString();
  })();

  return (
    <div
      className="relative bg-surface-card border border-surface-border rounded-2xl p-5 overflow-hidden group hover:border-accent/25 transition-all duration-300 animate-slide-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "both" }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-white/5 rounded-xl border border-white/5 group-hover:bg-accent-glow group-hover:border-accent/20 transition-all duration-300">
          <Icon size={16} className="text-zinc-400 group-hover:text-accent transition-colors duration-300" />
        </div>
        <span className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${positive ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>
          {positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {change}
        </span>
      </div>

      <div className="text-2xl font-bold text-white tracking-tight mb-0.5 tabular-nums">
        {display}
      </div>
      <div className="text-xs text-zinc-500 font-medium">{label}</div>
      {sub && <div className="text-xs text-zinc-700 mt-1">{sub}</div>}
    </div>
  );
}