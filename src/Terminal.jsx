import { useEffect, useRef, useState } from "react";
import Help from "./components/Menu/Help.jsx";
import About from "./components/Menu/About.jsx";
import Skills from "./components/Menu/Skills.jsx";
import Projects from "./components/Menu/Projects.jsx";
import Experience from "./components/Menu/Experience.jsx";
import Education from "./components/Menu/Education.jsx";
import Languages from "./components/Menu/Languages.jsx";
import Contact from "./components/Menu/Contact.jsx";
import Extras from "./components/Menu/Extras.jsx";
import NotFound from "./components/Menu/NotFound.jsx";

import { COMMAND_LIST } from "./data";

const BOOT = [
  <h1 className="text-xl font-bold leading-tight text-[#00F0FF] sm:text-2xl">
    Christos Giamakidis Kiosses
  </h1>,
  <p className="text-[#27c93f]">
    IT Specialist · Applied Informatics graduate · Thessaloniki, Greece
  </p>,
  <p className="max-w-3xl text-[#6b7a6f]">
    Welcome to my interactive portfolio. Explore my projects, skills, experience and many more things about me, through the terminal.
  </p>,
  <p className="mt-2">
    Type <span className="font-bold text-[#00F0FF]">help</span> to get started.
  </p>,
];

const NAMES = COMMAND_LIST.map(([c]) => c);
const QUICK = ["about", "skills", "projects", "experience", "contact", "help"];

const Prompt = () => (
  <>
    <span className="text-[#27c93f]">guest</span>
    <span className="text-[#6b7a6f]">@</span>
    <span className="text-[#00F0FF]">giamakidis</span>
    <span className="text-[#6b7a6f]">:~$</span>
  </>
);

