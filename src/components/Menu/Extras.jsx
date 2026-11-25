import Section from "../UI/Section";

export default function Extras() {
  return (
    <Section title="ADDITIONAL INFORMATION">
      {[
        "Completed mandatory Military Service in the Hellenic Armed Forces",
        "Holder of a Category B Driving License",
        "Multiple Gold Medal Winner in Regional Chess Tournaments",
        "Competitive Volleyball Player",
      ].map((x) => (
        <div key={x} className="text-[0.95em]">
          {"> "}
          {x}
        </div>
      ))}
    </Section>
  );
}
