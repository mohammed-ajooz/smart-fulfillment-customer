// src/components/ToastProvider.jsx
import { createContext, useContext, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, Info } from "lucide-react";

const ToastContext = createContext({ addToast: () => {} });

export const useToast = () => useContext(ToastContext);

let idSeq = 0;

const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((msg, opts = {}) => {
    const id = ++idSeq;
    const toast = {
      id,
      message: msg,
      type: opts.type || "success", // success | info | error
      duration: opts.duration ?? 2200,
    };
    setToasts((prev) => [...prev, toast]);
    setTimeout(() => remove(id), toast.duration);
  }, [remove]);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}

      {/* Container */}
      <div className="fixed bottom-4 right-4 z-[100] space-y-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md border ${
                t.type === "success"
                  ? "bg-white border-green-200 text-green-700"
                  : t.type === "error"
                  ? "bg-white border-red-200 text-red-700"
                  : "bg-white border-blue-200 text-blue-700"
              }`}
            >
              {t.type === "success" ? (
                <CheckCircle className="w-4 h-4" />
              ) : (
                <Info className="w-4 h-4" />
              )}
              <span className="text-sm">{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export default ToastProvider;
