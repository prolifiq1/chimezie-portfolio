"use client";

export default function JourneyMap() {
  const stages = [
    {
      label: "Awareness",
      touchpoints: "Sales team visit, referral",
      action: "Merchant hears about HydrogenPay POS",
      emotion: 0.6,
      pain: null,
    },
    {
      label: "Onboarding",
      touchpoints: "Request form, KYC docs",
      action: "Submits terminal request + verification",
      emotion: 0.3,
      pain: "Manual form, unclear requirements",
    },
    {
      label: "Provisioning",
      touchpoints: "Back-office, TMS",
      action: "Terminal assigned and configured",
      emotion: 0.2,
      pain: "Wait time, no status visibility",
    },
    {
      label: "First transaction",
      touchpoints: "POS device, receipt",
      action: "Processes first card payment",
      emotion: 0.7,
      pain: null,
    },
    {
      label: "Daily use",
      touchpoints: "POS, dashboard, settlement",
      action: "Accepts payments, checks settlement",
      emotion: 0.5,
      pain: "Settlement delays, reconciliation gaps",
    },
    {
      label: "Support",
      touchpoints: "Call centre, field agent",
      action: "Reports issue or requests help",
      emotion: 0.15,
      pain: "Slow response, no self-service",
    },
    {
      label: "Scale",
      touchpoints: "TMS dashboard, bulk actions",
      action: "Adds terminals, manages fleet",
      emotion: 0.65,
      pain: "Spreadsheet workaround for fleet view",
    },
  ];

  const w = 900;
  const h = 520;
  const leftPad = 100;
  const rightPad = 60;
  const topPad = 80;
  const chartH = 200;
  const colW = (w - leftPad - rightPad) / (stages.length - 1);

  const emotionToY = (e: number) => topPad + chartH - e * chartH;
  const pathD = stages
    .map((s, i) => {
      const x = leftPad + i * colW;
      const y = emotionToY(s.emotion);
      return i === 0 ? `M${x},${y}` : `L${x},${y}`;
    })
    .join(" ");

  return (
    <figure className="w-full" role="group" aria-label="Merchant journey map through HydrogenPay POS service">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="journey-title journey-desc"
        className="w-full h-auto"
        style={{ maxHeight: `${h}px` }}
      >
        <title id="journey-title">Merchant Journey Map — HydrogenPay POS</title>
        <desc id="journey-desc">
          A journey map showing a merchant&apos;s experience from first hearing
          about HydrogenPay through onboarding, first transaction, daily use,
          support, and scaling. An emotional arc line rises and falls across
          seven stages, with pain points flagged at onboarding, provisioning,
          daily use, and support.
        </desc>

        <rect width={w} height={h} fill="#111111" rx="8" />

        {/* Y-axis labels */}
        <text x="16" y={topPad + 6} fill="#A3A3A3" fontSize="9" fontFamily="var(--font-inter), system-ui, sans-serif">Confident</text>
        <text x="16" y={topPad + chartH + 6} fill="#A3A3A3" fontSize="9" fontFamily="var(--font-inter), system-ui, sans-serif">Frustrated</text>
        <line x1={leftPad - 16} y1={topPad} x2={leftPad - 16} y2={topPad + chartH} stroke="#404040" strokeWidth="1" />

        {/* Midline */}
        <line x1={leftPad} y1={topPad + chartH / 2} x2={w - rightPad} y2={topPad + chartH / 2} stroke="#404040" strokeWidth="1" strokeDasharray="4 3" />

        {/* Emotion line */}
        <path d={pathD} fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />

        {/* Stage columns */}
        {stages.map((s, i) => {
          const x = leftPad + i * colW;
          const ey = emotionToY(s.emotion);
          return (
            <g key={i}>
              {/* Vertical guide */}
              <line x1={x} y1={topPad} x2={x} y2={topPad + chartH} stroke="#404040" strokeWidth="0.5" strokeDasharray="2 3" />

              {/* Dot */}
              <circle cx={x} cy={ey} r="5" fill="#FFFFFF" />
              <circle cx={x} cy={ey} r="3" fill="#1F1F1F" />

              {/* Stage label */}
              <text x={x} y={topPad - 24} textAnchor="middle" fill="#F5F5F5" fontSize="11" fontWeight="600" fontFamily="var(--font-inter), system-ui, sans-serif">{s.label}</text>

              {/* Touchpoints */}
              <text x={x} y={topPad - 10} textAnchor="middle" fill="#A3A3A3" fontSize="8" fontFamily="var(--font-inter), system-ui, sans-serif">{s.touchpoints}</text>

              {/* Action below chart */}
              <text x={x} y={topPad + chartH + 30} textAnchor="middle" fill="#F5F5F5" fontSize="9" fontWeight="500" fontFamily="var(--font-inter), system-ui, sans-serif">
                {s.action.length > 30 ? (
                  <>
                    <tspan x={x} dy="0">{s.action.slice(0, 28)}</tspan>
                    <tspan x={x} dy="12">{s.action.slice(28)}</tspan>
                  </>
                ) : (
                  s.action
                )}
              </text>

              {/* Pain point flag */}
              {s.pain && (
                <g transform={`translate(${x}, ${topPad + chartH + 60})`}>
                  <rect x="-48" y="-10" width="96" height="32" rx="4" fill="#1F1F1F" stroke="#F5F5F5" strokeWidth="0.5" />
                  <text textAnchor="middle" y="2" fill="#F5F5F5" fontSize="8" fontWeight="600" fontFamily="var(--font-inter), system-ui, sans-serif">Pain point</text>
                  <text textAnchor="middle" y="14" fill="#A3A3A3" fontSize="7" fontFamily="var(--font-inter), system-ui, sans-serif">
                    {s.pain.length > 24 ? s.pain.slice(0, 24) + "…" : s.pain}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Title */}
        <text x="16" y="28" fill="#F5F5F5" fontSize="13" fontWeight="700" fontFamily="var(--font-playfair), serif">Merchant Journey — HydrogenPay POS</text>
        <text x="16" y="44" fill="#A3A3A3" fontSize="10" fontFamily="var(--font-inter), system-ui, sans-serif">Emotional arc from awareness through scaling</text>
      </svg>
      <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted text-center">
        Fig 2 — Merchant journey map: touchpoints, actions, emotional arc, and pain points across seven stages
      </figcaption>
    </figure>
  );
}
