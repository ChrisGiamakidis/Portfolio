import BinaryImage from "../../BinaryImage.jsx";
import { PROFILE, PROFILE_PHOTO } from "../../data.jsx";
import Section from "../UI/Section.jsx";

export default function About() {
  return (
    <Section title="ABOUT">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <div className="text-[1.1em] font-bold leading-tight">
            {PROFILE.name}
          </div>
          <div className="mt-0.5 text-[#00F0FF]">{PROFILE.tagline}</div>
          <div className="mt-3 max-w-3xl space-y-2">
            <p>
              Applied Informatics graduate from the University of Macedonia with
              hands-on experience in IT infrastructure, network and systems
              administration, full-stack development and data analytics.
            </p>
            <p>
              Skilled in managing Windows Server environments, Active Directory,
              network infrastructure, virtualization and specialized TV/FM
              broadcasting systems.
            </p>
            <p>
              Combines analytical thinking, technical troubleshooting and
              problem-solving skills, with practical experience supporting
              business-critical IT operations.
            </p>
          </div>
        </div>
        <BinaryImage src={PROFILE_PHOTO} alt={PROFILE.name} />
      </div>
    </Section>
  );
}
