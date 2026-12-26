"use client";

import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from "react";
import { AlertTriangle, HelpCircle, X } from "lucide-react";
import { Button } from "./Button";
import { cn } from "./cn";
import { IconButton } from "./IconButton";

export type ModalSize = "sm" | "md" | "lg";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: ModalSize;
  dismissible?: boolean;
  icon?: ReactNode;
  iconTone?: "rose" | "leaf" | "danger" | "neutral";
  footer?: ReactNode;
  children: ReactNode;
}

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: "max-w-[420px]",
  md: "max-w-[540px]",
  lg: "max-w-[680px]",
};

const ICON_TONE_CLASSES: Record<NonNullable<ModalProps["iconTone"]>, string> = {
  rose: "bg-rose-50 text-rose-600",
  leaf: "bg-leaf-100 text-leaf-700",
  danger: "bg-danger-bg text-danger",
  neutral: "bg-surface-2 text-text",
};

/**
 * Airy, divider-free native modal `<dialog>` per Modern Web Guidance:
 * - Zero harsh horizontal borders or grey split footer bar
 * - Unified crisp white surface with calm spacing and soft neutral shadow
 * - Initial focus rests on `<dialog>` itself so mouse open never puts a loud ring on X
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  size = "md",
  dismissible = true,
  icon,
  iconTone = "rose",
  footer,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      dialog.focus({ preventScroll: true });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function isOutside(clientX: number, clientY: number, el: HTMLDialogElement) {
    const r = el.getBoundingClientRect();
    return clientX < r.left || clientX > r.right || clientY < r.top || clientY > r.bottom;
  }

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-labelledby={titleId}
      {...({ closedby: dismissible ? "any" : "none" } as Record<string, string>)}
      onCancel={(e) => {
        if (!dismissible) {
          e.preventDefault();
          return;
        }
        onClose();
      }}
      onClose={() => {
        const dialog = dialogRef.current;
        if (dialog) dialog.returnValue = "";
        if (open) onClose();
      }}
      onPointerDown={(e) => {
        const dialog = dialogRef.current;
        if (!dismissible || !dialog || "closedBy" in HTMLDialogElement.prototype) return;
        pressedOutsideRef.current = isOutside(e.clientX, e.clientY, dialog);
      }}
      onPointerUp={(e) => {
        const dialog = dialogRef.current;
        if (!dismissible || !dialog || "closedBy" in HTMLDialogElement.prototype) return;
        if (pressedOutsideRef.current && isOutside(e.clientX, e.clientY, dialog)) {
          dialog.close();
        }
        pressedOutsideRef.current = false;
      }}
      className={cn(
        "dialog-panel-anim m-auto w-[calc(100%-32px)] rounded-lg bg-bg text-text border border-border shadow-3 p-0 max-h-[88dvh] focus:outline-none",
        "open:flex open:flex-col",
        SIZE_CLASSES[size],
      )}
    >
      {/* Clean header — whitespace separates sections, zero horizontal divider line */}
      <div className="flex items-start justify-between gap-4 px-6 sm:px-7 pt-6 sm:pt-7 pb-2 shrink-0">
        <div className="flex items-start gap-3.5 min-w-0">
          {icon ? (
            <span
              className={cn(
                "w-11 h-11 rounded-pill inline-flex items-center justify-center shrink-0 [&_svg]:w-5 [&_svg]:h-5",
                ICON_TONE_CLASSES[iconTone],
              )}
              aria-hidden="true"
            >
              {icon}
            </span>
          ) : null}
          <div className="min-w-0 pt-0.5">
            <h1 id={titleId} className="type-h3 text-text leading-snug">
              {title}
            </h1>
            {description ? (
              <p className="type-small text-text-2 mt-1">{description}</p>
            ) : null}
          </div>
        </div>

        {dismissible ? (
          <IconButton
            aria-label="بستن پنجره"
            variant="ghost"
            size="md"
            onClick={() => dialogRef.current?.close()}
            icon={<X strokeWidth={1.75} />}
            className="-me-2 -mt-1.5 text-text-2 hover:text-text"
          />
        ) : null}
      </div>

      <div className="px-6 sm:px-7 py-3 overflow-y-auto flex-1">{children}</div>

      {footer ? (
        <div className="flex flex-wrap items-center justify-end gap-2.5 px-6 sm:px-7 pt-4 pb-6 sm:pb-7 shrink-0">
          {footer}
        </div>
      ) : (
        <div className="pb-4 shrink-0" aria-hidden="true" />
      )}
    </dialog>
  );
}

export interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
}

/** Airy confirmation dialog with subtle tonal icon emblem and zero harsh divider lines. */
export function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "تأیید",
  cancelLabel = "انصراف",
  destructive = false,
  loading = false,
}: ConfirmModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      icon={
        destructive ? (
          <AlertTriangle strokeWidth={1.75} />
        ) : (
          <HelpCircle strokeWidth={1.75} />
        )
      }
      iconTone={destructive ? "danger" : "rose"}
      footer={
        <>
          <Button variant="outline" disabled={loading} onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? "danger" : "primary"}
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p className="type-body text-text-2 leading-relaxed">{description}</p>
    </Modal>
  );
}
