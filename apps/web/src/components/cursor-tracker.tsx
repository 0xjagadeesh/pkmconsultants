"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";

export interface CursorTrackerProps {
  theme?: "light" | "dark";
  variant?: "default" | "minimal";
  enableDrag?: boolean;
  dotSize?: "default" | "small";
}

type Point = { x: number; y: number };

/**
 * AutoCAD-style selection window: blue and solid when dragged left to right,
 * green and dashed when dragged right to left.
 */
function getSelectionBox(start: Point, current: Point, isDark: boolean) {
  const leftToRight = current.x >= start.x;
  const colors = leftToRight
    ? {
        borderColor: isDark ? "#38bdf8" : "#0055ff",
        backgroundColor: isDark
          ? "rgba(56, 189, 248, 0.2)"
          : "rgba(0, 85, 255, 0.12)",
      }
    : {
        borderColor: isDark ? "#4ade80" : "#00b050",
        backgroundColor: isDark
          ? "rgba(74, 222, 128, 0.2)"
          : "rgba(0, 176, 80, 0.12)",
      };
  return {
    leftToRight,
    style: {
      left: Math.min(start.x, current.x),
      top: Math.min(start.y, current.y),
      width: Math.abs(start.x - current.x),
      height: Math.abs(start.y - current.y),
      ...colors,
    },
  };
}

/** Size and colour classes for the intersection dot. */
function getDotClassName(isSmallDot: boolean, isDark: boolean) {
  if (isSmallDot) {
    return `w-2 h-2 -ml-1 -mt-1 ${
      isDark ? "bg-white " : "bg-blue-600 ring-1 ring-white shadow-sm"
    }`;
  }
  return `w-4 h-4 -ml-[8px] -mt-[8px] ${
    isDark
      ? "bg-white border-2 shadow-md shadow-sky-500/30"
      : "bg-white border-2 border-black/40"
  }`;
}

export function CursorTracker({
  theme = "light",
  variant = "default",
  enableDrag,
  dotSize,
}: CursorTrackerProps = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const xLineRef = useRef<HTMLDivElement>(null);
  const yLineRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const xTextRef = useRef<HTMLDivElement>(null);
  const yTextRef = useRef<HTMLDivElement>(null);

  const isDark = theme === "dark";
  const isMinimal = variant === "minimal";
  const isDragEnabled = enableDrag ?? !isMinimal;
  const isSmallDot = (dotSize ?? (isMinimal ? "small" : "default")) === "small";

  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(
    null
  );
  const [dragCurrent, setDragCurrent] = useState<{
    x: number;
    y: number;
  } | null>(null);

  // Standard mouse hover coordinate animation (GSAP)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);

    setCoords({ x, y });

    // Smooth line and tag positioning
    gsap.to(xLineRef.current, {
      x: x,
      duration: 0.12,
      ease: "power1.out",
    });
    gsap.to(yLineRef.current, {
      y: y,
      duration: 0.12,
      ease: "power1.out",
    });
    gsap.to(dotRef.current, {
      x: x,
      y: y,
      duration: 0.12,
      ease: "power1.out",
    });
    gsap.to(xTextRef.current, {
      x: x + 15,
      y: y - 22,
      duration: 0.12,
      ease: "power1.out",
    });
    gsap.to(yTextRef.current, {
      x: x - 55,
      y: y + 10,
      duration: 0.12,
      ease: "power1.out",
    });
  };

  // Start selection drag (only if enabled)
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragEnabled) return;
    if (e.button !== 0) return; // Only allow left click
    e.preventDefault();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);

    setDragStart({ x, y });
    setDragCurrent({ x, y });
  };

  // AutoCAD-style window selection window drag handler via window listeners
  useEffect(() => {
    if (!isDragEnabled || dragStart === null) return;

    const handleWindowMouseMove = (e: MouseEvent) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const x = Math.round(e.clientX - rect.left);
      const y = Math.round(e.clientY - rect.top);

      setDragCurrent({ x, y });
    };

    const handleWindowMouseUp = () => {
      setDragStart(null);
      setDragCurrent(null);
    };

    window.addEventListener("mousemove", handleWindowMouseMove);
    window.addEventListener("mouseup", handleWindowMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("mouseup", handleWindowMouseUp);
    };
  }, [isDragEnabled, dragStart]);

  // Selection box, only while a drag is in progress
  const selection =
    isDragEnabled && dragStart !== null && dragCurrent !== null
      ? getSelectionBox(dragStart, dragCurrent, isDark)
      : null;
  const lineTone = isDark ? "bg-white/30" : "bg-black/10";
  const labelTone = isDark ? "text-white/80" : "text-black/40";

  return (
    <div
      aria-hidden="true"
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onDragStart={(e) => e.preventDefault()}
      className="relative w-full h-full bg-white/[0.001] overflow-hidden flex items-center justify-center group select-none"
    >
      {/* Structural grid background hint */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isDark
            ? "opacity-[0.08] group-hover:opacity-[0.16]"
            : "opacity-[0.03] group-hover:opacity-[0.06]"
        } transition-opacity duration-500`}
        style={{
          backgroundImage: isDark
            ? "linear-gradient(rgba(255,255,255,0.2) 1px,transparent 1px), linear-gradient(90deg,rgba(255,255,255,0.2) 1px,transparent 1px)"
            : "linear-gradient(rgba(0,0,0,0.15) 1px,transparent 1px), linear-gradient(90deg,rgba(0,0,0,0.15) 1px,transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Vertical tracking line (follows X) */}
      <div
        ref={xLineRef}
        className={`absolute top-0 bottom-0 w-px ${lineTone} pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10`}
        style={{ left: 0 }}
      />

      {/* Horizontal tracking line (follows Y) */}
      <div
        ref={yLineRef}
        className={`absolute left-0 right-0 h-px ${lineTone} pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10`}
        style={{ top: 0 }}
      />

      {/* CAD selection box overlay (only if dragging enabled) */}
      {selection && (
        <div
          className={`absolute border pointer-events-none z-20 ${
            selection.leftToRight ? "border-solid" : "border-dashed"
          }`}
          style={selection.style}
        />
      )}

      {/* Intersection dot (cursor replacement) */}
      <div
        ref={dotRef}
        className={`absolute pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 ${getDotClassName(
          isSmallDot,
          isDark
        )}`}
        style={{ left: 0, top: 0 }}
      />

      {/* X Coordinate Label */}
      <div
        ref={xTextRef}
        className={`absolute text-[0.8rem] font-mono font-bold ${labelTone} pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30`}
        style={{ left: 0, top: 0 }}
      >
        X: {coords.x}
      </div>

      {/* Y Coordinate Label */}
      <div
        ref={yTextRef}
        className={`absolute text-[0.8rem] font-mono font-bold ${labelTone} pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30`}
        style={{ left: 0, top: 0 }}
      >
        Y: {coords.y}
      </div>
    </div>
  );
}

export function CursorTrackerMinimal(
  props: Omit<CursorTrackerProps, "variant">
) {
  return <CursorTracker {...props} variant="minimal" />;
}
