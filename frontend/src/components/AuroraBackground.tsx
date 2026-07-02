import React from "react";

interface AuroraBackgroundProps {
  children?: React.ReactNode;
  className?: string;
}

export function AuroraBackground({ children, className = "" }: AuroraBackgroundProps) {
  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 20% 40%, oklch(0.4 0.08 30 / 0.25) 0%, transparent 60%), " +
            "radial-gradient(ellipse 60% 80% at 80% 60%, oklch(0.35 0.05 25 / 0.2) 0%, transparent 60%)",
          animation: "aurora 12s ease infinite",
          backgroundSize: "200% 200%",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background:
            "radial-gradient(ellipse 70% 50% at 60% 20%, oklch(0.45 0.06 20 / 0.18) 0%, transparent 55%), " +
            "radial-gradient(ellipse 50% 70% at 30% 80%, oklch(0.38 0.04 35 / 0.15) 0%, transparent 55%)",
          animation: "aurora 18s ease infinite reverse",
          backgroundSize: "200% 200%",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          opacity: 0.03,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          backgroundSize: "150px",
        }}
      />
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
}
