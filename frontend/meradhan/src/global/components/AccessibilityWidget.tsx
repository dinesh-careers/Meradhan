"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [fontSize, setFontSize] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const maxFontSize = 150;

  // Restore saved settings on mount
  useEffect(() => {
    const savedSize = localStorage.getItem("a11y-font-size");
    const savedContrast = localStorage.getItem("a11y-high-contrast");

    if (savedSize) {
      const size = Number(savedSize);
      setFontSize(size);
      document.documentElement.style.setProperty(
        "--accessibility-font-scale",
        `${size / 100}`
      );
    }
    if (savedContrast === "true") {
      setHighContrast(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        ref.current && !ref.current.contains(target) &&
        btnRef.current && !btnRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const changeFontSize = (size: number) => {
    setFontSize(size);
    localStorage.setItem("a11y-font-size", String(size));
    document.documentElement.style.setProperty(
      "--accessibility-font-scale",
      `${size / 100}`
    );
  };

  const isMaxSize = fontSize >= maxFontSize;

  const toggleContrast = () => {
    const next = !highContrast;
    setHighContrast(next);
    localStorage.setItem("a11y-high-contrast", String(next));
    document.documentElement.classList.toggle("dark", next);
  };

  const resetContrast = () => {
    if (highContrast) {
      setHighContrast(false);
      localStorage.removeItem("a11y-high-contrast");
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button
        ref={btnRef}
        onClick={() => setOpen(!open)}
        aria-label="Accessibility options"
        title="Accessibility"
        aria-expanded={open}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "6px",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "rgba(0,0,0,0.05)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = "none")
        }
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="4" r="2" />
          <path d="M12 6v6" />
          <path d="M8 8l4 2 4-2" />
          <path d="M9 18l3-6 3 6" />
        </svg>
      </button>

      {open && createPortal(
        <div
          ref={ref}
          role="dialog"
          aria-label="Accessibility settings"
          style={{
            position: "fixed",
            top: "64px",
            right: "16px",
            background: "var(--popover)",
            borderRadius: "10px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
            padding: "16px",
            width: "220px",
            zIndex: 9999,
          }}
        >
          <p
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "var(--primary)",
              marginBottom: "8px",
            }}
          >
            Font Size
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "14px",
            }}
          >
            <button
              onClick={() =>
                changeFontSize(Math.min(fontSize + 25, maxFontSize))
              }
              disabled={isMaxSize}
              aria-label="Increase font size"
              type="button"
              style={
                isMaxSize
                  ? { ...pillStyle(false), opacity: 0.4, cursor: "not-allowed" }
                  : pillStyle(fontSize > 100)
              }
            >
              A+
            </button>

            <span style={{ color: "#999", fontSize: "13px" }}>|</span>

            <button
              onClick={() => { changeFontSize(100); localStorage.removeItem("a11y-font-size"); }}
              aria-label="Reset font size"
              type="button"
              style={pillStyle(fontSize === 100)}
            >
              Reset
            </button>

            <span style={{ color: "#999", fontSize: "13px" }}>|</span>

            <button
              onClick={() =>
                changeFontSize(Math.max(fontSize - 25, 75))
              }
              aria-label="Decrease font size"
              type="button"
              style={pillStyle(fontSize < 100)}
            >
              A-
            </button>
          </div>

          <div
            style={{
              height: "1px",
              background: "var(--border)",
              marginBottom: "14px",
            }}
          />

          <p
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "var(--primary)",
              marginBottom: "8px",
            }}
          >
            Contrast
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <button
              onClick={toggleContrast}
              aria-label={
                highContrast
                  ? "Disable high contrast"
                  : "Enable high contrast"
              }
              style={pillStyle(highContrast)}
            >
              High Contrast
            </button>

            <span style={{ color: "#999", fontSize: "13px" }}>|</span>

            <button
              onClick={resetContrast}
              aria-label="Reset contrast"
              style={pillStyle(false)}
            >
              Reset
            </button>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

function pillStyle(active: boolean): React.CSSProperties {
  return {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: active ? 700 : 500,
    color: active ? "var(--primary)" : "var(--muted-foreground)",
    padding: "2px 0",
    fontFamily: "inherit",
    textDecoration: active ? "underline" : "none",
    transition: "all 0.2s",
  };
}