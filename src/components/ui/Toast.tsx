"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastVariant = "success" | "error" | "info" | "warning";

interface Toast {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastContextType {
  toast: (title: string, description?: string, variant?: ToastVariant) => void;
}

const TOAST_LIMIT = 4;
const TOAST_REMOVE_DELAY = 4000;

const ToastContext = React.createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const toast = React.useCallback(
    (title: string, description?: string, variant: ToastVariant = "success") => {
      const id = Math.random().toString(36).slice(2, 9);
      const newToast: Toast = { id, title, description, variant };
      setToasts((prev) => [newToast, ...prev].slice(0, TOAST_LIMIT));
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, TOAST_REMOVE_DELAY);
    },
    []
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 w-[calc(100%-2.5rem)] max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 8, opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="pointer-events-auto flex w-full items-start gap-3 rounded-xl bg-white p-4 shadow-md border border-navy/10"
            >
              <div className={cn("flex shrink-0 items-center justify-center rounded-full p-1", toastColors[item.variant].bg)}>
                {toastIcons[item.variant]}
              </div>
              <div className="text-sm leading-snug flex-1 min-w-0">
                <h4 className="font-heading font-semibold text-navy">{item.title}</h4>
                {item.description && (
                  <p className="mt-1 text-text-muted text-xs leading-relaxed">{item.description}</p>
                )}
              </div>
              <button
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== item.id))}
                className="text-text-muted hover:text-navy transition-colors p-0.5"
                aria-label="Dismiss notification"
              >
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a ToastProvider");
  return ctx;
}

const toastColors = {
  success: { bg: "bg-emerald-50 text-emerald-700" },
  error: { bg: "bg-rose-50 text-rose-700" },
  info: { bg: "bg-powder-blue text-navy" },
  warning: { bg: "bg-amber-50 text-amber-700" },
};

const toastIcons = {
  success: <CheckCircle size={15} strokeWidth={2} />,
  error: <XCircle size={15} strokeWidth={2} />,
  info: <Info size={15} strokeWidth={2} />,
  warning: <AlertCircle size={15} strokeWidth={2} />,
};
