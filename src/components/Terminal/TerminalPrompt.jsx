import { Prompt } from "./TerminalContent.jsx";

const QUICK_COMMANDS = [
  "about",
  "skills",
  "projects",
  "experience",
  "contact",
  "help",
];

export default function TerminalPrompt({
  value,
  setValue,
  activeCommand,
  suggestion,
  run,
  submit,
  onKey,
}) {
  return (
    <div className="shrink-0 border-t border-[#00FF41]/20 bg-[#080b08] px-3 py-2 sm:px-5 sm:py-3">
      <form onSubmit={submit} className="flex items-start gap-2">
        <span className="shrink-0">
          <Prompt />
        </span>
        <span className="terminal-input relative min-w-0 flex-1 break-all">
          <span className="whitespace-pre-wrap break-all">{value}</span>
          {suggestion && (
            <span className="whitespace-pre-wrap break-all text-[#00FF41]/35">
              {suggestion.slice(value.length)}
            </span>
          )}
          <span
            aria-hidden="true"
            className="cursor ml-px inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-[#00FF41] align-baseline"
          />
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            enterKeyHint="send"
            aria-label="terminal command input"
            className="terminal-command absolute inset-0 h-full w-full cursor-text bg-transparent text-transparent caret-transparent outline-none"
          />
        </span>
      </form>

      <div className="mt-2 -mx-3 flex gap-1.5 overflow-x-auto px-3 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {QUICK_COMMANDS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => run(q)}
            className={`shrink-0 rounded-sm border px-1.5 py-0.5 text-[11px] transition-colors ${
              activeCommand === q
                ? "border-[#00FF41] bg-[#00FF41] text-[#050505]"
                : "border-[#00FF41]/25 text-[#00FF41]/80 hover:border-[#00FF41] hover:bg-[#00FF41] hover:text-[#050505]"
            }`}
          >
            {q}
          </button>
        ))}
        <span className="ml-auto hidden text-[11px] text-[#8b9b8f] sm:block">
          tab = complete · ↑↓ = history
        </span>
      </div>
    </div>
  );
}
