import { useState, useMemo } from "react";
import { generateNotifications, type NotificationChannel, type NotificationStatus } from "@/lib/mock-data";

const allNotifications = generateNotifications(80);

const statusColor: Record<NotificationStatus, string> = {
  sent: "status-dot-good",
  pending: "status-dot-warning",
  failed: "status-dot-critical",
};

export default function NotificationsList() {
  const [search, setSearch] = useState("");
  const [channelFilter, setChannelFilter] = useState<NotificationChannel | "ALL">("ALL");
  const [statusFilter, setStatusFilter] = useState<NotificationStatus | "ALL">("ALL");

  const filtered = useMemo(() => {
    return allNotifications
      .filter((n) => {
        if (channelFilter !== "ALL" && n.channel !== channelFilter) return false;
        if (statusFilter !== "ALL" && n.status !== statusFilter) return false;
        if (search && !n.id.includes(search) && !n.recipient.includes(search) && !n.title.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [search, channelFilter, statusFilter]);

  return (
    <div className="p-6 space-y-4">
      <h1 className="font-display text-2xl font-semibold tracking-tight">Notifications</h1>

      <div className="flex flex-wrap gap-3 items-center">
        <input
          type="text"
          placeholder="Search by ID, recipient, title…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-9 px-3 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring w-64"
        />
        <select
          value={channelFilter}
          onChange={(e) => setChannelFilter(e.target.value as NotificationChannel | "ALL")}
          className="h-9 px-3 text-sm bg-card border border-border rounded-md focus:outline-none"
        >
          <option value="ALL">All channels</option>
          <option value="EMAIL">EMAIL</option>
          <option value="SMS">SMS</option>
          <option value="PUSH">PUSH</option>
          <option value="WS">WS</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as NotificationStatus | "ALL")}
          className="h-9 px-3 text-sm bg-card border border-border rounded-md focus:outline-none"
        >
          <option value="ALL">All statuses</option>
          <option value="sent">Sent</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>
        <span className="text-xs text-muted-foreground ml-auto">{filtered.length} results</span>
      </div>

      <div className="border border-border rounded-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-card">
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">ID</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Channel</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Title</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Retries</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Created</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((n) => (
                <tr key={n.id} className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{n.id}</td>
                  <td className="px-4 py-3"><span className="channel-badge">{n.channel}</span></td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <span className={`status-dot ${statusColor[n.status]}`} />
                      {n.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-foreground">{n.title}</td>
                  <td className="px-4 py-3 text-muted-foreground">{n.retryCount}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {new Date(n.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
