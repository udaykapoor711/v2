"use client";

import { useRef, useState, type PointerEvent, type ReactNode, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

type DragOrigin = {
  pointerX: number;
  pointerY: number;
  offsetX: number;
  offsetY: number;
  badgeRect: DOMRect;
  boundsRect: DOMRect;
};

function clampOffset(rect: DOMRect, bounds: DOMRect, x: number, y: number) {
  return {
    x: Math.min(bounds.right - rect.right, Math.max(bounds.left - rect.left, x)),
    y: Math.min(bounds.bottom - rect.bottom, Math.max(bounds.top - rect.top, y)),
  };
}

export function DraggableHeroBadge({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragOrigin = useRef<DragOrigin | null>(null);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    const bounds = event.currentTarget.parentElement?.getBoundingClientRect();
    if (!bounds) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragOrigin.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      offsetX: offset.x,
      offsetY: offset.y,
      badgeRect: event.currentTarget.getBoundingClientRect(),
      boundsRect: bounds,
    };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragOrigin.current) return;
    const { pointerX, pointerY, offsetX, offsetY, badgeRect, boundsRect } = dragOrigin.current;
    const delta = clampOffset(
      badgeRect,
      boundsRect,
      event.clientX - pointerX,
      event.clientY - pointerY,
    );
    setOffset({ x: offsetX + delta.x, y: offsetY + delta.y });
  }

  function onPointerEnd() {
    dragOrigin.current = null;
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.shiftKey ? 24 : 8;
    const moves: Record<string, { x: number; y: number }> = {
      ArrowUp: { x: 0, y: -step },
      ArrowDown: { x: 0, y: step },
      ArrowLeft: { x: -step, y: 0 },
      ArrowRight: { x: step, y: 0 },
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const bounds = event.currentTarget.parentElement?.getBoundingClientRect();
    if (!bounds) return;
    const delta = clampOffset(event.currentTarget.getBoundingClientRect(), bounds, move.x, move.y);
    setOffset((current) => ({ x: current.x + delta.x, y: current.y + delta.y }));
  }

  return (
    <div
      role="group"
      tabIndex={0}
      aria-label="Draggable badge. Use arrow keys to move, or hold Shift for larger moves."
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onLostPointerCapture={onPointerEnd}
      onKeyDown={onKeyDown}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      className={cn(
        "absolute z-20 cursor-grab touch-none select-none active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-safe:transition-transform motion-safe:duration-150",
        className,
      )}
    >
      {children}
    </div>
  );
}
