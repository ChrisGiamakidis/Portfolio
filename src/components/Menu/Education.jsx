import Section from "../UI/Section";
import ColoredText from "../UI/ColoredText";
import { schools } from "../../data";

export default function Education() {
  return (
    <Section title="EDUCATION">
      <div className="max-w-3xl space-y-3">
        {schools.map((s) => (
          <div key={s.name}>
            <div className="font-bold">{s.name}</div>
            <div>
              <ColoredText variant="cyan">{s.depgrade}</ColoredText>{" "}
              <ColoredText variant="gray">{s.date}</ColoredText>
            </div>
            <ul className="mt-1 space-y-0.5">
              {s.act.map((a) => (
                <li key={a} className="pl-4 -indent-4 text-[0.92em]">
                  {"> "}
                  {a}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
