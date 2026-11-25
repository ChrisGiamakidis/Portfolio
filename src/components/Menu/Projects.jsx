import Section from "../UI/Section.jsx";
import { projects } from "../../data.jsx";
import ColoredText from "../UI/ColoredText.jsx";

export default function Projects() {
  return (
    <Section title="PROJECTS">
      <div className="max-w-3xl space-y-2">
        {projects.map((p) => (
          <div key={p.title} className="border-l-2 border-[#00FF41]/40 pl-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="font-bold">{p.title}</span>
              <span className="rounded-sm border border-[#27c93f]/40 px-1 py-0.5 text-[0.68em] text-[#27c93f]">
                BUILD: SUCCESS
              </span>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-[#00F0FF] bg-[#00F0FF]/15 px-2 py-0.5 text-[0.8em] font-bold text-[#00F0FF] transition-colors hover:bg-[#00F0FF] hover:text-[#050505]"
              >
                ↗ {p.linkLabel}
              </a>
            </div>
            <p className="mt-1 text-[0.92em]">{p.desc}</p>
            <div className="mt-1 text-[0.8em]">
              <ColoredText variant="gray">stack: {p.tech}</ColoredText>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
