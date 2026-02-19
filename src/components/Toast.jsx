import { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle, XCircle, AlertCircle, X, Info } from "lucide-react";

const ToastContext = createContext(null);

const icons = {
  success: <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />,
  error: <XCircle size={16} className="text-red-400 flex-shrink-0" />,
  warning: <AlertCircle size={16} className="text-amber-400 flex-shrink-0" />,
  info: <Info size={16} className="text-blue-400 flex-shrink-0" />,
};

const borders = {
  success: "border-emerald-500/20",
  error: "border-red-500/20",
  warning: "border-amber-500/20",
  info: "border-blue-500/20",
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback(({ message, type = "info", duration = 3500 }) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const remove = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={toast}>
      {children}

      {/* Toast Container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`
              flex items-center gap-3 bg-surface-card border ${borders[t.type]}
              rounded-xl px-4 py-3 shadow-2xl shadow-black/40
              pointer-events-auto min-w-64 max-w-80
              animate-slide-up
            `}
          >
            {icons[t.type]}
            <p className="text-sm text-zinc-200 flex-1">{t.message}</p>
            <button
              onClick={() => remove(t.id)}
              className="text-zinc-600 hover:text-zinc-300 transition-colors ml-1"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}