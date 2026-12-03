import useTerminal from "../../hooks/useTerminal.jsx";
import { CVLink, Prompt, TerminalLine } from "./TerminalContent.jsx";

const QUICK_COMMANDS = [
  "about",
  "skills",
  "projects",
  "experience",
  "contact",
  "help",
];

export default function Terminal() {
  const {
    lines,
    booted,
    value,
    setValue,
    suggestion,
    flicker,
    endRef,
    run,
    submit,
    onKey,
  } = useTerminal();

  return (
    <div
      className="terminal relative flex h-[100dvh] flex-col items-center bg-[#050505] px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-[max(0.5rem,env(safe-area-inset-top))] text-[14.5px] leading-[1.6] text-[#00FF41] sm:p-6 sm:text-[16px]"
      data-flicker={flicker || undefined}
    >
      <div className="terminal-glow pointer-events-none fixed inset-0" />
      <div className="terminal-scanlines pointer-events-none fixed inset-0 z-10" />

      <div className="relative z-20 flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[#00FF41]/30 bg-[#060806] shadow-[0_0_50px_rgba(0,255,65,0.1),0_20px_60px_rgba(0,0,0,0.8)]">
        {/* window chrome */}
        <div className="flex shrink-0 items-center gap-2 border-b border-[#00FF41]/20 bg-[#0b0f0b] px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56] shadow-[0_0_6px_rgba(255,95,86,0.7)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e] shadow-[0_0_6px_rgba(255,189,46,0.7)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f] shadow-[0_0_6px_rgba(39,201,63,0.7)]" />
          <span className="ml-2 truncate text-[11px] text-[#6b7a6f] sm:text-xs">
            guest@giamakidis
            <span className="hidden sm:inline">: ~/portfolio-bash</span>
          </span>
          <CVLink className="ml-auto shrink-0 rounded-sm border border-[#00F0FF]/50 px-2 py-1 text-[10px] text-[#00F0FF] transition-colors hover:bg-[#00F0FF] hover:text-[#050505] sm:text-xs">
            Download CV
          </CVLink>
          <span className="ml-2 hidden shrink-0 text-[10px] text-[#6b7a6f] sm:block">
            UTF-8 · 80x24
          </span>
        </div>

        {/* output */}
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

        {/* prompt */}
        {booted && (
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
                  className="shrink-0 rounded-sm border border-[#00FF41]/25 px-1.5 py-0.5 text-[11px] text-[#00FF41]/80 transition-colors hover:border-[#00FF41] hover:bg-[#00FF41] hover:text-[#050505]"
                >
                  {q}
                </button>
              ))}
              <span className="ml-auto hidden text-[11px] text-[#6b7a6f] sm:block">
                tab = complete · ↑↓ = history
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
