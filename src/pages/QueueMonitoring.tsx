import { useState, useEffect, useRef } from "react";
import { generateQueueMessages, type QueueMessage } from "@/lib/mock-data";

interface ConveyorMessage extends QueueMessage {
  queue: "message" | "retry" | "dlq";
  offset: number;
}

function useConveyorMessages() {
  const [messages, setMessages] = useState<ConveyorMessage[]>([]);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const msgQueue = generateQueueMessages(20).map((m, i) => ({
      ...m,
      queue: "message" as const,
      offset: i * 48,
    }));
    const retryQueue = generateQueueMessages(6).map((m, i) => ({
      ...m,
      queue: "retry" as const,
      offset: i * 48,
      retries: Math.floor(Math.random() * 3) + 1,
    }));
    const dlqQueue = generateQueueMessages(3).map((m, i) => ({
      ...m,
      queue: "dlq" as const,
      offset: i * 48,
      retries: 5,
    }));
    setMessages([...msgQueue, ...retryQueue, ...dlqQueue]);
  }, []);

  return messages;
}

const queueConfig = [
  { key: "message" as const, label: "Message Queue", dotClass: "bg-system-good" },
  { key: "retry" as const, label: "Retry Queue", dotClass: "bg-system-warning" },
  { key: "dlq" as const, label: "Dead Letter Queue", dotClass: "bg-system-critical" },
];

export default function QueueMonitoring() {
  const messages = useConveyorMessages();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedMsg, setSelectedMsg] = useState<ConveyorMessage | null>(null);

  return (
    <div className="p-6 space-y-6">
      <h1 className="font-display text-2xl font-semibold tracking-tight">Queue Monitoring</h1>

      <div className="grid grid-cols-3 gap-4">
        {queueConfig.map((q) => {
          const count = messages.filter((m) => m.queue === q.key).length;
          return (
            <div key={q.key} className="border border-border rounded-md p-4 bg-card">
              <div className="flex items-center gap-2 mb-1">
                <div className={`status-dot ${q.dotClass.replace("bg-", "status-dot-").replace("system-good", "good").replace("system-warning", "warning").replace("system-critical", "critical")}`} />
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{q.label}</span>
              </div>
              <p className="font-display text-2xl font-semibold">{count}</p>
            </div>
          );
        })}
      </div>

      {/* Conveyor belts */}
      <div className="space-y-4">
        {queueConfig.map((q) => {
          const queueMessages = messages.filter((m) => m.queue === q.key);
          return (
            <div key={q.key} className="border border-border rounded-md p-4 bg-card">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">{q.label}</p>
              <div className="relative h-10 bg-muted rounded overflow-hidden">
                <div className="absolute inset-0 flex items-center gap-2 px-2">
                  {queueMessages.map((m) => (
                    <div
                      key={m.id}
                      className={`conveyor-block flex-shrink-0 cursor-pointer transition-transform ${q.dotClass} ${hoveredId === m.id ? "scale-150" : ""}`}
                      onMouseEnter={() => setHoveredId(m.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => setSelectedMsg(m)}
                      title={`${m.id} — ${new Date(m.timestamp).toLocaleTimeString()}`}
                    />
                  ))}
                  {queueMessages.length === 0 && (
                    <span className="text-xs text-muted-foreground">Empty</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Message detail modal */}
      {selectedMsg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80" onClick={() => setSelectedMsg(null)}>
          <div className="border border-border rounded-md p-6 bg-card max-w-lg w-full space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <h2 className="font-display text-lg font-semibold">Message Details</h2>
              <button className="ghost-button px-2 py-1 text-xs" onClick={() => setSelectedMsg(null)}>✕</button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">ID</span>
                <span className="font-mono text-xs">{selectedMsg.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Channel</span>
                <span className="channel-badge">{selectedMsg.channel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Queue</span>
                <span>{selectedMsg.queue}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Retries</span>
                <span>{selectedMsg.retries}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Timestamp</span>
                <span className="text-xs">{new Date(selectedMsg.timestamp).toLocaleString()}</span>
              </div>
              <div>
                <span className="text-muted-foreground text-xs block mb-1">Payload</span>
                <pre className="text-xs bg-muted p-3 rounded-md overflow-x-auto font-mono">{selectedMsg.payload}</pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
