"use client";

const steps = [
  { label: "Discover", text: "I start by getting to know your business, your users and what already exists." },
  { label: "Define", text: "Then we turn what we learn into clear problems, flows and priorities." },
  { label: "Design", text: "I design from wireframes to polished screens and a system, shared early in Figma." },
  { label: "Test & review", text: "We test and review the designs together, and every round of feedback is gathered and built back until it feels right." },
  { label: "Deliver", text: "Finally, developers get clean files and specs, and I stay close through launch." },
];

export default function Process() {
  return (
    <section className="py-20 md:py-28 bg-[#fafbfc]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="reveal mb-10">
          <span className="section-label mb-3 block">My process</span>
          <h2 className="text-3xl md:text-[42px] font-bold tracking-[-0.02em] text-black leading-tight">
            How I work
          </h2>
          <p className="text-[15px] text-black/40 mt-3 max-w-[560px]">
            A clear, collaborative process that keeps you in the loop from the first call to launch day.
          </p>
        </div>

        <div className="reveal max-w-[800px]">
          <p className="text-[clamp(18px,2.5vw,26px)] leading-[1.6] text-black/70">
            {steps.map((step, i) => (
              <span key={i}>
                <span className="process-label">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#4A90FF] mr-1.5 relative top-[-1px]" />
                  {step.label}
                </span>
                {"  "}
                {step.text}
                {i < steps.length - 1 && "  "}
              </span>
            ))}
          </p>
        </div>

        <div className="reveal flex items-center justify-between mt-10 pt-6 border-t border-black/8 text-sm text-black/30">
          <span>Week 1 → week 6+</span>
          <span>Five steps, one conversation</span>
        </div>
      </div>
    </section>
  );
}
