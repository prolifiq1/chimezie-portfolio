"use client";

export default function EcosystemMap() {
  return (
    <figure className="w-full" role="group" aria-label="Hydrogen service ecosystem map">
      <svg
        viewBox="0 0 900 620"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="eco-title eco-desc"
        className="w-full h-auto"
        style={{ maxHeight: "620px" }}
      >
        <title id="eco-title">Hydrogen Service Ecosystem Map</title>
        <desc id="eco-desc">
          A network diagram showing actors in the Hydrogen payments ecosystem:
          Hydrogen platform at centre, connected to merchants, consumers, partner
          banks, card schemes, regulators, and internal teams. Arrows indicate
          flows of money, data, and trust between actors.
        </desc>

        {/* Background */}
        <rect width="900" height="620" fill="#111111" rx="8" />

        {/* Legend */}
        <g transform="translate(24, 16)" fontSize="10" fontFamily="var(--font-inter), system-ui, sans-serif">
          <line x1="0" y1="8" x2="28" y2="8" stroke="#FFFFFF" strokeWidth="2" />
          <text x="34" y="12" fill="#A3A3A3">Money flow</text>
          <line x1="110" y1="8" x2="138" y2="8" stroke="#F5F5F5" strokeWidth="2" strokeDasharray="6 3" />
          <text x="144" y="12" fill="#A3A3A3">Data flow</text>
          <line x1="220" y1="8" x2="248" y2="8" stroke="#A3A3A3" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
          <text x="254" y="12" fill="#A3A3A3">Trust / compliance</text>
        </g>

        {/* ── HYDROGEN (centre) ── */}
        <g transform="translate(450, 310)">
          <rect x="-80" y="-36" width="160" height="72" rx="6" fill="#F5F5F5" />
          <text textAnchor="middle" y="-6" fill="#1F1F1F" fontSize="16" fontWeight="700" fontFamily="var(--font-playfair), serif">Hydrogen</text>
          <text textAnchor="middle" y="16" fill="#1F1F1F" opacity="0.5" fontSize="10" fontFamily="var(--font-inter), system-ui, sans-serif">Platform</text>
        </g>

        {/* ── MERCHANTS (left) ── */}
        <g transform="translate(120, 220)">
          <rect x="-70" y="-30" width="140" height="60" rx="6" fill="#1F1F1F" stroke="#404040" />
          <text textAnchor="middle" y="-4" fill="#F5F5F5" fontSize="13" fontWeight="600" fontFamily="var(--font-inter), system-ui, sans-serif">Merchants</text>
          <text textAnchor="middle" y="14" fill="#A3A3A3" fontSize="10" fontFamily="var(--font-inter), system-ui, sans-serif">POS terminals, shops</text>
        </g>
        {/* Merchant → Hydrogen: money + data */}
        <line x1="190" y1="230" x2="370" y2="296" stroke="#FFFFFF" strokeWidth="2" markerEnd="url(#arrowGold)" />
        <line x1="190" y1="210" x2="370" y2="284" stroke="#F5F5F5" strokeWidth="2" strokeDasharray="6 3" markerEnd="url(#arrowInk)" />
        <text x="260" y="242" fill="#A3A3A3" fontSize="9" fontFamily="var(--font-inter), system-ui, sans-serif" transform="rotate(-12 260 242)">Txn data + settlement</text>

        {/* ── CONSUMERS (bottom-left) ── */}
        <g transform="translate(140, 460)">
          <rect x="-70" y="-30" width="140" height="60" rx="6" fill="#1F1F1F" stroke="#404040" />
          <text textAnchor="middle" y="-4" fill="#F5F5F5" fontSize="13" fontWeight="600" fontFamily="var(--font-inter), system-ui, sans-serif">Consumers</text>
          <text textAnchor="middle" y="14" fill="#A3A3A3" fontSize="10" fontFamily="var(--font-inter), system-ui, sans-serif">Buyers, end users</text>
        </g>
        {/* Consumer → Merchant */}
        <line x1="130" y1="430" x2="125" y2="250" stroke="#FFFFFF" strokeWidth="2" markerEnd="url(#arrowGold)" />
        <text x="104" y="350" fill="#A3A3A3" fontSize="9" fontFamily="var(--font-inter), system-ui, sans-serif" transform="rotate(-90 104 350)">Card payment</text>
        {/* Consumer → Hydrogen */}
        <line x1="210" y1="444" x2="380" y2="336" stroke="#F5F5F5" strokeWidth="2" strokeDasharray="6 3" markerEnd="url(#arrowInk)" />

        {/* ── PARTNER BANKS (right) ── */}
        <g transform="translate(780, 220)">
          <rect x="-70" y="-30" width="140" height="60" rx="6" fill="#1F1F1F" stroke="#404040" />
          <text textAnchor="middle" y="-4" fill="#F5F5F5" fontSize="13" fontWeight="600" fontFamily="var(--font-inter), system-ui, sans-serif">Partner Banks</text>
          <text textAnchor="middle" y="14" fill="#A3A3A3" fontSize="10" fontFamily="var(--font-inter), system-ui, sans-serif">Access Corp, others</text>
        </g>
        {/* Hydrogen → Banks: money + trust */}
        <line x1="530" y1="296" x2="710" y2="230" stroke="#FFFFFF" strokeWidth="2" markerEnd="url(#arrowGold)" />
        <line x1="530" y1="308" x2="710" y2="210" stroke="#A3A3A3" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" markerEnd="url(#arrowMaroon)" />
        <text x="620" y="244" fill="#A3A3A3" fontSize="9" fontFamily="var(--font-inter), system-ui, sans-serif" transform="rotate(12 620 244)">Settlement + KYC</text>

        {/* ── CARD SCHEMES (top-right) ── */}
        <g transform="translate(720, 100)">
          <rect x="-64" y="-26" width="128" height="52" rx="6" fill="#1F1F1F" stroke="#404040" />
          <text textAnchor="middle" y="-2" fill="#F5F5F5" fontSize="12" fontWeight="600" fontFamily="var(--font-inter), system-ui, sans-serif">Card Schemes</text>
          <text textAnchor="middle" y="14" fill="#A3A3A3" fontSize="10" fontFamily="var(--font-inter), system-ui, sans-serif">Visa, Mastercard</text>
        </g>
        {/* Card schemes ↔ Hydrogen */}
        <line x1="660" y1="116" x2="510" y2="278" stroke="#F5F5F5" strokeWidth="2" strokeDasharray="6 3" markerEnd="url(#arrowInk)" />
        <text x="600" y="180" fill="#A3A3A3" fontSize="9" fontFamily="var(--font-inter), system-ui, sans-serif" transform="rotate(35 600 180)">Auth + routing</text>

        {/* ── REGULATORS (top-left) ── */}
        <g transform="translate(180, 100)">
          <rect x="-70" y="-26" width="140" height="52" rx="6" fill="#1F1F1F" stroke="#FFFFFF" strokeWidth="1" />
          <text textAnchor="middle" y="-2" fill="#F5F5F5" fontSize="12" fontWeight="600" fontFamily="var(--font-inter), system-ui, sans-serif">Regulators</text>
          <text textAnchor="middle" y="14" fill="#A3A3A3" fontSize="10" fontFamily="var(--font-inter), system-ui, sans-serif">CBN, BoG, CBK</text>
        </g>
        {/* Regulators → Hydrogen: trust/compliance */}
        <line x1="250" y1="126" x2="400" y2="278" stroke="#A3A3A3" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" markerEnd="url(#arrowMaroon)" />
        <text x="300" y="186" fill="#A3A3A3" fontSize="9" fontFamily="var(--font-inter), system-ui, sans-serif" transform="rotate(35 300 186)">Compliance rules</text>

        {/* ── INTERNAL TEAMS (bottom-right) ── */}
        <g transform="translate(740, 460)">
          <rect x="-70" y="-30" width="140" height="60" rx="6" fill="#1F1F1F" stroke="#404040" />
          <text textAnchor="middle" y="-4" fill="#F5F5F5" fontSize="13" fontWeight="600" fontFamily="var(--font-inter), system-ui, sans-serif">Internal Teams</text>
          <text textAnchor="middle" y="14" fill="#A3A3A3" fontSize="10" fontFamily="var(--font-inter), system-ui, sans-serif">Sales, eng, ops</text>
        </g>
        {/* Internal ↔ Hydrogen */}
        <line x1="670" y1="444" x2="520" y2="336" stroke="#F5F5F5" strokeWidth="2" strokeDasharray="6 3" markerEnd="url(#arrowInk)" />
        <text x="610" y="400" fill="#A3A3A3" fontSize="9" fontFamily="var(--font-inter), system-ui, sans-serif" transform="rotate(35 610 400)">Ops data + tooling</text>

        {/* ── MULTI-MARKET (bottom-centre) ── */}
        <g transform="translate(450, 540)">
          <rect x="-90" y="-22" width="180" height="44" rx="20" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="4 2" />
          <text textAnchor="middle" y="6" fill="#A3A3A3" fontSize="11" fontFamily="var(--font-inter), system-ui, sans-serif">Nigeria · Ghana · Kenya</text>
        </g>
        <line x1="450" y1="346" x2="450" y2="518" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 2" opacity="0.4" />

        {/* Arrow markers */}
        <defs>
          <marker id="arrowGold" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <path d="M0,0 L8,3 L0,6" fill="#FFFFFF" />
          </marker>
          <marker id="arrowInk" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <path d="M0,0 L8,3 L0,6" fill="#F5F5F5" />
          </marker>
          <marker id="arrowMaroon" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <path d="M0,0 L8,3 L0,6" fill="#A3A3A3" />
          </marker>
        </defs>
      </svg>
      <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted text-center">
        Fig 1 — Service ecosystem map: actors, money flows, data flows, and compliance relationships
      </figcaption>
    </figure>
  );
}