export default function Terminal() {
  const [lines, setLines] = useState([]);
  const [booted, setBooted] = useState(false);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [hIdx, setHIdx] = useState(-1);
  const [flicker, setFlicker] = useState(false);
  const endRef = useRef(null);
  const idRef = useRef(0);

  const push = (node, kind = "out") =>
    setLines((l) => [...l, { id: idRef.current++, kind, node }]);

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      const node = BOOT[i];
      setLines((l) => [
        ...l,
        { id: idRef.current++, kind: "boot", node },
      ]);
      i++;
      if (i >= BOOT.length) {
        clearInterval(t);
        setBooted(true);
      }
    }, 240);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    endRef.current?.scrollIntoView({ behavior, block: "end" });
  }, [lines, booted]);

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFlicker(true);
      setTimeout(() => setFlicker(false), 180);
    }
    push(
      <span>
        <Prompt /> {raw}
      </span>,
      "cmd",
    );
    if (!cmd) return;
    setHistory((h) => [...h, raw]);
    setHIdx(-1);

    const map = {
      help: <Help run={run} />,
      about: <About />,
      skills: <Skills />,
      projects: <Projects />,
      ls: <Projects />,
      experience: <Experience />,
      work: <Experience />,
      education: <Education />,
      languages: <Languages />,
      extras: <Extras />,
      contact: <Contact />,
      socials: <Contact />,
      links: <Contact />
    };

    if (cmd === "clear") return setLines([]);
    if (cmd === "date") return push(new Date().toString());
    if (cmd === "sudo")
      return push("Nice try. guest is not in the sudoers file.");
    if (map[cmd]) return push(map[cmd]);
    push(<NotFound cmd={cmd} />);
  };

  const submit = (e) => {
    e.preventDefault();
    const v = value;
    setValue("");
    run(v);
  };

  const onKey = (e) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const n = hIdx === -1 ? history.length - 1 : Math.max(0, hIdx - 1);
      setHIdx(n);
      setValue(history[n]);
    } else if (e.key === "ArrowDown" && hIdx !== -1) {
      e.preventDefault();
      const n = hIdx + 1;
      if (n >= history.length) {
        setHIdx(-1);
        setValue("");
      } else {
        setHIdx(n);
        setValue(history[n]);
      }
    } else if (e.key === "Tab" && suggestion) {
      e.preventDefault();
      setValue(suggestion);
    }
  };

  const typed = value.toLowerCase();
  const suggestion = typed
    ? NAMES.find((n) => n.startsWith(typed) && n !== typed)
    : null;

  return (
    <div
      className="relative flex h-[100dvh] flex-col items-center bg-[#050505] px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-[max(0.5rem,env(safe-area-inset-top))] text-[14.5px] leading-[1.6] text-[#00FF41] sm:p-6 sm:text-[16px]"
      style={{
        fontFamily:
          "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
        textShadow: flicker
          ? "1.5px 0 #ff00aa, -1.5px 0 #00f0ff"
          : "0 0 6px rgba(0,255,65,0.3)",
      }}
    >
      <style>{`
        @keyframes blink{50%{opacity:0}}
        @keyframes heartbeat{0%,100%{opacity:.05}50%{opacity:.13}}
        @keyframes lineIn{from{opacity:0;transform:translateY(2px)}to{opacity:1;transform:none}}
        .cursor{animation:blink 1s steps(1) infinite}
        .line-in{animation:lineIn .18s ease-out}
        .terminal-glow{animation:heartbeat 5s ease-in-out infinite}
        :focus-visible{outline:2px solid #00F0FF;outline-offset:3px}
        .terminal-command:focus-visible{outline:none}
        @media (prefers-reduced-motion: reduce){
          .cursor,.line-in,.terminal-glow{animation:none!important}
        }
        .term-scroll{scrollbar-width:thin;scrollbar-color:#00ff41 #0b0f0b}
        .term-scroll::-webkit-scrollbar{width:8px}
        .term-scroll::-webkit-scrollbar-track{background:#0b0f0b}
        .term-scroll::-webkit-scrollbar-thumb{background:#1f7a34;border-radius:0}
        .term-scroll::-webkit-scrollbar-thumb:hover{background:#00ff41}
      `}</style>

      <div
        className="terminal-glow pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, #00FF41 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.028) 0 1px, transparent 1px 3px)",
        }}
      />

      <div className="relative z-20 flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[#00FF41]/30 bg-[#060806] shadow-[0_0_50px_rgba(0,255,65,0.1),0_20px_60px_rgba(0,0,0,0.8)]">
        {/* window chrome */}
        <div className="flex shrink-0 items-center gap-2 border-b border-[#00FF41]/20 bg-[#0b0f0b] px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56] shadow-[0_0_6px_rgba(255,95,86,0.7)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e] shadow-[0_0_6px_rgba(255,189,46,0.7)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f] shadow-[0_0_6px_rgba(39,201,63,0.7)]" />
          <span className="ml-2 truncate text-[11px] text-[#6b7a6f] sm:text-xs">
            guest@giamakidis
            <span className="hidden sm:inline">: ~/portfolio — bash</span>
          </span>
          <span className="ml-auto hidden shrink-0 text-[10px] text-[#6b7a6f] sm:block">
            UTF-8 · 80×24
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
              {l.kind === "boot" && typeof l.node === "string" ? (
                l.node.startsWith("[ OK ]") ? (
                  <span>
                    <span className="text-[#27c93f]">[ OK ]</span>
                    <span className="text-[#6b7a6f]">{l.node.slice(6)}</span>
                  </span>
                ) : (
                  <span className="text-[#00FF41]">{l.node}</span>
                )
              ) : (
                l.node
              )}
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
              <span className="relative min-w-0 flex-1 break-all">
                <span className="whitespace-pre-wrap break-all">{value}</span>
                {suggestion && (
                  <span className="whitespace-pre-wrap break-all text-[#00FF41]/35">
                    {suggestion.slice(value.length)}
                  </span>
                )}
                <span className="cursor ml-px inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-[#00FF41] align-baseline" />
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
                  style={{ fontSize: 16 }}
                />
              </span>
            </form>
            <div className="mt-2 -mx-3 flex gap-1.5 overflow-x-auto px-3 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {QUICK.map((q) => (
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
