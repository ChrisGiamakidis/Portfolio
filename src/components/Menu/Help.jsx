import ColoredText from "../UI/ColoredText.jsx";
import { COMMAND_LIST } from "../../data.jsx";

export default function Help({ run }) {
  return (
    <div>
      <div className="mb-1">Available commands (click or type):</div>
      <div className="grid gap-x-4 sm:grid-cols-2">
        {COMMAND_LIST.map(([c, d]) => (
          <div key={c} className="flex gap-2">
            <button
              onClick={() => run(c)}
              className="w-24 shrink-0 text-left font-bold transition-colors hover:bg-[#00FF41] hover:text-[#050505]"
            >
              {c}
            </button>
            <ColoredText variant="gray">- {d}</ColoredText>
          </div>
        ))}
      </div>
      <div className="mt-2">
        <ColoredText variant="gray">
          Tips: Tab autocompletes, ↑/↓ browse history.
        </ColoredText>
      </div>
    </div>
  );
}
