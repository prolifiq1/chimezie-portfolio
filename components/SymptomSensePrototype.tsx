"use client";

import { useState } from "react";

// ── Types ────────────────────────────────────────────────────────────────────

type UrgencyLevel = "Emergency" | "See Doctor Soon" | "Monitor at Home" | "Self-Care";
type Severity = "mild" | "moderate" | "severe";
type Duration = "today" | "2-3days" | "aweek" | "overamonth";

interface Symptom { name: string; severity: Severity }

interface Input {
  description: string;
  symptoms: Symptom[];
  duration: Duration;
  age: string;
  sex: string;
  preExistingConditions: string[];
  medications: string;
  recentTravel: boolean;
  consentAcknowledged: boolean;
}

interface TriageResult {
  urgency_level: UrgencyLevel;
  urgency_reason: string;
  possible_conditions: { name: string; likelihood: "High" | "Medium" | "Low"; explanation: string }[];
  recommended_actions: string[];
  warning_signs: string[];
  self_care_tips: string[];
  disclaimer: string;
}

const DEFAULT: Input = {
  description: "",
  symptoms: [],
  duration: "today",
  age: "",
  sex: "prefer-not-to-say",
  preExistingConditions: [],
  medications: "",
  recentTravel: false,
  consentAcknowledged: false,
};

// ── Config ───────────────────────────────────────────────────────────────────

const QUICK_SYMPTOMS = [
  "Headache","Fever","Fatigue","Nausea","Cough",
  "Shortness of breath","Chest pain","Dizziness","Rash",
  "Vomiting","Diarrhea","Sore throat","Back pain","Abdominal pain",
];

const DURATIONS: { value: Duration; label: string; icon: string }[] = [
  { value: "today", label: "Today", icon: "🕐" },
  { value: "2-3days", label: "2–3 days", icon: "📅" },
  { value: "aweek", label: "A week+", icon: "🗓" },
  { value: "overamonth", label: "Over a month", icon: "📆" },
];

const CONDITIONS_LIST = [
  "Asthma","Diabetes","Heart condition","High blood pressure",
  "Epilepsy","Pregnancy","Immunocompromised","Kidney disease",
];

const URGENCY_CONFIG = {
  "Emergency": {
    bg: "bg-red-600", text: "text-white", badge: "bg-white/20 text-white",
    iconBg: "bg-white/15", msgBg: "bg-red-700", border: "border-red-600",
    icon: "🚨", pulse: true,
  },
  "See Doctor Soon": {
    bg: "bg-amber-50", text: "text-amber-800", badge: "bg-amber-500 text-white",
    iconBg: "bg-amber-100", msgBg: "", border: "border-amber-300",
    icon: "⚕️", pulse: false,
  },
  "Monitor at Home": {
    bg: "bg-blue-50", text: "text-blue-800", badge: "bg-blue-500 text-white",
    iconBg: "bg-blue-100", msgBg: "", border: "border-blue-200",
    icon: "🏠", pulse: false,
  },
  "Self-Care": {
    bg: "bg-emerald-50", text: "text-emerald-800", badge: "bg-emerald-500 text-white",
    iconBg: "bg-emerald-100", msgBg: "", border: "border-emerald-200",
    icon: "✅", pulse: false,
  },
};

