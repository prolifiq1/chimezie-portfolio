"use client";

const tools = [
  { name: "Figma", desc: "UI/UX design, prototyping, design systems" },
  { name: "FigJam", desc: "Brainstorming, user flows, workshops" },
  { name: "Framer", desc: "No-code websites, motion design" },
  { name: "Notion", desc: "Documentation, project management" },
  { name: "Miro", desc: "Research synthesis, journey mapping" },
  { name: "Jira", desc: "Sprint planning, agile workflows" },
  { name: "Maze", desc: "Usability testing, user research" },
  { name: "Slack", desc: "Team communication, async updates" },
  { name: "VS Code", desc: "Front-end prototyping, HTML/CSS" },
  { name: "ChatGPT", desc: "AI-assisted research, content ideation" },
];

export default function Tools() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="reveal mb-10">
          <span className="section-label mb-3 block">My toolkit</span>
          <h2 className="text-3xl md:text-[42px] font-bold tracking-[-0.02em] text-black leading-tight">
            My tools
          </h2>
          <p className="text-[15px] text-black/40 mt-3 max-w-[500px]">
            The design and collaboration tools I use daily to deliver great work.
          </p>
        </div>

        <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-0">
          {tools.map((tool, i) => (
            <div
              key={i}
              className="flex items-center gap-4 py-4 px-4 border-b border-black/6 hover:bg-[#f7f8fa] transition-colors rounded-lg group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#f0f2f5] flex items-center justify-center text-sm font-bold text-black/30 shrink-0 group-hover:bg-[#4A90FF]/10 group-hover:text-[#4A90FF] transition-colors">
                {tool.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-[15px] font-medium text-black">{tool.name}</h3>
                <p className="text-[13px] text-black/40">{tool.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
