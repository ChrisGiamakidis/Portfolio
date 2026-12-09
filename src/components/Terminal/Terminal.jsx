import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import useTerminal from "../../hooks/useTerminal.jsx";
import TerminalHeader from "./TerminalHeader.jsx";
import TerminalOutput from "./TerminalOutput.jsx";
import TerminalPrompt from "./TerminalPrompt.jsx";

export default function Terminal() {
  const { lines, booted, flicker, endRef, ...promptProps } = useTerminal();

  return (
    <>
      <main
        className="terminal relative flex h-[100dvh] flex-col items-center bg-[#050505] px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-[max(0.5rem,env(safe-area-inset-top))] text-[14.5px] leading-[1.6] text-[#00FF41] sm:p-6 sm:text-[16px]"
        data-flicker={flicker || undefined}
      >
        <div className="terminal-glow pointer-events-none fixed inset-0" />
        <div className="terminal-scanlines pointer-events-none fixed inset-0 z-10" />

        <div className="relative z-20 flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[#00FF41]/30 bg-[#060806] shadow-[0_0_50px_rgba(0,255,65,0.1),0_20px_60px_rgba(0,0,0,0.8)]">
          <TerminalHeader />
          <TerminalOutput lines={lines} endRef={endRef} />
          {booted && <TerminalPrompt {...promptProps} />}
        </div>
      </main>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
