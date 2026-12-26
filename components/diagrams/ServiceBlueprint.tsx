"use client";

export default function ServiceBlueprint() {
  const cols = [
    { label: "Terminal\nRequest", x: 120 },
    { label: "KYC &\nVerification", x: 260 },
    { label: "Terminal\nProvisioning", x: 400 },
    { label: "First\nTransaction", x: 540 },
    { label: "Settlement &\nReconciliation", x: 680 },
  ];

  const lanes = [
    { label: "Physical evidence", y: 70, h: 60, fill: "#1F1F1F" },
    { label: "Customer actions", y: 148, h: 60, fill: "#1F1F1F" },
    { label: "Frontstage", y: 232, h: 60, fill: "#1F1F1F" },
    { label: "Backstage", y: 330, h: 60, fill: "#1F1F1F" },
    { label: "Support processes", y: 420, h: 60, fill: "#1F1F1F" },
  ];

  const lineOfInteraction = 218;
  const lineOfVisibility = 316;
  const lineOfInternal = 408;

  const cells: { col: number; lane: number; text: string }[] = [
    // Physical evidence
    { col: 0, lane: 0, text: "Sales brochure, referral" },
    { col: 1, lane: 0, text: "KYC form, ID docs" },
    { col: 2, lane: 0, text: "POS terminal device" },
    { col: 3, lane: 0, text: "Receipt, card reader" },
    { col: 4, lane: 0, text: "Dashboard, bank statement" },
    // Customer actions
    { col: 0, lane: 1, text: "Fills request form" },
    { col: 1, lane: 1, text: "Submits docs, waits" },
    { col: 2, lane: 1, text: "Receives terminal" },
    { col: 3, lane: 1, text: "Swipes first card" },
    { col: 4, lane: 1, text: "Checks settlement" },
    // Frontstage
    { col: 0, lane: 2, text: "Sales rep visit" },
    { col: 1, lane: 2, text: "Portal acknowledgment" },
    { col: 2, lane: 2, text: "Delivery + setup call" },
    { col: 3, lane: 2, text: "POS UI transaction flow" },
    { col: 4, lane: 2, text: "TMS dashboard view" },
    // Backstage
    { col: 0, lane: 3, text: "CRM lead entry" },
    { col: 1, lane: 3, text: "Compliance review" },
    { col: 2, lane: 3, text: "Config + fleet assign" },
    { col: 3, lane: 3, text: "Payment gateway auth" },
    { col: 4, lane: 3, text: "Settlement engine" },
    // Support processes
    { col: 0, lane: 4, text: "Lead scoring system" },
    { col: 1, lane: 4, text: "CBN / BoG / CBK regs" },
    { col: 2, lane: 4, text: "Logistics partner" },
    { col: 3, lane: 4, text: "Card scheme routing" },
    { col: 4, lane: 4, text: "Banking partner APIs" },
  ];

  const w = 820;
  const h = 510;

  return (
    <figure className="w-full" role="group" aria-label="Hydrogen service blueprint">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="bp-title bp-desc"
        className="w-full h-auto"
        style={{ maxHeight: `${h}px` }}
      >
        <title id="bp-title">Service Blueprint — HydrogenPay POS</title>
        <desc id="bp-desc">
          A service blueprint showing five service phases (terminal request, KYC,
          provisioning, first transaction, settlement) across five swim lanes:
          physical evidence, customer actions, frontstage interactions, backstage
          processes, and support processes. Lines of interaction, visibility, and
          internal interaction separate the lanes.
        </desc>

        <rect width={w} height={h} fill="#111111" rx="8" />

        {/* Title */}
        <text x="16" y="24" fill="#F5F5F5" fontSize="13" fontWeight="700" fontFamily="var(--font-playfair), serif">Service Blueprint — HydrogenPay POS</text>
        <text x="16" y="40" fill="#A3A3A3" fontSize="10" fontFamily="var(--font-inter), system-ui, sans-serif">Frontstage, backstage, and support processes across five service phases</text>

        {/* Lane backgrounds */}
        {lanes.map((lane, i) => (
          <g key={i}>
            <rect x="80" y={lane.y} width={w - 100} height={lane.h} rx="4" fill={lane.fill} opacity="0.6" />
            <text x="12" y={lane.y + lane.h / 2 + 4} fill="#A3A3A3" fontSize="8" fontWeight="600" fontFamily="var(--font-inter), system-ui, sans-serif">
              {lane.label.split("\n").map((line, li) => (
                <tspan key={li} x="12" dy={li === 0 ? 0 : 11}>{line}</tspan>
              ))}
            </text>
          </g>
        ))}

        {/* Lines of interaction / visibility / internal */}
        <line x1="80" y1={lineOfInteraction} x2={w - 20} y2={lineOfInteraction} stroke="#F5F5F5" strokeWidth="1.5" strokeDasharray="8 4" />
        <text x={w - 18} y={lineOfInteraction - 4} fill="#F5F5F5" fontSize="8" fontFamily="var(--font-inter), system-ui, sans-serif" textAnchor="end">Line of interaction</text>

        <line x1="80" y1={lineOfVisibility} x2={w - 20} y2={lineOfVisibility} stroke="#C4C4C4" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x={w - 18} y={lineOfVisibility - 4} fill="#C4C4C4" fontSize="8" fontFamily="var(--font-inter), system-ui, sans-serif" textAnchor="end">Line of visibility</text>

        <line x1="80" y1={lineOfInternal} x2={w - 20} y2={lineOfInternal} stroke="#A3A3A3" strokeWidth="1.5" strokeDasharray="12 3 2 3" />
        <text x={w - 18} y={lineOfInternal - 4} fill="#A3A3A3" fontSize="8" fontFamily="var(--font-inter), system-ui, sans-serif" textAnchor="end">Line of internal interaction</text>

        {/* Column headers */}
        {cols.map((col, i) => (
          <text key={i} x={col.x} y="58" textAnchor="middle" fill="#F5F5F5" fontSize="10" fontWeight="700" fontFamily="var(--font-inter), system-ui, sans-serif">
            {col.label.split("\n").map((line, li) => (
              <tspan key={li} x={col.x} dy={li === 0 ? 0 : 12}>{line}</tspan>
            ))}
          </text>
        ))}

        {/* Flow arrows between columns */}
        {cols.slice(0, -1).map((col, i) => {
          const nextX = cols[i + 1].x;
          const midY = 178;
          return (
            <line key={i} x1={col.x + 50} y1={midY} x2={nextX - 50} y2={midY} stroke="#FFFFFF" strokeWidth="1.5" markerEnd="url(#bpArrow)" />
          );
        })}

        {/* Cell text */}
        {cells.map((cell, i) => {
          const col = cols[cell.col];
          const lane = lanes[cell.lane];
          return (
            <text
              key={i}
              x={col.x}
              y={lane.y + lane.h / 2 + 4}
              textAnchor="middle"
              fill="#F5F5F5"
              fontSize="9"
              fontFamily="var(--font-inter), system-ui, sans-serif"
            >
              {cell.text}
            </text>
          );
        })}

        {/* Vertical connectors between lanes */}
        {cols.map((col, ci) => (
          <g key={ci}>
            {lanes.slice(0, -1).map((lane, li) => (
              <line
                key={li}
                x1={col.x}
                y1={lane.y + lane.h + 2}
                x2={col.x}
                y2={lanes[li + 1].y - 2}
                stroke="#404040"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            ))}
          </g>
        ))}

        <defs>
          <marker id="bpArrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <path d="M0,0 L8,3 L0,6" fill="#FFFFFF" />
          </marker>
        </defs>
      </svg>
      <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted text-center">
        Fig 3 — Service blueprint: physical evidence, customer actions, frontstage, backstage, and support processes
      </figcaption>
    </figure>
  );
}
