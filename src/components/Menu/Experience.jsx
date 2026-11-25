import Section from "../UI/Section";
import ColoredText from "../UI/ColoredText";
import { jobs } from "../../data";

export default function Experience() {
  return (
    <Section title="EXPERIENCE">
      <div className="max-w-3xl space-y-3">
        {jobs.map((j) => (
          <div key={j.role}>
            <div className="font-bold">{j.role}</div>
            <div>
              <ColoredText variant="cyan">@ {j.org}</ColoredText>{" "}
              <ColoredText variant="gray">[{j.when}]</ColoredText>
            </div>
            {j.place && (
              <div className="text-[0.8em]">
                <ColoredText variant="gray">{j.place}</ColoredText>
              </div>
            )}
            <ul className="mt-1 space-y-0.5">
              {j.pts.map((p) => (
                <li key={p} className="pl-4 -indent-4 text-[0.92em]">
                  {"> "}
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
