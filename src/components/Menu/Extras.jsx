import { extras } from "../../data";
import Section from "../UI/Section";

export default function Extras() {
  return (
    <Section title="ADDITIONAL INFORMATION">
      {extras.map((x) => (
        <div key={x} className="text-[0.95em]">
          {"> "}
          {x}
        </div>
      ))}
    </Section>
  );
}
