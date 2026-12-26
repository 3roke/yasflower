"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { cn } from "./cn";
import { IconButton } from "./IconButton";

export type ToastTone = "info" | "success" | "warning" | "danger";

export interface ToastInput {
  title: string;
  description?: string;
  tone?: ToastTone;
  /** Pass `0` for persistent toast until user dismisses. */
  durationMs?: number;
}

interface ToastItem extends Required<Pick<ToastInput, "title" | "tone">> {
  id: string;
  description?: string;
  durationMs: number;
}

interface ToastContextValue {
  toast: (input: ToastInput) => string;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TONE_META: Record<
  ToastTone,
  { wrapper: string; iconWrap: string; icon: ReactNode }
> = {
  info: {
    wrapper: "bg-bg border-border-strong text-text",
    iconWrap: "bg-surface-2 text-text",
    icon: <Info className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />,
  },
  success: {
    wrapper: "bg-bg border-leaf-300 text-text",
    iconWrap: "bg-leaf-100 text-leaf-700",
    icon: <CheckCircle2 className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />,
  },
  warning: {
    wrapper: "bg-bg border-border-strong text-text",
    iconWrap: "bg-warning-bg text-warning",
    icon: <AlertTriangle className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />,
  },
  danger: {
    wrapper: "bg-bg border-danger text-text",
    iconWrap: "bg-danger-bg text-danger",
    icon: <AlertCircle className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />,
  },
};

export interface ToastCardProps {
  title: string;
  description?: string;
  tone?: ToastTone;
  onDismiss?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  className?: string;
}

export function ToastCard({
  title,
  description,
  tone = "info",
  onDismiss,
  onPause,
  onResume,
  className,
}: ToastCardProps) {
  const meta = TONE_META[tone];
  return (
    <div
      onMouseEnter={onPause}
      onMouseLeave={onResume}
      onFocus={onPause}
      onBlur={onResume}
      className={cn(
        "flex items-start gap-3 rounded-card border shadow-2 p-3.5 w-full max-w-[380px]",
        meta.wrapper,
        className,
      )}
    >
      <span
        className={cn(
          "w-9 h-9 rounded-pill inline-flex items-center justify-center shrink-0 mt-0.5",
          meta.iconWrap,
        )}
      >
        {meta.icon}
      </span>

      <div className="min-w-0 flex-1 py-0.5">
        <p className="type-small font-bold text-text leading-snug">{title}</p>
        {description ? (
          <p className="type-caption text-text-2 mt-0.5 leading-relaxed">
            {description}
          </p>
        ) : null}
      </div>

      {onDismiss ? (
        <IconButton
          aria-label="بستن اعلان"
          variant="ghost"
          size="sm"
          onClick={onDismiss}
          icon={<X strokeWidth={1.75} />}
          className="shrink-0 -me-1"
        />
      ) : null}
    </div>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const lastToastRef = useRef<{ key: string; at: number } | null>(null);

  const dismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const scheduleDismiss = useCallback(
    (id: string, durationMs: number) => {
      if (durationMs <= 0) return;
      const existing = timersRef.current.get(id);
      if (existing) clearTimeout(existing);
      const timer = setTimeout(() => dismiss(id), durationMs);
      timersRef.current.set(id, timer);
    },
    [dismiss],
  );

  const pauseDismiss = useCallback((id: string) => {
    const existing = timersRef.current.get(id);
    if (existing) {
      clearTimeout(existing);
      timersRef.current.delete(id);
    }
  }, []);

  const toast = useCallback(
    ({ title, description, tone = "info", durationMs = 4500 }: ToastInput) => {
      const key = `${tone}|${title}|${description ?? ""}`;
      const now = Date.now();
      // Deduplicate identical rapid calls (e.g. accidental double-trigger)
      if (
        lastToastRef.current &&
        lastToastRef.current.key === key &&
        now - lastToastRef.current.at < 250
      ) {
        return "";
      }
      lastToastRef.current = { key, at: now };

      const id = `toast-${now}-${Math.random().toString(36).slice(2, 7)}`;
      const entry: ToastItem = { id, title, description, tone, durationMs };
      setItems((prev) => [...prev.slice(-3), entry]);
      scheduleDismiss(id, durationMs);
      return id;
    },
    [scheduleDismiss],
  );

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}

      {/* DESIGN_SYSTEM §10: bottom-centre on mobile, bottom-left (end in RTL) on desktop */}
      <div
        role="region"
        aria-label="اعلان‌ها"
        aria-live="polite"
        className="pointer-events-none fixed z-[70] inset-x-4 bottom-24 lg:bottom-6 lg:start-auto lg:end-6 lg:w-[380px] flex flex-col items-center lg:items-end gap-2.5"
      >
        {items.map((item) => (
          <div key={item.id} className="pointer-events-auto w-full flex justify-center lg:justify-end">
            <ToastCard
              title={item.title}
              description={item.description}
              tone={item.tone}
              onDismiss={() => dismiss(item.id)}
              onPause={() => pauseDismiss(item.id)}
              onResume={() => scheduleDismiss(item.id, item.durationMs)}
            />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used inside <ToastProvider>.");
  }
  return ctx;
}
