import { CVLink } from "./TerminalContent.jsx";

export default function TerminalHeader() {
  return (
    <div className="flex shrink-0 items-center gap-2 border-b border-[#00FF41]/20 bg-[#0b0f0b] px-3 py-2">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56] shadow-[0_0_6px_rgba(255,95,86,0.7)]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e] shadow-[0_0_6px_rgba(255,189,46,0.7)]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f] shadow-[0_0_6px_rgba(39,201,63,0.7)]" />
      <span className="ml-2 truncate text-[11px] text-[#8b9b8f] sm:text-xs">
        guest@giamakidis
        <span className="hidden sm:inline">: ~/portfolio-bash</span>
      </span>
      <CVLink className="ml-auto shrink-0 rounded-sm border border-[#00F0FF]/50 px-2 py-1 text-[10px] text-[#00F0FF] transition-colors hover:bg-[#00F0FF] hover:text-[#050505] sm:text-xs">
        Download CV
      </CVLink>
      <span className="ml-2 hidden shrink-0 text-[10px] text-[#8b9b8f] sm:block">
        UTF-8 · 80x24
      </span>
    </div>
  );
}
