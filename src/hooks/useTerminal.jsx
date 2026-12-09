import { useEffect, useRef, useState } from "react";
import About from "../components/Menu/About.jsx";
import Contact from "../components/Menu/Contact.jsx";
import Education from "../components/Menu/Education.jsx";
import Experience from "../components/Menu/Experience.jsx";
import Extras from "../components/Menu/Extras.jsx";
import Help from "../components/Menu/Help.jsx";
import Languages from "../components/Menu/Languages.jsx";
import NotFound from "../components/Menu/NotFound.jsx";
import Projects from "../components/Menu/Projects.jsx";
import Skills from "../components/Menu/Skills.jsx";

import { CVLink, Prompt } from "../components/Terminal/TerminalContent.jsx";
import { BOOT, COMMAND_LIST } from "../data.jsx";

const MAX_OUTPUT_LINES = 200;
const MAX_HISTORY_ENTRIES = 100;

const NAMES = COMMAND_LIST.map(([c]) => c);
const COMMAND_VIEWS = new Map([
  ["about", About],
  ["skills", Skills],
  ["projects", Projects],
  ["experience", Experience],
  ["education", Education],
  ["languages", Languages],
  ["extras", Extras],
  ["contact", Contact],
]);

export default function useTerminal() {
  const [lines, setLines] = useState([]);
  const [booted, setBooted] = useState(false);
  const [value, setValue] = useState("");
  const [activeCommand, setActiveCommand] = useState(null);
  const [history, setHistory] = useState([]);
  const [hIdx, setHIdx] = useState(-1);
  const [flicker, setFlicker] = useState(false);
  const endRef = useRef(null);
  const idRef = useRef(0);
  const flickerTimer = useRef(null);

  const push = (node, kind = "out") => {
    const line = { id: idRef.current++, kind, node };
    setLines((previous) => [...previous, line].slice(-MAX_OUTPUT_LINES));
  };

  useEffect(() => () => clearTimeout(flickerTimer.current), []);

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      const line = { id: idRef.current++, kind: "boot", node: BOOT[i] };
      setLines((previous) => [...previous, line].slice(-MAX_OUTPUT_LINES));
      i++;
      if (i >= BOOT.length) {
        clearInterval(t);
        setBooted(true);
      }
    }, 240);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";
    endRef.current?.scrollIntoView({ behavior, block: "end" });
  }, [lines, booted]);

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    setActiveCommand(cmd);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFlicker(true);
      clearTimeout(flickerTimer.current);
      flickerTimer.current = setTimeout(() => setFlicker(false), 180);
    }
    push(
      <span>
        <Prompt /> {raw}
      </span>,
      "cmd",
    );
    if (!cmd) return;
    setHistory((previous) => [...previous, raw].slice(-MAX_HISTORY_ENTRIES));
    setHIdx(-1);

    if (cmd === "clear") return setLines([]);
    if (cmd === "help") return push(<Help run={run} />);
    if (cmd === "cv")
      return push(
        <CVLink className="text-[#00F0FF] underline underline-offset-2">
          Click here to download my CV (PDF)
        </CVLink>,
      );
    const View = COMMAND_VIEWS.get(cmd);
    if (View) return push(<View />);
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
    } else if (e.key === "Tab" && !e.shiftKey && suggestion) {
      e.preventDefault();
      setValue(suggestion);
    }
  };

  const typed = value.toLowerCase();
  const suggestion = typed
    ? NAMES.find((n) => n.startsWith(typed) && n !== typed)
    : null;

  return {
    lines,
    booted,
    value,
    setValue,
    activeCommand,
    suggestion,
    flicker,
    endRef,
    run,
    submit,
    onKey,
  };
}
