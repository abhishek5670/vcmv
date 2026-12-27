"use client";

import React from "react";

// Types
interface GlassEffectProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  href?: string;
  target?: string;
}

// Glass Effect Wrapper Component
export const GlassEffect: React.FC<GlassEffectProps & { disabled?: boolean; tint?: boolean }> = ({
  children,
  className = "",
  style = {},
  href,
  target = "_blank",
  disabled = false,
  tint = true,
}) => {
  const glassStyle: React.CSSProperties = disabled
    ? { ...style }
    : {
        boxShadow: "0 6px 6px rgba(0, 0, 0, 0.2), 0 0 20px rgba(0, 0, 0, 0.1)",
        ...style,
      };

  const content = (
    <div
      className={`relative flex font-semibold overflow-hidden text-black cursor-pointer transition-all duration-700 ${!disabled ? "[transition-timing-function:cubic-bezier(0.175,0.885,0.32,2.2)]" : ""} ${className}`}
      style={glassStyle}
    >
      {/* Glass Layers */}
      {!disabled && (
        <>
          <div
            className="absolute inset-0 z-0 overflow-hidden rounded-inherit rounded-[inherit] pointer-events-none"
            style={{
              // Clean frosted blur. (The SVG distortion filter smeared the edges.)
              backdropFilter: "blur(14px) saturate(140%)",
              WebkitBackdropFilter: "blur(14px) saturate(140%)",
              isolation: "isolate",
            }}
          />
          {tint && (
            <div
              className="absolute inset-0 z-10 rounded-[inherit] pointer-events-none"
              style={{ background: "rgba(255, 255, 255, 0.25)" }}
            />
          )}
          <div
            className="absolute inset-0 z-20 rounded-[inherit] overflow-hidden pointer-events-none"
            style={{
              boxShadow:
                "inset 2px 2px 1px 0 rgba(255, 255, 255, 0.5), inset -1px -1px 1px 1px rgba(255, 255, 255, 0.5)",
            }}
          />
        </>
      )}

      {/* Content */}
      <div className="relative z-30 w-full h-full">{children}</div>
    </div>
  );

  return href ? (
    <a href={href} target={target} rel="noopener noreferrer" className="block">
      {content}
    </a>
  ) : (
    content
  );
};
