"use client";

import { useState, MouseEvent, CSSProperties } from "react";
import { Maximize2, Minimize2, X } from "lucide-react";
import { createPortal } from "react-dom";
import type { BaseBlockProps } from "../types";

// CSS variable style helpers
const styles = {
  container: {
    backgroundColor: "var(--crisp-surface-primary)",
    borderColor: "var(--crisp-border-primary)",
  } as CSSProperties,
  header: {
    borderColor: "var(--crisp-border-primary)",
  } as CSSProperties,
  title: {
    color: "var(--crisp-text-primary)",
  } as CSSProperties,
  icon: {
    color: "var(--crisp-text-secondary)",
  } as CSSProperties,
  iconMuted: {
    color: "var(--crisp-text-muted)",
  } as CSSProperties,
  fullScreenBg: {
    backgroundColor: "var(--crisp-background)",
  } as CSSProperties,
};

/**
 * Base Block component that provides the standard block UI wrapper
 *
 * Features:
 * - Header with title and icon
 * - Fullscreen toggle
 * - Remove button
 * - Drag handle for grid layouts
 *
 * @example
 * ```tsx
 * <Block title="My Block" icon={<Star size={14} />} onRemove={handleRemove}>
 *   <div>Block content goes here</div>
 * </Block>
 * ```
 */
export function Block({
  title,
  icon,
  children,
  className = "",
  onRemove,
  headerClassName,
  titleClassName,
  borderClassName,
  headerRight,
}: BaseBlockProps) {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [hoverMaximize, setHoverMaximize] = useState(false);
  const [hoverClose, setHoverClose] = useState(false);

  const handleFullScreenClick = (e: MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsFullScreen(true);
  };

  const handleExitFullScreen = (e: MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsFullScreen(false);
  };

  const handleRemoveClick = (e: MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onRemove?.();
  };

  const defaultHeaderClass =
    "drag-handle flex items-center justify-between px-4 py-3 border-b bg-transparent cursor-grab active:cursor-grabbing";
  const defaultTitleClass = "text-sm font-semibold";

  const headerClass = `drag-handle cursor-grab active:cursor-grabbing ${headerClassName || defaultHeaderClass}`;
  const titleClass = titleClassName || defaultTitleClass;

  const fullScreenContent = isFullScreen ? (
    <div
      className="fixed inset-0 z-[9999] flex flex-col"
      style={styles.fullScreenBg}
    >
      <div className={headerClass} style={styles.header}>
        <div className="flex items-center gap-2">
          {icon && <span style={styles.icon}>{icon}</span>}
          <span className={titleClass} style={styles.title}>
            {title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExitFullScreen}
            className="p-2 rounded-lg transition-colors"
            style={{
              color: "var(--crisp-text-secondary)",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--crisp-text-primary)";
              e.currentTarget.style.backgroundColor =
                "var(--crisp-surface-hover)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--crisp-text-secondary)";
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            <Minimize2 size={16} />
          </button>
          <button
            onClick={handleExitFullScreen}
            className="p-2 rounded-lg transition-colors"
            style={{
              color: "var(--crisp-text-secondary)",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--crisp-text-primary)";
              e.currentTarget.style.backgroundColor =
                "var(--crisp-surface-hover)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--crisp-text-secondary)";
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            <X size={16} />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-4 block-body">{children}</div>
    </div>
  ) : null;

  return (
    <>
      <div
        className={`flex flex-col h-full border rounded-lg overflow-hidden ${className}`}
        style={styles.container}
      >
        <div className={headerClass} style={styles.header}>
          <div className="flex items-center gap-2">
            {icon && <span style={styles.icon}>{icon}</span>}
            <span className={titleClass} style={styles.title}>
              {title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {headerRight && (
              <div onMouseDown={(e) => e.stopPropagation()}>{headerRight}</div>
            )}
            <button
              onClick={handleFullScreenClick}
              onMouseDown={(e) => e.stopPropagation()}
              onMouseEnter={() => setHoverMaximize(true)}
              onMouseLeave={() => setHoverMaximize(false)}
              className="p-1.5 rounded-md transition-colors"
              style={{
                color: hoverMaximize
                  ? "var(--crisp-text-primary)"
                  : "var(--crisp-text-muted)",
                backgroundColor: hoverMaximize
                  ? "var(--crisp-surface-hover)"
                  : "transparent",
              }}
            >
              <Maximize2 size={14} />
            </button>
            {onRemove && (
              <button
                onClick={handleRemoveClick}
                onMouseDown={(e) => e.stopPropagation()}
                onMouseEnter={() => setHoverClose(true)}
                onMouseLeave={() => setHoverClose(false)}
                className="p-1.5 rounded-md transition-colors"
                style={{
                  color: hoverClose
                    ? "var(--crisp-accent-pink)"
                    : "var(--crisp-text-muted)",
                  backgroundColor: hoverClose
                    ? "var(--crisp-surface-hover)"
                    : "transparent",
                }}
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
        <div
          className={`flex-1 overflow-auto p-3 block-body ${isFullScreen ? "invisible h-0 overflow-hidden" : ""}`}
        >
          {!isFullScreen && children}
        </div>
      </div>
      {typeof window !== "undefined" &&
        isFullScreen &&
        createPortal(fullScreenContent, document.body)}
    </>
  );
}
