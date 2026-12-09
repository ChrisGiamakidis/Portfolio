import Section from "../UI/Section.jsx";
import { skillGroups } from "../../data.jsx";

export default function Skills() {
  return (
    <Section title="SKILLS">
      <div className="max-w-3xl space-y-2">
        {skillGroups.map((g) => (
          <div
            key={g.label}
            className="rounded-sm border border-[#00FF41]/25 bg-[#00FF41]/[0.04] px-2 py-2"
          >
            <div className="flex items-center gap-2 text-[0.78em] uppercase tracking-wider text-[#00F0FF]">
              <span className="truncate">{g.label}</span>
              <span className="h-px flex-1 bg-[#00FF41]/20" />
              <span className="text-[#8b9b8f]">{g.items.length}</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <span
                  key={s}
                  className="rounded-sm border border-[#00FF41]/25 px-1.5 py-0.5 text-[0.8em] leading-tight"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
