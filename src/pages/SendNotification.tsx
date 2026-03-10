import { useState } from "react";
import { toast } from "sonner";

export default function SendNotification() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [channel, setChannel] = useState("EMAIL");
  const [recipients, setRecipients] = useState("");
  const [priority, setPriority] = useState("normal");
  const [scheduled, setScheduled] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !recipients.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success(`Notification queued via ${channel}`);
    setTitle("");
    setContent("");
    setRecipients("");
    setScheduled("");
  };

  return (
    <div className="p-6 max-w-2xl space-y-6">
      <h1 className="font-display text-2xl font-semibold tracking-tight">Send Notification</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full h-9 px-3 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring"
            placeholder="Welcome to our platform"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Content *
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring resize-none"
            placeholder="Your notification message…"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Channel
            </label>
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              className="w-full h-9 px-3 text-sm bg-card border border-border rounded-md focus:outline-none"
            >
              <option value="EMAIL">EMAIL</option>
              <option value="SMS">SMS</option>
              <option value="PUSH">PUSH</option>
              <option value="WS">WS</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full h-9 px-3 text-sm bg-card border border-border rounded-md focus:outline-none"
            >
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Recipients *
          </label>
          <input
            type="text"
            value={recipients}
            onChange={(e) => setRecipients(e.target.value)}
            className="w-full h-9 px-3 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring"
            placeholder="user@example.com, user2@example.com"
          />
          <p className="text-xs text-muted-foreground mt-1">Comma-separated list of recipients</p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Schedule (optional)
          </label>
          <input
            type="datetime-local"
            value={scheduled}
            onChange={(e) => setScheduled(e.target.value)}
            className="w-full h-9 px-3 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>

        <button type="submit" className="ghost-button">
          Send Notification
        </button>
      </form>
    </div>
  );
}
