import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { NAV, SKILLS, PROJECTS } from "../portfolio/data";

export function InteractiveTerminal() {
  const [history, setHistory] = useState<{ command: string; output: React.ReactNode }[]>([
    {
      command: "welcome",
      output: (
        <span className="text-emerald-400">
          Welcome to Vinoth's terminal. Type 'help' to see available commands.
        </span>
      ),
    },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const commands: Record<string, () => React.ReactNode> = {
    help: () => (
      <div className="space-y-1">
        <div>Available commands:</div>
        <div className="text-emerald-400">help      <span className="text-muted-foreground">- Show this help message</span></div>
        <div className="text-emerald-400">about     <span className="text-muted-foreground">- Read about me</span></div>
        <div className="text-emerald-400">projects  <span className="text-muted-foreground">- List my recent work</span></div>
        <div className="text-emerald-400">skills    <span className="text-muted-foreground">- View my tech stack</span></div>
        <div className="text-emerald-400">contact   <span className="text-muted-foreground">- Get my contact info</span></div>
        <div className="text-emerald-400">clear     <span className="text-muted-foreground">- Clear terminal history</span></div>
      </div>
    ),
    about: () => (
      <div>I'm Vinoth V, a full-stack developer and AI engineer from Chennai. I build cinematic, intelligent products.</div>
    ),
    projects: () => (
      <div className="space-y-1">
        {PROJECTS.map((p) => (
          <div key={p.name}>- <span className="text-emerald-400">{p.name}</span>: {p.blurb}</div>
        ))}
      </div>
    ),
    skills: () => (
      <div className="space-y-1">
        {Object.entries(SKILLS).map(([cat, items]) => (
          <div key={cat}>
            <span className="text-primary">{cat}:</span> {items.join(", ")}
          </div>
        ))}
      </div>
    ),
    contact: () => (
      <div>
        Email: <a href="mailto:vinoth.th07@gmail.com" className="text-emerald-400 hover:underline">vinoth.th07@gmail.com</a><br />
        Location: Chennai, Tamil Nadu
      </div>
    ),
  };

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (trimmed === "") return;
    
    if (trimmed === "clear") {
      setHistory([]);
      return;
    }

    const output = commands[trimmed] 
      ? commands[trimmed]() 
      : <span className="text-red-400">Command not found: {trimmed}. Type 'help' for available commands.</span>;

    setHistory((prev) => [...prev, { command: cmd, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(input);
    setInput("");
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div className="glass-panel overflow-hidden mt-10 w-full max-w-xl mx-auto border-border/50">
      <div className="bg-black/40 border-b border-border/50 px-4 py-2 flex items-center gap-2">
        <TerminalIcon className="w-4 h-4 text-muted-foreground" />
        <span className="text-xs font-mono text-muted-foreground">vinoth@innovation-lab:~</span>
      </div>
      <div 
        ref={containerRef}
        className="h-64 p-4 font-mono text-xs sm:text-sm overflow-y-auto"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="space-y-4">
          {history.map((entry, i) => (
            <div key={i}>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-primary">➜</span>
                <span className="text-blue-400">~</span>
                <span>{entry.command}</span>
              </div>
              <div className="mt-1">{entry.output}</div>
            </div>
          ))}
          
          <form onSubmit={handleSubmit} className="flex items-center gap-2 text-muted-foreground">
            <span className="text-primary">➜</span>
            <span className="text-blue-400">~</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground/30"
              autoFocus
              autoComplete="off"
              spellCheck="false"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
