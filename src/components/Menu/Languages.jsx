import Section from "../UI/Section";
import ColoredText from "../UI/ColoredText";

export default function Languages() {
  return (
    <Section title="LANGUAGES">
      <div>
        Greek <ColoredText variant="gray">[native]</ColoredText>
      </div>
      <div>
        English <ColoredText variant="gray">[advanced]</ColoredText>
      </div>
    </Section>
  );
}
