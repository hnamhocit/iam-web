"use client";

import { VntezLogo } from "@/components/ui/vntez-logo";

export interface EcosystemAppNode {
  id: string;
  name: string;
  logoUrl?: string | null;
}

interface IdentityHubVisualProps {
  apps: EcosystemAppNode[];
  activeAppId?: string | null;
}

const NODE_POSITIONS = [
  { x: 64, y: 58 },
  { x: 356, y: 58 },
  { x: 38, y: 168 },
  { x: 382, y: 168 },
  { x: 76, y: 274 },
  { x: 344, y: 274 },
];

const FALLBACK_NODES: EcosystemAppNode[] = [
  { id: "vntez-console", name: "Console" },
  { id: "solotype", name: "SoloType" },
  { id: "workers-hub", name: "Workers" },
  { id: "gitvn", name: "GitVN" },
  { id: "bonsai-reader", name: "Bonsai" },
  { id: "vntez-docs", name: "Docs" },
];

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] || "")
    .join("")
    .toUpperCase();
}

export function IdentityHubVisual({ apps, activeAppId }: IdentityHubVisualProps) {
  const nodes = (apps.length > 0 ? apps : FALLBACK_NODES).slice(0, 6);
  const cx = 210;
  const cy = 168;

  return (
    <div className="relative mx-auto w-full max-w-[420px] select-none" aria-hidden="true">
      <svg
        viewBox="0 0 420 336"
        fill="none"
        className="h-auto w-full overflow-visible"
      >
        {/* Subtle architectural concentric grid */}
        <circle cx={cx} cy={cy} r="62" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="118" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="2 4" />
        <line x1="20" y1={cy} x2="400" y2={cy} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        <line x1={cx} y1="24" x2={cx} y2="312" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

        {/* Connection lines from central IAM node to ecosystem apps */}
        {nodes.map((node, index) => {
          const pos = NODE_POSITIONS[index]!;
          const isActive = activeAppId === node.id;
          const pathD = `M ${cx} ${cy} Q ${(cx + pos.x) / 2} ${cy} ${pos.x} ${pos.y}`;
          return (
            <g key={node.id}>
              <path
                d={pathD}
                stroke={isActive ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.10)"}
                strokeWidth={isActive ? "1.5" : "1"}
              />
              <path
                d={pathD}
                stroke={isActive ? "#2997ff" : "rgba(255,255,255,0.28)"}
                strokeWidth={isActive ? "1.5" : "1"}
                className="auth-signal-path"
              />
            </g>
          );
        })}
      </svg>

      {/* Center VNTEZ IAM Hub */}
      <div
        className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-white/15 bg-[#141417] shadow-2xl"
      >
        <VntezLogo size={26} />
      </div>

      {/* Satellite Ecosystem Application Nodes */}
      {nodes.map((node, index) => {
        const pos = NODE_POSITIONS[index]!;
        const isActive = activeAppId === node.id;
        return (
          <div
            key={node.id}
            style={{
              left: `${(pos.x / 420) * 100}%`,
              top: `${(pos.y / 336) * 100}%`,
            }}
            className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-lg border px-2.5 py-1.5 backdrop-blur-sm transition-colors ${
              isActive
                ? "border-[#2997ff]/60 bg-[#182230] text-white"
                : "border-white/10 bg-[#141417]/95 text-[#c7c7cc]"
            }`}
          >
            {node.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={node.logoUrl}
                alt=""
                className="size-4 shrink-0 rounded object-cover"
              />
            ) : (
              <span className="flex size-4 shrink-0 items-center justify-center rounded bg-white/10 font-mono text-[9px] font-semibold text-white/80">
                {getInitials(node.name)}
              </span>
            )}
            <span className="max-w-[78px] truncate text-[11px] font-medium">
              {node.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
