import { useState, useMemo } from "react";
import { generateLogs, type LogEntry } from "@/lib/mock-data";

const allLogs = generateLogs(100);

const levelDot: Record<LogEntry["level"], string> = {
  info: "status-dot-good",
  warn: "status-dot-warning",
  error: "status-dot-critical",
};

export default function SystemLogs() {
  const [levelFilter, setLevelFilter] = useState<LogEntry["level"] | "ALL">("ALL");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return allLogs
      .filter((l) => {
        if (levelFilter !== "ALL" && l.level !== levelFilter) return false;
        if (search && !l.message.toLowerCase().includes(search.toLowerCase()) && !l.source.includes(search)) return false;
        return true;
      })
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [levelFilter, search]);

  return (
    <div className="p-6 space-y-4">
      <h1 className="font-display text-2xl font-semibold tracking-tight">System Logs</h1>

      <div className="flex gap-3 items-center">
        <input
          type="text"
          placeholder="Search logs…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-9 px-3 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring w-64"
        />
        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value as LogEntry["level"] | "ALL")}
          className="h-9 px-3 text-sm bg-card border border-border rounded-md focus:outline-none"
        >
          <option value="ALL">All levels</option>
          <option value="info">Info</option>
          <option value="warn">Warning</option>
          <option value="error">Error</option>
        </select>
        <span className="text-xs text-muted-foreground ml-auto">{filtered.length} entries</span>
      </div>

      <div className="border border-border rounded-md overflow-hidden font-mono text-xs">
        {filtered.map((log) => (
          <div key={log.id} className="flex items-start gap-3 px-4 py-2.5 border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
            <span className={`status-dot mt-1.5 flex-shrink-0 ${levelDot[log.level]}`} />
            <span className="text-muted-foreground w-40 flex-shrink-0">
              {new Date(log.timestamp).toLocaleString()}
            </span>
            <span className="text-muted-foreground w-28 flex-shrink-0">{log.source}</span>
            <span className="text-foreground">{log.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
