const stack = [
  { name: "TypeScript", category: "Language", color: "#3178C6" },
  { name: "JavaScript", category: "Language", color: "#F7DF1E" },
  { name: "Node.js", category: "Runtime", color: "#339933" },
  { name: "NestJS", category: "Framework", color: "#E0234E" },
  { name: "Next.js", category: "Framework", color: "#FFFFFF" },
  { name: "MongoDB", category: "Database", color: "#47A248" },
  { name: "Prisma", category: "ORM", color: "#5A67D8" },
  { name: "ES Modules", category: "Standard", color: "#E8A317" },
];

const philosophy = [
  { title: "Backend-Heavy", text: "The real complexity lives server-side. Frontend is a window, not the system." },
  { title: "Security First", text: "Every protocol starts with: what happens when someone tries to break this?" },
  { title: "Server-Side Crypto", text: "No cryptographic operations on the frontend. Ever." },
  { title: "Minimal Frontend Trust", text: "The client is hostile territory. Validate everything server-side." },
  { title: "Production Systems", text: "Not demos. Not tutorials. Systems that institutions depend on." },
  { title: "Auditability", text: "Every action is traceable. Every decision is logged. Nothing disappears." },
];

export default function StackPage() {
  return (
    <div className="pt-14">
      <div className="max-w-5xl mx-auto px-5 py-20">
        {/* Header */}
        <div className="mb-14 fade-in">
          <h1 className="text-3xl sm:text-4xl font-bold mb-1 tracking-tight">
            Tech <span className="text-gold">Stack</span>
          </h1>
          <p className="text-muted text-sm">
            Chosen for reliability, not hype.
          </p>
        </div>

        {/* Stack grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-20">
          {stack.map((tech, i) => (
            <div
              key={tech.name}
              className="bg-surface border border-border rounded-xl p-4 hover:border-gold/30 transition-colors fade-in"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: tech.color }} />
                <span className="text-[10px] text-muted font-mono uppercase tracking-wider">
                  {tech.category}
                </span>
              </div>
              <p className="text-sm font-semibold text-white">{tech.name}</p>
            </div>
          ))}
        </div>

        {/* Philosophy */}
        <div className="mb-14">
          <h2 className="text-2xl font-bold mb-1 tracking-tight">
            Engineering <span className="text-gold">Philosophy</span>
          </h2>
          <p className="text-muted text-sm mb-10">How I think about building.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {philosophy.map((item) => (
              <div
                key={item.title}
                className="bg-surface border border-border rounded-xl p-5 hover:border-gold/30 transition-colors"
              >
                <h3 className="text-sm font-semibold text-gold mb-1.5">{item.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Terminal block */}
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
            <span className="text-[11px] text-muted ml-2 font-mono">approach.ts</span>
          </div>
          <div className="p-5 font-mono text-[13px] leading-relaxed">
            <p><span className="text-gold">const</span> <span className="text-blue-400">approach</span> = {"{"}</p>
            <p className="pl-4"><span className="text-green-400">target</span>: <span className="text-amber-300">&quot;infrastructure, not apps&quot;</span>,</p>
            <p className="pl-4"><span className="text-green-400">priority</span>: <span className="text-amber-300">&quot;security over speed&quot;</span>,</p>
            <p className="pl-4"><span className="text-green-400">crypto</span>: <span className="text-amber-300">&quot;server-side only&quot;</span>,</p>
            <p className="pl-4"><span className="text-green-400">frontend</span>: <span className="text-amber-300">&quot;never trusted&quot;</span>,</p>
            <p>{"}"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
