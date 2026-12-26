"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { cn } from "./cn";
import { IconButton } from "./IconButton";

export type SheetSide = "bottom" | "start" | "end";

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: SheetSide;
  footer?: ReactNode;
  children: ReactNode;
}

/**
 * Airy, divider-free native `<dialog>` Sheet / Drawer:
 * - `bottom`: rounded-t-lg mobile bottom sheet with swipe-down-to-close gesture & safe-area padding
 * - `start` / `end`: RTL-aware side drawer
 */
export function Sheet({
  open,
  onClose,
  title,
  side = "bottom",
  footer,
  children,
}: SheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);
  const dragStartYRef = useRef<number | null>(null);
  const [dragOffsetY, setDragOffsetY] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setDragOffsetY(0);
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

  function handleHandlePointerDown(e: PointerEvent<HTMLDivElement>) {
    if (side !== "bottom") return;
    dragStartYRef.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handleHandlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (side !== "bottom" || dragStartYRef.current === null) return;
    const delta = e.clientY - dragStartYRef.current;
    setDragOffsetY(delta > 0 ? delta : 0);
  }

  function handleHandlePointerUp() {
    if (side !== "bottom" || dragStartYRef.current === null) return;
    dragStartYRef.current = null;
    if (dragOffsetY > 96) {
      setDragOffsetY(0);
      dialogRef.current?.close();
    } else {
      setDragOffsetY(0);
    }
  }

  const sideClasses: Record<SheetSide, string> = {
    bottom:
      "sheet-bottom-anim m-0 mt-auto inset-x-0 w-full max-w-none max-h-[90dvh] rounded-t-lg rounded-b-none border-t border-border pb-[env(safe-area-inset-bottom)]",
    start:
      "sheet-start-anim m-0 h-[100dvh] max-h-none w-[min(360px,88vw)] rounded-none rounded-e-lg border-e border-border start-0 ms-0 me-auto",
    end:
      "sheet-end-anim m-0 h-[100dvh] max-h-none w-[min(360px,88vw)] rounded-none rounded-s-lg border-s border-border end-0 me-0 ms-auto",
  };

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      style={
        side === "bottom" && dragOffsetY > 0
          ? { transform: `translateY(${dragOffsetY}px)` }
          : undefined
      }
      onCancel={() => {
        onClose();
      }}
      onClose={() => {
        const dialog = dialogRef.current;
        if (dialog) dialog.returnValue = "";
        setDragOffsetY(0);
        if (open) onClose();
      }}
      onPointerDown={(e) => {
        const dialog = dialogRef.current;
        if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
        pressedOutsideRef.current = isOutside(e.clientX, e.clientY, dialog);
      }}
      onPointerUp={(e) => {
        const dialog = dialogRef.current;
        if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
        if (pressedOutsideRef.current && isOutside(e.clientX, e.clientY, dialog)) {
          dialog.close();
        }
        pressedOutsideRef.current = false;
      }}
      className={cn(
        "bg-bg text-text shadow-3 p-0 open:flex open:flex-col focus:outline-none",
        sideClasses[side],
      )}
    >
      {side === "bottom" ? (
        <div
          onPointerDown={handleHandlePointerDown}
          onPointerMove={handleHandlePointerMove}
          onPointerUp={handleHandlePointerUp}
          onPointerCancel={handleHandlePointerUp}
          className="flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing touch-none select-none shrink-0"
          aria-hidden="true"
        >
          <span className="w-10 h-1 rounded-pill bg-border-strong" />
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-3 px-6 pt-4 pb-2 shrink-0">
        <h1 id={titleId} className="type-h3 text-text truncate">
          {title}
        </h1>
        <IconButton
          aria-label="بستن"
          variant="ghost"
          size="md"
          onClick={() => dialogRef.current?.close()}
          icon={<X strokeWidth={1.75} />}
          className="-me-2 text-text-2 hover:text-text"
        />
      </div>

      <div className="px-6 py-3 overflow-y-auto flex-1">{children}</div>

      {footer ? (
        <div className="px-6 pt-3 pb-6 shrink-0">{footer}</div>
      ) : (
        <div className="pb-4 shrink-0" aria-hidden="true" />
      )}
    </dialog>
  );
}
