import BinaryImage from "../../BinaryImage.jsx";
import { PROFILE_PHOTO } from "../../data.jsx";
import Section from "../UI/Section.jsx";

export default function About() {
  return (
    <Section title="ABOUT">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <div className="text-[1.1em] font-bold leading-tight">
            Christos Giamakidis Kiosses
          </div>
          <div className="mt-0.5 text-[#00F0FF]">
            IT Specialist · Applied Informatics graduate · Thessaloniki, Greece
          </div>
          <div className="mt-3 max-w-3xl space-y-2">
            <p>
              Applied Informatics graduate from the University of Macedonia with
              hands-on experience in IT infrastructure, network and systems
              administration, software development and data analytics.
            </p>
            <p>
              Skilled in managing Windows Server environments, Active Directory,
              network infrastructure, virtualization and specialized TV/FM
              broadcasting systems.
            </p>
            <p>
              Strong technical background in full-stack development, Python and
              AI technologies, demonstrated through an award-winning university
              software project and the development of an AI-powered public
              service chatbot.
            </p>
            <p>
              Combines analytical thinking, technical troubleshooting and
              problem-solving skills with practical experience supporting
              business-critical IT operations.
            </p>
          </div>
        </div>
        <BinaryImage src={PROFILE_PHOTO} alt="Christos Giamakidis Kiosses" />
      </div>
    </Section>
  );
}
