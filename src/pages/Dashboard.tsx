import { dashboardMetrics, chartData } from "@/lib/mock-data";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

function MetricCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="border border-border rounded-md p-5 bg-card">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{label}</p>
      <p className="font-display text-3xl font-semibold text-foreground tracking-tight">{value}</p>
      {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
    </div>
  );
}

function WorkerStatus({ active, total }: { active: number; total: number }) {
  return (
    <div className="border border-border rounded-md p-5 bg-card">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Workers</p>
      <div className="flex gap-1.5 flex-wrap">
        {Array.from({ length: total }, (_, i) => (
          <div
            key={i}
            className={`w-4 h-4 rounded-sm ${i < active ? "bg-system-good" : "bg-muted"}`}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground mt-2">{active}/{total} active</p>
    </div>
  );
}

export default function Dashboard() {
  const m = dashboardMetrics;

  return (
    <div className="h-full p-6 flex flex-col gap-6">
      <h1 className="font-display text-2xl font-semibold tracking-tight">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Sent Today" value={m.sentToday.toLocaleString()} />
        <MetricCard label="Success Rate" value={`${m.successRate}%`} sub="Last 24 hours" />
        <MetricCard label="Failed" value={m.failed.toLocaleString()} sub="Requires attention" />
        <MetricCard label="Queue Size" value={m.queueSize.toLocaleString()} sub="Messages pending" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 min-h-0">
        <div className="lg:col-span-2 border border-border rounded-md p-5 bg-card flex flex-col">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Throughput — Last 24h
          </p>
          <div className="flex-1 min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis
                  dataKey="hour"
                  tick={{ fontSize: 10, fill: "hsl(0 0% 46.7%)" }}
                  axisLine={{ stroke: "hsl(0 0% 26.7%)" }}
                  tickLine={false}
                  interval={3}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "hsl(0 0% 46.7%)" }}
                  axisLine={false}
                  tickLine={false}
                  width={50}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0 0% 6.7%)",
                    border: "1px solid hsl(0 0% 26.7%)",
                    borderRadius: 6,
                    fontSize: 12,
                    color: "hsl(0 0% 91.8%)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="sent"
                  stroke="hsl(145 100% 43%)"
                  strokeWidth={1.5}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="failed"
                  stroke="hsl(4 100% 59%)"
                  strokeWidth={1.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <WorkerStatus active={m.workers.active} total={m.workers.total} />
          <div className="border border-border rounded-md p-5 bg-card flex-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Channel Distribution
            </p>
            <div className="space-y-3">
              {[
                { ch: "EMAIL", pct: 42 },
                { ch: "SMS", pct: 28 },
                { ch: "PUSH", pct: 22 },
                { ch: "WS", pct: 8 },
              ].map((d) => (
                <div key={d.ch}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="channel-badge">{d.ch}</span>
                    <span className="text-muted-foreground">{d.pct}%</span>
                  </div>
                  <div className="h-1 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-foreground rounded-full"
                      style={{ width: `${d.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
