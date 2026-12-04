import { TerminalLine } from "./TerminalContent.jsx";

export default function TerminalOutput({ lines, endRef }) {
  return (
    <div
      className="term-scroll flex-1 overflow-y-auto overscroll-contain px-3 py-2.5 sm:px-5 sm:py-4"
      role="log"
      aria-label="Terminal output"
      aria-live="polite"
      aria-relevant="additions"
    >
      {lines.map((l) => (
        <div key={l.id} className="line-in mb-1.5">
          <TerminalLine line={l} />
        </div>
      ))}
      <div ref={endRef} />
    </div>
  );
}
