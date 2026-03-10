import { useState } from "react";
import { generateTemplates, type Template } from "@/lib/mock-data";

const initialTemplates = generateTemplates();

export default function Templates() {
  const [templates] = useState<Template[]>(initialTemplates);
  const [selected, setSelected] = useState<Template | null>(null);

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="font-display text-2xl font-semibold tracking-tight">Templates</h1>
        <button className="ghost-button text-sm">New Template</button>
      </div>

      <div className="border border-border rounded-md overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-card">
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Channel</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Subject</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Updated</th>
            </tr>
          </thead>
          <tbody>
            {templates.map((t) => (
              <tr
                key={t.id}
                className="border-b border-border last:border-0 hover:bg-accent/50 cursor-pointer transition-colors"
                onClick={() => setSelected(t)}
              >
                <td className="px-4 py-3 text-foreground font-medium">{t.name}</td>
                <td className="px-4 py-3"><span className="channel-badge">{t.channel}</span></td>
                <td className="px-4 py-3 text-muted-foreground">{t.subject || "—"}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(t.updatedAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80" onClick={() => setSelected(null)}>
          <div className="border border-border rounded-md p-6 bg-card max-w-lg w-full space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <h2 className="font-display text-lg font-semibold">{selected.name}</h2>
              <button className="ghost-button px-2 py-1 text-xs" onClick={() => setSelected(null)}>✕</button>
            </div>
            <div className="space-y-2 text-sm">
              <div><span className="text-muted-foreground">Channel:</span> <span className="channel-badge ml-2">{selected.channel}</span></div>
              {selected.subject && <div><span className="text-muted-foreground">Subject:</span> <span className="ml-2">{selected.subject}</span></div>}
              <div>
                <span className="text-muted-foreground text-xs block mb-1">Body</span>
                <pre className="text-xs bg-muted p-3 rounded-md overflow-x-auto font-mono">{selected.body}</pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
