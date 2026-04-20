"use client";

import { useEffect, useState } from "react";
import { CheckCircle, XCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastType = "success" | "error" | "info";

type Toast = {
  id: number;
  type: ToastType;
  message: string;
};

// simple global event bus
const listeners: ((t: Toast) => void)[] = [];

export function showToast(message: string, type: ToastType = "info") {
  const t = { id: Date.now(), type, message };
  listeners.forEach((fn) => fn(t));
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const handler = (t: Toast) => {
      setToasts((prev) => [...prev, t]);
      setTimeout(() => remove(t.id), 3500);
    };
    listeners.push(handler);
    return () => {
      const idx = listeners.indexOf(handler);
      if (idx > -1) listeners.splice(idx, 1);
    };
  }, []);

  function remove(id: number) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  const icons = { success: CheckCircle, error: XCircle, info: Info };
  const colors = {
    success: "border-green-500/30 bg-green-500/10 text-green-400",
    error:   "border-red-500/30 bg-red-500/10 text-red-400",
    info:    "border-blue-500/30 bg-blue-500/10 text-blue-400",
  };

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 w-72">
      {toasts.map((t) => {
        const Icon = icons[t.type];
        return (
          <div
            key={t.id}
            className={cn(
              "flex items-start gap-3 p-3 rounded-lg border text-sm shadow-lg animate-in slide-in-from-right-5",
              "dark:bg-[#1a1d2e]",
              colors[t.type]
            )}
          >
            <Icon size={16} className="mt-0.5 shrink-0" />
            <span className="flex-1 text-gray-800 dark:text-gray-200">{t.message}</span>
            <button onClick={() => remove(t.id)} title="Dismiss" className="shrink-0 opacity-60 hover:opacity-100">
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