const LIKELIHOOD_CONFIG = {
  "High": { bg: "bg-red-50 text-red-700 border-red-200", dot: "bg-red-500", bar: "bg-red-400 w-full" },
  "Medium": { bg: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500", bar: "bg-amber-400 w-3/5" },
  "Low": { bg: "bg-gray-100 text-gray-500 border-gray-200", dot: "bg-gray-400", bar: "bg-gray-300 w-[30%]" },
};

// ── Main Component ───────────────────────────────────────────────────────────

type AppState = "input" | "context" | "loading" | "results" | "error";

export default function SymptomSensePrototype() {
  const [state, setState] = useState<AppState>("input");
  const [input, setInput] = useState<Input>(DEFAULT);
  const [result, setResult] = useState<TriageResult | null>(null);
  const [error, setError] = useState("");

  const handleAnalyse = async () => {
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/triage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!res.ok) throw new Error(`API error ${res.status}`);
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
      setState("results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  };

  const reset = () => { setInput(DEFAULT); setResult(null); setError(""); setState("input"); };

  return (
    <div className="rounded-2xl border border-gray-200 overflow-hidden shadow-xl shadow-black/[0.06] bg-[#FAFCFC]">

      {/* Chrome bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-amber-400" />
          <div className="w-3 h-3 rounded-full bg-emerald-400" />
        </div>
        <div className="flex-1 flex items-center justify-center gap-2">
          <div className="w-5 h-5 rounded-md bg-[#0EA5B0] flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
              <path d="M2 8L5 4L7 10L9 6L11 9L14 8" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-xs font-semibold text-gray-700">SymptomSense</span>
          <span className="text-[10px] bg-[#E0F7FA] text-[#0B8A93] px-1.5 py-0.5 rounded-full font-medium">Live prototype</span>
        </div>
        {state === "results" && (
          <button onClick={reset} className="text-[10px] font-mono text-[#0B8A93] hover:text-[#0EA5B0] transition-colors px-2 py-1 rounded bg-[#E0F7FA]">
            Reset
          </button>
        )}
      </div>

      {/* App content */}
      <div className="max-h-[680px] overflow-y-auto">
        {state === "input" && (
          <InputStep input={input} onChange={setInput} onNext={() => setState("context")} />
        )}
        {state === "context" && (
          <ContextStep input={input} onChange={setInput} onBack={() => setState("input")} onSubmit={handleAnalyse} />
        )}
        {state === "loading" && <LoadingStep />}
        {state === "results" && result && <ResultsStep result={result} onReset={reset} />}
        {state === "error" && (
          <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
            <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 9v4M12 17v.5" stroke="#EF4444" strokeWidth="2" strokeLinecap="round"/>
                <path d="M10.8 3.6L1.6 18.4A1.4 1.4 0 002.8 20.5h18.4a1.4 1.4 0 001.2-2.1L13.2 3.6a1.4 1.4 0 00-2.4 0z" stroke="#EF4444" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="text-sm font-semibold text-gray-800 mb-1">Something went wrong</p>
            <p className="text-xs text-gray-400 mb-6 max-w-xs">{error}</p>
            <button onClick={() => setState("context")} className="px-6 py-2.5 bg-[#0EA5B0] text-white text-sm font-semibold rounded-xl hover:bg-[#0B8A93] transition-all">
              Try again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Step 1: Symptoms ─────────────────────────────────────────────────────────

function InputStep({ input, onChange, onNext }: { input: Input; onChange: (v: Input) => void; onNext: () => void }) {
  const canProceed = input.description.trim().length > 5 || input.symptoms.length > 0;

  const toggle = (name: string) => {
    const exists = input.symptoms.find(s => s.name === name);
    onChange({
      ...input,
      symptoms: exists
        ? input.symptoms.filter(s => s.name !== name)
        : [...input.symptoms, { name, severity: "moderate" }],
    });
  };

  const setSeverity = (name: string, severity: Severity) => {
    onChange({ ...input, symptoms: input.symptoms.map(s => s.name === name ? { ...s, severity } : s) });
  };

  return (
    <div className="p-5 space-y-7">
      {/* Step indicator */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-[#0EA5B0] text-white text-xs font-bold flex items-center justify-center">1</div>
        <div className="h-px w-8 bg-gray-200" />
        <div className="w-6 h-6 rounded-full bg-gray-100 text-gray-400 text-xs font-bold flex items-center justify-center">2</div>
        <span className="ml-2 text-[11px] font-mono text-gray-400">Step 1 of 2</span>
      </div>

      <div>
        <h2 className="text-lg font-black text-gray-900 mb-0.5">How are you feeling?</h2>
        <p className="text-xs text-gray-400">Describe your symptoms as clearly as you can</p>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-bold text-gray-800 mb-1">
          Describe what you&apos;re experiencing <span className="text-red-400">*</span>
        </label>
        <div className="relative">
          <textarea
            value={input.description}
            onChange={e => onChange({ ...input, description: e.target.value })}
            placeholder="e.g. I've had a pounding headache since this morning with sensitivity to light and a slight fever..."
            rows={4}
            className="w-full px-3 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0EA5B0]/25 focus:border-[#0EA5B0] resize-none text-sm leading-relaxed transition-all"
          />
          {input.description.length > 0 && (
            <span className="absolute bottom-2 right-3 text-[10px] text-[#0EA5B0] font-medium">{input.description.length}</span>
          )}
        </div>
      </div>

      {/* Quick chips */}
      <div>
        <label className="block text-sm font-bold text-gray-800 mb-3">Quick-select symptoms</label>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_SYMPTOMS.map(sym => {
            const sel = input.symptoms.find(s => s.name === sym);
            return (
              <button
                key={sym}
                onClick={() => toggle(sym)}
                className={`px-3 py-1.5 text-xs rounded-full border font-medium transition-all ${
                  sel ? "bg-[#0EA5B0] text-white border-[#0EA5B0]" : "border-gray-200 text-gray-500 bg-white hover:border-[#0EA5B0] hover:text-[#0EA5B0]"
                }`}
              >
                {sel ? "✓ " : "+ "}{sym}
              </button>
            );
          })}
        </div>

        {input.symptoms.length > 0 && (
          <div className="mt-4 space-y-2.5">
            <p className="text-xs font-semibold text-gray-600">Severity:</p>
            {input.symptoms.map(sym => (
              <div key={sym.name} className="bg-white border border-gray-100 rounded-xl px-3 py-3">
                <span className="text-xs font-semibold text-gray-800 block mb-2">{sym.name}</span>
                <div className="flex gap-1.5">
                  {(["mild", "moderate", "severe"] as Severity[]).map(lvl => (
                    <button
                      key={lvl}
                      onClick={() => setSeverity(sym.name, lvl)}
                      className={`flex-1 py-1.5 text-[10px] font-semibold rounded-lg border-2 capitalize transition-all ${
                        sym.severity === lvl
                          ? lvl === "mild" ? "bg-emerald-500 border-emerald-500 text-white"
                            : lvl === "moderate" ? "bg-amber-500 border-amber-500 text-white"
                            : "bg-red-500 border-red-500 text-white"
                          : "border-gray-200 text-gray-400 hover:border-gray-300"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Duration */}
      <div>
        <label className="block text-sm font-bold text-gray-800 mb-3">How long? <span className="text-red-400">*</span></label>
        <div className="grid grid-cols-4 gap-2">
          {DURATIONS.map(d => (
            <button
              key={d.value}
              onClick={() => onChange({ ...input, duration: d.value })}
              className={`py-3 text-xs font-semibold rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${
                input.duration === d.value ? "border-[#0EA5B0] bg-[#E0F7FA] text-[#0B8A93]" : "border-gray-200 text-gray-500 hover:border-[#0EA5B0]/40"
              }`}
            >
              <span className="text-base">{d.icon}</span>
              <span>{d.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Age + Sex */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-gray-800 mb-1.5">Age</label>
          <input
            type="number" min="1" max="120"
            value={input.age}
            onChange={e => onChange({ ...input, age: e.target.value })}
            placeholder="e.g. 28"
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0EA5B0]/25 focus:border-[#0EA5B0] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-800 mb-1.5">Biological sex</label>
          <select
            value={input.sex}
            onChange={e => onChange({ ...input, sex: e.target.value })}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0EA5B0]/25 focus:border-[#0EA5B0] text-sm bg-white"
          >
            <option value="prefer-not-to-say">Prefer not to say</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      {!canProceed && (
        <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
          Please describe your symptoms or select at least one from the list above.
        </p>
      )}

      <button
        onClick={onNext}
        disabled={!canProceed}
        className="group w-full py-4 bg-[#0EA5B0] text-white font-semibold rounded-xl hover:bg-[#0B8A93] disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm shadow-md shadow-[#0EA5B0]/20 flex items-center justify-center gap-2"
      >
        Continue: Add context
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-0.5 transition-transform">
          <path d="M3 8h10M7 3l5 5-5 5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}

// ── Step 2: Context ──────────────────────────────────────────────────────────

function ContextStep({ input, onChange, onBack, onSubmit }: { input: Input; onChange: (v: Input) => void; onBack: () => void; onSubmit: () => void }) {
  const toggleCondition = (name: string) => {
    const has = input.preExistingConditions.includes(name);
    onChange({
      ...input,
      preExistingConditions: has
        ? input.preExistingConditions.filter(c => c !== name)
        : [...input.preExistingConditions, name],
    });
  };

  return (
    <div className="p-5 space-y-7">
      {/* Step indicator */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-[#0EA5B0] text-white flex items-center justify-center">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 5l2.5 2.5L8 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="h-px w-8 bg-[#0EA5B0]" />
        <div className="w-6 h-6 rounded-full bg-[#0EA5B0] text-white text-xs font-bold flex items-center justify-center">2</div>
        <span className="ml-2 text-[11px] font-mono text-gray-400">Step 2 of 2</span>
      </div>

      <div>
        <h2 className="text-lg font-black text-gray-900 mb-0.5">A little more context</h2>
        <p className="text-xs text-gray-400">Optional, but it improves accuracy</p>
      </div>

      {/* Pre-existing conditions */}
      <div>
        <label className="block text-sm font-bold text-gray-800 mb-3">Pre-existing conditions</label>
        <div className="flex flex-wrap gap-1.5">
          {CONDITIONS_LIST.map(c => {
            const sel = input.preExistingConditions.includes(c);
            return (
              <button
                key={c}
                onClick={() => toggleCondition(c)}
                className={`px-3 py-1.5 text-xs rounded-full border font-medium transition-all ${
                  sel ? "bg-[#0EA5B0] text-white border-[#0EA5B0]" : "border-gray-200 text-gray-500 bg-white hover:border-[#0EA5B0] hover:text-[#0EA5B0]"
                }`}
              >
                {sel ? "✓ " : ""}{c}
              </button>
            );
          })}
        </div>
      </div>

      {/* Medications */}
      <div>
        <label className="block text-sm font-bold text-gray-800 mb-1.5">Current medications</label>
        <input
          type="text"
          value={input.medications}
          onChange={e => onChange({ ...input, medications: e.target.value })}
          placeholder="e.g. Metformin, Lisinopril, ibuprofen..."
          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0EA5B0]/25 focus:border-[#0EA5B0]"
        />
      </div>

      {/* Travel */}
      <div>
        <label className="block text-sm font-bold text-gray-800 mb-3">Recent international travel?</label>
        <div className="flex gap-3">
          {[{ label: "✈️  Yes, recently", val: true }, { label: "🏠  No", val: false }].map(({ label, val }) => (
            <button
              key={String(val)}
              onClick={() => onChange({ ...input, recentTravel: val })}
              className={`flex-1 py-3 text-sm font-semibold rounded-xl border-2 transition-all ${
                input.recentTravel === val ? "border-[#0EA5B0] bg-[#E0F7FA] text-[#0B8A93]" : "border-gray-200 text-gray-500 hover:border-[#0EA5B0]/40"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Consent */}
      <div className="bg-[#F0FDFE] border-l-4 border-l-[#0EA5B0] border border-[#BAE6ED] rounded-xl p-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <div className="relative flex-shrink-0 mt-0.5">
            <input
              type="checkbox"
              checked={input.consentAcknowledged}
              onChange={e => onChange({ ...input, consentAcknowledged: e.target.checked })}
              className="sr-only"
            />
            <div
              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                input.consentAcknowledged ? "bg-[#0EA5B0] border-[#0EA5B0]" : "border-gray-300 bg-white"
              }`}
              onClick={() => onChange({ ...input, consentAcknowledged: !input.consentAcknowledged })}
            >
              {input.consentAcknowledged && (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2.5 2.5L8 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
          </div>
          <p className="text-xs text-[#0B8A93] leading-relaxed">
            <strong className="font-bold">I understand</strong> this tool provides general guidance only and is not a medical diagnosis. I will seek professional advice for serious symptoms.
          </p>
        </label>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="px-5 py-3.5 border-2 border-gray-200 text-gray-600 font-semibold rounded-xl hover:border-gray-400 transition-all text-sm flex items-center gap-2"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M10 7H4M6 4L3 7l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back
        </button>
        <button
          onClick={onSubmit}
          disabled={!input.consentAcknowledged}
          className="group flex-1 py-3.5 bg-[#0EA5B0] text-white font-semibold rounded-xl hover:bg-[#0B8A93] disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm shadow-md shadow-[#0EA5B0]/20 flex items-center justify-center gap-2"
        >
          Analyse my symptoms
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-0.5 transition-transform group-disabled:translate-x-0">
            <path d="M3 8h10M7 3l5 5-5 5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

// ── Loading ──────────────────────────────────────────────────────────────────

function LoadingStep() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="relative mb-8">
        <div className="w-20 h-20 rounded-full bg-[#0EA5B0]/10 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-[#0EA5B0]/20 flex items-center justify-center animate-pulse">
            <div className="w-9 h-9 rounded-full bg-[#0EA5B0] flex items-center justify-center shadow-lg shadow-[#0EA5B0]/30">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M2 10L5 5L8 13L11 7L14 11L17 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 rounded-full border-2 border-[#0EA5B0]/20 animate-ping" />
      </div>
      <h3 className="text-base font-bold text-gray-900 mb-1">Analysing your symptoms</h3>
      <p className="text-xs text-gray-500 mb-8 max-w-[220px]">Reviewing your information and preparing triage guidance.</p>
      <div className="w-full max-w-[220px] space-y-3">
        {["Reading symptom description", "Cross-referencing conditions", "Calculating urgency", "Preparing recommendations"].map((step, i) => (
          <div key={i} className="flex items-center gap-2.5 opacity-0" style={{ animation: `fadeIn 0.4s ease forwards ${i * 0.6}s` }}>
            <div className="w-5 h-5 rounded-full bg-[#0EA5B0]/10 border border-[#0EA5B0]/30 flex items-center justify-center flex-shrink-0">
              <div className="w-1.5 h-1.5 rounded-full bg-[#0EA5B0] animate-pulse" />
            </div>
            <span className="text-xs text-gray-500 text-left">{step}</span>
          </div>
        ))}
      </div>
      <style>{`@keyframes fadeIn { from{opacity:0;transform:translateX(-6px)} to{opacity:1;transform:translateX(0)} }`}</style>
    </div>
  );
}

// ── Results ──────────────────────────────────────────────────────────────────

function ResultsStep({ result, onReset }: { result: TriageResult; onReset: () => void }) {
  const cfg = URGENCY_CONFIG[result.urgency_level] ?? URGENCY_CONFIG["Monitor at Home"];

  const handleCopy = async () => {
    const text = `SymptomSense Triage\n\nUrgency: ${result.urgency_level}\n${result.urgency_reason}\n\nNext steps:\n${result.recommended_actions.map((a, i) => `${i + 1}. ${a}`).join("\n")}\n\n${result.disclaimer}`;
    try { await navigator.clipboard.writeText(text); alert("Copied!"); } catch { alert("Could not copy."); }
  };

  return (
    <div className="p-5 space-y-5">
      {/* Urgency banner */}
      <div className={`rounded-xl border-2 overflow-hidden ${cfg.border}`} role="alert">
        <div className={`px-5 py-4 ${cfg.bg}`}>
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.iconBg}`}>
              <span className="text-xl">{cfg.icon}</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${cfg.badge}`}>
                  {result.urgency_level}
                </span>
              </div>
              <p className={`text-sm font-medium leading-relaxed ${cfg.text}`}>{result.urgency_reason}</p>
            </div>
          </div>
        </div>
        {result.urgency_level === "Emergency" && (
          <div className="bg-red-700 px-5 py-3 flex items-center gap-2">
            <span className="text-sm">🚨</span>
            <span className="text-white font-bold text-xs">Call 999 or 911 immediately. Do not wait</span>
          </div>
        )}
      </div>

      {/* Possible conditions */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <h3 className="text-sm font-bold text-gray-900">Possible conditions</h3>
          <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">not a diagnosis</span>
        </div>
        <div className="space-y-2.5">
          {result.possible_conditions.map((c, i) => {
            const lc = LIKELIHOOD_CONFIG[c.likelihood];
            return (
              <div key={i} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-gray-300">{String(i + 1).padStart(2, "0")}</span>
                    <h4 className="text-sm font-bold text-gray-800">{c.name}</h4>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border flex-shrink-0 ${lc.bg}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${lc.dot}`} />
                    {c.likelihood}
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed pl-6 mb-2">{c.explanation}</p>
                <div className="pl-6"><div className="h-1 rounded-full bg-gray-100"><div className={`h-full rounded-full ${lc.bar}`} /></div></div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommended actions */}
      <div className="bg-white border-l-4 border-l-[#0EA5B0] border border-gray-100 rounded-xl p-4">
        <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-1.5">
          <div className="w-6 h-6 rounded-md bg-[#E0F7FA] flex items-center justify-center">
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1.5 5.5l2.5 2.5 5-5" stroke="#0B8A93" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          Recommended next steps
        </h3>
        <ol className="space-y-0">
          {result.recommended_actions.map((a, i) => (
            <li key={i}>
              <div className="flex items-start gap-2.5 py-2.5 text-xs text-gray-700">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#0EA5B0] text-white text-[10px] font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                <span className="leading-relaxed">{a}</span>
              </div>
              {i < result.recommended_actions.length - 1 && <div className="ml-7 h-px bg-gray-100" />}
            </li>
          ))}
        </ol>
      </div>

      {/* Warning signs */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <h3 className="text-sm font-bold text-amber-900 mb-1 flex items-center gap-1.5">
          <span className="text-base">⚠️</span> Watch for these warning signs
        </h3>
        <p className="text-[10px] text-amber-600 mb-3">Seek immediate care if any of these develop:</p>
        <ul className="space-y-1.5">
          {result.warning_signs.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-amber-800">
              <span className="flex-shrink-0 mt-0.5">▲</span>{s}
            </li>
          ))}
        </ul>
      </div>

      {/* Self-care */}
      {result.self_care_tips.length > 0 && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
          <h3 className="text-sm font-bold text-emerald-900 mb-3 flex items-center gap-1.5">
            <span>✅</span> Self-care tips
          </h3>
          <ul className="space-y-1.5">
            {result.self_care_tips.map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-emerald-800">
                <div className="w-4 h-4 rounded-full bg-emerald-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="7" height="7" viewBox="0 0 7 7" fill="none"><path d="M1 3.5l1.5 1.5 3-3" stroke="#059669" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Disclaimer */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-3">
        <p className="text-[10px] text-gray-500 leading-relaxed">
          <strong className="text-gray-600">Medical disclaimer: </strong>{result.disclaimer}
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-2.5">
        <button onClick={onReset} className="w-full py-3.5 bg-[#0EA5B0] text-white font-semibold rounded-xl hover:bg-[#0B8A93] transition-all text-sm">
          Check new symptoms
        </button>
        <button onClick={handleCopy} className="w-full py-3 border-2 border-gray-200 text-gray-600 font-semibold rounded-xl hover:border-gray-400 transition-all text-xs flex items-center justify-center gap-2">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><rect x="4" y="4" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.2"/><path d="M2.5 8.5H2a1 1 0 01-1-1V2a1 1 0 011-1h5.5a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
          Copy summary
        </button>
      </div>
    </div>
  );
}
