import { contacts } from "../../data.jsx";
import ColoredText from "../UI/ColoredText.jsx";
import Link from "../UI/Link.jsx";
import Section from "../UI/Section.jsx";

export default function Contact() {
  return (
    <Section title="CONTACT">
      <div className="max-w-2xl rounded-sm border border-[#00FF41]/25 bg-[#00FF41]/[0.04] p-3">
        {contacts.map((c) => (
          <div
            key={c.label}
            className="flex flex-col gap-0.5 py-1 sm:flex-row sm:items-baseline sm:gap-3"
          >
            <span className="w-20 shrink-0 text-[0.78em] uppercase tracking-wider text-[#00F0FF]">
              {c.label}
            </span>
            {c.href ? (
              <Link href={c.href}>{c.value}</Link>
            ) : (
              <span className="break-all">{c.value}</span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-2">
        <ColoredText variant="gray">
          Open to opportunities in data field, IT infrastructure, systems and
          full-stack web development.
        </ColoredText>
      </div>
    </Section>
  );
}
