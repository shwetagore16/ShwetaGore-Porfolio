"use client";
import { useState, useEffect, useRef } from "react";
import { profile, skills, projects, achievements } from "@/lib/content";

const responses: Record<string, string> = {
  help: "Available commands: help, whoami, about, skills, projects, achievements, contact, clear.",
  whoami: "Shweta Gore · Computer Science Engineering student at VIT Pune.",
  about:
    "I study IoT, Cyber Security and Blockchain Technology. My interests include secure software, network security and cloud infrastructure.",
  skills: Object.entries(skills)
    .map(([k, v]) => k + ": " + v.join(", "))
    .join("\n"),
  projects: projects.map((p) => p.title + " — " + p.description).join("\n"),
  achievements: achievements.map((a) => a.label + " · " + a.title).join("\n"),
  contact:
    "Find my professional contact options at /contact. GitHub: " +
    profile.github +
    "\nLinkedIn: " +
    profile.linkedin,
};
const commands = [...Object.keys(responses), "clear"];
type Line = { id: number; input: string; output: string };

function Output({ value }: { value: string }) {
  const [length, setLength] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setLength(value.length), 0);
      return () => clearTimeout(t);
    }
    let n = 0;
    const t = setInterval(() => {
      n = Math.min(value.length, n + 16);
      setLength(n);
      if (n >= value.length) clearInterval(t);
    }, 16);
    return () => clearInterval(t);
  }, [value]);
  return (
    <>
      <span aria-hidden>{value.slice(0, length)}</span>
      <span className="sr-only">{value}</span>
    </>
  );
}
export function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const id = useRef(0);
  const draft = useRef("");
  const end = useRef<HTMLDivElement>(null);
  const commandInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    commandInput.current?.focus();
  }, []);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [lines]);
  function run() {
    const input = command.trim().toLowerCase();
    if (!input) return;
    const next = [...history, input].slice(-100);
    setHistory(next);
    setIndex(next.length);
    setCommand("");
    draft.current = "";
    if (input === "clear") {
      setLines([]);
      return;
    }
    const output = Object.hasOwn(responses, input)
      ? responses[input]
      : "Unknown command “" +
        input +
        "”. Type help to see the available commands.";
    setLines((prev) => [
      ...prev.slice(-49),
      { id: ++id.current, input, output },
    ]);
  }
  return (
    <div className="terminal-body">
      <p className="terminal-hint">
        Type <b>help</b> for commands. Use ↑ and ↓ for history or Tab to
        complete a command.
      </p>
      <div className="terminal-log" role="log" aria-label="Terminal output">
        {lines.map((l) => (
          <div key={l.id}>
            <p className="prompt-text">shweta ~ $ {l.input}</p>
            <p>
              <Output value={l.output} />
            </p>
          </div>
        ))}
        <div ref={end} />
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run();
        }}
      >
        <label htmlFor="terminal-command">shweta ~ $</label>
        <input
          id="terminal-command"
          ref={commandInput}
          autoComplete="off"
          spellCheck={false}
          aria-label="Terminal command"
          maxLength={80}
          value={command}
          onChange={(e) => {
            setCommand(e.target.value);
            setIndex(history.length);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              if (index === history.length) draft.current = command;
              const next = Math.max(
                0,
                Math.min(
                  history.length,
                  index + (e.key === "ArrowUp" ? -1 : 1),
                ),
              );
              setIndex(next);
              setCommand(history[next] ?? draft.current);
            }
            if (e.key === "Tab" && !e.shiftKey && command.trim()) {
              const m = commands.filter((c) =>
                c.startsWith(command.toLowerCase().trim()),
              );
              if (m.length === 1 && command !== m[0]) {
                e.preventDefault();
                setCommand(m[0]);
              }
            }
          }}
        />
        <button type="submit">Run</button>
      </form>
    </div>
  );
}
