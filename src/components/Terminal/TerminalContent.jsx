import { CV_PDF } from "../../data.jsx";

const CV_FILENAME = "Christos-Giamakidis-Kiosses-CV.pdf";

export const Prompt = () => (
  <>
    <span className="text-[#27c93f]">guest</span>
    <span className="text-[#6b7a6f]">@</span>
    <span className="text-[#00F0FF]">giamakidis</span>
    <span className="text-[#6b7a6f]">:~$</span>
  </>
);

export const CVLink = ({ className, children }) => (
  <a href={CV_PDF} download={CV_FILENAME} className={className}>
    {children}
  </a>
);

export function TerminalLine({ line }) {
  const { kind, node } = line;
  if (kind !== "boot" || typeof node !== "string") return node;
  if (!node.startsWith("[ OK ]")) {
    return <span className="text-[#00FF41]">{node}</span>;
  }
  return (
    <span>
      <span className="text-[#27c93f]">[ OK ]</span>
      <span className="text-[#6b7a6f]">{node.slice(6)}</span>
    </span>
  );
}
